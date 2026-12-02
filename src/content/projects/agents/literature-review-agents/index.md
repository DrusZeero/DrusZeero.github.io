---
title: "Multi-agent literature review pipeline"
description: "A pipeline of AI agents that searches Semantic Scholar and arXiv, screens papers against explicit inclusion criteria, and extracts a structured evidence table for my MSc dissertation. The agents find and organise; I read and write."
date: "2026-12-02"
period: "Dec 2026 – Jan 2027"
status: "ongoing"
tags: ["AI agents", "Claude Agent SDK", "MCP", "Semantic Scholar API", "arXiv", "Python"]
---

*Personal project, built alone for my [MSc dissertation](/projects/biomedical/msc-dissertation-ergonomics). This page shows the plan; results will be added once the first version is in use.*

## Problem

My dissertation sits between three fields: monocular 3D pose estimation, ergonomic risk assessment and occupational fatigue. Each moves at a different speed, and the pose estimation literature alone grows every month. Searching, screening and tabulating papers by hand takes most of the time a literature review needs, and it is easy to lose track of why a paper was kept or dropped.

## Approach

A small team of agents, each with one job and a clear hand-off:

1. **Search:** turns research questions into queries and collects candidates from Semantic Scholar and arXiv, with duplicates removed.
2. **Screen:** checks each paper against written inclusion and exclusion criteria, and records the decision and the reason.
3. **Extract:** reads the included papers and fills a structured table: task, method, dataset, metrics, results and limitations.

The agents are built with the Claude Agent SDK, and the literature sources are exposed to them as tools through MCP (Model Context Protocol), so new sources can be added without changing the agents.

**Ground rules:**

- **Agents do not write dissertation text.** They find and organise papers; reading and writing stay with me.
- **Every decision is traceable.** Each kept or dropped paper has a logged reason, so the screening can be audited and repeated.
- **I check a sample by hand** to measure how often the screening agent disagrees with me.

## Evaluation

Agreement between the screening agent and my own decisions on a hand-labelled sample, the share of relevant papers found (checked against a list of key papers I already know), and the time saved compared with doing the same steps by hand.

## Status

In progress since December 2026. First version targeted for mid-December, in use for the dissertation's state-of-the-art chapter until mid-January 2027.
