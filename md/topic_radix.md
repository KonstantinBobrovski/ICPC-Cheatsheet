# Radix / Radix Sort / Radix Trie

Short: radix sort sorts integers by processing digits (base B) in O(n * digits). Radix trie (binary trie) useful for xor maximization and fast inserts.

When to use: sorting integers fast (especially fixed-width), maximum xor pair queries, bitwise tries.

Complexity: O(n * w) where w is number of digits/bits (e.g., 32 or 64).

Pitfalls:
- Not comparison-based; careful with signed numbers. Use stable counting sort per digit for LSD radix.

Compact C++ templates:

Radix sort (32-bit integers, base 2^16):
```cpp
void radix_sort(vector<uint32_t>& a){
  int n=a.size(); vector<uint32_t> b(n);
  const int B=16, M=(1<<B);
  vector<int> cnt(M);
  // low bits
  fill(cnt.begin(),cnt.end(),0); for(auto x:a) cnt[x & (M-1)]++;
  for(int i=1;i<M;i++) cnt[i]+=cnt[i-1]; for(int i=n-1;i>=0;i--) b[--cnt[a[i] & (M-1)]] = a[i];
  // high bits
  fill(cnt.begin(),cnt.end(),0); for(auto x:b) cnt[(x>>B) & (M-1)]++;
  for(int i=1;i<M;i++) cnt[i]+=cnt[i-1]; for(int i=n-1;i>=0;i--) a[--cnt[(b[i]>>B)&(M-1)]] = b[i];
}
```

Binary trie (max xor):
```cpp
struct Node{ int ch[2]; Node(){ ch[0]=ch[1]=-1; } };
vector<Node> trie(1);
void insert_xor(uint32_t x){ int v=0; for(int b=31;b>=0;b--){ int c=(x>>b)&1; if(trie[v].ch[c]==-1){ trie[v].ch[c]=trie.size(); trie.emplace_back(); } v=trie[v].ch[c]; } }
uint32_t max_xor(uint32_t x){ int v=0; uint32_t res=0; for(int b=31;b>=0;b--){ int want=1-((x>>b)&1); if(trie[v].ch[want]!=-1){ res |= (1u<<b); v=trie[v].ch[want]; } else v=trie[v].ch[1-want]; } return res; }
```

Tips:
- Tip1: For large N use 16-bit RADIX passes to balance memory and speed.
- Tip2: For signed ints, flip sign bit before radix sort to sort correctly.
