# Two Pointers / Sliding Window — linear traversal

Short: maintain two pointers or a window on an array/string; advance both in a coordinated manner to solve range/subarray problems in linear time.

When to use: subarray sum problems, substring matching, range queries on sorted data.

Complexity: O(n) single pass; O(n log n) if binary search involved per iteration.

Pitfalls:
- Ensure pointers never cross unintentionally; check loop conditions carefully.
- For unsorted data, two pointers may not work directly; preprocess if necessary.
- Distinct from binary search: two pointers are typically for finding ranges, not individual elements.

Compact C++ template:

```cpp
// Longest subarray with sum <= target
int longestSubarray(vector<int>& arr, int target) {
  int left = 0, maxLen = 0, sum = 0;
  for (int right = 0; right < arr.size(); right++) {
    sum += arr[right];
    while (sum > target && left <= right) sum -= arr[left++];
    maxLen = max(maxLen, right - left + 1);
  }
  return maxLen;
}
// Two pointers on sorted array: count pairs with sum = target
int countPairs(vector<int>& arr, int target) {
  int left = 0, right = arr.size() - 1, count = 0;
  while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) count++, left++, right--;
    else if (sum < target) left++;
    else right--;
  }
  return count;
}
```

Tips:
- Tip1: Use sliding window for contiguous subarrays; use two-pointer scan for 2-sum variants on sorted input.
- Tip2: Maintain invariants (e.g., sum <= target) as pointers move; update aggregate values incrementally.
- Tip3: Combine with hash map for substring problems (e.g., longest substring with k distinct characters).
