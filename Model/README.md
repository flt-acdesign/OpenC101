# CASA C-101EB Aviojet  |  Patrulla Águila 1

**E.25-23 · 79-23 · 2014 Torrejón scheme**

Visual model for flight simulation · Revision 16 · Blender 5.3.1

[Blender master](CASA_C101EB_Aguila_1.blend) · [Animated GLB](CASA_C101EB_Aguila_1.glb) · [Offline viewer](Inspect_Aircraft.html) · [Simulator integration](#simulator-integration)

[![Open canopies](Previews/Boarding.png)](#opening-the-canopies)

[Canopy clips](#opening-the-canopies) · [Pilot canopy only](Previews/Pilot_canopy.png) · [Both closed](Previews/Canopies_closed.png) · [Livery and depth settings](#markings-and-depth-precision)

[![Pilot station and perforated metal canopy frame](Previews/Canopy.png)](Cockpit/README.md#canopy-interior)

[Canopy fittings](Previews/Canopy_detail.png) · [Instructor view](Previews/Canopy_instructor.png) · [Primary instruments](Previews/Instruments.png)

[Flight instruments](Cockpit/README.md) · [Cockpit GLB](Cockpit/C101_Instruments.glb) · [40 flight inputs](Cockpit/FlightData.json) · [Cockpit viewer](Cockpit/Inspect_Cockpit.html) · [Instructor](Previews/Instructor.png) · [Tailplane fairing](Previews/Trim_fairing.png)

[Tailplane trim](#tailplane-trim) · [Ventral speed brake](#ventral-speed-brake) · [Underside](Previews/Underside.png)

[Parked](Previews/Aguila_1.png) · [Gear up](Previews/Clean.png) · [Control check](Previews/Control_check.png) · [Profile](Previews/Profile.png) · [Tandem cabin](Previews/Tandem.png) · [Front panel](Previews/Cockpit.png)

## Flight instruments

Open **Cockpit/Inspect_Cockpit.html** after extracting the ZIP. Choose **Canopy** or **Frame** to inspect the cockpit structure. Choose **Fly demo** to see a banked turn and changing air data. Select **Attitude**, **Navigation**, **Engine** or **Consoles** for close views. Any slider pauses the demo. Use **Exterior** to detach the detailed instruments.

The [cockpit guide](Cockpit/README.md) includes seat offsets, clip sampling, an input table and a [Three.js adapter](Cockpit/FlightData.mjs). Load the cockpit GLB for an interior camera. Keep **CanopyStructure** fixed and move only **InstrumentPanel** when switching seats. The exterior GLB already includes static front and rear panels.

## Inspect the animations

Extract the aircraft ZIP and open **Inspect_Aircraft.html** locally in a WebGL 2 browser. It embeds the supplied GLB and works offline.

- Choose **Canopies** and press **Open both**. Use **Front canopy** and **Rear canopy** to operate them separately. **Markings** frames the rudder and left stabilizer.
- Choose **Sweep trim** to watch the leading edge move past the scale on the fin. Choose **Fairing** or **Scale** for a close-up. Move **Pitch** during the sweep to check the elevators.
- **Cycle brake** shows the ventral plate. Choose **Actuator** to watch the piston. **Reset** returns all nine controls to the parked pose.
- Choose **Aircraft** for the full model. Drag to orbit and scroll to zoom.

## In Blender

Open [the editable scene](CASA_C101EB_Aguila_1.blend) in Material Preview or Rendered view. The scene includes the packed textures and studio environment. No external scripts are required.

The scene opens in camera 40 with both hoods raised and **C101_Controls** selected. Expand **Object Properties → Custom Properties** and set **canopy_front** and **canopy_rear** from 0 (closed) to 1 (open). To watch them move, keep camera 40, set **preview** to 1 and play frames 600–720.

For the instruments, select **FlightData** and change **BankDeg** or **PitchDeg**. Use camera 34 for the pilot canopy. On **C101_Controls**, set **cockpit_seat** to 1 for the pilot, 2 for the instructor or 0 for the exterior. Use 35 for the instructor canopy and 36–39 for the frame details. Use camera 31 for the pilot, 32 for the instructor or 33 for a close view.

1. For the exterior demonstration, set **cockpit_seat** to 0 and **preview** to 1, select the **Preview** camera and start at **frame 420**. Press **Space** to watch the tailplane reach both stops and return to neutral. The complete preview runs for 720 frames at 30 fps. The first 420 frames preserve the earlier control sweep, with the speed brake extended at frame 373.
2. Select **C101_Controls** in the Outliner and open **Object Properties → Custom Properties**. Set **preview** to **0** for manual control. Set **trim_deg** from **−2** to **+6.5**. Positive trim lowers the leading edge. Move **pitch** independently to operate the elevators.
3. Adjust **gear** and **speedbrake** from 0 to 1, **flaps_deg** from 0 to 30 and **roll**, **pitch** and **yaw** from −1 to +1. You can keyframe these values. Set **preview** back to **1** to resume the demonstration.

The common pivot is in **08 | Tailplane trim**. Cameras 28, 29 and 30 show the tailplane, the scale and the fairing. Frame 452 shows full nose-down trim, frame 530 full nose-up trim and frame 600 neutral.

The brake parts are in **07 | Ventral speed brake**. Cameras 25 and 26 show the plate and actuator. For the stowed view, set **preview**, **gear** and **speedbrake** to 0 and use camera 27.

## Simulator integration

For **external cameras and traffic**, load only [the aircraft GLB](CASA_C101EB_Aguila_1.glb) and keep both static panels visible. For **interior cameras**, add [the cockpit GLB](Cockpit/C101_Instruments.glb) on demand. Follow the [telemetry setup](Cockpit/README.md#connect-a-simulator), [camera switching table](Cockpit/README.md#camera-switching) and [connection checks](Cockpit/README.md#verify-the-connection). Continue driving the aircraft animations below in both modes.

### Exterior controls

Load [CASA_C101EB_Aguila_1.glb](CASA_C101EB_Aguila_1.glb) for the **nine independent clips**. The Blender preview combines all motion on one timeline. A default export of that timeline will lose the independent clip layout.

1. Keep the node hierarchy, local pivots and original node names. Disable autoplay and looping. The GLB starts with gear down, flaps up, canopies closed, speed brake stowed and flight controls centred.
2. Read the actual position of each control from the simulator. Clamp it to the input range below. Evaluate each clip at its own time in **seconds** with full weight. The clips contain absolute local rotations and have disjoint target nodes. If your engine blends poses, mask each clip to its own targets.
3. Hold the last sample at full travel. If the engine expects normalized time, divide the sample time by the clip duration. The simulator determines how fast each control moves.

| GLB clip | Input | Sample time | Duration | Motion |
| --- | --- | --- | --- | --- |
| `CanopyFront` | Pilot opening f ∈ [0, 1] | f | 1 s | Closed to 66° open. |
| `CanopyRear` | Instructor opening r ∈ [0, 1] | r | 1 s | Closed to 66° open. |
| `TailplaneTrim` | Nose-up trim d in degrees ∈ [−2, +6.5] | 2 + d | 8.5 s | 0 s nose down, **2 s neutral**, 8.5 s nose up. Both elevators follow the tailplane. |
| `SpeedBrake` | Extension b ∈ [0, 1] | b | 1 s | 0 s flush, 0.5 s half open, 1 s fully extended at 45°. |
| `LandingGear` | Extension g ∈ [0, 1] | 3 × g | 3 s | 0 s stowed, 3 s down. Drives the legs, doors and actuators together. |
| `Flaps` | Degrees f ∈ [0, 30] | f ÷ 10 | 3 s | 0 s clean, 1 s takeoff, 3 s landing. Both trailing edges move down. |
| `Ailerons` | Roll r ∈ [−1, 1] | 1 + r | 2 s | 0 s left, **1 s neutral**, 2 s right. Full right raises the right aileron 24° and lowers the left 17°. |
| `Elevator` | Pitch p ∈ [−1, 1] | 1 + p | 2 s | 0 s nose down, **1 s neutral**, 2 s nose up. Travel ±20°. |
| `Rudder` | Yaw y ∈ [−1, 1] | 1 + y | 2 s | 0 s left, **1 s neutral**, 2 s right. Travel ±20°. |

### Opening the canopies

**Load the [aircraft GLB](CASA_C101EB_Aguila_1.glb) once.** It contains the moving canopies in every camera view. Use the same revision of the [instrument GLB](Cockpit/C101_Instruments.glb) if you also render the detailed cockpit. The downloaded GLB starts closed. The Blender file opens with both canopies raised for inspection.

| Seat | Blender property on `C101_Controls` | Aircraft clip | Target node under `Airframe` |
| --- | --- | --- | --- |
| Front, pilot | `canopy_front` | `CanopyFront` | `Canopy.front` |
| Rear, instructor | `canopy_rear` | `CanopyRear` | `Canopy.aft` |

#### Drive the motion

1. Bind each clip once by its case-sensitive name. Disable autoplay, looping and crossfades. Give each clip full weight on its own target. Preserve the pivot translation and local rotation channel. Each clip has 21 quaternion keys with glTF `LINEAR` interpolation.
2. Feed the **actual opening position** when available. Convert a percent reading to `clamp(percent / 100, 0, 1)`. If your host reports degrees of opening, use `clamp(degrees / 66, 0, 1)`. For one shared canopy input, give both clips the same value.
3. Seek each clip independently to that fraction of its 1 s duration. For example, 35% gives 0.35 s and 23.1° of opening. Hold the endpoint until the reading changes. To close, decrease the same value. The simulator controls the elapsed travel time.
4. For an **open/close switch** with no measured position, store a fraction per seat. Each simulation step, add or subtract `dt / travelSeconds` and clamp to [0, 1]. Reverse from the current fraction if the pilot changes the command mid-travel. Set the initial fractions from the aircraft's spawn state.
5. Keep updating the aircraft during seat changes and external views. The [cockpit adapter](Cockpit/FlightData.mjs) can suspend the 40 instrument inputs independently. Only `InstrumentPanel` receives the seat offset. The fixed bows, windscreen and `CanopyStructure` stay in aircraft coordinates.

#### Three.js canopy example

The ZIP includes [Canopies.mjs](Canopies.mjs). Serve the extracted folder over HTTP and resolve `three` and `three/addons/` as in the [cockpit example](Cockpit/README.md#threejs-example). If you already loaded the aircraft, reuse that object and its exterior mixer. Each aircraft instance needs its own binding.

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { bindCanopies } from './Canopies.mjs';

const aircraft = await new GLTFLoader().loadAsync('./CASA_C101EB_Aguila_1.glb');
scene.add(aircraft.scene); // Your existing THREE.Scene
const mixer = new THREE.AnimationMixer(aircraft.scene);
const hoods = bindCanopies(THREE, aircraft, mixer);

// Call this from the simulator's position feed. One argument drives both.
function onCanopyPercent(front, rear = front) {
  hoods.set(front / 100, rear / 100);
  mixer.update(0);
}

onCanopyPercent(100, 0); // Pilot open, instructor closed
```

For switches, initialize the positions once with `hoods.set(0, 0)` for a closed start. Use the following callback in place of the position feed. Pass booleans and elapsed simulation seconds every frame. The two-second travel time is an example.

```js
function onCanopySwitches(frontOpen, rearOpen, dt) {
  hoods.moveToward(frontOpen, rearOpen, dt, 2);
  mixer.update(0);
}
```

When driving other surfaces, set all nine action times first and call `mixer.update(0)` once before drawing. Calling `mixer.setTime()` for a single canopy would affect the other actions. The helper accepts finite normalized positions, clamps them to [0, 1] and leaves mixer evaluation to the caller.

#### Check the installation

In **Inspect_Aircraft.html**, select **Canopies** and try the two sliders. **Open both** runs a staggered opening cycle. **Close both** reverses it. In Blender, use camera 40 and **preview = 0** for manual control. To key your own motion, hover over each custom property and press **I** at the start and end frames. For the supplied demonstration, set **preview = 1** and play from frame 600 at 30 fps. The pilot opens over 600–645 and closes over 668–710. The instructor opens over 610–655 and closes over 678–720. Return **preview** to 0 to use the sliders again.

| Front / rear position | Expected result |
| --- | --- |
| 0 / 0 | [Both seated](Previews/Canopies_closed.png). No opening at either sill. |
| 1 / 0 | [Pilot open](Previews/Pilot_canopy.png). Rear canopy remains seated. |
| 0 / 1 | Only the instructor canopy opens. |
| 0.5 / 0.5 | Both are at 33°. Pause here and switch seats to check for a position reset. |
| 1 / 1 | [Both raised](Previews/Boarding.png). Each port edge rises around its starboard hinge. |

If a hood spins around its center, preserve its original local pivot and disable mesh merging for the animated nodes. If a clip snaps shut at full opening, disable looping and hold the final key. If the glass disappears, check that the importer kept the acrylic's alpha blending and the opaque frame primitives together. If the clips are missing, check the aircraft GLB version and clear stale asset caches.

The 66° travel, hinge locations and section sizes are visual estimates from photographs. The glass, gasket, frame and handles move together. Each fixed bow has two parallel edges inclined to match its adjoining canopy frame. The red bands on the windscreen and center bow measure about 53 mm and 63 mm across, measured normal to their edges. Each moving hoop is about 49 mm wide and 30 mm deep.

### Markings and depth precision

Replace **both GLBs** when upgrading. Clear the host's cached copies if it reuses filenames. The [opaque livery atlas](Livery/C101_Airframe_Markings.png) includes the surrounding paint and maps directly onto selected skin faces. Preserve the material slots and `TEXCOORD_0`. Keep the printed lacquer opaque with normal depth testing and writing. The old insignia sheet is source artwork. Adding those decals again would draw a second surface.

The Spanish flag is inset into the pilot's right wall. The port stabilizer uses the same lacquer coordinates as its mirrored starboard counterpart. Check the aircraft from both sides while orbiting, then inspect the [instrument panel and proxy settings](Cockpit/README.md#depth-and-visibility) from each seat.

### Tailplane trim

| −2° nose-down trim | +6.5° nose-up trim |
| --- | --- |
| [![Leading edge raised](Previews/Trim_down.png)](Previews/Trim_down.png) | [![Leading edge lowered](Previews/Trim_up.png)](Previews/Trim_up.png) |

Sample `TailplaneTrim` at **2 seconds for neutral**. The two travel limits are asymmetric. If the simulator provides actual stabilizer incidence with a positive leading-edge-up convention, negate that angle to get `trim_deg`. If it reports a signed trim command from −1 to +1 with zero at neutral and positive nose-up, use this mapping.

```python
u = max(-1.0, min(1.0, trim_command))
trim_deg = u * (6.5 if u >= 0 else 2.0)
trim_seconds = 2.0 + trim_deg
elevator_seconds = 1.0 + max(-1.0, min(1.0, pitch_command))
```

Use the simulator's actual trim position when available. The [C-101EB simulation manual, pp. 16 and 46](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf?t=1727212356#page=46) describes the asymmetric range and speed brake compensation. If the simulator models that compensation, pass the resulting position once. The GLB keeps `SpeedBrake` independent. The clip's 8.5 seconds encode angle, with one second per degree. Set the physical trim rate in the host.

Keep `TailplaneTrim` under `Airframe`. Its transverse axis passes through **(4.425, 0.664, 0) m** in glTF world coordinates, about **90 mm forward of the inboard elevator hinge**. Pivot placement, fairing contours and the [trim scale](Previews/Trim_scale.png) are visual estimates. The stabilizers, tip caps, hinge covers and both elevator pivots are children of `TailplaneTrim`. The fairing and scale remain fixed.

**Integration check** — Hold `Elevator` at 1 s and sweep `TailplaneTrim` from 0 to 8.5 s. Both halves should rotate together. Hold trim at either stop and sweep `Elevator` from 0 to 2 s. Only the elevators should move relative to the stabilizer. Applying trim again to the elevator channels would double the motion.

### Ventral speed brake

If the simulator reports **spoiler deployment in percent**, sample `SpeedBrake` at `clamp(percent / 100, 0, 1)` seconds. At 50% the free edge moves down and forward to 22.5°. At 100% the plate reaches [45°](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf?t=1727212356#page=50). If you have only an on/off command, animate the extension value toward its target at the simulator's chosen rate. Use the same input for deployment and retraction.

| Plate at full travel | Actuator inside the bay |
| --- | --- |
| [![Deployed plate and twin openings](Previews/Speed_brake.png)](Previews/Speed_brake.png) | [![Piston and cylinder](Previews/Actuator.png)](Previews/Actuator.png) |

[Stowed](Previews/Stowed.png) · [Front view](Previews/Front.png) · [Approach](Previews/Approach.png)

Keep all three rotation channels together. `SpeedBrake` and `SpeedBrake_Cylinder` are children of `Airframe`. The cylinder pivots from the bay. `SpeedBrake_Piston` is a child of `SpeedBrake` so its pin follows the plate. The front hinge is at **(−0.414, −0.784, 0) m** in glTF world coordinates before engine conversion.

**Integration check** — Set `LandingGear` to 3 s, `Flaps` to 3 s and the three primary controls to 1 s. Sweep `SpeedBrake` from 0 to 1 s and back. Only the plate and linkage should move. Repeat with `LandingGear` at 0 s. The plate should stow flush without moving the gear doors.

### Control surfaces and wheels

The paired control meshes are `Flap.L` and `Flap.R`, `Aileron.L` and `Aileron.R`, and `Elevator.L` and `Elevator.R`. Keep each side's hinge axis. The number, cross and eagle markings move with `Rudder`.

`Wheel_N`, `Wheel_L` and `Wheel_R` are independent children of the struts. Apply wheel spin directly about local −Z in glTF or local +Y in Blender. The nose wheel radius is 0.2286 m and each main wheel radius is 0.3048 m.

### Coordinates

| File space | Forward | Starboard | Up | Ground when extended |
| --- | --- | --- | --- | --- |
| Blender | −X | +Y | +Z | Z = −1.72 m |
| glTF before engine conversion | −X | −Z | +Y | Y = −1.72 m |

The reference origin sits on the centreline 6.45 m aft of the nose tip and 1.72 m above the extended tires' contact plane. Align it with your flight model using an offset. This point was chosen for animation and carries no mass or aerodynamic assumptions. The overall dimensions are 12.25 m long, 10.60 m span and 4.25 m high with the gear down. The main wheel track is 3.176 m and the wheelbase is 4.875 m.

For a starting forward cockpit view in native glTF coordinates, place the eye near **(−2.94, 0.542, 0)** and look toward −X. A slight downward tilt brings the panel into view. The preview labelled Front panel uses a steeper look-down angle.

## Scope and verification

This is a full-detail visual reconstruction. The [mesh report](geometry.json) lists 547,280 triangles, 36 meshes and 152 primitives. Five glTF texture entries use three embedded PNG images. Preserve alpha blending on the canopy and opaque shading on the markings. Benchmark the exterior mesh in the target simulator, especially for formation flight.

The aircraft uses RAE 2822 wing sections. The airframe shape, internal linkages, speed brake openings, retraction timing, instrument layout and small insignia are approximations. The optional [instrument assembly](Cockpit/README.md) replaces the active static panel with 87 moving nodes. The host simulator supplies avionics, input bindings, flight dynamics, speed brake drag and pitching moment, and any collision model.

- Blender reopened the master with automatic script execution disabled. Checks at 91 gear and 91 brake positions found about 26 mm minimum lateral clearance from the main gear and doors. At full travel the plate clears the nominal ground plane by about 0.36 m.
- The tailplane cleared the fin, rudder and fuselage at 35 trim positions with three elevator settings each. The GLB was checked at 851 trim inputs.
- Across 181 positions for each of 24 joints, the largest difference between the exported rotations and the Blender rig was under 0.017°. The speed brake linkage was checked at 1,001 inputs.
- The hoods cleared each other at 4,489 combinations of opening angles. Each was checked at 1° intervals against the fixed bows, windscreen, vent tubes and seats. The exported arch edges were checked for planarity to within 0.01 mm.
- The [Khronos glTF validator](validation.json) reported zero issues. The offline viewer was tested in Chrome with the same GLB. No specific flight simulator was tested.

## Reference material

- The [Spanish Air and Space Force aircraft record](https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Aeronaves/Aeronave/07a4c0f6-9f28-11ee-b1b1-005056bf91c5/?path=%2Fsites%2Finternet.es%2F.content%2Faeronave%2Faeronave_00018.xml&resourceId=07a4c0f6-9f28-11ee-b1b1-005056bf91c5) establishes the overall dimensions and E.25 designation.
- The [AvioDev C-101EB manual, pp. 16–17 and 52](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf?t=1727212356#page=16) provides the dimensioned three-view, control ranges, dihedral and gear arrangement. The drawing's length is rounded to the official 12.25 m.
- The [historical C-101 article](https://aama.es/wp-content/uploads/2026/09/pc19-101-el-casa-c-101.pdf#page=7) and [cockpit photograph](https://commons.wikimedia.org/wiki/File:CASA_C-101_-_Cabina.jpg) informed the cabin and instrument layout.
- The [Torrejón photograph of Águila 1](https://commons.wikimedia.org/wiki/File%3ACASA_C-101EB_Aviojet_%28E.25-23_-_79-23_-_%C3%81guila_1%29_de_la_Patrulla_%C3%81guila_%2815538676055%29.jpg) informed the serial, code and anniversary markings.
- The [official formation view](https://ejercitodelaireydelespacio.defensa.gob.es/EA/Patrulla_Aguila/img/pa05.jpg), [overhead image from Murcia Plaza](https://murciaplaza.com/mar-menor3/la-patrulla-aguila-se-despedira-del-mitico-culopollo-en-el-festival-aire-25-de-san-javier/fotografia/7/), [upper and lower comparison](https://www.europeanairshows.co.uk/aviation-anniversaries/june/casa-c-101-aviojet-first-flight) and [official underside photo](https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/.galleries/images/patrullas/1704963197178.jpg) informed the paint fields and intake shape.

The aircraft textures and geometry were authored for this model. The Blender scene uses the bundled CC0 Studio environment by Greg Zaal of Poly Haven. The GLB contains only aircraft content. Both offline viewers include the three.js MIT license.
