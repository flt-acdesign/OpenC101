# OpenC101

AI-generated models and engineering studies of the **CASA C-101 Aviojet**. The flight simulator model depicts **Patrulla Águila 1** in its 2014 Torrejón scheme. The separate wing study uses RAE 2822 sections.

[![Patrulla Águila 1 with landing gear extended](Model/Previews/Aguila_1.png)](Model/README.md)

## Downloads

| Package | Contents |
| --- | --- |
| [Aircraft ZIP](Downloads/CASA_C101EB_Aguila_1.zip?raw=1) | Blender 5.3.1 master, exterior GLB with nine animations, cockpit GLB with 40 flight inputs, offline viewers, textures, renders and simulator guide |
| [Wing ZIP](Downloads/C101_RAE2822_Wing.zip?raw=1) | JFEM-Boxer project, Nastran deck, full-span SolidCraft models, STEP, offline inspector, views and verification |

Download and extract the wing package before opening **Inspect_Wing.html** in a WebGL 2 browser. The inspector works offline. You can isolate layers, cut a section, mirror the half-wing and look up element IDs. [SHA-256 checksums](SHA256SUMS) cover both packages and their source files.

## Flight simulator setup

- **Opening the canopies** — Bind `CanopyFront` and `CanopyRear` in the aircraft GLB. Use 0 for closed and 1 for fully open. The [canopy guide](Model/README.md#opening-the-canopies) covers position feeds, switches, Blender keyframes and testing. A [Three.js helper](Model/Canopies.mjs) is included in the ZIP.
- **External cameras and traffic** can use just the [aircraft GLB](Model/CASA_C101EB_Aguila_1.glb). Leave both simple panels visible and skip the detailed cockpit. The [camera switching table](Model/Cockpit/README.md#camera-switching) covers pilot, instructor and exterior views.
- **Cockpit cameras** add the [interior GLB](Model/Cockpit/C101_Instruments.glb) on demand. Follow the [simulator quick start](Model/Cockpit/README.md#simulator-quick-start) to connect the [40 instrument inputs](Model/Cockpit/README.md#input-reference). The [Three.js example](Model/Cockpit/README.md#threejs-example) includes a complete test packet and camera callbacks.

## Aircraft

[![Both canopies raised](Model/Previews/Boarding.png)](Model/README.md#opening-the-canopies)

[Canopy controls](Model/README.md#opening-the-canopies) · [Pilot canopy only](Model/Previews/Pilot_canopy.png) · [Both closed](Model/Previews/Canopies_closed.png) · [Livery and depth settings](Model/README.md#markings-and-depth-precision)

The [Blender scene](Model/CASA_C101EB_Aguila_1.blend) opens with both canopies raised. Use **C101_Controls → canopy_front** and **canopy_rear** from 0 to 1. Select **FlightData** and adjust **BankDeg** or **PitchDeg** under Custom Properties to move the attitude indicators. The [instrument assembly](Model/Cockpit/C101_Instruments.glb) is a separate load for the active cockpit camera. The inner frames and their sill rails stay fixed when switching seats. Exterior views keep the two static panels.

[![Pilot station and canopy](Model/Previews/Canopy.png)](Model/Cockpit/README.md)

[Perforated canopy tube and fittings](Model/Previews/Canopy_detail.png) · [Instructor station](Model/Previews/Canopy_instructor.png) · [Instrument panel](Model/Previews/Cockpit.png)

Open **Cockpit/Inspect_Cockpit.html** from the extracted aircraft ZIP and choose **Fly demo**. The [cockpit guide](Model/Cockpit/README.md) covers the 40 inputs, seat switching, [machine-readable mapping](Model/Cockpit/FlightData.json) and [Three.js adapter](Model/Cockpit/FlightData.mjs).

The [simulator GLB](Model/CASA_C101EB_Aguila_1.glb) has nine independent clips for the front and rear canopies, tailplane trim, elevator, ailerons, rudder, flaps, landing gear and the ventral speed brake. The [integration guide](Model/README.md#simulator-integration) gives the input ranges, time mappings and hinge hierarchy.

Extract the aircraft ZIP and open **Inspect_Aircraft.html** in a WebGL 2 browser. Choose **Open both** or adjust either canopy slider. Choose **Sweep trim** to inspect the [tailplane](Model/README.md#tailplane-trim) or **Cycle brake** to see the [speed brake](Model/README.md#ventral-speed-brake). All nine controls work offline.

| Tailplane trim | Speed brake extended |
| --- | --- |
| [![Tailplane fairing and scale](Model/Previews/Trim_fairing.png)](Model/Previews/Trim_fairing.png) | [![Ventral speed brake between the main wheels](Model/Previews/Speed_brake.png)](Model/Previews/Speed_brake.png) |

[Clean configuration](Model/Previews/Clean.png) · [Tandem cockpit](Model/Previews/Tandem.png) · [Approach](Model/Previews/Approach.png) · [All renders](Model/Previews/) · [Textures](Model/Textures/) · [Earlier modelling studies](Model/Studies/) · [GLB validation](Model/validation.json)

## RAE 2822 wing

[![Cutaway of the right wing showing the three spars, ribs, flap and aileron](Wing/SolidCraft/Views/Right_wing.png)](Wing/README.md)

The [Boxer study](Wing/Boxer/C101_RAE2822.wingfem.json) represents the right half-wing with 5,445 nodes and 8,112 shell and bar elements. The [direct CAD export](Wing/SolidCraft/C101_RAE2822.sc) mirrors it across the centreline. The [detailed CAD study](Wing/SolidCraft/C101_RAE2822_Detail.sc) adds fixed trailing panels, reinforced rib openings and hinge hardware. These additions are absent from the mesh and the [526-member STEP file](Wing/SolidCraft/C101_RAE2822_Members.step).

| Mesh inspector | Exploded hinge |
| --- | --- |
| [![Finite-element inspection](Wing/Previews/Viewer/first.png)](Wing/Previews/Viewer/) | [![Flap hinge, pin, washers and sleeve](Wing/SolidCraft/Views/Exploded_pin.png)](Wing/SolidCraft/Views/Exploded_pin.png) |

[Wing guide and assumptions](Wing/README.md) · [Component index](Wing/SolidCraft/Parts.csv) · [CAD views](Wing/SolidCraft/Views/) · [Verification](Wing/SolidCraft/Verification.json)

## Scope and credits

The aircraft is a visual reconstruction. The wing is a separate engineering study with RAE 2822 sections and estimated structural details. Its fit to the simulator aircraft and landing gear has not been verified. No aerodynamic model, structural solution or airworthiness assessment is included.

The [aircraft guide](Model/README.md#reference-material) and [wing guide](Wing/README.md#geometry-and-construction) credit the drawings, photographs and airfoil data. The Blender scene packs the CC0 Studio environment by Greg Zaal of Poly Haven. All offline viewers include the three.js MIT notice. See the [repository license](LICENSE).
