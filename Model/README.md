# CASA C-101EB Aviojet  |  Patrulla Águila 1

**E.25-23 · 79-23 · 2014 Torrejón scheme**  
Visual model for flight simulation. Built in Blender 5.3.1, 15 December 2026.

[Parked](Previews/Aguila_1.png) · [Gear up](Previews/Clean.png) · [Underside](Previews/Underside.png) · [Controls in motion](Previews/Control_check.png) · [Profile](Previews/Profile.png) · [Tandem cabin](Previews/Tandem.png) · [Front panel](Previews/Cockpit.png)

## In Blender

Open [the editable model](CASA_C101EB_Aguila_1.blend) and use Material Preview or Rendered view. The textures are packed. Select **C101_Controls** in the Outliner and expand **Object Properties → Custom Properties**.

- Set **preview** to **1** and press Space to play a 14-second control sweep. The parked aircraft stays in place. The wheels retract, each control moves through its range, then the gear and flaps extend.
- Set **preview** to **0** for manual control. Use **gear** from 0 to 1, **flaps_deg** from 0 to 30 and **roll**, **pitch** and **yaw** from −1 to +1. The sliders can be keyframed. No external Python scripts are needed to open or operate the file.
- The master retains individually editable airframe sections, glazing, flight surfaces, cockpit meshes, markings, landing gear, lights and a studio camera. The GLB combines fixed mesh sections and keeps the motion pivots separate. Use the supplied GLB for the five clips. Blender's default export of the preview action does not reconstruct these clips.

## Simulator integration

Load [the binary glTF 2.0 asset](CASA_C101EB_Aguila_1.glb). The model is a single, full-detail level with **54,188 triangles**, 28 meshes, 45 mesh primitives and three embedded PNG maps. The gear uses vertex colours. Honour `COLOR_0`, alpha blending for the glazing and alpha masking for the markings. Keep the node hierarchy and local pivots. Static geometry can be indexed and batched independently of the movable nodes.

**Sample each rotation clip independently and clamp at both ends.** Disable looping and automatic playback. The five clips affect distinct nodes and can be evaluated simultaneously at full weight. Sample time in seconds is an input scale. Set animation rates in your own simulation. The initial pose has gear down, flaps up and all other controls centred.

| GLB clip | Input | Sample time in seconds | Motion |
| --- | --- | --- | --- |
| `LandingGear` | Extension g ∈ [0, 1] | 3 × g | 0 s stowed, 3 s down. Reverse to retract. Drives the doors, nose leg, paired mains and actuators together. |
| `Flaps` | Degrees f ∈ [0, 30] | f ÷ 10 | 0 s clean, 1 s takeoff, 3 s landing. Both trailing edges move down. |
| `Ailerons` | Roll r ∈ [−1, 1] | 1 + r | 0 s left, **1 s neutral**, 2 s right. Full right raises the right aileron 24° and lowers the left 17°. |
| `Elevator` | Pitch p ∈ [−1, 1] | 1 + p | 0 s nose down, **1 s neutral**, 2 s nose up. Travel ±20°. |
| `Rudder` | Yaw y ∈ [−1, 1] | 1 + y | 0 s left, **1 s neutral**, 2 s right. Travel ±20°. |

The animation channels contain absolute local rotations. If your engine uses clip blending, retain each clip's own target mask. The control meshes are `Flap.L/R`, `Aileron.L/R`, `Elevator.L/R` and `Rudder`. The two sides of each pair have their own hinge axes. The fin number and cross follow the rudder.

`Wheel_N`, `Wheel_L` and `Wheel_R` are independent children of the struts. Apply wheel spin directly about local −Z in glTF or local +Y in Blender. Wheel spin is left to the simulator. The nose wheel radius is 0.2286 m and each main wheel radius is 0.3048 m.

### Coordinates

| File space | Forward | Starboard | Up | Ground when extended |
| --- | --- | --- | --- | --- |
| Blender | −X | +Y | +Z | Z = −1.72 m |
| glTF before engine conversion | −X | −Z | +Y | Y = −1.72 m |

The reference origin sits on the centreline 6.45 m aft of the nose tip and 1.72 m above the extended tires' contact plane. Align it with your flight model using an offset. This point was chosen for animation and carries no mass or aerodynamic assumptions. The overall dimensions are 12.25 m long, 10.60 m span and 4.25 m high with the gear down. The main wheel track is 3.176 m and the wheelbase is 4.875 m.

For a starting forward cockpit view in native glTF coordinates, place the eye near **(−2.94, 0.542, 0)** and look toward −X. A slight downward tilt brings the panel into view. The preview labelled Front panel uses a steeper look-down angle.

## Scope and verification

The aircraft is a visual reconstruction from drawings and photographs. Airfoil sections, internal gear linkages, retraction timing, instrument layouts and small insignia are approximations. The visible cockpit includes seats, harnesses, panels, consoles, controls and static gauge faces. It has no functional avionics, aerodynamic model, collision proxy or simulator-specific code.

The Blender master was reopened with script execution disabled. The rig was checked at 1,024 joint samples and its control surfaces were checked through 41 combined poses. The GLB was imported into a fresh scene for the preview renders. The [Khronos validation report](validation.json) records zero issues. Target-engine appearance and frame rate depend on the simulator and were not tested.

## Reference material

- The [Spanish Air and Space Force aircraft record](https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Aeronaves/Aeronave/07a4c0f6-9f28-11ee-b1b1-005056bf91c5/?path=%2Fsites%2Finternet.es%2F.content%2Faeronave%2Faeronave_00018.xml&resourceId=07a4c0f6-9f28-11ee-b1b1-005056bf91c5) establishes the overall dimensions and E.25 designation.
- The [AvioDev C-101EB manual, pp. 16–17 and 52](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf?t=1727212356#page=16) provides the dimensioned three-view, control ranges, dihedral and gear arrangement. The drawing's length is rounded to the official 12.25 m.
- The [historical C-101 article](https://aama.es/wp-content/uploads/2026/09/pc19-101-el-casa-c-101.pdf#page=7) and [cockpit photograph](https://commons.wikimedia.org/wiki/File:CASA_C-101_-_Cabina.jpg) informed the cabin and instrument layout.
- The [Torrejón photograph of Águila 1](https://commons.wikimedia.org/wiki/File%3ACASA_C-101EB_Aviojet_%28E.25-23_-_79-23_-_%C3%81guila_1%29_de_la_Patrulla_%C3%81guila_%2815538676055%29.jpg) informed the serial, code and anniversary markings.
- The [official formation view](https://ejercitodelaireydelespacio.defensa.gob.es/EA/Patrulla_Aguila/img/pa05.jpg), [overhead image from Murcia Plaza](https://murciaplaza.com/mar-menor3/la-patrulla-aguila-se-despedira-del-mitico-culopollo-en-el-festival-aire-25-de-san-javier/fotografia/7/), [upper and lower comparison](https://www.europeanairshows.co.uk/aviation-anniversaries/june/casa-c-101-aviojet-first-flight) and [official underside photo](https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/.galleries/images/patrullas/1704963197178.jpg) informed the paint fields and intake shape.

The aircraft textures and geometry were authored for this model. The Blender scene uses the bundled CC0 Studio environment by Greg Zaal of Poly Haven. The GLB contains only aircraft content.

