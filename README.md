# OpenC101

AI-generated models and engineering studies of the **CASA C-101 Aviojet**. The flight simulator model depicts **Patrulla Águila 1** in its 2014 Torrejón scheme. The separate wing study uses RAE 2822 sections.

[![Patrulla Águila 1 with landing gear extended](Model/Previews/Aguila_1.png)](Model/README.md)

## Downloads

| Package | Contents |
| --- | --- |
| [Aircraft ZIP](Downloads/CASA_C101EB_Aguila_1.zip?raw=1) | Blender 5.3.1 master, GLB with six animations, offline viewer, textures, renders and simulator guide |
| [Wing ZIP](Downloads/C101_RAE2822_Wing.zip?raw=1) | JFEM-Boxer project, Nastran deck, full-span SolidCraft models, STEP, offline inspector, views and verification |

Download and extract the wing package before opening **Inspect_Wing.html** in a WebGL 2 browser. The inspector works offline. You can isolate layers, cut a section, mirror the half-wing and look up element IDs. [SHA-256 checksums](SHA256SUMS) cover both packages and their source files.

## Aircraft

The [Blender scene](Model/CASA_C101EB_Aguila_1.blend) opens on the **ventral speed brake** between the main wheels. Press **Space** to watch the plate fold into the fuselage. This revision also updates the nose, canopy, intake splitters, RAE 2822 wings and root fairings, rear fuselage, exhaust and rudder.

The [simulator GLB](Model/CASA_C101EB_Aguila_1.glb) has six independent clips for the speed brake, landing gear, flaps, ailerons, elevator and rudder. The [integration guide](Model/README.md#simulator-integration) gives the input ranges, time mappings and hinge hierarchy.

Extract the aircraft ZIP and open **Inspect_Aircraft.html** in a WebGL 2 browser to test all six controls offline. Choose **Actuator** and **Cycle brake** to inspect the linkage.

| Clean configuration | Speed brake extended |
| --- | --- |
| [![Aircraft in flight configuration](Model/Previews/Clean.png)](Model/Previews/Clean.png) | [![Ventral speed brake between the main wheels](Model/Previews/Speed_brake.png)](Model/Previews/Speed_brake.png) |

[Tandem cockpit](Model/Previews/Tandem.png) · [Approach](Model/Previews/Approach.png) · [All renders](Model/Previews/) · [Textures](Model/Textures/) · [Earlier modelling studies](Model/Studies/) · [GLB validation](Model/validation.json)

## RAE 2822 wing

[![Cutaway of the right wing showing the three spars, ribs, flap and aileron](Wing/SolidCraft/Views/Right_wing.png)](Wing/README.md)

The [Boxer study](Wing/Boxer/C101_RAE2822.wingfem.json) represents the right half-wing with 5,445 nodes and 8,112 shell and bar elements. The [direct CAD export](Wing/SolidCraft/C101_RAE2822.sc) mirrors it across the centreline. The [detailed CAD study](Wing/SolidCraft/C101_RAE2822_Detail.sc) adds fixed trailing panels, reinforced rib openings and hinge hardware. These additions are absent from the mesh and the [526-member STEP file](Wing/SolidCraft/C101_RAE2822_Members.step).

| Mesh inspector | Exploded hinge |
| --- | --- |
| [![Finite-element inspection](Wing/Previews/Viewer/first.png)](Wing/Previews/Viewer/) | [![Flap hinge, pin, washers and sleeve](Wing/SolidCraft/Views/Exploded_pin.png)](Wing/SolidCraft/Views/Exploded_pin.png) |

[Wing guide and assumptions](Wing/README.md) · [Component index](Wing/SolidCraft/Parts.csv) · [CAD views](Wing/SolidCraft/Views/) · [Verification](Wing/SolidCraft/Verification.json)

## Scope and credits

The aircraft is a visual reconstruction. The wing is a separate engineering study with RAE 2822 sections and estimated structural details. Its fit to the simulator aircraft and landing gear has not been verified. No aerodynamic model, structural solution or airworthiness assessment is included.

The [aircraft guide](Model/README.md#reference-material) and [wing guide](Wing/README.md#geometry-and-construction) credit the drawings, photographs and airfoil data. The Blender scene packs the CC0 Studio environment by Greg Zaal of Poly Haven. Both offline viewers include the three.js MIT notice. See the [repository license](LICENSE).
