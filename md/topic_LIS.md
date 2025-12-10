# Longest Increasing Subsequence (LIS) — O(n log n)

Short: compute length (and optionally reconstruct) of the Longest Increasing Subsequence in O(n log n) using patience sorting / tails array.

When to use: reorder / minimal moves problems, longest subsequence queries, transform-cost problems.

Complexity: O(n log n) time, O(n) memory.

Pitfalls:
- Use lower_bound for strictly increasing? Use lower_bound for non-decreasing handling depending on problem requirement.
- Keep values in long long if input values may exceed int.
- To reconstruct, store predecessor indices and positions of tails.

Compact C++ template (length only):

```cpp
int lis_length(const vector<int>& a){
  vector<int> tails;
  for(int x: a){
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if(it==tails.end()) tails.push_back(x);
    else *it = x;
  }
  return (int)tails.size();
}
```

Reconstruction variant (indices) — sketch:
- Maintain `tails_val[len]` = value, `tails_idx[len]` = index, and `prev[i]` pointer. When placing a[i] at pos, set prev[i] = tails_idx[pos-1]. At end, follow tails_idx[last] via prev[] to reconstruct.

Example (quick): LIS of [3,1,2,1,8] => length 3 (1,2,8).

Tips:
- Tip1: For non-decreasing LIS allow equal values by using upper_bound instead.
- Tip2: Use coordinate compression when dealing with large values and additional BIT-based queries.
- Tip3: Keep both length-only and reconstruct templates in your cheatsheet.
