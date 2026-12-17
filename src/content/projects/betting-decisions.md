---
title: "Decoding betting decisions from brain activity"
byline: "First author · IEEE Conference on Information Sciences and Systems (CISS) · 2025"
order: 4
year: 2025
figure: betting-accuracy.svg
caption: "Prediction accuracy by participant and hemisphere (L or R). P16 had recordings on both sides. Data from Wang et al., CISS 2025, Table I."
links:
  IEEE Xplore: https://ieeexplore.ieee.org/document/10944687
  GitHub: https://github.com/ncsl/decoding-decision-making
  Author manuscript: https://orbi.uliege.be/handle/2268/349353
---

Can electrical activity in the middle temporal gyrus predict how someone will bet? I analyzed stereo-EEG recordings from **10 participants** as they made bets in a financial decision-making task.

I measured how signal power varied across frequencies and trained a separate random forest classifier for each participant. Bet prediction accuracy ranged from **75% to 98%**. Because participants tended to bet more on higher cards, I also tested how well the same signals predicted the card value.
