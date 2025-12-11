# Radix / Radix сортиране / Radix Trie

Кратко: radix сортиране сортира цели числа по цифри (база B) в O(n * цифри). Radix trie (двоичен trie) е полезен за максимизиране на xor и бързи вмъквания.

Когато да се използва: бързо сортиране на цели числа (особено с фиксирана дължина), заявки за максимален xor на двойка, битови tries.

Сложност: O(n * w), където w е броят цифри/битове (напр. 32 или 64).

Капани:
- Не е сравнително базирано; внимавайте с числа със знак. Използвайте стабилно counting sort на цифра за LSD radix.

Компактни C++ шаблони:

Radix сортиране (32-битови цели числа, база 2^16):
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

Двоичен trie (макс xor):
```cpp
struct Node{ int ch[2]; Node(){ ch[0]=ch[1]=-1; } };
vector<Node> trie(1);
void insert_xor(uint32_t x){ int v=0; for(int b=31;b>=0;b--){ int c=(x>>b)&1; if(trie[v].ch[c]==-1){ trie[v].ch[c]=trie.size(); trie.emplace_back(); } v=trie[v].ch[c]; } }
uint32_t max_xor(uint32_t x){ int v=0; uint32_t res=0; for(int b=31;b>=0;b--){ int want=1-((x>>b)&1); if(trie[v].ch[want]!=-1){ res |= (1u<<b); v=trie[v].ch[want]; } else v=trie[v].ch[1-want]; } return res; }
```

Съвети:
- Съвет1: За голямо N използвайте 16-битови RADIX преминавания за баланс на памет и скорост.
- Съвет2: За цели числа със знак, обърнете знаковия бит преди radix сортиране за правилно сортиране.
