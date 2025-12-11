# Treap / Rope (Имплицитен Treap)

Кратко описание: Рандомизирано двоично дърво за търсене (treap), комбиниращо BST подредба по ключ с heap приоритети. Имплицитно treap (rope) съхранява последователност по индекс и поддържа split/merge/insert/erase в O(log n).

- Сложност: O(log n) средно на операция
- Памет: O(n)

Чести операции: split по индекс, merge на две treap-та, insert на позиция, erase на диапазон, reverse на диапазон (с lazy флагове).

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

Бележки:
- За подредени карти (treap по ключ), съхранявайте ключове и поддържайте BST по ключ вместо имплицитен индекс.
- Treap-та са лесни за персистиране ако е нужно (копиране на върхове по пътя), но персистентните treap-та увеличават паметта с O(log n) на модификация.

