---
title: Cosmos Homelab
summary: A Proxmox server that runs my house's network, with a virtual OPNsense firewall and a Docker host running nearly 30 services.
category: homelab
status: in-progress
started: "2026"
verified: 2026-12-14
tech: [Proxmox VE, OPNsense, Debian, LXC, Docker Compose, nginx, Unbound DNS, Home Assistant, Jellyfin, Uptime Kuma, Scrutiny]
role: I designed, built and run it. I plan each change, keep the backups, and approve and check every fix. AI assistants help with inspections and scripts under rules I set.
aiAssisted: true
challenges:
  - The host is an older i7-7700 board with 16 GB of RAM, so I use lightweight LXC containers instead of full VMs and check memory pressure before adding anything.
  - The house router is a VM on the same machine, so it has to boot first and come back cleanly after every host reboot.
  - The media drive started reporting a pending sector. I tracked the SMART counters over time and planned a replacement instead of guessing.
results:
  - Routes and filters my household network on OPNsense, with DNS filtering through Unbound and blocklists
  - Runs nearly 30 Docker containers for media, home automation, monitoring, dashboards and game servers. All of them were healthy at the last inspection.
  - Nightly Proxmox backups of the firewall VM and the Docker host go to a separate NVMe drive
  - Hardware video transcoding through Intel Quick Sync, passed into the container
lessons:
  - Read the live state before changing anything. Notes go out of date fast.
  - Back up a config file before editing it, every time.
  - One HTTPS entry point is much easier to secure than many open ports.
cover: /diagrams/homelab-architecture.svg
coverAlt: Diagram of the homelab. Internet traffic enters the OPNsense firewall VM, then one HTTPS reverse proxy, then the Docker host on Proxmox.
featured: true
resume: true
order: 1
---

## Overview

Cosmos is the server in my house. It isn't a practice lab I spin up and throw away. It routes the real network my family uses every day, so mistakes have consequences and changes need a plan.

## How it's built

- **Host:** Proxmox VE on an Intel Core i7-7700 with 16 GB of RAM, a 10 GbE network card, an SSD for the OS, an NVMe drive for backups and a 4 TB drive for media.
- **Firewall and router:** OPNsense runs as a VM with separate virtual bridges for WAN and LAN. It handles routing, firewall rules, DHCP and DNS (Unbound with DNS blocklists). I moved DNS filtering here from an old Pi-hole.
- **Docker host:** a Debian LXC container named `cosmos` runs the Docker stack. It gets the Intel GPU passed through for transcoding and the media drive mounted in.
- **Edge:** an nginx reverse proxy with TLS is the single HTTPS way in.

## What runs on it

Media (Jellyfin and its helpers), Home Assistant, Uptime Kuma, Dozzle and Scrutiny for monitoring, a Homepage dashboard, Minecraft servers through MCSManager, and Diun for update notices.

## How I make changes

1. Read the current state first.
2. Back up the file or take a snapshot.
3. Make the smallest change that fixes the problem.
4. Check it with evidence, like a command output or a test from another device.
5. Write down what changed and how to undo it.

This process mattered most during my [security review](../homelab-security-review/), where I closed internet-facing ports without breaking the TV and phone apps my family uses.
