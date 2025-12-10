# Bellman-Ford / Negative Weights

Short: single-source shortest paths allowing negative edge weights and detecting negative cycles. O(n*m) time.

When to use: graphs with negative edges or when negative-cycle detection is needed.

Complexity: O(n*m).

Pitfalls:
- Slow for large graphs. SPFA sometimes faster but can degrade to worst-case; use with care.
- Watch for overflow when accumulating distances; use large sentinel.

Compact C++ template:

```cpp
vector<long long> bellman_ford(int s,int n,const vector<tuple<int,int,int>>& edges){
  const long long INF = (long long)4e18;
  vector<long long> d(n+1, INF); d[s]=0;
  for(int i=1;i<n;i++){
    bool changed=false;
    for(auto [u,v,w]: edges) if(d[u]!=INF && d[v]>d[u]+w){ d[v]=d[u]+w; changed=true; }
    if(!changed) break;
  }
  // optional: detect negative cycle reachable
  vector<char> neg(n+1,0);
  for(auto [u,v,w]: edges) if(d[u]!=INF && d[v]>d[u]+w) neg[v]=1;
  return d;
}
```

Tips:
- Tip1: For negative edges but no negative cycles repeated many times, use Johnson's reweighting with Dijkstra.
- Tip2: If you need to find nodes affected by negative cycles, propagate `neg` via BFS on graph.
