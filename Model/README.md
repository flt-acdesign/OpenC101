# CASA C-101EB Aviojet  |  Patrulla Águila 1

**E.25-23 · 79-23 · 2014 Torrejón scheme**

Visual model for flight simulation · Revision 11 · Blender 5.3.1

[Blender master](CASA_C101EB_Aguila_1.blend) · [Animated GLB](CASA_C101EB_Aguila_1.glb) · [Offline viewer](Inspect_Aircraft.html) · [Simulator integration](#simulator-integration)

[![Águila 1 on approach with the ventral speed brake extended between the main wheels](Previews/Underside.png)](Previews/Underside.png)

[Parked](Previews/Aguila_1.png) · [Gear up](Previews/Clean.png) · [Control check](Previews/Control_check.png) · [Profile](Previews/Profile.png) · [Tandem cabin](Previews/Tandem.png) · [Front panel](Previews/Cockpit.png)

## Inspect the animations

Extract the aircraft ZIP and open **Inspect_Aircraft.html** locally in a WebGL 2 browser. The viewer embeds the supplied GLB and works offline. It opens with gear down, flaps at 30° and the brake extended. Click **Cycle brake**, then **Actuator** to watch the rod slide inside the cylinder. Use **Aircraft** for the full model. Drag to orbit and scroll to zoom.

## In Blender

Open [the editable scene](CASA_C101EB_Aguila_1.blend) in Material Preview or Rendered view. The scene includes the packed textures and studio environment. No external scripts are required.

1. The scene opens at **frame 373** with the speed brake extended. Press **Space** to watch it retract. Scrub **266–420** for both directions or play the complete 420-frame control sweep at 30 fps.
2. For manual control, select **C101_Controls** in the Outliner and open **Object Properties → Custom Properties**. Set **preview** to **0**. Set **speedbrake** to **0** for flush, **0.5** for 22.5° or **1** for 45°. The plate and both actuator parts follow the same input.
3. Adjust **gear** from 0 to 1, **flaps_deg** from 0 to 30 and **roll**, **pitch** and **yaw** from −1 to +1. You can keyframe these values. Set **preview** back to **1** to resume the demonstration.

The brake parts are in **07 | Ventral speed brake**. Cameras 25 and 26 show the plate and actuator. For the stowed view, set **preview**, **gear** and **speedbrake** to 0 and use camera 27.

## Simulator integration

Load [CASA_C101EB_Aguila_1.glb](CASA_C101EB_Aguila_1.glb) for the **six independent clips**. The Blender preview combines all motion on one timeline. A default export of that timeline will lose the independent clip layout.

1. Keep the node hierarchy, local pivots and original node names. Disable autoplay and looping. The GLB starts with gear down, flaps up, speed brake stowed and flight controls centred.
2. Read the actual position of each control from the simulator. Clamp it to the input range below. Evaluate each clip at its own time in **seconds** with full weight. The clips contain absolute local rotations and have disjoint target nodes. If your engine blends poses, mask each clip to its own targets.
3. Hold the last sample at full travel. If the engine expects normalized time, divide the sample time by the clip duration. The simulator determines how fast each control moves.

| GLB clip | Input | Sample time | Duration | Motion |
| --- | --- | --- | --- | --- |
| `SpeedBrake` | Extension b ∈ [0, 1] | b | 1 s | 0 s flush, 0.5 s half open, 1 s fully extended at 45°. |
| `LandingGear` | Extension g ∈ [0, 1] | 3 × g | 3 s | 0 s stowed, 3 s down. Drives the legs, doors and actuators together. |
| `Flaps` | Degrees f ∈ [0, 30] | f ÷ 10 | 3 s | 0 s clean, 1 s takeoff, 3 s landing. Both trailing edges move down. |
| `Ailerons` | Roll r ∈ [−1, 1] | 1 + r | 2 s | 0 s left, **1 s neutral**, 2 s right. Full right raises the right aileron 24° and lowers the left 17°. |
| `Elevator` | Pitch p ∈ [−1, 1] | 1 + p | 2 s | 0 s nose down, **1 s neutral**, 2 s nose up. Travel ±20°. |
| `Rudder` | Yaw y ∈ [−1, 1] | 1 + y | 2 s | 0 s left, **1 s neutral**, 2 s right. Travel ±20°. |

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

This is a full-detail visual reconstruction. The [mesh report](geometry.json) lists 485,367 triangles, 36 meshes and 131 primitives. Five glTF texture entries use three embedded PNG images. Preserve alpha blending on the canopy and alpha masking on the markings. Benchmark the single level of detail in the target simulator, especially for formation flight.

The aircraft uses RAE 2822 wing sections. The airframe shape, internal linkages, speed brake openings, retraction timing, instrument layout and small insignia are approximations. The cockpit has static gauges. The host simulator supplies avionics, input bindings, flight dynamics, speed brake drag and pitching moment, and any collision model.

- Blender reopened the master with automatic script execution disabled. Checks at 91 gear and 91 brake positions found about 26 mm minimum lateral clearance from the main gear and doors. At full travel the plate clears the nominal ground plane by about 0.36 m.
- Across 181 positions for each of 21 joints, the largest difference between the exported rotations and the Blender rig was under 0.017°. The speed brake linkage was checked at 1,001 inputs.
- The [Khronos glTF validator](validation.json) reported zero issues. The offline viewer was tested in Chrome with the same GLB. No specific flight simulator was tested.

## Reference material

- The [Spanish Air and Space Force aircraft record](https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Aeronaves/Aeronave/07a4c0f6-9f28-11ee-b1b1-005056bf91c5/?path=%2Fsites%2Finternet.es%2F.content%2Faeronave%2Faeronave_00018.xml&resourceId=07a4c0f6-9f28-11ee-b1b1-005056bf91c5) establishes the overall dimensions and E.25 designation.
- The [AvioDev C-101EB manual, pp. 16–17 and 52](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf?t=1727212356#page=16) provides the dimensioned three-view, control ranges, dihedral and gear arrangement. The drawing's length is rounded to the official 12.25 m.
- The [historical C-101 article](https://aama.es/wp-content/uploads/2026/09/pc19-101-el-casa-c-101.pdf#page=7) and [cockpit photograph](https://commons.wikimedia.org/wiki/File:CASA_C-101_-_Cabina.jpg) informed the cabin and instrument layout.
- The [Torrejón photograph of Águila 1](https://commons.wikimedia.org/wiki/File%3ACASA_C-101EB_Aviojet_%28E.25-23_-_79-23_-_%C3%81guila_1%29_de_la_Patrulla_%C3%81guila_%2815538676055%29.jpg) informed the serial, code and anniversary markings.
- The [official formation view](https://ejercitodelaireydelespacio.defensa.gob.es/EA/Patrulla_Aguila/img/pa05.jpg), [overhead image from Murcia Plaza](https://murciaplaza.com/mar-menor3/la-patrulla-aguila-se-despedira-del-mitico-culopollo-en-el-festival-aire-25-de-san-javier/fotografia/7/), [upper and lower comparison](https://www.europeanairshows.co.uk/aviation-anniversaries/june/casa-c-101-aviojet-first-flight) and [official underside photo](https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/.galleries/images/patrullas/1704963197178.jpg) informed the paint fields and intake shape.

The aircraft textures and geometry were authored for this model. The Blender scene uses the bundled CC0 Studio environment by Greg Zaal of Poly Haven. The GLB contains only aircraft content. The offline viewer includes the three.js MIT license.
