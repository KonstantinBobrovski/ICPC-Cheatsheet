# Topological Sort

Short: linear ordering of vertices in a DAG. Use Kahn's algorithm (BFS) or DFS post-order.

When to use: dependency resolution, DAG DP, ordering constraints, scheduling.

Complexity: O(n+m).

Pitfalls:
- Graph must be acyclic. Detect cycles by checking processed nodes count.
- Use queue for Kahn; recursion depth for DFS may be an issue on large graphs.

Compact C++ templates:

Kahn (BFS):
```cpp
vector<int> kahn(int n,const vector<vector<int>>& g){
  vector<int> indeg(n+1,0), order; queue<int> q;
  for(int u=1;u<=n;u++) for(int v: g[u]) indeg[v]++;
  for(int u=1;u<=n;u++) if(indeg[u]==0) q.push(u);
  while(!q.empty()){ int u=q.front(); q.pop(); order.push_back(u); for(int v:g[u]) if(--indeg[v]==0) q.push(v); }
  if((int)order.size()!=n) return {}; // cycle
  return order;
}
```

DFS variant: reverse post-order.

Tips:
- Tip1: For lexicographically smallest topo, use min-heap instead of queue.
- Tip2: Use topo order to DP over DAG nodes.
