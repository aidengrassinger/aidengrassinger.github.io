---
title: OpenCode Mission Control
summary: A desktop dashboard that shows what AI coding agents are doing in real time, with CI that builds a Windows installer for every release.
category: software
status: in-progress
started: "2026-09"
verified: 2026-12-14
tech: [TypeScript, React, Tauri 2, Rust, GitHub Actions, PowerShell]
role: I designed the app and its features, tested it on my own machine and published the releases. AI coding assistants wrote much of the code.
aiAssisted: true
challenges:
  - Moving from a browser dashboard to a native desktop app without breaking the one-line launcher people were already using.
  - Making the app start its own agent server, live in the system tray and minimize instead of quitting.
results:
  - Public repository with a CI workflow that builds a per-user Windows installer (no admin rights needed) for every version tag
  - Live view of agents, subagents, tools, sessions and activity
  - Several tagged releases
lessons:
  - Freeze the old version on its own branch before a big rewrite, so it keeps working while the new one grows.
repo: https://github.com/AGames21/OpenCode-Mission-Control
featured: true
resume: true
order: 10
---

## What it is

OpenCode is an open-source AI coding agent. When it runs several agents and subagents at once, it's hard to see what's going on. Mission Control connects to the agent server and shows sessions, tool calls and activity live, like a control room.

## How it's built

- **Desktop app:** Tauri 2 with a React and TypeScript front end and a small Rust layer for native features like the tray and notifications.
- **Launcher:** a PowerShell script starts the agent server and the dashboard if they aren't running, then connects automatically.
- **Releases:** GitHub Actions builds the Windows installer whenever a `v*` tag is pushed.

It's an independent community project and isn't affiliated with OpenCode.
