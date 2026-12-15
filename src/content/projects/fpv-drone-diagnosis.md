---
title: FPV Drone "No Lift" Diagnosis
summary: A step-by-step, read-only diagnosis of a micro FPV drone whose motors spin up but won't lift, using the Betaflight CLI and live receiver captures.
category: hardware
status: in-progress
started: "2026-10"
verified: 2026-10-25
tech: [Betaflight 4.5, CLI, MSP protocol, DShot, Serial over USB]
role: I gave the symptoms, checked the propellers and moved the sticks during captures. An AI assistant read the configuration and analyzed the captured data. Nothing was changed on the drone.
aiAssisted: true
challenges:
  - Not guessing. Every possible cause had to be ruled in or out with evidence before changing a setting.
  - The first captures looked like a stuck throttle, but I hadn't moved the stick during them. That flat result was expected.
results:
  - "Ruled out settings: throttle and motor limits at 100%, and turtle mode off"
  - "Ruled out the radio: 180 checksum-checked receiver samples showed the full throttle range (993 to 2012)"
  - A full copy of the configuration was saved before any testing
lessons:
  - Read-only first. Change nothing until the evidence points at one cause.
  - Know what a normal reading looks like before calling something broken.
order: 10
---

## Next

With the propellers off, check motor direction and propeller handedness against the configured direction, then test with a fresh battery.
