# Disjoint Set Union (DSU / Union-Find)

Short: maintain disjoint sets with union and find operations. Use union by size/rank + path compression for near-constant amortized time.

When to use: Kruskal MST, connected components, offline connectivity, DSU on tree, rollback-DSU for divide-and-conquer.

Complexity: amortized ~O(α(n)) per operation.

Pitfalls:
- Remember to return representative from find. Avoid recursive find in deep calls unless tail recursion is guaranteed.
- For rollback DSU, avoid path compression; maintain stack of changes.

Compact C++ template:

```cpp
struct DSU{
  int n; vector<int> p, sz;
  DSU(int n):n(n),p(n+1),sz(n+1,1){ iota(p.begin(), p.end(), 0); }
  int find(int a){ while(a!=p[a]) a=p[a]; return a; }
  bool unite(int a,int b){ a=find(a); b=find(b); if(a==b) return false; if(sz[a]<sz[b]) swap(a,b); p[b]=a; sz[a]+=sz[b]; return true; }
};
```

Rollback hint:
- Save changes to `p` and `sz` on a stack and undo in reverse when reverting updates.

Tips:
- Tip1: Use 1-based nodes if input follows it.
- Tip2: Store extra data (component size, sum) at root and update on union.
- Tip3: For offline queries, add unions in time and answer with divide-and-conquer + rollback.
