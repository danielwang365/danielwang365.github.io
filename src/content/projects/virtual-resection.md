---
title: "Virtual resection for epilepsy surgery"
byline: "First author · Preprint · 2026"
summary: "We modeled brain networks from 44 patients’ EEG recordings and predicted surgical outcomes with a cross-validated AUC of 0.80."
order: 2
preview: brain
figure: resection.png
caption: "From electrode locations and EEG recordings to the network before and after simulated resection. Fig. 1, preprint."
links:
  Preprint: /docs/Virtual_Resection_Leading_Eigenvector_Paper.pdf
  Results: /figures/engel.png
---

We fit network models to half-second windows of intracranial EEG recorded between seizures. To simulate surgery, we zeroed the outgoing connections of channels in the suspected seizure onset zone.

We ranked changes in the leading eigenvector and measured how often those channels appeared in the top 5%. That fraction was the only input to a logistic regression.

Across **44 patients at four epilepsy centers**, leave-one-patient-out testing yielded **a ROC AUC of 0.80** and 71% accuracy for Engel class I versus classes II–IV.
