# Knapsack (0/1, unbounded)

Short: classic DP family. 0/1 knapsack: choose items each at most once. Unbounded: items repeated unlimited times. Use bitset optimizations when weights small.

When to use: bounded optimization under capacity constraints.

Complexity: typical DP O(n*W) where W is capacity. Use meet-in-the-middle for n~40 and small weights.

Pitfalls:
- Use reverse iteration for 0/1 knapsack (to avoid reuse in same iteration).
- Watch memory for large W; use bitset or sparse DP where possible.

Compact C++ templates:

0/1 knapsack (values only):
```cpp
vector<long long> knapsack01(int n,int W,const vector<int>& w,const vector<int>& val){
  vector<long long> dp(W+1,0);
  for(int i=0;i<n;i++) for(int cap=W;cap>=w[i];cap--) dp[cap]=max(dp[cap], dp[cap-w[i]]+val[i]);
  return dp;
}
```

Unbounded knapsack:
```cpp
for(int i=0;i<n;i++) for(int cap=w[i];cap<=W;cap++) dp[cap]=max(dp[cap], dp[cap-w[i]]+val[i]);
```

Tips:
- Tip1: For boolean reachable weights only, use `bitset` and shifts for very fast O(W/word) operations.
- Tip2: For small n (≤40) use meet-in-the-middle to enumerate subsets.
