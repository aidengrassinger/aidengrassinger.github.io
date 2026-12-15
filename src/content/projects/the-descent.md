---
title: The Descent (Roblox)
summary: A Roblox game where players claim a mining shaft, build up a camp and upgrade their gear, with an admin panel for testing.
category: game-dev
status: in-progress
started: "2026-10"
verified: 2026-10-06
tech: [Luau, Roblox Studio, Rojo, Selene]
role: I designed the gameplay loop and decide what's in or out. AI coding assistants wrote much of the code.
aiAssisted: true
results:
  - Players spawn in a central hub and claim one of four shafts. Their saved camp loads when they claim.
  - Three upgrade tiers, a shop crew and an admin panel with rebirth and save tools
  - 44 isolated checks pass, Selene reports no errors and the Rojo build succeeds
lessons:
  - Automated checks catch logic bugs, but only a real playtest shows physics and feel problems.
order: 12
---

## Status

The latest changes pass local checks but still need a full test in Studio for visuals, physics, multiplayer and saving. Not published.
