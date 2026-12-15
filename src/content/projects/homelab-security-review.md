---
title: Homelab Security Review & Hardening
summary: A read-only security review of my own network and servers. I ranked the findings by real risk and fixed them in planned waves.
category: cybersecurity
alsoIn: [homelab]
status: in-progress
started: "2026-12"
verified: 2026-12-14
tech: [OPNsense, pf, Proxmox VE, OpenSSH, Docker, Linux, Risk ranking, Change management]
role: I set the scope and the rules, approved every change and checked the results. An AI assistant ran the read-only checks under those rules and drafted the findings for me to review.
aiAssisted: true
challenges:
  - Fixing things without breaking the house. TV and phone apps had to move to the HTTPS addresses before the old ports could be closed.
  - Ranking by practical risk (how exposed times how bad), not only by CVSS score.
  - Staying read-only during the review. Nothing was exploited and no credentials were read.
results:
  - Documented and ranked 13 findings, from critical to informational
  - "Critical, fixed: removed an unauthenticated admin shell service that other containers could reach"
  - "High, fixed: closed nine direct internet port forwards so everything goes through one HTTPS entry point"
  - "Medium, fixed: switched SSH to key-only logins and applied pending security updates on the host"
lessons:
  - Convenience features, like a web terminal, can quietly turn into the biggest risk.
  - Every fix needs a backup and a written rollback step before it runs.
  - Remediation is a project of its own. Plan it in waves so the people using the network barely notice.
cover: /diagrams/security-review-process.svg
coverAlt: "Flow of the review: scope, inventory, read-only checks, rank by risk, fix in waves, verify and record."
featured: true
resume: true
order: 2
---

## Scope

Only systems I own and run: the Proxmox host, the Docker host, a small isolated container and the OPNsense firewall. My ISP's equipment and every third-party service were out of scope.

## Method

1. **Inventory.** List every host, service and open port, and compare it with what the docs say should be there.
2. **Read-only checks.** Configs, listening services, firewall and NAT rules, SSH settings, patch levels and backups. No exploits and no password guessing.
3. **Rank.** Score each finding by how exposed it is and how bad it would be. Use the published CVSS score when there is a CVE.
4. **Plan waves.** Wave 1 has no household impact. Wave 2 runs during quiet hours. Every step lists a backup, a rollback and a check.
5. **Fix, verify and record.** For example, after closing the forwards, the firewall's NAT table showed only the intended rules, and outside checks showed the old ports timing out.

## Status

The critical and high exposure findings are fixed. The remaining items, like more segmentation, MFA everywhere and an offsite backup copy, are in a private plan. I don't publish details of open issues on live systems.
