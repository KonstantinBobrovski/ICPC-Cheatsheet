# Manacher's Algorithm — finding all palindromes

Short: find all palindromic substrings in O(n) using center expansion with memoization.

When to use: longest palindromic substring, palindrome counting, palindrome-based problems.

Complexity: O(n) time, O(n) space.

Pitfalls:
- Inserting '#' between characters handles both odd/even-length palindromes uniformly.
- Index mapping: palindrome at position i in expanded string corresponds to length 2*len[i]-1 in original.
- Ensure boundary checks when expanding; avoid out-of-bounds access.

Compact C++ template:

```cpp
vector<int> manacher(const string& s) {
  string t = "#";
  for (char c : s) { t += c; t += '#'; }
  int n = t.size();
  vector<int> p(n, 0);
  int center = 0, right = 0;
  for (int i = 1; i < n; i++) {
    if (i < right) p[i] = min(right - i, p[2 * center - i]);
    while (i + p[i] + 1 < n && t[i + p[i] + 1] == t[i - p[i] - 1]) p[i]++;
    if (i + p[i] > right) { center = i; right = i + p[i]; }
  }
  return p;
}
// p[i] = radius of palindrome centered at i (in expanded string)
// Palindrome spans [i-p[i], i+p[i]] in expanded string
```

Tips:
- Tip1: In original string, odd-length palindrome at position i (expanded) has length p[2*i+1].
- Tip2: Store p values and later query longest by max(p[i]).
- Tip3: Combine with hashing for substring-based palindrome problems.
