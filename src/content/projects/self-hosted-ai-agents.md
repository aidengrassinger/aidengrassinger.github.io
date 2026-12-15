---
title: Self-Hosted AI Agent Server
summary: Ran an open-source AI agent platform on my homelab as a locked-down service, with my project notes synced between my PC and the server.
category: homelab
alsoIn: [software]
status: experimental
started: "2026-10"
verified: 2026-10-23
tech: [Linux, systemd, Node.js, PostgreSQL, Syncthing, Proxmox VE]
builtOn: [Paperclip (open-source agent platform), Syncthing]
role: I decided where it should run and how it's locked down. AI assistants did the install under those rules.
aiAssisted: true
challenges:
  - The install pushed the main server into heavy memory pressure, so I moved it to a second, small Proxmox host to keep it apart from the household services.
results:
  - Runs under its own unprivileged account, with systemd memory and CPU limits
  - LAN-only, with no new router ports opened
  - Two-way note sync between my PC and the server, checked with matching SHA-256 hashes in both directions
lessons:
  - Watch RAM on a shared host. Heavy new services get their own box.
order: 30
---

## Status

The move to the second host worked. That host later dropped off the network, so this is paused until I can check it in person. The main server was not affected.
