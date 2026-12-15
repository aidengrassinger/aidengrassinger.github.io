---
title: ESP32 RF & NFC Research Tool
summary: Set up a LilyGO T-Embed (ESP32-S3 with a CC1101 sub-GHz radio and NFC) to learn embedded and RF security, with a full firmware backup and hash checks.
category: cybersecurity
alsoIn: [hardware]
status: experimental
started: "2026-12"
verified: 2026-12-13
tech: [ESP32-S3, CC1101, PN532 NFC, esptool, SHA-256, microSD]
builtOn: [Community Flipper Zero ESP32 port v2.0.0 (open source)]
role: I picked the firmware, approved the flash and tested it on the device. An AI assistant ran the backup, the hash checks and the flashing steps.
aiAssisted: true
challenges:
  - Making sure it could be undone. A full 16 MB flash backup was read and verified before anything was written.
  - The usual Flipper app catalog is built for ARM, not the ESP32's Xtensa cores, so only compatible apps were copied.
results:
  - Checked every firmware file's SHA-256 against the upstream release, then verified the bootloader, partition table and app on the device after writing
  - The board booted the new firmware with a working display, controls, microSD card and NFC reader
  - Left out attack add-ons on purpose. This is for learning on my own devices only.
lessons:
  - Back up first and verify twice. A matching checksum is proof. A boot screen isn't.
order: 20
---

## Why

I wanted hands-on experience with how sub-GHz radios, NFC and infrared work, which is the base of a lot of embedded and IoT security. A cheap ESP32 board with a CC1101 radio is a safe way to learn that on my own gear.

## What I did

- Identified the exact board revision and matched it to the firmware's board definition.
- Backed up the original flash and checked the backup matched the chip.
- Verified the release files against their published SHA-256 digests, then flashed the bootloader, partition table and app and verified each one on the device.
- Prepared a FAT32 microSD with only the files this hardware can actually run.

## Next

Test the IR, NFC and radio features one at a time against my own devices. The second radio on the board hasn't been tested yet.
