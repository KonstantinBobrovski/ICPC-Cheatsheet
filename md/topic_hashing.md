# Rolling / String Hashing

One-line: Fast probabilistic string comparison using polynomial rolling hashes; useful for equality and substring checks.

When to use: Compare substrings in O(1) after O(n) preprocess, detect repeats, string deduplication, palindrome checks.

Complexity: Precompute O(n), query O(1). Double hashing reduces collision probability.

Pitfalls: Single-modulus can collide; use two moduli or 64-bit randomized base; be careful with overflow.

Template (C++):
```cpp
using ull = unsigned long long;
struct RH {
  vector<ull> h, p; ull B;
  RH(const string &s, ull B_=1315423911ull): B(B_){
    int n=s.size(); h.assign(n+1,0); p.assign(n+1,1);
    for(int i=0;i<n;++i){ h[i+1]=h[i]*B + (unsigned char)s[i]; p[i+1]=p[i]*B; }
  }
  ull get(int l,int r){ // [l,r)
    return h[r] - h[l]*p[r-l];
  }
};
```

Tips: For safety use two different bases/moduli or the 128-bit/64-bit trick (splitmix64 seed). Use `get(l,r)` for substring hash.
