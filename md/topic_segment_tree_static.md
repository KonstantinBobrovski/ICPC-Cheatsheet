# Segment Tree (static/array-backed)

Short: array-backed segment tree (heap-style) for range queries and point/range updates. Fast, low-overhead, cache-friendly.

When to use: range sum/min/max, kth-order queries (with frequency segtree), range assignment/add with lazy propagation.

Complexity: O(log n) per update/query, O(n) memory (4n safe bound).

Pitfalls:
- Use iterative or recursive variant; iterative (bottom-up) has smaller constant factors.
- For range updates with lazy propagation, keep careful push/pull semantics.
- Use 64-bit where sums can overflow.

Compact recursive C++ template (point update, range query):

```cpp
struct SegTree{
  int n; vector<long long> st;
  SegTree(int n):n(n),st(4*n,0){}
  void build(int p,int l,int r,const vector<long long>& a){
    if(l==r){ st[p]=a[l]; return; }
    int m=(l+r)>>1; build(p<<1,l,m,a); build(p<<1|1,m+1,r,a);
    st[p]=st[p<<1]+st[p<<1|1];
  }
  long long query(int p,int l,int r,int ql,int qr){
    if(ql>r||qr<l) return 0; if(ql<=l&&r<=qr) return st[p];
    int m=(l+r)>>1; return query(p<<1,l,m,ql,qr)+query(p<<1|1,m+1,r,ql,qr);
  }
  void update(int p,int l,int r,int idx,long long val){
    if(l==r){ st[p]+=val; return; }
    int m=(l+r)>>1; if(idx<=m) update(p<<1,l,m,idx,val); else update(p<<1|1,m+1,r,idx,val);
    st[p]=st[p<<1]+st[p<<1|1];
  }
};
```

Lazy propagation hint (range add): store `lazy[p]` and `push(p,l,r)` which applies `lazy[p]` to children.

Tips:
- Tip1: For static arrays, consider iterative segment tree for smaller constants.
- Tip2: For kth-order, store counts at nodes and walk tree to find k-th.
- Tip3: Reserve size 4*n or use next power-of-two iterative implementation.
