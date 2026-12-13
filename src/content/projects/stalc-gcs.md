---
title: "Multi-Robot Trajectory Planning"
summary: "Coordinating robot paths through tight spaces while keeping formation."
year: "2026"
order: 2
links: {"Thesis": "https://jscholarship.library.jhu.edu/server/api/core/bitstreams/56b6cac5-105a-47e2-9d29-eb915510b76f/content"}
---

**2026 · Master's Thesis**

Multi-robot trajectory optimization using a unified STALC (traversal and overwatch coordination) + GCS (Graph of Convex Sets) formulation. Robots navigate through convex regions with Bezier curve trajectories while maintaining formation incentives, overwatch timing constraints, and temporal-spatial collision avoidance. Uses a relaxed-CBS pipeline with candidate path extraction, rounding, and conflict repair.

## Simulation

![Simulated robot paths showing coordinated movements through the environment.](/docs/stalc-traces.gif)
