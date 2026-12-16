---
title: "Real-time intracranial EEG streaming"
byline: "University of Washington · 2024"
summary: "I streamed Natus EEG over ZeroMQ and benchmarked the Python viewer with up to 128 channels."
order: 3
year: 2024
preview: traces
figure: natus.jpg
caption: "Eight stereo-EEG channels in the live viewer. Each window spans 2,000 samples."
links:
  GitHub: https://github.com/uw-herron-lab/natus-bci
  Poster: /docs/natus-bci-poster.pdf
---

I built a Python interface to stream intracranial EEG from a Natus Quantum amplifier while NeuroWorks recorded on the hospital workstation. A separate machine published raw and processed samples over ZeroMQ so the viewer and decoder could subscribe independently.

I tested the live viewer with 1 to 128 channels and batch sizes of 10 to 200 samples. The [viewer benchmarks](/docs/natus-bci-poster.pdf#page=2) show how both affected display delay.

I also built a Pong task in which imagined hand movements control the paddle. The decoder used common spatial patterns and linear discriminant analysis. On a **public motor imagery dataset**, it classified left versus right hand imagery with **90% test accuracy**.
