# Changelog

## [Unreleased]

### Changed

- Narrowed and straightened the fixed red canopy arches. Both moving frames now have deeper sections, rounded corners and glazing seals. The interior bows and perforated tubes follow the revised profiles. The existing canopy controls and clip names are unchanged.

- Baked the crests, roundels, serials, rudder number, eagle and cross into opaque aircraft paint. Restored the port stabilizer mapping and inset the cockpit flag in the starboard liner.
- Recessed both instrument backing plates and separated the labels, indicators and controls to reduce depth flicker. Upgrade the aircraft and instrument GLBs together.

### Added

- A Three.js canopy adapter and simulator instructions for independent or paired positions, switch-driven travel, seat changes and Blender playback.

- Independent `CanopyFront` and `CanopyRear` aircraft clips, moving frames and starboard hinges. Blender camera 40 shows boarding. The offline aircraft viewer adds individual sliders, a paired opening cycle and a markings view.

- Formed canopy bows, perforated metal tubes, clamped fittings and sill rails for both seats. The cockpit viewer includes Canopy and Frame views. Seat switching now moves only InstrumentPanel, keeping CanopyStructure fixed.

- Optional C-101EB instrument assembly with 40 simulator inputs, moving primary and standby horizons, navigation cards, engine and flight gauges, digit drums, controls and telltales.
- Pilot and instructor camera mounts, static exterior panels, Blender flight-data properties, an offline cockpit bench and a Three.js adapter with seat switching.

- Independent `TailplaneTrim` animation with a shared stabilizer pivot, moving elevator hinges, fixed root fairings and trim scales.
- Tailplane, fairing and scale views with a trim sweep in the offline aircraft viewer.
- CASA C-101EB Patrulla Águila 1 Blender and glTF models, simulator integration notes, textures, render studies and verification reports.
- RAE 2822 wing study, JFEM-Boxer files, SolidCraft and STEP models, component tables, inspection views and an offline mesh viewer.
- Standalone aircraft and wing ZIP packages with checksums.
- Ventral speed brake with a recessed bay, twin openings, hinged plate and moving hydraulic linkage. The independent `SpeedBrake` clip covers 0–45°.
- Offline aircraft viewer with six control sliders, an automatic brake cycle and close-up views of the mechanism.

### Changed

- Extended the Blender preview to 600 frames with a trim demonstration after frame 420. Updated the aircraft guide, seven-clip GLB, previews, validation reports and download package.
- Updated the aircraft master and simulator GLB with the revised nose, canopy joint, intakes, splitter passages, wing profiles, root fairings, aft fuselage, exhaust, rudder and markings.
- Extended the Blender preview and simulator instructions. The five existing clip names and input mappings remain unchanged.
- Refreshed the aircraft renders, geometry report, glTF validation, ZIP package and SHA-256 checksums.
