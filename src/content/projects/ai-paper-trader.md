---
title: AI Paper-Trading Research Platform
summary: A research tool that watches public crypto market data and tests trading strategies with simulated money only, using a local AI model.
category: software
status: experimental
started: "2026-11"
verified: 2026-12-04
tech: [Python, FastAPI, React, TypeScript, SQLite, Ollama, Local LLMs, Pytest]
role: I set the research questions and the risk rules, chose what to compare and reviewed the results. AI coding assistants wrote most of the code.
aiAssisted: true
challenges:
  - A rejected simulated stop-loss could be forgotten if the price bounced back, and the same failed exit could repeat. Fixed by saving the exit intent and removing duplicate retries in each batch.
  - Separating real strategy edge from luck. A few good hours prove nothing.
results:
  - "Runs four separate $100 simulated books side by side on the same fresh data: the AI, the AI plus a second reviewer model, a simple momentum rule, and a cooldown after each loss"
  - 24 backend tests plus fixtures for failed exits, restarts, duplicates and model disagreement
  - Local-only dashboard with a generated password and a self-signed certificate
lessons:
  - Measure execution first (rejected exits, delay) before tuning the strategy.
  - Profit claims need fresh, out-of-sample trades. I don't have enough yet, so I don't make any.
featured: true
resume: true
order: 11
---

## Important

This only trades **simulated money**. It never places real orders and it isn't financial advice. The repository is private.

## How it works

A scanner reads public market quotes and passes candidates through risk gates. A local model running in Ollama makes a decision, and a paper engine records simulated fills in SQLite, including failed exits and fees. A React dashboard shows the books, open positions and drawdown.

## What I'm testing

Whether an AI decision-maker beats simple rules once execution problems are counted. The comparison runs forward in time on data the strategies haven't seen, and "stay in cash" counts as a valid choice.
