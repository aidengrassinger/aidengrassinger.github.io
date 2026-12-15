---
title: How I ran a security review on my own homelab
summary: The method I used to review my own network, rank findings by practical risk and fix them without breaking things for my family.
date: 2026-12-14
tags: [cybersecurity, homelab, hardening, risk]
kind: writeup
related: [homelab-security-review, cosmos-homelab]
---

## Rules of engagement

- **Only systems I own.** My ISP's gear and third-party services were out of scope.
- **Read-only.** No exploits, no password guessing, no reading credentials.
- **Every change approved separately**, with a backup and a rollback written down first.

## Step 1: Inventory

List every host, service and open port, then compare it to the documentation. Differences between the two are findings too. My docs still listed a DNS server I had retired months earlier.

## Step 2: Read-only checks

Listening services, firewall and NAT rules, SSH settings, patch levels, container privileges, backup layout and drive health.

## Step 3: Rank by practical risk

Severity = **how exposed** × **how bad**. A service only reachable from inside a container network ranks differently from the same service open to the internet. Published CVSS scores are used when a CVE exists, and my own estimates are labeled as estimates.

## Step 4: Fix in waves

| Wave | Impact on the household | Examples |
|---|---|---|
| 1 | None | Disable an exposed admin shell, key-only SSH, security updates |
| 2 | Brief, quiet hours | Close direct port forwards after moving apps to HTTPS addresses |
| Later | Planned | Wider changes that need more design |

## Step 5: Verify and record

Each fix has a check. After closing port forwards, the firewall's NAT table listed only the intended rules, and an outside check showed the closed ports timing out. Every change goes in a state file with its backup location.

## What I learned

- The worst finding was a convenience feature, a web terminal, not an exotic bug.
- Docs drift. The inventory found things the notes got wrong.
- Removing exposure (fewer open ports) beat adding more tools.

I keep the details of anything still open private.
