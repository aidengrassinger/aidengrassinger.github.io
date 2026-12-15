---
title: Roblox Animation Tester
summary: An in-Studio tool panel to preview saved animations and assign them to a character's idle, walk, jump and other movement slots.
category: game-dev
status: completed
started: "2026-10"
verified: 2026-10-19
tech: [Luau, Roblox Studio]
role: I asked for the tool and defined its features, then tested it with real clicks. An AI assistant wrote the scripts.
aiAssisted: true
results:
  - Lists every saved animation with play, stop, loop and speed controls (0.25× to 2×)
  - One click assigns an animation to idle, walk/run, jump, fall, climb or sit. It uses copies, so the originals never change.
  - Includes a helper that switches the test character to classic R6
lessons:
  - Never edit the original asset in a test tool. Work on copies.
order: 21
---
