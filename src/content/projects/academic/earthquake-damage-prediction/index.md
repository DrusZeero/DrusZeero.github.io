---
title: "Earthquake damage prediction"
description: "Predicting building damage after the 2015 Gorkha earthquake from 260k building records, comparing KNN, random forest, XGBoost and neural networks."
date: "2023-12-01"
status: "closed"
tags: ["Machine learning", "XGBoost", "scikit-learn", "Python"]
metric: { value: "0.749", label: "best test F1-score (XGBoost)" }
repoURL: "https://github.com/Pedrofs9/DACO"
documents:
  - { label: "Final presentation", href: "/docs/earthquake-damage-prediction/earthquake-damage-slides.pdf", note: "PDF, 25 slides" }
---

*University project, team of three. Based on the "Richter's Predictor" competition on DrivenData.*

## Problem

After a major earthquake, knowing which buildings are most likely damaged speeds up the response. Using about 261,000 building records from the 2015 Gorkha earthquake in Nepal (38 features: location, structure, ownership, use), the task was to predict the damage level: low, medium or high.

## Approach

- **Data:** imbalanced classes (medium damage dominates), split 70/15/15 and tested on two random splits to check stability.
- **Pre-processing:** one-hot encoding for unordered categories, ordinal encoding where order mattered, standard scaling, and six near-useless features removed after checking feature importance.
- **Tuning:** random search to find a good region, then a refined grid search.
- **Models:** k-nearest neighbours, random forest, XGBoost and a multi-layer perceptron. For the MLP we also tried a custom weighted loss that punishes the worst mistake (predicting *low* for a building with *high* damage).

## Results

| Model | Test F1 |
| --- | --- |
| XGBoost | 0.749 |
| Random forest | 0.743 |
| KNN | 0.728 |
| MLP | 0.689 |
| MLP, custom loss | 0.680 |

Tree-based models won. The custom loss cost a little overall F1 but reduced the most dangerous misclassification.

## What went wrong

The neural network was the most complex model and the weakest one on this tabular data, a useful lesson in not reaching for deep learning by default.
