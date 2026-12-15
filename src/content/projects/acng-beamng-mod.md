---
title: ACNG Tire-Physics Mod for BeamNG
summary: A free-roam driving mod for BeamNG.drive where tires warm up, react to pressure, pick up dirt and wear out. Public beta releases on GitHub.
category: game-dev
status: in-progress
started: "2026-09"
verified: 2026-12-14
tech: [Lua, Python, JavaScript, BeamNG.drive, Git, GitHub Releases]
role: I defined how it should feel, tested it in game and decided what went into each release. AI coding assistants wrote most of the Lua and the test tooling.
aiAssisted: true
challenges:
  - Adding tire temperature, pressure and wear without replacing BeamNG's own suspension, steering, crashes and soft-body damage.
  - Making it simple to use. One master switch turns it on, and an Advanced panel picks individual effects.
results:
  - Public beta 0.3.1 with an in-game tire HUD
  - "Tires with inner, middle and outer temperatures, hot pressure, and Road, Sport and Race profiles (or Auto from the fitted tire)"
  - "Consequences you can feel: dirt pickup, cold sliding damage, overheating and tread wear. A fully worn tire triggers BeamNG's own puncture."
  - Research notes on tires, physics and force feedback kept alongside the code
lessons:
  - Ship small betas often. Tagged releases made it easy to roll back when a change felt wrong.
  - Keep what the base game already does well, and only add what's missing.
repo: https://github.com/AGames21/ACNG
link: https://github.com/AGames21/ACNG/releases/tag/v0.3.1-beta
linkLabel: Download 0.3.1 beta
featured: true
resume: true
order: 1
---

## What it is

ACNG gives BeamNG.drive a more sim-racing feel while keeping its famous soft-body crashes. It focuses on free-roam driving with normal traffic, not on racing opponents.

## Highlights

- **Thermal tire model:** each tire tracks inner, middle and outer temperature and hot pressure.
- **Wear and damage:** dirt, overheating, cold sliding and tread wear, with a real puncture at the end.
- **Settings:** a compact on/off app, separate effect switches, optional assists and instruments.

It's inspired by Assetto Corsa and has measured tests behind its features. Matching a real car exactly is still research.
