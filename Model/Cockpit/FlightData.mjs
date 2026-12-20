// OpenC101. Pass the same THREE instance as your GLTFLoader.
// The GLB has one normalized, absolute-pose clip per input.
export const inputs = {
  BankDeg: {unit: "deg",min: -180,max: 180,initial: 22,label: "Bank right"},
  PitchDeg: {unit: "deg",min: -90,max: 90,initial: 8,label: "Pitch up"},
  Slip: {unit: "ratio",min: -1,max: 1,initial: -0.12,label: "Slip ball right"},
  IASkt: {unit: "kt",min: 0,max: 500,initial: 186,label: "Indicated airspeed"},
  Mach: {unit: "Mach",min: 0,max: 1.2,initial: 0.31,label: "Mach number"},
  AltitudeFt: {unit: "ft",min: 0,max: 50000,initial: 8420,label: "Pressure altitude"},
  VSI: {unit: "ft/min",min: -6000,max: 6000,initial: 1300,label: "Vertical speed"},
  HeadingDeg: {unit: "deg",min: 0,max: 360,initial: 327,label: "Magnetic heading"},
  CourseDeg: {unit: "deg",min: 0,max: 360,initial: 348,label: "Selected course"},
  Bearing1: {unit: "deg",min: 0,max: 360,initial: 282,label: "Bearing 1"},
  Bearing2: {unit: "deg",min: 0,max: 360,initial: 40,label: "Bearing 2"},
  CDI: {unit: "ratio",min: -1,max: 1,initial: 0.21,label: "Course deviation right"},
  Glideslope: {unit: "ratio",min: -1,max: 1,initial: 0.33,label: "Glideslope up"},
  FDpitch: {unit: "ratio",min: -1,max: 1,initial: 0.16,label: "Pitch command up"},
  FDroll: {unit: "ratio",min: -1,max: 1,initial: -0.18,label: "Roll command right"},
  AoA: {unit: "deg",min: 0,max: 40,initial: 9,label: "Angle of attack"},
  LoadG: {unit: "g",min: -5,max: 10,initial: 1.1,label: "Load factor"},
  N1: {unit: "%",min: 0,max: 110,initial: 86,label: "Fan N1"},
  N2: {unit: "%",min: 0,max: 110,initial: 91,label: "Core N2"},
  ITT: {unit: "°C",min: 0,max: 1000,initial: 632,label: "Turbine temperature"},
  OilPSI: {unit: "psi",min: 0,max: 100,initial: 61,label: "Oil pressure"},
  OilTemp: {unit: "°C",min: -50,max: 150,initial: 76,label: "Oil temperature"},
  FuelFlow: {unit: "lb/h",min: 0,max: 2000,initial: 530,label: "Fuel flow"},
  FuelLb: {unit: "lb",min: 0,max: 5000,initial: 2540,label: "Fuel remaining"},
  HydPSI: {unit: "psi",min: 0,max: 4500,initial: 3030,label: "Hydraulic pressure"},
  TimeSec: {unit: "s",min: 0,max: 43200,initial: 36937,label: "Clock, seconds since 12"},
  TrimDeg: {unit: "deg",min: -2,max: 6.5,initial: 1.5,label: "Tailplane trim"},
  Gear: {unit: "ratio",min: 0,max: 1,initial: 0,label: "Gear extension"},
  FlapDeg: {unit: "deg",min: 0,max: 30,initial: 0,label: "Flap angle"},
  SpeedBrake: {unit: "ratio",min: 0,max: 1,initial: 0,label: "Speed brake"},
  MasterCaution: {unit: "bool",min: 0,max: 1,initial: 1,label: "Master caution"},
  MasterWarning: {unit: "bool",min: 0,max: 1,initial: 0,label: "Master warning"},
  FireLight: {unit: "bool",min: 0,max: 1,initial: 0,label: "Fire annunciator"},
  DistanceNM: {unit: "NM",min: 0,max: 999,initial: 23,label: "DME distance"},
  HeadingBug: {unit: "deg",min: 0,max: 360,initial: 358,label: "Selected heading"},
  BaroHPa: {unit: "hPa",min: 950,max: 1050,initial: 1013,label: "Altimeter setting"},
  RadioMHz: {unit: "MHz",min: 118,max: 399.99,initial: 225,label: "Radio frequency"},
  Throttle: {unit: "ratio",min: 0,max: 1,initial: 0.75,label: "Throttle forward"},
  StickX: {unit: "ratio",min: -1,max: 1,initial: 0,label: "Roll input right"},
  StickY: {unit: "ratio",min: -1,max: 1,initial: 0,label: "Pitch input aft"}
};

const cyclic = new Set(['HeadingBug', 'HeadingDeg', 'CourseDeg', 'Bearing1', 'Bearing2', 'TimeSec', 'BankDeg']);
export function sampleTime(key, raw) {
  const {min, max, unit} = inputs[key];
  const value = unit === 'bool' && typeof raw === 'boolean' ? Number(raw) : raw;
  if (!Number.isFinite(value)) return null;
  let t = (value - min) / (max - min);
  if (cyclic.has(key) && (t < 0 || t > 1)) t -= Math.floor(t);
  return Math.min(1, Math.max(0, t));
}

// aircraftRoot is the exterior glTF.scene, or an empty THREE.Group for an instrument bench.
// kit is the GLTFLoader result for C101_Instruments.glb. One instance per aircraft.
export function bindCockpit(THREE, aircraftRoot, kit) {
  const detail = kit.scene;
  // The bows stay in the aircraft frame. Only the instrument cluster follows the seat.
  const panel = detail.getObjectByName('InstrumentPanel');
  if (!panel) throw new Error('Missing C-101 InstrumentPanel');
  const pilotAnchor = panel.position.clone();
  const front = aircraftRoot.getObjectByName('PanelProxyFront');
  const rear = aircraftRoot.getObjectByName('PanelProxyRear');
  const mixer = new THREE.AnimationMixer(detail);
  const actions = new Map();
  for (const [key, spec] of Object.entries(inputs)) {
    const clip = THREE.AnimationClip.findByName(kit.animations, key);
    if (!clip) throw new Error('Missing C-101 animation ' + key);
    const action = mixer.clipAction(clip);
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.play();
    action.paused = true;
    action.time = sampleTime(key, spec.initial);
    actions.set(key, action);
  }

  let view = 'exterior';
  function setView(next) {
    if (!['front', 'rear', 'exterior'].includes(next)) throw new RangeError('Unknown C-101 seat');
    if (front) front.visible = next !== 'front';
    if (rear) rear.visible = next !== 'rear';
    view = next;
    detail.visible = view !== 'exterior';
    if (!detail.visible) {
      detail.removeFromParent();
      return;
    }
    if (detail.parent !== aircraftRoot) aircraftRoot.add(detail);
    panel.position.copy(pilotAnchor);
    if (view === 'rear') {
      panel.position.x += 1.390;
      panel.position.y += 0.240;
    }
    mixer.update(0);
  }

  function update(frame) {
    if (view === 'exterior') return false;
    for (const [key, action] of actions) {
      const t = sampleTime(key, frame[key]);
      if (t !== null) action.time = t;
    }
    mixer.update(0);
    return true;
  }

  function detach() {
    setView('exterior');
    mixer.stopAllAction();
    mixer.uncacheRoot(detail);
  }
  setView(view);
  return {setView, update, detach, get view() { return view; }};
}
