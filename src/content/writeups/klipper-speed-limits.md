---
title: Finding the real speed limit of a Klipper 3D printer
summary: Motors, hotend flow and frame ringing each limit print speed differently. I tested them separately before raising any settings.
date: 2026-12-13
tags: [3d-printing, klipper, testing]
kind: writeup
related: [neptune-4-klipper-tuning]
---

## Why test separately

"Print faster" can fail three different ways: the motors skip steps, the hotend can't melt plastic fast enough, or the frame rings and leaves ripples. Raising one setting without knowing which limit you'll hit first is guessing.

## 1. Motion

A custom `SPEED_TEST` macro ran fast moves and checked for lost position. **Result:** no skipped steps up to **700 mm/s at 20,000 mm/s²**. The motors weren't the problem.

## 2. Flow

A wall test raised the volumetric flow until extrusion failed. **Result:** failure at about **22 mm³/s** (PLA, 220 °C). I set the slicer's maximum to **19 mm³/s** to leave margin.

## 3. Ringing

The Y-axis input shaper (EI at 42 Hz) supports about **2,800 mm/s²** before you can see smoothing. Outer walls and top surfaces stay at **3,000**. Only infill and travel use the new **10,000** limit.

## 4. Pressure advance (inconclusive)

A tower ramped pressure advance from 0 to 0.10 and the console confirmed it, but the prints looked almost the same top to bottom. The test was too gentle (slow corners, low acceleration). I kept the old value and wrote down that I need a harsher test.

## Changes made

- Config backed up first, then `max_accel` raised from 5,000 to 10,000 (half of what passed)
- Two new OrcaSlicer profiles, with the old ones backed up

## Open problem

The accelerometer stopped answering (wrong chip ID), probably from wiring. Input shaping can't be re-tuned until it's fixed.

## Takeaway

The real ceiling was the hotend, not the motors. Testing each limit separately kept me from tuning the wrong thing.
