---
title: Accord Gauge Pod
summary: A gauge module that fits into two blank switch slots in my car's dash and shows boost, temperatures, RPM and voltage over OBD-II, designed to install without drilling.
category: engineering
alsoIn: [hardware, 3d-printing]
status: in-progress
started: "2026-10"
verified: 2026-10-25
tech: [CAD, OBD-II, CAN bus, Rotary encoder, PLA, ASA, Fit prototyping]
role: I set the requirements, measured the dash openings with calipers, and printed and fit-tested the prototypes. An AI assistant drafted the CAD revisions from my measurements and feedback.
aiAssisted: true
challenges:
  - Power and data through one OBD-II cable only. I rejected a separate 12 V wire to keep the install simple and reversible.
  - The faceplate has to span two separate factory openings and still look clean.
  - Read-only by design. It only reads data from the car and never tunes, flashes or changes the ECU.
results:
  - "Design rules agreed: one OBD-II cable, a plug-in display, a board-mounted encoder and locking connectors, so there's no fine soldering"
  - Reached the V0.5 fit prototype. PLA for fit tests, ASA for the final part since dashboards get hot.
  - Factory blank covers are kept, so the car can go back to stock
lessons:
  - Write the design rules down first. Each prototype is checked against them.
  - Measure, print, test the fit and change one thing at a time.
featured: true
resume: true
order: 4
---

## Goal

Replace the two blank switch positions in the lower-left dash of a 2018 Honda Accord with one clean module: a small display plus a rotary encoder with a push button. Pages would show boost, coolant temperature, intake-air temperature, RPM, voltage and a multi-gauge view.

## Next

V0.6 adds a version label on the front and press-in release clips. The electronics (a custom factory-assembled board) haven't been built yet.
