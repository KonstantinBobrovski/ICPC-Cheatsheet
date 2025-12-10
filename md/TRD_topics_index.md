# TRD Topics Index — Bratva.exe

Purpose: central index of topic pages to produce for the Team Reference Document (TRD). You asked for one MD file per topic; this index lists them and the planned order.

Format notes:
- Final TRD will be 24 pages, two columns per page. Each topic page should be sized to fit two columns (we'll provide compact templates).
- For each topic file I will include: short description, when to use, complexity, pitfalls, compact C++ template, 1 quick example, 1 medium example reference, and 3 quick tips.

Topics to create (one MD per topic):

1. LIS (O(n log n)) — length and reconstruction
2. Fenwick Tree (BIT) — point update/prefix sum; range add/point query; range add/range sum (two-BIT)
3. Disjoint Set Union (DSU) — union by rank, path compression, rollback note
4. Segment Tree — static size (array-backed / heap-style) basics: sum/min/max, kth, find-first
5. Segment Tree — dynamic/implicit + persistent notes
6. Dijkstra — PQ implementation, sparse/dense notes
7. Negative weights — Bellman-Ford, SPFA note, detection of negative cycles
8. Topological Sort — Kahn and DFS approaches, cycle detection
9. KMP — prefix function, pattern search, typical pitfalls
10. Knapsack — 0/1 DP, space-optimized, bounded/unbounded variants
11. SOS / Bitmask DP outline — SOS DP, iterate submasks, small-N bit DP patterns
12. Union of Intervals / Sweep-line — interval merging, event sweep, segment union length
13. `std::bitset` — fast bitset operations, masks, bitset tricks, fixed-size bitset usage
14. Trie (prefix tree) — insertion, search, prefix counting, memory/time tradeoffs
15. Radix techniques — radix sort for integers, radix-based counting, radix-trie notes
16. Output formatting & precision — `std::setprecision`, `std::fixed`, `std::scientific`, printing doubles safely
17. Useful Math snippets — `gcd`, `lcm`, modular arithmetic helpers, factorials and inverse factorials (nCr prep)
18. Erase-remove idiom — `remove` + `erase` pattern, `remove_if`, container-specific caveats

Next steps:
- Confirm this index. After confirmation I'll generate each topic file as `topic_<name>.md` (C++ templates by default). If you prefer Python templates instead, say so now.

---
File created: `d:\Projects\TDR\TRD_topics_index.md`
