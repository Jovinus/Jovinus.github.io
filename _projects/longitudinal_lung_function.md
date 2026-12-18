---
layout: page
title: Respiratory Health from Longitudinal Measurements
description: Doctoral research — models that read repeated spirometry as a trajectory to anticipate airflow obstruction, and that read the full methacholine challenge response to diagnose asthma.
category: theme
importance: 3
---

**Built.** A sequence model that reads every screening spirometry test in order and anticipates incident airflow obstruction better than the latest value (AUPRC 0.462 → 0.534 in 221,903 adults); earlier, models that read the full methacholine challenge response to diagnose asthma.

**In practice.** The asthma models were tested on patients referred after the training period (_Allergy, Asthma & Immunology Research_, 2024), with code released. BreathYou Co., Ltd., which I co-founded, is developing clinical decision support for predicting pulmonary function decline.

**Next.** Clinically performed pulmonary function tests and multicenter external validation of the trajectory model — my doctoral research at SAIHST, advised by Professor Byung-Jae Lee.

---

**Research question.** In health screening, spirometry is repeated over many years, yet each result is usually read on its own. Does the trajectory of repeated tests carry information about future airflow obstruction beyond the latest value, and is a nonlinear sequence model needed to capture it? In the same spirit, a methacholine challenge produces a full spirometric response curve, but the diagnosis rests on a single threshold (PC20 ≤ 16 mg/mL).

**Methods.**

- **Spirometry trajectories**: a landmark design — at three years after the first test, predict incident airflow obstruction (FEV1/FVC < 0.70) over the next five years using only earlier tests. Three readings of the same history are compared: the latest value, a linear trajectory summary (slope, variability, test count, span), and a sequence model that reads every measurement in order.
- **Asthma**: five machine learning models (logistic regression, SVM, random forest, XGBoost, neural network) that read the full spirometric response during a methacholine challenge (FEV1, FVC, FEF25–75), compared with the PC20 criterion; Shapley values reviewed with clinicians.

**Data and validation.**

- 557,503 screening spirometry tests from 221,903 adults with normal airflow at their first test, from Samsung Medical Center. Internal validation, with sensitivity analyses that exclude outcomes within one or two years of the landmark, require two consecutive obstructed tests, or restrict to a higher baseline FEV1/FVC. The data are retrospective and single-centre, without smoking or diagnosis labels.
- 1,501 patients referred for methacholine challenge at Samsung Medical Center (2015–2020), split by referral date so that the test set is later than the training set.

**My role.**

- Spirometry trajectories — first author, with Dayoon Lee, Prof. Jin-Young Lee, and Prof. Byung-Jae Lee (corresponding author). Presented as a late-breaking poster at the ERS International Congress 2026.
- Asthma — co-first author: cohort definition with clinicians, data extraction from the clinical data warehouse, model development, and Shapley-value review.

**Papers, code, and links.**

- Lee†, Lee, Lee & Lee\*. Reading screening spirometry as a trajectory predicts incident airflow obstruction earlier. _European Respiratory Journal_ 68(Suppl 70), 2026 — late-breaking abstract, ERS International Congress 2026. [doi:10.1183/13993003.congress-2026.PA5869](https://doi.org/10.1183/13993003.congress-2026.PA5869) · [Poster (PDF)](/assets/pdf/ERS2026_poster_KHL.pdf) · [Conference notes](/blog/2026/ers-2026/)
- Kang†, Lee†, Byun, Lee, Choi & Lee\*. _Allergy, Asthma & Immunology Research_, 2024. [doi:10.4168/aair.2024.16.1.42](https://doi.org/10.4168/aair.2024.16.1.42) · [code](https://github.com/Jovinus/Asthma_study)
