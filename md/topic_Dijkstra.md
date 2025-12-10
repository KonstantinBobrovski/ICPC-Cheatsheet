# Dijkstra (shortest paths, non-negative weights)

Short: single-source shortest paths for non-negative edge weights using a priority queue; use min-heap. For integer weights and dense graphs consider Dial or radix-heap optimizations.

When to use: graphs with non-negative weights, many shortest-path queries from single source.

Complexity: O((n+m) log n) with binary heap; O(m + n log C) with radix-heap for integer weights.

Pitfalls:
- Dijkstra does not handle negative edges — use Bellman-Ford or Johnson's algorithm.
- Avoid relaxing outdated distances by checking popped distance.

Compact C++ template:

```cpp
using pll = pair<long long,int>;
vector<long long> dijkstra(int s,int n,const vector<vector<pair<int,int>>>& g){
  vector<long long> dist(n+1, (long long)4e18);
  priority_queue<pll,vector<pll>,greater<pll>> pq;
  dist[s]=0; pq.push({0,s});
  while(!pq.empty()){
    auto [d,u]=pq.top(); pq.pop(); if(d!=dist[u]) continue;
    for(auto [v,w]: g[u]) if(dist[v]>d+w){ dist[v]=d+w; pq.push({dist[v],v}); }
  }
  return dist;
}
```

Tips:
- Tip1: Use 0-1 BFS for edges with weights 0/1.
- Tip2: For many sources, consider multi-source Dijkstra or rerooting techniques.
- Tip3: Use adjacency lists with pairs (to, weight) and reserve vector sizes.
