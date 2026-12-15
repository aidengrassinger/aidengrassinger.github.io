---
title: Keycap Kingdom (Roblox)
summary: A speed-based Roblox obstacle course with ten stages, a chasing enemy and a tested in-game economy, built with a professional Luau toolchain.
category: game-dev
status: in-progress
started: "2026-10"
verified: 2026-10-12
tech: [Luau, Roblox Studio, Rojo, Selene, StyLua, Blender]
role: I designed the game and its stages and playtest it. AI coding assistants wrote much of the code and built some models.
aiAssisted: true
challenges:
  - Balancing progression. Stage gates go from 0 to 100,000 Speed, so rewards have to keep pace without making later stages trivial.
  - Making the chaser fair. It has to walk and catch players at a predictable distance.
results:
  - Ten stages with Speed gates, playtime gifts and optional perks
  - All 37 economy checks pass, and the code passes Selene (0 errors) and StyLua formatting
  - The saved place file was checked against the source scripts
lessons:
  - Keep game code in files with Rojo so it can be linted, tested and tracked in Git.
order: 10
---

## Status

Stages 6 to 10 still need my playtest. The game isn't published yet.
