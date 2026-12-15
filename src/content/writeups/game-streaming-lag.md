---
title: Why my browser game stream felt laggy
summary: Using real logs to find where delay came from in a self-hosted, browser-based game-streaming relay. Diagnose first, change nothing until the evidence is clear.
date: 2026-10-08
tags: [homelab, networking, webrtc, troubleshooting]
kind: research
related: [cosmos-homelab]
---

## The setup

I stream games from my gaming PC to a web browser. Sunshine captures the game. An open-source relay on my homelab's Docker host repackages the video for the browser, and the browser decodes it. It worked, but it felt delayed and stuttered sometimes.

## Rules for the investigation

Read-only. No changes to the server, app, firewall or router until the logs pointed at a cause.

## What the logs showed

- **Codec vs. transport:** streams asked for **AV1** at 1080p60 and 15 to 20 Mbps. The relay's media-track path only supports H.264, so AV1 video went over a **WebRTC data channel (SCTP)**.
- **Queue delay:** repeated "dropped delta frame (link not draining)" entries showed a **backlog of about 250 to 267 ms** during congestion, even with enhancement turned off.
- **Recovery freezes:** after a drop, dependent frames are held back until the next keyframe. That adds visible freezes on top of the queue delay.
- **Retransmissions:** in one session about 300 of roughly 297,000 data chunks were retransmitted. That's a chunk count, not a packet-loss percentage, so I didn't treat it as one.
- **Path:** the connection used public reflexive addresses instead of a direct LAN pair. That doesn't prove where the client was, but it matters for latency.

## Conclusion

The relay sometimes couldn't drain the requested video rate, and the backlog, retransmissions and keyframe recovery added the delay and stutter. The exact network cause (Wi-Fi, upload limits or brief congestion) wasn't proven, so I wrote it down as unknown instead of guessing.

## What I'd try next, one change at a time

1. Use H.264 so video can take the media-track path instead of the data channel.
2. Lower the bitrate and compare backlog numbers.
3. Make sure LAN clients get a direct local connection.

## Takeaway

Measure first. "It feels laggy" turned into a specific number, about 250 ms of queue backlog, with a specific cause I could test.
