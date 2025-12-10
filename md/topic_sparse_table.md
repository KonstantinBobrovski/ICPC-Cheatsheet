# Sparse Table

One-line: Immutable-range RMQ structure that answers idempotent queries (min/max/gcd) in O(1) after O(n log n) build.

When to use: Static arrays with many range-min/max/gcd queries and no updates.

Complexity: Build O(n log n), query O(1).

Pitfalls: Only works for idempotent operations (min/max/gcd); not suitable for sum unless using idempotent transform.

Template (C++):
```cpp
struct SparseTable {
  vector<vector<int>> st; vector<int> lg;
  SparseTable(const vector<int>& a){
    int n=a.size(), K=32-__builtin_clz(n);
    st.assign(K, vector<int>(n)); lg.assign(n+1,0);
    for(int i=2;i<=n;++i) lg[i]=lg[i/2]+1;
    for(int i=0;i<n;++i) st[0][i]=a[i];
    for(int k=1;k<K;++k) for(int i=0;i + (1<<k) <= n; ++i)
      st[k][i] = min(st[k-1][i], st[k-1][i + (1<<(k-1))]);
  }
  int query(int l,int r){ int k=lg[r-l+1]; return min(st[k][l], st[k][r-(1<<k)+1]); }
};
```

Tips: Precompute `lg` for fast k; swap `min` with `max`/`gcd` as needed. Use zero-based indices.
