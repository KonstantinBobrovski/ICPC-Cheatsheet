# Lowest Common Ancestor (LCA) — binary lifting

Short: find the lowest common ancestor of two nodes in a tree using binary lifting; O(log n) per query after O(n log n) preprocessing.

When to use: tree LCA queries, distance queries on trees, tree path problems.

Complexity: O(n log n) preprocessing, O(log n) per query.

Pitfalls:
- Ensure depth is correctly computed during DFS.
- Handle 1-based vs 0-based indexing consistently.
- For multiple queries, binary lifting is faster than naive ancestor climbing.

Compact C++ template:

```cpp
const int LOGN = 20; vector<int> g[100005]; int up[100005][LOGN], depth[100005];
void dfs(int u, int p){ up[u][0] = p; for(int i = 1; i < LOGN; i++) up[u][i] = up[up[u][i-1]][i-1];
  for(int v : g[u]) if(v != p) { depth[v] = depth[u] + 1; dfs(v, u); }
}
int lca(int u, int v){ if(depth[u] < depth[v]) swap(u, v);
  int diff = depth[u] - depth[v];
  for(int i = 0; i < LOGN; i++) if((diff >> i) & 1) u = up[u][i];
  if(u == v) return u;
  for(int i = LOGN - 1; i >= 0; i--) if(up[u][i] != up[v][i]) u = up[u][i], v = up[v][i];
  return up[u][0];
}
```

Tips:
- Tip1: Distance between u and v is depth[u] + depth[v] - 2*depth[lca(u,v)].
- Tip2: Combine with other tree properties (subtree sums) using path decomposition.
- Tip3: For large trees (n > 10^5), use 2^20 arrays; adjust LOGN as needed.
