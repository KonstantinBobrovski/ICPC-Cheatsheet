# Coordinate Compression — mapping large ranges to small

Short: map large coordinate values to small indices (1 to k) while preserving relative order; enables sparse storage and efficient algorithms on dense-indexed structures.

When to use: large coordinate ranges, sparse 2D problems, segment tree on coordinate axes.

Complexity: O(n log n) for sorting and mapping, O(1) per coordinate lookup after compression.

Pitfalls:
- Preserve relative order of coordinates; use stable sort or handle ties carefully.
- When compressing multiple dimensions independently, ensure consistency in indexing.
- Remember to map back to original coordinates when outputting results.

Compact C++ template:

```cpp
vector<int> compress(const vector<int>& coords) {
  vector<int> sorted_coords = coords;
  sort(sorted_coords.begin(), sorted_coords.end());
  sorted_coords.erase(unique(sorted_coords.begin(), sorted_coords.end()), sorted_coords.end());
  
  vector<int> compressed(coords.size());
  for (int i = 0; i < coords.size(); i++) {
    compressed[i] = lower_bound(sorted_coords.begin(), sorted_coords.end(), coords[i]) - sorted_coords.begin() + 1;
  }
  return compressed;
}
// Example: coords = [1000000, 50, 1000000, 100] -> compressed = [3, 1, 3, 2]
// Mapping: 50->1, 100->2, 1000000->3
```

Tips:
- Tip1: For 2D problems, compress x and y separately; handle duplicate coordinates by unique().
- Tip2: When combining coordinate compression with events (add/remove), sort events by compressed coordinate.
- Tip3: Store original-to-compressed and compressed-to-original mappings for query-answer conversion.
