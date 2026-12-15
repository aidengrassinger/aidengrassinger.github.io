---
title: Centauri Carbon on Open Firmware
summary: Runs my Elegoo Centauri Carbon on OpenCentauri COSMOS, a community Klipper-based firmware, with a documented safe way back to stock.
category: 3d-printing
status: completed
started: "2025-07"
verified: 2026-12-13
tech: [Klipper (Kalico), Moonraker, OrcaSlicer, ASA, PLA]
builtOn: [OpenCentauri COSMOS community firmware]
role: I switched the printer to open firmware, connected it to my slicer and documented how to safely return to stock.
results:
  - Running OpenCentauri COSMOS 26.11.0 with the Moonraker API, connected to OrcaSlicer
  - "Documented the only safe uninstall path. Flashing an official update straight from COSMOS can brick the printer."
  - My main printer for ASA cosplay armor and PLA fit prototypes
lessons:
  - Read the recovery path before you install anything. You'll need it at the worst time.
order: 2
---

The Centauri Carbon is an enclosed CoreXY printer, which makes it good for ASA. Open firmware gives it the same Klipper and Moonraker tools as my Neptune 4.
