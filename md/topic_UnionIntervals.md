# Union of Intervals / Sweep Line

Short: compute union length, count overlaps, or process interval events using sweep-line (sort endpoints and sweep with counters).

When to use: interval coverage, active segments, scheduling conflicts, measure union length.

Complexity: O(n log n) for sorting endpoints.

Pitfalls:
- Handle inclusive/exclusive endpoints consistently.
- For many queries dynamic structures (segment tree or ordered set) may be needed.

Compact C++ approach (union length):

```cpp
long long union_length(vector<pair<long long,long long>>& segs){
  sort(segs.begin(), segs.end()); long long ans=0, curL=-9e18, curR=-9e18;
  for(auto [l,r]: segs){ if(r<l) swap(l,r); if(l>curR){ ans += curR - curL; curL=l; curR=r; } else curR = max(curR, r); }
  ans += max(0LL, curR - curL); return ans;
}
```

Tips:
- Tip1: Use coordinate compression + segment tree for dynamic interval union queries.
- Tip2: Use event array of (x, type) where type=+1 for start, -1 for end to count overlaps.
