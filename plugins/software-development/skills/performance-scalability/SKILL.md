---
name: performance-scalability
description: Compare clear standard algorithms with proposed optimizations, use evidence-based performance analysis, and apply significant optimizations only after approval.
---
# Performance & Scalability
## Baseline
- Measure or profile before making performance claims. Separate measured benchmark results from theoretical complexity and informed estimates.
- Prefer genuinely asynchronous I/O where useful, bounded concurrency, cancellation, efficient memory use, and sensible resource lifetimes.
- Review N+1 queries, indexes, query plans, caching consistency, contention, throughput and latency in context.
- Consider future horizontal scale without prematurely introducing sharding, distributed caches, or complex services.
## Compare before optimizing
When meaningful algorithmic optimization is possible, show a clear standard implementation and an optimized alternative. Compare time and space complexity, readability, maintenance cost, scalability, assumptions, and any actual benchmark data.
Do not fabricate percentage improvements. Prefer the simpler implementation when optimization has no demonstrated or compelling benefit.
## Approval
Do not replace the standard algorithm or make significant performance-driven structural changes until the user explicitly chooses the optimized alternative. Trivial safe improvements that do not materially change behavior or architecture can be included in normal implementation scope.
## Output
Present baseline, optimized approach, evidence level, tradeoffs, measurement plan, and a decision point. All code and documentation in English.
