---
title: HexMic
summary: A floating dictation button for an AI coding app, with a live voice waveform, built without patching the app itself.
category: software
status: in-progress
started: "2026-12"
verified: 2026-12-02
tech: [Python, Pillow, Win32 API, Windows audio (waveIn)]
builtOn: [Hex (speech-to-text app) command-line interface]
role: I came up with the idea, decided how it should look and behave, and tested it. An AI assistant wrote the code.
aiAssisted: true
challenges:
  - The target app is a packaged Electron app. Adding a button inside it would mean re-patching after every update, so HexMic is a separate always-on-top window docked over the text box instead.
  - The button must never steal keyboard focus from the text box, so the window uses the Win32 no-activate style.
results:
  - "Four clear states: idle, recording (live waveform), transcribing and pasted"
  - The waveform follows a real capture of the same microphone the dictation app uses
  - Starts with Windows
lessons:
  - Integrate from the outside when the inside changes every update.
order: 14
---

## How it works

One click starts a locked dictation in Hex, a local speech-to-text app. A second click stops it, and Hex pastes the text into the composer. HexMic follows Hex's state log to know when it's recording, transcribing or done, and draws everything in a frameless layered Win32 window with per-pixel transparency.

## Still to do

Test a real spoken sentence end to end and the path where Hex is closed at launch.
