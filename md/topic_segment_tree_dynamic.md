# Segment Tree (dynamic / persistent / implicit)

Short: dynamic or persistent segment trees allocate nodes on demand (sparse) or create versions for rollbacks/immutable snapshots.

When to use: coordinates too large for dense arrays, persistent queries over time (kth on prefix), memory-limited sparse ranges.

Complexity: O(log C) per op (C = coordinate range or compressed size), memory O(#updates * log C) for persistent copies.

Pitfalls:
- Manage memory carefully; recursion depth on large ranges may be high.
- For persistent trees, reuse unchanged child pointers to share structure.

Compact C++ implicit node template (range sum):

```cpp
struct Node{ long long sum=0; Node *l=nullptr,*r=nullptr; };
Node* add(Node* v,int l,int r,int idx,long long delta){
  if(!v) v=new Node(); Node* u=new Node(*v);
  if(l==r){ u->sum += delta; return u; }
  int m=(l+r)>>1;
  if(idx<=m) u->l = add(v?u->l:nullptr,l,m,idx,delta);
  else u->r = add(v?u->r:nullptr,m+1,r,idx,delta);
  u->sum = (u->l?u->l->sum:0) + (u->r?u->r->sum:0);
  return u;
}
long long query(Node* v,int l,int r,int ql,int qr){ if(!v||ql>r||qr<l) return 0; if(ql<=l&&r<=qr) return v->sum; int m=(l+r)>>1; return query(v->l,l,m,ql,qr)+query(v->r,m+1,r,ql,qr); }
```

Tips:
- Tip1: Use pooling/arena allocator to avoid many small `new` calls.
- Tip2: Use coordinate compression to reduce C to number of distinct coordinates.
- Tip3: For persistent kth queries, build version for each prefix.
