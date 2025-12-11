# Z-Algorithm — linear pattern matching

Short: compute Z-array (longest substring match with prefix) in O(n); alternative to KMP for substring search.

When to use: pattern matching, finding all occurrences of pattern in text, prefix matching problems.

Complexity: O(n + m) where n = text length, m = pattern length.

Pitfalls:
- Z-array is 0-indexed; be careful with boundary conditions.
- When matching pattern in text, use pattern + '$' + text as input string.
- Z[0] is often set to 0 or left undefined; avoid using it.

Compact C++ template:

```cpp
vector<int> z_algorithm(const string& s) {
  int n = s.size(); vector<int> z(n);
  int l = 0, r = 0;
  for (int i = 1; i < n; i++) {
    if (i <= r) z[i] = min(r - i + 1, z[i - l]);
    while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) l = i, r = i + z[i] - 1;
  }
  return z;
}
vector<int> z_search(const string& text, const string& pattern) {
  string s = pattern + "$" + text;
  auto z = z_algorithm(s);
  vector<int> occ;
  for (int i = pattern.size() + 1; i < s.size(); i++)
    if (z[i] == pattern.size()) occ.push_back(i - pattern.size() - 1);
  return occ;
}
```

Tips:
- Tip1: Faster and simpler than KMP in practice for many competitive programmers.
- Tip2: Use Z-array for period detection: if z[i] >= n-i, position i starts a period.
- Tip3: Works well with hashing and rolling hash for approximate matching.
