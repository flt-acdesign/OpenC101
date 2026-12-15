# CASA C-101EB wing with RAE 2822 sections

Open **[C101_RAE2822_Detail.sc](SolidCraft/C101_RAE2822_Detail.sc)** in SolidCraft for the complete CAD study. The right side opens in cutaway. On the left you can inspect the continuous planform. Blue panels are fixed skins, teal plates are ribs, red panels are flaps and gold panels are ailerons. These are inspection colours.

[Inspect the actual Boxer mesh in a browser](Inspect_Wing.html) · [Assembly](SolidCraft/Views/Assembly.png) · [Right wing](SolidCraft/Views/Right_wing.png) · [Rib](SolidCraft/Views/Rib.png) · [Flap hinge](SolidCraft/Views/Flap_pin.png) ? [Exploded pin detail](SolidCraft/Views/Exploded_pin.png)

## Choose a model

| File | Contents |
| --- | --- |
| [Boxer study](Boxer/C101_RAE2822.wingfem.json) | Editable right half-wing with both airfoil stations embedded. Use **Project → Open** and **Create FEM**. |
| [Boxer input](Boxer/C101_RAE2822.toml) and [BDF](Boxer/C101_RAE2822.bdf) | Equivalent generator input and the resulting SOL 103 deck in metres, newtons and kilograms. |
| [Direct SolidCraft model](SolidCraft/C101_RAE2822.sc) | Full mirrored Boxer export. 540 bodies, 962 fixed profile sketches, 1,502 features. |
| [Detailed SolidCraft model](SolidCraft/C101_RAE2822_Detail.sc) | 741 bodies, 1,145 fixed profile sketches, 2,102 features. Adds CAD details described below. |
| [Member STEP](SolidCraft/C101_RAE2822_Members.step) | AP242 static geometry from the direct export, including all 526 members and actuator symbols. Omits overlapping reference bodies and the CAD additions. |
| [Parts index](SolidCraft/Parts.csv) and [hinge stations](SolidCraft/Hinge_stations.csv) | Search by SolidCraft name, folder, property ID where supplied, parent, change type or initial visibility. Bounds refer to the detailed model. Hinge directions are local plate normals. |

The browser inspection file works offline with WebGL 2. Select an element for its Boxer ID and nodes, use **Section** to inspect a station or enable **Mirror across centreline**. The reflected mesh is for viewing. The viewer omits rigid links, constraint equations and actuator constraints. It represents the source FE model and excludes the CAD additions.

On this workstation use the current JFEM-Boxer source. If the installed Julia system image lacks the internal spar feature, run the launcher below from the JFEM repository.

```powershell
.\APPS\JFEM-Boxer\Windows\JFEM-Boxer.cmd --no-sysimage
```

## Inspecting the CAD

SolidCraft uses millimetres. X increases aft, Y towards the right wing and Z upwards. The centreline 40% chord datum is (6422, 0, 1115) mm. Surface deflections are zero. The controls have separate structures and attachment geometry. There is no motion study or animation in these files.

- Both native files contain **14 overlapping reference volumes** in folders 01 and 02. Keep these hidden when viewing members. To see the clean section envelope, hide the other groups and show 01 and 02 alone. Summing these bodies with the structure gives a false mass.
- The direct model opens with 49 right upper skins and T-stringers hidden. In the detailed model, the upper control skins and cove lips at right bays 3–5 are also hidden. Show the structural folders to restore the complete assembly. Named views move the camera. They do not change visibility.
- Folders 03–09 contain the main box and nose members. Folders 10–14 contain the controls, hinge lugs and actuator symbols. Folders 15–21 contain the extra fixed panels, rib details and hinge hardware. SolidCraft stores the profile curves fixed to their imported coordinates. Edit the Boxer study for global changes. For local CAD edits, release the relevant sketch constraints first.
- The optional [view scripts](SolidCraft/Views/) use the SolidCraft CLI. From the SolidCraft folder, this example creates a separate copy showing the frame. The same command works with Cutaway, Closed, Profile, Rib or Flap_pin in place of Frame. Use a fresh output filename for each copy. The separate Exploded_pin script also moves six parts for illustration. Use its result for inspection only.

```powershell
solidcraft-cli run Views/Frame.json --in C101_RAE2822_Detail.sc --save Frame.sc --quiet
```

## Geometry and construction

The [dimensioned general arrangement, Fig. 8](https://aama.es/wp-content/uploads/2026/09/pc19-101-el-casa-c-101.pdf#page=9) and [wing construction description](https://aama.es/wp-content/uploads/2026/09/pc19-101-el-casa-c-101.pdf#page=13) informed the nominal trapezoid, spar positions and control layout. This is a new reconstruction. It uses the requested [UIUC RAE 2822 coordinate file](https://m-selig.web.engr.illinois.edu/ads/coord/rae2822.dat) at root and tip in place of the historical section. A [local coordinate copy](Reference/rae2822.dat) is included.

| Quantity | Model value |
| --- | --- |
| Span, reference area and taper | 10.600 m, 20.0128 m², 0.600 |
| Centreline and tip chords | 2.360 m and 1.416 m |
| Section | RAE 2822, 65 points per side, sampled thickness 12.1107% |
| Angles | 5° dihedral, 1° incidence throughout, zero twist, zero sweep along 40% chord |
| Spar axes | 10%, 40% and 67% chord |
| Box and nose | 17 rib stations per half including the common centreline and tip, 16 bays |
| Stringers | 17 T-sections on each main skin per half, 68 in the full model |
| Flap | 1.050–3.150 m from centreline, nose at 70% chord, hinge reference at 74% |
| Aileron | 3.200–5.000 m from centreline, nose at 72% chord, hinge reference at 80% |
| Each control | Six bays, seven ribs, two webs, three lug pairs and a central actuator representation |

The direct export retains Boxer's 33 main ribs, 33 nose ribs, 96 spar web panels, 12 cap rails, 68 T-stringers, 128 fixed skin panels, 28 control ribs, 48 control web panels, 48 control skin panels, 24 hinge lugs and eight actuator pieces. The rib planes run in the flight direction on the main wing. The centreline rib is shared. Some sections extend slightly beyond the nominal span due to their physical thickness and local orientation.

Materials, rib pitch, section sizes, fittings and supports are engineering assumptions. The Boxer study uses AL2024 at 2,780 kg/m³, 1.5 mm main skins and ribs, 2 mm spar webs, 18 mm square caps and 18 × 20 mm T-sections with 1.5 mm walls. Actuators are symbolic. The RAE 2822 replacement changes available depth. Production root blends, tip contours, wheel wells, landing-gear clearances, systems and fuel are outside the model. The earlier simulator mesh is unchanged.

## What differs in the detailed edition

The Boxer shell model terminates at the rear spar outside the movable structures. The detailed copy fills the fixed trailing regions and adds control cove panels. It contains **201 additional bodies** and changes **48** of the original members. These are illustrative CAD features, excluded from the BDF and STEP.

- 48 cove lips, 20 fixed aft panels, 10 edge closures and 15 aft ribs follow the replacement profile. The nominal control gap at the cove is 2.8 mm along the chord.
- 24 openings with doubler rings and return flanges occupy 12 selected rib webs aft of the 40% spar. The forward cell remains unperforated.
- Twelve hinge stations have offset plate pairs, circular bosses, bores, bronze sleeves, steel pins, thrust washers and hexagonal retainers. The control attachment ribs are 3 mm thick. Pin hardware represents the neutral position. Threads, tolerances, actuation travel and moving clearances have not been qualified.

## Verification and limits

Both study formats reproduced matching FE connectivity, property assignments and CAD plans. The root restraint fixes the translations of 46 grids. The half-model has 5,445 grids, 6,080 quadrilaterals, 112 triangles and 1,920 bars. All eight [Boxer checks](Boxer/C101_RAE2822_checks.json) passed. There were no warnings in the tested shell groups. The proportion test excludes hinge fittings and thin stiffener sections.

The SolidCraft transfer retained the Boxer section loops and native extrusion or loft features. Redundant intermediate sections on straight members were reduced within 0.0001 mm per axis. The loft solids use native end caps. See the [reopen checks](SolidCraft/Verification.json) for closed-body counts, sketch status, coordinate and drilling checks and STEP comparison.

These are structural study models. Members may overlap where FE idealisations meet. Use the Boxer material and section data for structural mass. No FE solution, interference certification, aerodynamic analysis or flight qualification has been performed.
