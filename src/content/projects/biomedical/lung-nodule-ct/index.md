---
title: "Lung nodule segmentation and classification in CT"
description: "Classical image processing to segment pulmonary nodules in CT slices, and a decision tree to classify them as benign or malignant."
date: "2023-07-01"
status: "closed"
tags: ["Medical imaging", "Segmentation", "MATLAB", "Decision trees"]
metric: { value: "0.82", label: "F1-score on the test set (malignancy)" }
documents:
  - { label: "Project report", href: "/docs/lung-nodule-ct/lung-nodule-ct-report.pdf", note: "PDF, 2 pages" }
  - { label: "Final presentation", href: "/docs/lung-nodule-ct/lung-nodule-ct-slides.pdf", note: "PDF, 20 slides" }
cover: "./segmentation-examples.png"
coverAlt: "CT slice, segmentation mask and masked slice for a training and a test example"
---

*University project (Bioengineering BSc, FEUP), team of four. Written in MATLAB.* I am now rebuilding it with deep learning: [Lung nodule segmentation with U-Net](/projects/biomedical/lung-nodule-segmentation-unet).

## Problem

Lung cancer is the leading cause of cancer death worldwide, and benign and malignant nodules need very different treatment. The goal was a pipeline that takes a CT slice in Hounsfield units, finds the nodule, and estimates whether it is malignant, to shorten the path to a diagnosis.

## Approach

**Segmentation.** Three steps combined with a logical AND:

1. **Lung mask:** inverse threshold at −400 HU, remove regions touching the border, then dilation, closing, hole filling and erosion so the whole lung is kept.
2. **Nodule threshold:** read the intensity around a seed point in the nodule and threshold the CT with a safety margin.
3. **Region growing** from the seed on the combined image, with erosion and dilation where the nodule touched the lung wall.

**Classification.** Four hand-crafted features per nodule: two for shape (area, circularity) and two for texture (mean intensity, Shannon entropy). A pruned decision tree with cross-validation classified each nodule as benign or malignant.


## Results

| Segmentation (test set, 50 slices) | Value |
| --- | --- |
| Dice coefficient | 0.77 |
| Hausdorff distance | 6.07 |
| Difference in equivalent diameter | 23.9 % |

| Classification | Training | Test |
| --- | --- | --- |
| Recall | 0.92 | 0.72 |
| Precision | 0.96 | 0.95 |
| F1-score | 0.94 | 0.82 |

## What went wrong

- Contrast enhancement (histogram equalisation, CLAHE, intensity expansion) did not separate the nodule from the surrounding tissue, so we dropped it.
- Nodules lodged in the lung wall were cut out by the lung mask. We added a check that keeps closing the mask until the seed point is inside it.
- Some thresholds were tuned by hand on the data we had, so they generalise poorly: the drop from training to test F1 (0.94 to 0.82) shows it.

## What I'd do next

Rebuild it in Python with a learned segmentation model (a U-Net) and compare it against this classical pipeline on the same slices.
