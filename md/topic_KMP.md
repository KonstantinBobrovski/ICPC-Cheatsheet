# Knuth–Morris–Pratt (KMP) — string searching

Short: find occurrences of a pattern in text in O(n+m) by precomputing the prefix-function (pi).

When to use: exact substring search, border computations, string automata.

Complexity: O(n+m).

Pitfalls:
- Off-by-one in prefix function indexing; be consistent (0-based or 1-based).
- Large alphabets don't affect complexity but may affect implementation choices.

Compact C++ template:

```cpp
vector<int> prefix_function(const string& s){
  int n=s.size(); vector<int> pi(n); for(int i=1;i<n;i++){ int j=pi[i-1]; while(j>0 && s[i]!=s[j]) j=pi[j-1]; if(s[i]==s[j]) ++j; pi[i]=j; }
  return pi;
}
vector<int> kmp_search(const string& t,const string& p){
  string s = p + '#' + t; auto pi = prefix_function(s); vector<int> occ;
  for(int i=(int)p.size()+1;i<(int)s.size();i++) if(pi[i]==(int)p.size()) occ.push_back(i-2*(int)p.size());
  return occ; // starting indices in t
}
```

Tips:
- Tip1: Use pi for minimal cyclic rotations and periodicity checks.
- Tip2: For multiple patterns, consider Aho-Corasick.
