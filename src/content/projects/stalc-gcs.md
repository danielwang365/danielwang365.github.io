---
title: "Multi-robot trajectory planning"
byline: "MSE thesis, Johns Hopkins · 2026"
summary: "My planner found collision-free paths for four robots in 47 of 50 simulated trials."
order: 1
year: 2026
preview: stalc
links:
  Thesis: https://jscholarship.library.jhu.edu/server/api/core/bitstreams/56b6cac5-105a-47e2-9d29-eb915510b76f/content
  Formulation: /docs/STALC___GCS.pdf
  Original GIF: /docs/stalc-traces.gif
---

I formulated route selection and timing for a team of robots as a mixed-integer convex program. The planner can send two robots through the same narrow passage at different times.

I combined STALC formation costs with a Graph of Convex Sets (GCS) to optimize Bézier trajectories. After rounding the relaxed solution, I used conflict-based search to resolve remaining collisions by delaying individual robots.

On a fixed map of 44 convex regions, all four robots maintained the required separation in **47 of 50 trials**. Route selection and repair solved 23 trials. Adding delays solved another 24.
