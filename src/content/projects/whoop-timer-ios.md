---
title: WHOOP Timer for iPhone
summary: An iPhone app that turns a WHOOP 5.0 fitness band into a silent wrist-vibration timer and alarm.
category: software
alsoIn: [hardware]
status: experimental
started: "2026-11"
verified: 2026-12-14
tech: [Swift, SwiftUI, Bluetooth LE, AlarmKit, Xcode, GitHub Actions]
role: I defined the features and tested on my phone and band. AI coding assistants wrote much of the code.
aiAssisted: true
challenges:
  - Keeping timers working when the app is in the background. A system alarm on the phone is armed as a backup.
  - Stopping safely. It ends on a double-tap, the Stop button, a lost connection or a maximum runtime.
results:
  - Countdown timers and alarms at a set date and time
  - "\"Ring until dismissed\" mode that repeats wrist pulses until it sees a double-tap"
  - CI workflow that builds the iPhone app, plus protocol tests
lessons:
  - Every alert needs a guaranteed way to stop.
repo: https://github.com/AGames21/whoop-timer-ios
order: 15
---

## What it does

The app connects to a WHOOP band that's already paired with the iPhone. You pick a countdown or a time, and when it's up the band buzzes your wrist. Optionally the phone plays a matching chime too. It needs iOS 17 or newer.
