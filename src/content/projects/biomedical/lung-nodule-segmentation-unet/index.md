---
title: "Lung nodule segmentation with U-Net"
description: "Rebuilding my 2023 lung nodule project with deep learning: my own 2D and 3D U-Nets on the public LIDC-IDRI CT dataset, compared against nnU-Net, with an agent that runs and logs the experiments."
date: "2026-12-07"
period: "Dec 2026 – Feb 2027"
status: "ongoing"
tags: ["Medical imaging", "U-Net", "nnU-Net", "PyTorch", "MONAI", "AI agents"]
figure: "nodule"
---

*Personal project, built alone. This page shows the plan; results will be added as each phase is completed.*

## Problem

In 2023 I segmented lung nodules in CT slices with thresholds and hand-tuned rules in MATLAB ([the original project](/projects/biomedical/lung-nodule-ct)). It worked on many cases but broke on nodules attached to the lung wall and on small ones, and the rules needed manual tuning for every new failure. This project asks how far a learned model gets on the same task, on public data and in a pipeline anyone can reproduce.

## Approach

- **Data:** LIDC-IDRI, a public CT dataset of 1010 patients with nodule outlines drawn by up to four thoracic radiologists. Masks are built from the radiologists' consensus (50% agreement), resampled to 1 mm, and split by patient so no patient appears in more than one split.
- **Models:** a 2D U-Net written from scratch in PyTorch, then a 3D U-Net on 64³ patches with MONAI, both trained on a 6 GB laptop GPU with mixed precision.
- **Baseline:** nnU-Net, the self-configuring reference in medical image segmentation, trained on a cloud GPU.
- **Agents:** a Claude Code agent proposes one change at a time (learning rate, loss weights, augmentation, patch size), runs a time-boxed training, and logs the hypothesis and the outcome. It can only edit config files, and the test set is blocked by permissions, not just by the prompt. A second reviewer agent checks every change for data leakage.

## Evaluation

Per-nodule Dice, HD95 and equivalent-diameter difference (the metric used in 2023), reported by nodule size, with the test set used once at the end. Because the data and the split differ from 2023, the old and new numbers are not directly comparable; the comparison that matters is my U-Nets against nnU-Net on the same split.

## Status

Started December 2026. Next milestones: data pipeline and consensus masks, then the 2D U-Net baseline.
