# C-101EB cockpit and flight instruments

[Open the offline bench](Inspect_Cockpit.html) · [Instrument GLB](C101_Instruments.glb) · [Input map](FlightData.json) · [Three.js adapter](FlightData.mjs) · [Aircraft guide](../README.md)

[![Inside the pilot canopy](../Previews/Canopy.png)](../Previews/Canopy_detail.png)

[Canopy detail](../Previews/Canopy_detail.png) · [Instructor canopy](../Previews/Canopy_instructor.png) · [Instrument panel](../Previews/Cockpit.png) · [Primary instruments](../Previews/Instruments.png)

## Try it locally

Extract the aircraft package, then open **Cockpit/Inspect_Cockpit.html** in a WebGL 2 browser. Choose **Canopy** to look forward or **Frame** to check the metal tube and its fasteners. Choose **Fly demo** for a synthetic rolling climb and descent. Choose **Level**, then **Attitude**, and try a +30° bank and +10° pitch. The horizon should rise to the right and move below the fixed aircraft symbol. **Approach** lowers the gear, lights the three green lamps and selects 30° of flap. Drag to orbit, scroll to zoom, or use **Fit view** to reset the camera.

The bench shows just the optional canopy interior and instrument assembly. **Exterior** detaches it, reports the remaining draw calls and suspends the data feed. Use **Open exterior viewer** for the separate aircraft and its seven control clips. The demo supplies synthetic values and stays offline.

In [Blender](../CASA_C101EB_Aguila_1.blend), select **FlightData** and expand **Object Properties → Custom Properties**. Change or keyframe any input below. The drivers work with automatic Python execution disabled. Set **C101_Controls → cockpit_seat** to 1 for the pilot, 2 for the [instructor](../Previews/Instructor.png), or 0 for the exterior. Cameras 31, 32 and 33 show the pilot, instructor and primary instruments. Select the corresponding camera separately. The exterior demonstration and flight data can be controlled independently.

## Canopy interior

The [forward view at 0:01](https://www.youtube.com/watch?v=YkQ7x_-nwRg&t=1s) shows the vent tube curving onto the sill. The [side view at 0:12](https://www.youtube.com/watch?v=YkQ7x_-nwRg&t=12s) and [sill fittings in the other clip](https://www.youtube.com/watch?v=RXHHEYUmUY4&t=1s) informed the mounts and seals. The interior follows the existing glazing, preserving the exterior livery.

In Blender, expand **11 | Interior canopy** for the three inner bows, two hollow tubes, rails and clamps. Camera 34 shows the pilot view, 35 shows the instructor view, and 36–39 show the mounting details. Use seat 2 for cameras 35 and 38. The pilot tube has 152 openings and the instructor tube has 166. Each opening passes through the wall into the hollow core. The 21.2 mm outside diameter, approximately 17.6 mm pitch and hardware positions are visual estimates. The rear installation follows the front layout.

## Camera switching

Load [the main aircraft](../CASA_C101EB_Aguila_1.glb) first. It includes a static panel at each station. Load **C101_Instruments.glb** on first entering the cockpit. It contains a fixed canopy interior, one detailed panel, controls and side consoles, 40 independent animation clips, 87 moving nodes and one embedded 4096 × 4096 [instrument atlas](C101_Instrument_Faces.png). Keep it as a separate subtree in aircraft space. Keep the kit root and **CanopyStructure** fixed in aircraft coordinates. Apply the seat offset only to **InstrumentPanel**, relative to its original pilot position. The supplied adapter handles this. If updating an earlier integration that translated the whole cockpit, move that translation to the panel node to avoid shifting the frame.

| View | InstrumentPanel offset in metres | PanelProxyFront | PanelProxyRear |
| --- | --- | --- | --- |
| Exterior or traffic aircraft | Omit or detach the whole kit | Visible | Visible |
| Pilot | (0, 0, 0) | Hidden | Visible |
| Instructor | (+1.390, +0.240, 0) | Visible | Hidden |

The offsets use native glTF axes. The nose points along −X, up is +Y and starboard is −Z. For the pilot canopy view, use (−2.999, 0.447, 0) looking toward (−3.688, 0.329, 0) with a 97° horizontal field of view. For a panel inspection, place the pilot camera at (−3.027, 0.407, 0) looking toward (−3.688, 0.112, 0). For the instructor, use (−1.685, 0.631, 0) looking toward (−2.298, 0.358, 0). Try a 45° vertical field of view and 0.005 m near plane. Raise the aim to see the runway.

For simultaneous interior and exterior cameras, use a per-camera visibility mask or change views before each render. Only the active seat needs the detailed assembly. Exterior-only instances can skip loading its 218,042 triangles, 195 primitives, texture and animation buffers. The fixed canopy uses eight of these primitives. For an instruments-only display, hide the CanopyStructure node. Detaching a loaded assembly stops drawing it. To reclaim memory, release its geometry, materials and textures once no other instances share them.

## Connect a simulator

Each **clip name** in [FlightData.json](FlightData.json) is also a Blender custom property and an adapter key. The GLB repeats the unit, range and preview value in each animation's `extras`. For each input, clamp the value to its range, then seek the clip to **(value − min) / (max − min) seconds**. Use full weight, disable autoplay and looping, and hold the final pose at 1 s. Use a separate time cursor per clip. Keep tracks restricted to their listed nodes and preserve child transforms. Preserve LINEAR quaternion interpolation and STEP drum changes when importing. Retain the intermediate rotations on the clock and altimeter.

For example, level bank and pitch each sample at 0.5 s. A +30° bank samples at 0.58333 s, +10° pitch at 0.55556 s. At 8,420 ft use 0.1684 s. The primary and standby balls rotate about their own axes. Both heading cards inherit magnetic heading. Supply the selected course, bug and radio bearings as **absolute magnetic angles**. The course bar moves inside its rotating parent.

Use indicated values from your simulator. The pressure window and indicated altitude are independent, as are Mach and IAS. The host supplies corrections, radio tuning, valid navigation data and warning logic. Send switches as 0 or 1. Use hundredths for Mach and MHz, tenths for N1 and N2, and whole display units for the remaining drums. The adapter wraps cyclic inputs outside their ranges and retains previous values for absent or non-finite fields. Send a full state on entry to replace the demonstration pose.

### Three.js example

Serve the extracted model folder over HTTP. The example uses a project configured for the `three` and `three/addons/` imports. Pass the same THREE instance to the adapter as the loader. The aircraft root may move freely in the world.

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { bindCockpit } from './Cockpit/FlightData.mjs';

const loader = new GLTFLoader();
const aircraft = await loader.loadAsync('./CASA_C101EB_Aguila_1.glb');
scene.add(aircraft.scene); // Your THREE.Scene
let live, loading, desiredView = 'exterior';

async function cameraChanged(view) {
  desiredView = view;
  if (view === 'exterior') {
    live?.setView(view);
    return;
  }
  loading ??= loader.loadAsync('./Cockpit/C101_Instruments.glb');
  const kit = await loading;
  live ??= bindCockpit(THREE, aircraft.scene, kit);
  live.setView(desiredView);
}

await cameraChanged('front'); // Also accepts 'rear' and 'exterior'
function onFlightData(data) {
  live?.update(data);
}
onFlightData({
  BankDeg: 30, PitchDeg: 10, AltitudeFt: 8420, BaroHPa: 1013,
  HeadingDeg: 330, CourseDeg: 350, IASkt: 186, VSI: 1300,
  MasterCaution: false, Gear: 0, FlapDeg: 0, SpeedBrake: 0
});
```

Call `onFlightData` with the latest readings before rendering. The adapter manages the proxies and pauses its mixer in exterior view. Call `live.detach()` before discarding the binding. Use a separate mixer for [aircraft motion](../README.md#simulator-integration). Feed the same measured gear extension, flap angle, brake extension and trim position to both mixers using their respective time scales.

## Input reference

The table gives visual display limits and sign conventions. Each input controls all listed parts together.

| Clip and property | Indication | Range | Unit | Moving nodes |
| --- | --- | ---: | --- | --- |
| `BankDeg` | Bank right | -180 … 180 | deg | `ADIRoll`, `StandbyRoll` |
| `PitchDeg` | Pitch up | -90 … 90 | deg | `ADISphere`, `StandbySphere` |
| `Slip` | Slip ball right | -1 … 1 | ratio | `SlipBall` |
| `IASkt` | Indicated airspeed | 0 … 500 | kt | `IASNeedle`, `StandbyAirspeed` |
| `Mach` | Mach number | 0 … 1.2 | Mach | `MachDigit0`, `MachDigit1`, `MachDigit2` |
| `AltitudeFt` | Pressure altitude | 0 … 50000 | ft | `AltDigit0`, `AltDigit1`, `AltDigit2`, `AltDigit3`, `AltDigit4`, `AltHundreds`, `StandbyAltFine`, `StandbyAltCoarse` |
| `VSI` | Vertical speed | -6000 … 6000 | ft/min | `VerticalSpeed` |
| `HeadingDeg` | Magnetic heading | 0 … 360 | deg | `HSICard`, `RMICard` |
| `CourseDeg` | Selected course | 0 … 360 | deg | `CourseArrow`, `CourseDigit0`, `CourseDigit1`, `CourseDigit2` |
| `Bearing1` | Bearing 1 | 0 … 360 | deg | `RMIBearing1` |
| `Bearing2` | Bearing 2 | 0 … 360 | deg | `RMIBearing2` |
| `CDI` | Course deviation right | -1 … 1 | ratio | `CourseBar` |
| `Glideslope` | Glideslope up | -1 … 1 | ratio | `GlidePointer` |
| `FDpitch` | Pitch command up | -1 … 1 | ratio | `ADIcommandPitch` |
| `FDroll` | Roll command right | -1 … 1 | ratio | `ADIcommandRoll` |
| `AoA` | Angle of attack | 0 … 40 | deg | `Alpha` |
| `LoadG` | Load factor | -5 … 10 | g | `GmeterPointer` |
| `N1` | Fan N1 | 0 … 110 | % | `N1Pointer`, `N1Digit0`, `N1Digit1`, `N1Digit2` |
| `N2` | Core N2 | 0 … 110 | % | `N2Pointer`, `N2Digit0`, `N2Digit1`, `N2Digit2` |
| `ITT` | Turbine temperature | 0 … 1000 | °C | `ITTPointer`, `ITTDigit0`, `ITTDigit1`, `ITTDigit2` |
| `OilPSI` | Oil pressure | 0 … 100 | psi | `OilPPointer` |
| `OilTemp` | Oil temperature | -50 … 150 | °C | `OilTPointer` |
| `FuelFlow` | Fuel flow | 0 … 2000 | lb/h | `FlowPointer`, `FlowDigit0`, `FlowDigit1`, `FlowDigit2`, `FlowDigit3` |
| `FuelLb` | Fuel remaining | 0 … 5000 | lb | `FuelPointer`, `FuelDigit0`, `FuelDigit1`, `FuelDigit2`, `FuelDigit3` |
| `HydPSI` | Hydraulic pressure | 0 … 4500 | psi | `HydPointer` |
| `TimeSec` | Clock, seconds since 12 | 0 … 43200 | s | `ClockHour`, `ClockMinute`, `ClockSecond` |
| `TrimDeg` | Tailplane trim | -2 … 6.5 | deg | `TrimIndex` |
| `Gear` | Gear extension | 0 … 1 | ratio | `DownLamp1`, `DownLamp0`, `DownLamp2`, `GearLever` |
| `FlapDeg` | Flap angle | 0 … 30 | deg | `FlapIndex` |
| `SpeedBrake` | Speed brake | 0 … 1 | ratio | `BrakeIndex` |
| `MasterCaution` | Master caution | 0 … 1 | bool | `CautionLamp` |
| `MasterWarning` | Master warning | 0 … 1 | bool | `WarningLamp` |
| `FireLight` | Fire annunciator | 0 … 1 | bool | `FireLamp` |
| `DistanceNM` | DME distance | 0 … 999 | NM | `DMEDigit0`, `DMEDigit1`, `DMEDigit2` |
| `HeadingBug` | Selected heading | 0 … 360 | deg | `HeadingSelector` |
| `BaroHPa` | Altimeter setting | 950 … 1050 | hPa | `BaroDigit0`, `BaroDigit1`, `BaroDigit2`, `BaroDigit3` |
| `RadioMHz` | Radio frequency | 118 … 399.99 | MHz | `RadioMHzDigit0`, `RadioMHzDigit1`, `RadioMHzDigit2`, `RadioMHzDigit3`, `RadioMHzDigit4` |
| `Throttle` | Throttle forward | 0 … 1 | ratio | `PowerLever` |
| `StickX` | Roll input right | -1 … 1 | ratio | `StickBank` |
| `StickY` | Pitch input aft | -1 … 1 | ratio | `StickPitch` |

## References and checks

The [forward panel at 0:04](https://www.youtube.com/watch?v=RXHHEYUmUY4&t=4s) and [lower controls at 0:07](https://www.youtube.com/watch?v=RXHHEYUmUY4&t=7s) guided the layout, glare shield, striped handle and instrument clusters. The [runway view](https://www.youtube.com/watch?v=YkQ7x_-nwRg&t=1s) and [banked turn](https://www.youtube.com/watch?v=YkQ7x_-nwRg&t=12s) guided viewing angles and attitude presentation. The [C-101EB simulator manual](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf?t=1727212356#page=70) supplied additional instrument references. Geometry, legends and dial artwork were created for this model.

The two stations share a representative panel. Dimensions, scale curves, limits and secondary switch positions are approximations. The named inputs animate the displays and controls. Other buttons, sight glass and labels are visual details. Use the simulator's avionics and system logic for operation.

The canopy tubes and bows were checked for closed edges and clearance from the glazing. The [glTF report](validation.json) records zero issues. The 87 animated local transforms were compared against Blender at 115 states each. The checks included carry at 10,000 ft, independent pitch and bank, heading wrap and both seat offsets. The browser test covered all 40 input controls, demo playback, and zero detailed-panel draws in exterior mode. Integration with a particular simulator still needs testing.
