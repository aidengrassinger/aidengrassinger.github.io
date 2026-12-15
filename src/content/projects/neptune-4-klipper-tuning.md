---
title: Neptune 4 Klipper Speed Tuning
summary: Found the real speed limits of my Elegoo Neptune 4 with measured motion, flow and pressure-advance tests, then built faster slicer profiles around them.
category: 3d-printing
status: in-progress
started: "2026-12"
verified: 2026-12-13
tech: [Klipper, Moonraker API, OrcaSlicer, G-code macros, Input shaping]
role: I ran the test prints, judged the results and decided which limits to keep. An AI assistant ran the tests and config edits through the printer's API, with a backup before every change.
aiAssisted: true
challenges:
  - "Finding the real bottleneck: the motors handled far more than the hotend could melt"
  - The pressure-advance tower showed almost no difference because the test was too gentle. It needs a harsher pattern at real print speeds.
  - The accelerometer stopped answering (wrong chip ID), so input shaping can't be re-tuned until the wiring is fixed
results:
  - "Motion test: no skipped steps up to 700 mm/s at 20,000 mm/s²"
  - "Flow test: walls fail at about 22 mm³/s with PLA at 220 °C, so the slicer is capped at 19 mm³/s"
  - "Raised max acceleration from 5,000 to 10,000 mm/s² (half the tested safe value). Walls stay at 3,000 to avoid ringing."
  - Two new OrcaSlicer profiles (0.20 mm Fast and 0.24 mm Speed), with old profiles backed up
lessons:
  - Test each limit on its own, like motion, flow and ringing, before changing anything.
  - Leave margin. Run at half of what passed, not at the edge.
cover: /diagrams/printer-limits.svg
coverAlt: "Chart of the printer limits: motion tested to 700 mm/s, flow limit 22 mm³/s, slicer cap 19 mm³/s."
featured: true
resume: true
order: 1
---

## The question

How fast can this printer actually print without losing quality? Motor speed, hotend flow and frame ringing each set a different limit, so I tested them separately.

## What limits it

- **Motors and frame:** passed a 700 mm/s, 20,000 mm/s² motion test with a custom `SPEED_TEST` macro. They aren't the limit.
- **Hotend:** about 22 mm³/s of PLA at 220 °C before walls fail. This is the real ceiling for most parts.
- **Ringing:** the Y-axis input shaper (EI at 42 Hz) allows about 2,800 mm/s² before you can see smoothing. That's why outer walls and top surfaces stay at 3,000.

So only infill and travel moves use the higher acceleration, and everything is capped by flow.

## Next

Fix the accelerometer wiring and re-run input shaping, test pressure advance harder, and print flow towers at 240 to 250 °C. There's a full write-up in [Research](../../writeups/klipper-speed-limits/).
