# Treap / Rope (Implicit Treap)

Short description: Randomized binary search tree (treap) combining BST key-order with heap priorities. Implicit treap (rope) stores sequence by index and supports split/merge/insert/erase in O(log n).

- Complexity: O(log n) average per operation
- Memory: O(n)

Common operations: split by index, merge two treaps, insert at position, erase range, reverse range (with lazy flags).

```cpp
// Implicit Treap (sequence / rope) with split/merge, insert, erase
#include <bits/stdc++.h>
using namespace std;

struct Node{
    int val, pr, sz;
    bool rev;
    Node *l, *r;
    Node(int v):val(v),pr(rand()),sz(1),rev(false),l(nullptr),r(nullptr){}
};

int sz(Node* t){ return t ? t->sz : 0; }
void pull(Node* t){ if(t) t->sz = 1 + sz(t->l) + sz(t->r); }
void push(Node* t){ if(!t || !t->rev) return; t->rev=false; swap(t->l,t->r); if(t->l) t->l->rev ^= 1; if(t->r) t->r->rev ^= 1; }

// split by size: left gets first k elements
void split(Node* t, int k, Node*& a, Node*& b){
    if(!t){ a=b=nullptr; return; }
    push(t);
    if(sz(t->l) >= k){ // split left
        split(t->l, k, a, t->l);
        b = t; pull(b);
    } else {
        split(t->r, k - sz(t->l) - 1, t->r, b);
        a = t; pull(a);
    }
}

Node* merge(Node* a, Node* b){
    if(!a) return b;
    if(!b) return a;
    if(a->pr < b->pr){
        push(a);
        a->r = merge(a->r, b);
        pull(a);
        return a;
    } else {
        push(b);
        b->l = merge(a, b->l);
        pull(b);
        return b;
    }
}

// insert value v at position pos (0-indexed)
Node* insert(Node* root, int pos, int v){
    Node *a, *b;
    split(root, pos, a, b);
    Node* cur = new Node(v);
    return merge(merge(a, cur), b);
}

// erase range [l, r) (0-indexed)
Node* erase_range(Node* root, int l, int r){
    Node *a,*b,*c;
    split(root, l, a, b);
    split(b, r-l, b, c);
    // optionally delete nodes in b to free memory
    return merge(a,c);
}

// Example: reverse range [l,r)
Node* reverse_range(Node* root, int l, int r){
    Node *a,*b,*c;
    split(root, l, a, b);
    split(b, r-l, b, c);
    if(b) b->rev ^= 1;
    return merge(merge(a,b),c);
}

```

Notes:
- For ordered maps (key-based treap) store keys and maintain BST by key instead of implicit index.
- Treaps are easy to persist if desired (copy nodes on path), but persistent treaps increase memory by O(log n) per modification.

