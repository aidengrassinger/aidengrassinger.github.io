---
title: R6 Locomotion Animation Set
summary: Weighted walk, run and strafe animations for Roblox's classic R6 character, made in Blender and exported for Studio.
category: game-dev
status: completed
started: "2026-10"
verified: 2026-10-19
tech: [Blender, Python (bpy), Roblox KeyframeSequences]
role: I set the style, supplied the real character rig and reviewed the motion. An AI assistant built the rig controls and keyframes in Blender.
aiAssisted: true
challenges:
  - The first pass had the arms swinging backwards on the real rig. Fixed so arms swing opposite the legs.
results:
  - Four looping animations (walk, run, strafe left, strafe right) with exact loop closure
  - Arm-to-leg timing correlation of -0.9988 (walk) and -0.9958 (run), meaning the swings are properly opposite
  - Feet checked for floor clearance within a tiny numerical tolerance
lessons:
  - Test on the real rig early. A generic rig hid the arm problem.
order: 20
---

Exported as `.rbxmx` KeyframeSequences with GIF previews. Playback on the live game character is still to be tested.
