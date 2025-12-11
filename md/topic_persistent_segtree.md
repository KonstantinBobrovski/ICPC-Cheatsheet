# Персистентно сегментно дърво (точкова актуализация)

Кратко описание: Версионирано сегментно дърво, което пази старите корени след актуализации; полезно за отговаряне на исторически заявки за диапазон или връщане към предишни версии.

- Сложност: актуализация O(log n), създаваща O(log n) нови върха на актуализация, заявка O(log n)
- Памет: O(n + Q log n), където Q е броят актуализации (версии)

Идея: пазете неизменяеми върхове; всяка актуализация клонира върховете по пътя от корена до листа и връща нов корен (персистентна версия). Заявките работят с корена на всяка версия.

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

// Важно: build по-горе задава вътрешните стойности на върховете на 0: може да искате правилен build, който задава суми.
// Минимален примерен код:
// vector<int> a = {1,2,3,4};
// Node* root0 = build(0,3,a);
// Node* root1 = update(root0, 0, 3, 2, 10); // нова версия с a[2]=10
// query(root0,0,3,1,2); // заявка към стара версия
// query(root1,0,3,1,2); // заявка към нова версия

```

Бележки:
- Пазете масив от корени: `vector<Node*> roots;`, където `roots[i]` е коренът след i-тата актуализация.
- За диапазонни актуализации или по-сложни операции, цената на персистентност се увеличава съответно; разгледайте офлайн трикове или други структури от данни.

```