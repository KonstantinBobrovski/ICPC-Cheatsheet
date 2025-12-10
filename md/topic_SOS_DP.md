# SOS / DP over Subsets (bitmask DP)

Short: compute values over all subsets efficiently using subset-convolution-like transforms (SOS) in O(n * 2^n).

When to use: problems requiring DP across subsets, fast zeta/moebius transforms on hypercube, counting functions on subsets.

Complexity: O(n * 2^n) typically.

Pitfalls:
- n ≤ 20 typically. Watch memory 2^n sizes.
- Understand whether you need superset or subset transform (direction matters).

Compact C++ template (subset zeta transform):

```cpp
// f[mask] -> sum over submasks g[mask]
void sos_zeta(vector<long long>& f,int n){
  for(int i=0;i<n;i++) for(int mask=0;mask<(1<<n);mask++) if(mask&(1<<i)) f[mask]+=f[mask^(1<<i)];
}
// inverse (moebius)
void sos_moebius(vector<long long>& f,int n){
  for(int i=0;i<n;i++) for(int mask=0;mask<(1<<n);mask++) if(mask&(1<<i)) f[mask]-=f[mask^(1<<i)];
}
```

Tips:
- Tip1: Use bit tricks to iterate submasks: for(int s=mask; s; s=(s-1)&mask) { ... } and include s=0 if needed.
- Tip2: For convolution on subsets consider FWHT (subset convolution is heavier).
