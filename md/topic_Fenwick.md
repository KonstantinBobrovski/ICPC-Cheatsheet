# Fenwick Tree / Binary Indexed Tree (BIT)

Short: supports prefix-sum queries and point updates in O(log n). Variants: range-update/point-query, range-query/point-update, 2D BIT.

When to use: prefix sums, inversion counting, frequency arrays, coordinate-compressed index queries.

Complexity: O(log n) update/query, O(n log n) construction (or O(n) via building from array with adds).

Pitfalls:
- 1-based indexing simplifies implementation.
- Beware of index overflow when using `i += i & -i` on size types.
- Use long long for sums when values large.

Compact C++ template:

```cpp
struct Fenwick{
  int n; vector<long long> f;
  Fenwick(int n):n(n),f(n+1,0){}
  void add(int i, long long delta){ for(; i<=n; i+=i&-i) f[i]+=delta; }
  long long sum(int i){ long long r=0; for(; i>0; i-=i&-i) r+=f[i]; return r; }
  long long range_sum(int l,int r){ return sum(r)-sum(l-1); }
};
```

Tips:
- Tip1: For inversion count, iterate from right and query prefix counts.
- Tip2: Use coordinate compression when elements aren't small indices.
- Tip3: Implement range-add/point-get with two BITs when needed.
