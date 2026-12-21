// Bind once per aircraft. The caller evaluates the shared aircraft mixer once per frame.
export function bindCanopies(THREE, aircraft, mixer) {
  const clips = ['CanopyFront', 'CanopyRear'].map(name => {
    const clip = THREE.AnimationClip.findByName(aircraft.animations, name);
    if (!clip) throw new Error(`Missing ${name} in the aircraft GLB`);
    return clip;
  });
  const actions = clips.map(clip => {
    const action = mixer.clipAction(clip);
    action.reset().setLoop(THREE.LoopOnce, 1).setEffectiveWeight(1);
    action.clampWhenFinished = true;
    action.paused = true;
    action.play();
    return action;
  });

  // One normalized input drives both seats. A second input controls the instructor.
  function set(front, rear = front) {
    if (!Number.isFinite(front) || !Number.isFinite(rear)) {
      throw new TypeError('Expected finite canopy positions in the range 0 to 1');
    }
    actions[0].time = THREE.MathUtils.clamp(front, 0, 1) * clips[0].duration;
    actions[1].time = THREE.MathUtils.clamp(rear, 0, 1) * clips[1].duration;
  }

  // Switch-only hosts call this each frame with the current targets and simulation time step.
  function moveToward(frontOpen, rearOpen, dt, travelSeconds) {
    if (typeof frontOpen !== 'boolean' || typeof rearOpen !== 'boolean') {
      throw new TypeError('Expected front and rear open commands as booleans');
    }
    if (!Number.isFinite(dt) || dt < 0 || !Number.isFinite(travelSeconds) || travelSeconds <= 0) {
      throw new RangeError('Expected a nonnegative time step and positive full travel time in seconds');
    }
    const step = dt / travelSeconds;
    function next(i, open) {
      return actions[i].time / clips[i].duration + (open ? step : -step);
    }
    set(next(0, frontOpen), next(1, rearOpen));
  }

  return { set, moveToward };
}
