---
title: Local AI Minecraft Companion
summary: A free, fully local AI companion bot for Minecraft with voice commands and a Windows desktop launcher. No paid AI service is used.
category: software
alsoIn: [game-dev]
status: experimental
started: "2026-10"
verified: 2026-10-14
tech: [Node.js, LM Studio, Local LLMs, Mineflayer, C#, Windows speech]
builtOn: [Mindcraft CE (open source), Andy-4.2 model, Mineflayer]
role: I picked the approach (free and local only), set the safety rules (cheats off, no code-running actions) and tested it. AI assistants did the setup and wrote the desktop launcher.
aiAssisted: true
challenges:
  - A false "already running" error came from another program using the same port. The launcher now picks a free port, and voice follows it.
  - The first library version didn't support my Minecraft version, so it was upgraded.
results:
  - "Runs on my own GPU: local language model, local embeddings, Windows dictation for voice commands and system speech for replies"
  - The desktop launcher finds the game's LAN port, starts and stops the bot cleanly and restores the window if opened twice
  - Short replies took about 2 to 3 seconds in bench tests
lessons:
  - Test against the real target early. The bot reached my world, but the server rejected it because that world needs mods a plain bot can't load.
order: 31
---

## Status

The pieces work on their own, and the bot reached a real world. Full gameplay is still untested because that world runs mods. Next I'll test on a vanilla world.
