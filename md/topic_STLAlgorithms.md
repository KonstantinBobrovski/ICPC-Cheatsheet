# STL Algorithms — sorting, searching, and transformations

Short: essential STL algorithms: sort, binary search (lower_bound/upper_bound), next_permutation, accumulate, transform, find_if, partition.

When to use: sorting/searching tasks, generating permutations, filtering/transforming containers.

Complexity: sort O(n log n), binary search O(log n), permutation O(n), transform O(n).

Pitfalls:
- Binary search requires sorted input; verify before calling lower_bound/upper_bound.
- next_permutation modifies the container and returns false when reaching the last permutation.
- Comparing custom objects with sort requires a comparator; default uses `<` operator.

Compact C++ template:

```cpp
#include <algorithm>
// Sort in descending order
sort(arr.begin(), arr.end(), greater<int>());
// Binary search
auto it = lower_bound(arr.begin(), arr.end(), x); // first >= x
auto it2 = upper_bound(arr.begin(), arr.end(), x); // first > x
// Find first element satisfying condition
auto pos = find_if(arr.begin(), arr.end(), [](int x) { return x > 5; });
// Count elements satisfying condition
int cnt = count_if(arr.begin(), arr.end(), [](int x) { return x % 2 == 0; });
// Prefix sum using transform
vector<int> prefix(arr.size());
partial_sum(arr.begin(), arr.end(), prefix.begin());
// Next permutation
do { /* process permutation */ } while (next_permutation(arr.begin(), arr.end()));
// Partition: move all satisfying elements to front
auto mid = partition(arr.begin(), arr.end(), [](int x) { return x > 5; });
```

Tips:
- Tip1: Use lower_bound + upper_bound to find range of equal elements; difference gives count.
- Tip2: For custom comparators on pairs, sort by first then second: `[](pair<int,int> a, pair<int,int> b){ return a.first != b.first ? a.first < b.first : a.second < b.second; }`.
- Tip3: stable_sort preserves relative order of equal elements; slightly slower than sort but useful when needed.

