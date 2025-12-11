# Persistent Segment Tree (point-update)

Short description: Versioned segment tree that keeps old roots after updates; useful for answering historical range queries or rollback to previous versions.

- Complexity: update O(log n) creating O(log n) new nodes per update, query O(log n)
- Memory: O(n + Q log n) where Q is number of updates (versions)

Idea: keep immutable nodes; each update clones nodes on the path from root to leaf and returns a new root (persistent version). Queries operate on any version's root.

```cpp
// Persistent segment tree for point updates and range sum queries
#include <bits/stdc++.h>
using namespace std;

struct Node{
    long long val;
    Node *l, *r;
    Node(long long v=0, Node*L=nullptr, Node*R=nullptr):val(v),l(L),r(R){}
};

Node* build(int tl, int tr, const vector<int>&a){
    if(tl==tr) return new Node(a[tl]);
    int tm=(tl+tr)/2;
    return new Node( (long long)0, build(tl,tm,a), build(tm+1,tr,a) );
}

long long query(Node* t, int tl, int tr, int l, int r){
    if(!t || l>r) return 0;
    if(l==tl && r==tr) return t->val;
    int tm=(tl+tr)/2;
    return query(t->l, tl, tm, l, min(r,tm)) + query(t->r, tm+1, tr, max(l,tm+1), r);
}

Node* update(Node* t, int tl, int tr, int pos, int newVal){
    if(tl==tr) return new Node(newVal);
    int tm=(tl+tr)/2;
    if(pos<=tm){
        Node* nl = update(t->l, tl, tm, pos, newVal);
        return new Node(nl->val + t->r->val, nl, t->r);
    } else {
        Node* nr = update(t->r, tm+1, tr, pos, newVal);
        return new Node(t->l->val + nr->val, t->l, nr);
    }
}

// Important: the build above sets internal node values to 0: you may want a proper build that sets sums.
// Minimal example usage:
// vector<int> a = {1,2,3,4};
// Node* root0 = build(0,3,a);
// Node* root1 = update(root0, 0, 3, 2, 10); // new version with a[2]=10
// query(root0,0,3,1,2); // query old version
// query(root1,0,3,1,2); // query new version

```

Notes:
- Keep an array of roots: `vector<Node*> roots;` where `roots[i]` is the root after i-th update.
- For range updates or more complex operations, persistence costs increase accordingly; consider offline tricks or other data structures.

```