---
title: "TeleTerm: remote fetal monitoring"
description: "Concept and Figma design for an app that lets pregnant women at term do CTG exams at home, with a clinician following them in real time."
date: "2025-06-01"
status: "closed"
tags: ["Digital health", "Telemedicine", "Figma", "Scrum"]
metric: { value: "4.5 / 5", label: "usefulness in user validation" }
documents:
  - { label: "Final presentation", href: "/docs/teleterm/teleterm-final-presentation.pdf", note: "PDF, 27 slides" }
cover: "./app-profiles.jpg"
coverAlt: "Patient and clinician app profiles"
---

*Master's course project, team of three. Design prototype in Figma; no code.*

## Problem

From 36 weeks of pregnancy, women go to hospital for cardiotocography (CTG) to check the baby's heart rate and the mother's contractions. That means repeated trips, waiting rooms and load on maternity units, and it is hardest for patients who live far away or have limited mobility. Research we reviewed showed most obstetric patients are comfortable with home monitoring and want fewer visits but more contact between them.

## Approach

- **Research:** literature, WHO antenatal guidelines, a market scan of existing remote CTG devices and their gaps (workflow integration, two-way communication, hospital systems, device compatibility).
- **Requirements** from interviews with an obstetrician, two obstetric nurses and a patient.
- **Design:** two app profiles. The patient logs symptoms with automatic severity feedback, pairs the CTG device, runs exams and books teleconsultations. The clinician sees today's measurements, monitored exams pending feedback, patient records and chat.
- **Process:** Scrum with four sprints, professors as product owners.


## Results

Validated with one pregnant user and one clinician: visual design 4.75/5, navigation and usability 5/5, symptom triage 5/5, clinician dashboard 5/5, overall usefulness 4.5/5. About 95% of the product backlog was completed.

## What went wrong

Validation with two people is a signal, not evidence. The next steps would be a larger usability study, HL7/DICOM integration with hospital records, and the medical-device (MDR) certification path.
