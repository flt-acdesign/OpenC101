# C-101EB cockpit and flight instruments

[Simulator quick start](#simulator-quick-start) · [Camera switching](#camera-switching) · [Input reference](#input-reference) · [Verify the connection](#verify-the-connection)

[Open the offline bench](Inspect_Cockpit.html) · [Instrument GLB](C101_Instruments.glb) · [Input map](FlightData.json) · [Three.js adapter](FlightData.mjs) · [Aircraft guide](../README.md)

[![Inside the pilot canopy](../Previews/Canopy.png)](../Previews/Canopy_detail.png)

[Canopy detail](../Previews/Canopy_detail.png) · [Instructor canopy](../Previews/Canopy_instructor.png) · [Instrument panel](../Previews/Cockpit.png) · [Primary instruments](../Previews/Instruments.png)

## Simulator quick start

1. **Load the [aircraft GLB](../CASA_C101EB_Aguila_1.glb) once.** For chase cameras, flybys and traffic, this is the only file you need. Both seats have simple static panels. Continue driving the [nine aircraft animations](../README.md#simulator-integration) in every view.
2. **Load [C101_Instruments.glb](C101_Instruments.glb) on the first interior view.** Attach it to the aircraft's scene root in aircraft coordinates. Use [camera switching](#camera-switching) to hide the static panel at the occupied seat. Keep the canopy fixed.
3. **Connect your telemetry callback.** Translate the simulator's fields to the names and units in the [40-input table](#input-reference). Supply a complete state before the first cockpit frame. Follow [clip sampling](#connect-a-simulator) for any glTF engine or use the [Three.js example](#threejs-example).
4. **On returning outside**, restore both static panels, detach the detailed assembly and skip cockpit animation work. Keep the latest telemetry so the instruments show current values when you re-enter.

The host simulator supplies flight data and camera events. The offline viewer uses synthetic data. Changing a Blender camera or opening a GLB alone does not establish a telemetry connection.

## Try it locally

Extract the aircraft package, then open **Cockpit/Inspect_Cockpit.html** in a WebGL 2 browser. Choose **Canopy** to look forward or **Frame** to check the metal tube and its fasteners. Choose **Fly demo** for a synthetic rolling climb and descent. Choose **Level**, then **Attitude**, and try a +30° bank and +10° pitch. The horizon should rise to the right and move below the fixed aircraft symbol. **Approach** lowers the gear, lights the three green lamps and selects 30° of flap. Drag to orbit, scroll to zoom, or use **Fit view** to reset the camera.

The bench shows just the optional canopy interior and instrument assembly. **Exterior** detaches it, reports the remaining draw calls and suspends the data feed. Use **Open exterior viewer** for the separate aircraft and its nine control clips. The demo supplies synthetic values and stays offline.

In [Blender](../CASA_C101EB_Aguila_1.blend), select **FlightData** and expand **Object Properties → Custom Properties**. Change or keyframe any input below. The drivers work with automatic Python execution disabled. Set **C101_Controls → cockpit_seat** to 1 for the pilot, 2 for the [instructor](../Previews/Instructor.png), or 0 for the exterior. Cameras 31, 32 and 33 show the pilot, instructor and primary instruments. Select the corresponding camera separately. The exterior demonstration and flight data can be controlled independently.

## Depth and visibility

Install the matching aircraft and instrument GLBs together. The main panel now sits in front of recessed backing plates at both stations. The artwork, digit drums, lamps and switches have separate depths. The Spanish flag on the pilot's right is part of the aircraft sidewall.

- Hide the active seat's proxy and its children **before the first frame** with the detailed kit visible. Switch proxy visibility and the panel offset in the same frame. The adapter does this in `setView`.
- Leave depth testing and writing enabled on opaque panel parts. Keep the original material assignments and the separate geometry of the moving indicators. Use mipmaps on the dial atlas and anisotropic filtering for oblique views.
- For a dedicated cockpit pass, try a 0.02 m near plane and 30 m far plane as in the offline bench. If terrain shares that camera, keep the far plane appropriate for the world. Check the nearest controls before increasing the near distance.
- Test both seats while moving the camera slowly. Watch the painted plate, warning lamps and digit windows. If the panel flickers only with terrain enabled, check the host's depth precision. If two sets of needles appear, check the proxy visibility first.

## Canopy interior

The [independent canopy animations](../README.md#opening-the-canopies) belong to the aircraft GLB. Keep sampling them when the detailed kit is hidden. Bind the [canopy helper](../Canopies.mjs) to the aircraft mixer once, outside the camera-change handler. See the [Three.js canopy example](../README.md#threejs-canopy-example) for separate positions or switch commands. In Blender, set `canopy_front` and `canopy_rear` to 0 for closed-canopy views.

The [forward view at 0:01](https://www.youtube.com/watch?v=YkQ7x_-nwRg&t=1s) shows the vent tube curving onto the sill. The [side view at 0:12](https://www.youtube.com/watch?v=YkQ7x_-nwRg&t=12s) and [sill fittings in the other clip](https://www.youtube.com/watch?v=RXHHEYUmUY4&t=1s) informed the mounts and seals. The interior follows the existing glazing, preserving the exterior livery.

In Blender, expand **11 | Interior canopy** for the three inner bows, two hollow tubes, rails and clamps. Camera 34 shows the pilot view, 35 shows the instructor view, and 36–39 show the mounting details. Use seat 2 for cameras 35 and 38. The pilot tube has 158 openings and the instructor tube has 178. Each opening passes through the wall into the hollow core. The 21.2 mm outside diameter, approximately 17.6 mm pitch and hardware positions are visual estimates. The rear installation follows the front layout.

## Camera switching

Keep the kit root and **CanopyStructure** fixed in aircraft coordinates. Apply the seat offset only to **InstrumentPanel**, relative to its original pilot position. The supplied adapter handles this. If updating an earlier integration that translated the whole cockpit, move that translation to the panel node to avoid shifting the frame.

| Camera key | Detailed kit | InstrumentPanel offset in metres | PanelProxyFront | PanelProxyRear | Cockpit mixer |
| --- | --- | --- | --- | --- | --- |
| `exterior` | Omit or detach | — | Visible | Visible | Skip |
| `front` | Attach | (0, 0, 0) | Hidden | Visible | Update |
| `rear` | Attach | (+1.390, +0.240, 0) | Visible | Hidden | Update |

The offsets use native glTF axes. The nose points along −X, up is +Y and starboard is −Z. For the pilot canopy view, use (−2.999, 0.447, 0) looking toward (−3.688, 0.329, 0) with a 97° horizontal field of view. For a panel inspection, place the pilot camera at (−3.027, 0.407, 0) looking toward (−3.688, 0.112, 0). For the instructor, use (−1.685, 0.631, 0) looking toward (−2.298, 0.358, 0). Try a 45° vertical field of view and a 0.02 m near plane. Raise the aim to see the runway.

**External camera options**

- **Exterior only or AI traffic** — Load just the base aircraft and leave both proxies visible. This skips the optional 221,978 triangles, 195 primitives, 4096 × 4096 [atlas](C101_Instrument_Faces.png) and cockpit animation buffers. The airframe keeps its full exterior geometry.
- **Frequent camera changes** — Cache the kit after first use. Call `setView('exterior')` to remove its scene from the aircraft and restore both proxies. The adapter skips mixer updates outside. Detaching keeps the resources available for re-entry.
- **Engine with fixed scene hierarchies** — Hide the entire kit root and all descendants from exterior passes, including **CanopyStructure**, and suspend its animation evaluation. Restore both proxies. If memory is tight, release unshared buffers, materials and textures after unloading the kit.

## Connect a simulator

### Map your flight data

Map each source field to the **case-sensitive** key in the [input reference](#input-reference). These conversions apply when the source uses SI units. Skip any conversion your simulator already performs.

| Simulator reading | Cockpit input | Value to send |
| --- | --- | --- |
| Roll and pitch, radians | `BankDeg`, `PitchDeg` | Multiply by 180/π. Positive means right bank and nose up. Reverse any opposite source sign. |
| Indicated airspeed, m/s | `IASkt` | Multiply by 3600/1852. Use IAS, since ground speed and true airspeed can differ. |
| Altitude to display, m | `AltitudeFt` | Divide by 0.3048. Send the altimeter setting separately in `BaroHPa`. |
| Climb rate, m/s | `VSI` | Multiply by 60/0.3048. Negate a positive-down vertical velocity first. |
| Magnetic heading, degrees | `HeadingDeg` | Wrap into [0, 360). Supply absolute magnetic bearings, course and heading bug. |
| Engine speed, fraction of rated speed | `N1`, `N2` | Multiply by 100. A ratio of 0.86 displays 86%. |
| Gear and speed brake extension, percent | `Gear`, `SpeedBrake` | Divide by 100. Use measured extension from 0 stowed to 1 extended. |

Keep aircraft attitude separate from control commands. For example, a steady bank can have `BankDeg = 30` with `StickX = 0`. Use the actual flap angle for `FlapDeg` and tailplane trim angle for `TrimDeg`. The host supplies sensor corrections, radio tuning, valid navigation data and warning logic.

### Sample the clips

Use the following steps for a custom engine. The [Three.js adapter](FlightData.mjs) performs this sampling internally and accepts values in the table's units.

1. For each key in [FlightData.json](FlightData.json), find the cockpit animation with the same name. The range, units and demo value are also in the animation's `extras`.
2. Wrap cyclic readings, clamp all others to the specified range, and seek each clip independently to **(value − min) / (max − min) seconds**. Disable autoplay and looping. Hold the last sample at 1 s. The simulator controls the rate of change.
3. Apply each clip at full weight to its listed targets. Preserve local transforms, parent relationships, LINEAR quaternion interpolation, intermediate rotation keys and STEP drum changes. Both attitude balls use nested axes. The course bar moves inside the rotating course arrow.

A level attitude samples both clips at 0.5 s. A +30° bank samples at 0.58333 s, +10° pitch at 0.55556 s, and 8,420 ft at 0.1684 s. For the same flaps at 15°, sample the cockpit `FlapDeg` at 0.5 s and the exterior `Flaps` at 1.5 s. Keep the two mixers separate, including the two clips named `SpeedBrake`.

### Three.js example

Serve the extracted model folder over HTTP. Place this example in a module beside `CASA_C101EB_Aguila_1.glb`, with the page served from that folder. Use your existing Three.js scene and configure your project to resolve `three` and `three/addons/`. The two callback names below are examples. Connect them to your host's telemetry and view-change events.

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { bindCockpit } from './Cockpit/FlightData.mjs';

const loader = new GLTFLoader();
const aircraft = await loader.loadAsync('./CASA_C101EB_Aguila_1.glb');
scene.add(aircraft.scene); // Your existing THREE.Scene

let live, loading;
let requested = 'exterior';
let latest = {};

// Call on every telemetry packet, including while outside or loading.
function onFlightData(packet) {
  Object.assign(latest, packet);
  if (live && live.view !== 'exterior') live.update(latest);
}

// Call when your active camera changes. Await before drawing the new view.
async function cameraChanged(view) {
  requested = view;
  if (view === 'exterior') {
    live?.setView('exterior');
    return;
  }
  if (!live) {
    loading ??= loader.loadAsync('./Cockpit/C101_Instruments.glb');
    try {
      const kit = await loading;
      live ??= bindCockpit(THREE, aircraft.scene, kit);
    } catch (error) {
      loading = undefined; // Allow another attempt on the next entry.
      throw error;
    }
  }
  live.setView(requested); // Another camera may have been selected during loading.
  if (requested !== 'exterior') live.update(latest);
}

// One complete test packet. Replace it with your simulator's readings.
onFlightData({
  BankDeg: 30, PitchDeg: 10, Slip: 0, IASkt: 186, Mach: 0.31,
  AltitudeFt: 8420, BaroHPa: 1013, VSI: 1300, HeadingDeg: 330,
  HeadingBug: 345, CourseDeg: 350, Bearing1: 282, Bearing2: 40,
  CDI: 0, Glideslope: 0, FDpitch: 0, FDroll: 0, DistanceNM: 23,
  RadioMHz: 225, AoA: 9, LoadG: 1.15, N1: 86, N2: 91, ITT: 632,
  OilPSI: 61, OilTemp: 76, FuelFlow: 530, FuelLb: 2540, HydPSI: 3030,
  TimeSec: 36937, TrimDeg: 1.5, Gear: 0, FlapDeg: 0, SpeedBrake: 0,
  MasterCaution: false, MasterWarning: false, FireLight: false,
  Throttle: 0.75, StickX: 0, StickY: 0
});
await cameraChanged('front'); // Also accepts 'rear' and 'exterior'.
```

Call `onFlightData` from your simulator's update event. After the first complete packet you can send only changed keys. The adapter holds the last pose for absent or non-finite fields. Use 0 or 1 for switches, or booleans in Three.js. Display precision is 0.01 for Mach and MHz, 0.1 for N1 and N2, and whole units for the other drums.

Use `cameraChanged('exterior')` for routine switches. Reserve `live.detach()` for final teardown, then discard the binding. For simultaneous camera passes, prepare the kit first and synchronously call `live.setView(...)` before each pass. Apply `live.update(latest)` before drawing an interior pass. Restore the main camera's state after rendering an inset or mirror.

## Verify the connection

| Test | Expected result |
| --- | --- |
| Start in `exterior` without entering a seat | Only the base aircraft loads. Both static panels are visible. |
| Use the test packet and enter `front` | The horizon rises to the right and drops below the aircraft symbol. The altitude reads 08420. Only the front proxy disappears. |
| Switch to `rear` and back twice | The detailed panel changes seats without drifting. The canopy and both sill rails stay fixed. |
| Switch to `exterior` and send `{ AltitudeFt: 10000, Gear: 1 }` | Both proxies return. The detailed cockpit contributes zero draws. The exterior aircraft continues to render. |
| Re-enter `front` | The altitude immediately reads 10000 and three green gear lights appear. |

If two dials overlap, check the active proxy's visibility. If the fixed inner bows shift when you change seats, apply the seat offset only to the panel. Repeating needle sweeps usually mean autoplay is still enabled.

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
