---
title: "Multi-agent literature review pipeline"
description: "A pipeline of AI agents for my MSc dissertation: it maps the field, screens papers against explicit criteria, extracts quote-verified results and summarises research gaps by subtopic. The agents find and organise; I read and write."
date: "2026-12-02"
period: "Dec 2026 – Jan 2027"
status: "ongoing"
tags: ["AI agents", "Claude Agent SDK", "MCP server", "Semantic Scholar", "OpenAlex", "PubMed", "PRISMA", "Python"]
---

*Personal project, built alone for my [MSc dissertation](/projects/biomedical/msc-dissertation-ergonomics). This page shows the plan; results will be added once the first version is in use.*

## Problem

My dissertation sits between three fields: monocular 3D pose estimation, ergonomic risk assessment and occupational fatigue. Each moves at a different speed, and the pose estimation literature alone grows every month. Searching, screening and tabulating papers by hand takes most of the time a literature review needs, and it is easy to lose track of why a paper was kept or dropped.

## Approach

A pipeline of agents, each with one job and a clear hand-off:

1. **Map the field:** collects candidates and draws a macro picture before any reading: subtopics, publication trends, the most cited work and clusters of related topics.
2. **Screen:** checks each paper against written inclusion and exclusion criteria, and records the decision and the reason.
3. **Extract:** fills a structured table for the included papers (task, method, dataset, metrics, results, limitations). Every number is checked against a quote from the paper before it is kept.
4. **Synthesise by subtopic:** summarises strengths, limitations and open research gaps for each subtopic, as notes for me to read.

**Sources:** Semantic Scholar, OpenAlex and PubMed, served to the agents through my own MCP (Model Context Protocol) server, plus exports from Scopus and Web of Science. New sources can be added without changing the agents. The agents are built with the Claude Agent SDK.

**Outputs:** the evidence table, the per-subtopic notes, and PRISMA counts (records found, screened, excluded with reasons, included), so the review method can be reported.

**Ground rules:**

- **Agents do not write dissertation text.** They find, organise and summarise; reading and writing stay with me.
- **Every decision is traceable.** Each kept or dropped paper has a logged reason, so the screening can be audited and repeated.
- **No unverified numbers.** A metric without a supporting quote from the paper does not enter the table.
- **I check a sample by hand** to measure how often the screening agent disagrees with me.

## Evaluation

Agreement between the screening agent and my own decisions on a hand-labelled sample, the share of relevant papers found (checked against a list of key papers I already know), the share of extracted numbers that match the source, and the time saved compared with doing the same steps by hand.

## Status

In progress since December 2026. First version targeted for mid-December, in use for the dissertation's state-of-the-art chapter until mid-January 2027.
