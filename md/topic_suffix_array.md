# Суфиксен масив

Кратко описание: Изграждане на суфиксен масив с алгоритъм на удвояване (O(n log n)) и изчисляване на LCP с Kasai (O(n)). Полезен за заявки за поднизове, брой различни поднизове и много низови задачи.

- Сложност: конструиране O(n log n), LCP O(n)
- Памет: O(n)

Когато да се използва: търсене на подниз, броене на различни поднизове, заявки за шаблони върху всички суфикси.

```cpp
// Suffix Array (doubling) + Kasai LCP
#include <bits/stdc++.h>
using namespace std;

vector<int> build_sa(const string &s){
    int n = s.size();
    vector<int> sa(n), r(n+1), tmp(n+1);
    for(int i=0;i<n;i++){ sa[i]=i; r[i]= (unsigned char)s[i]; }
    r[n]=-1;
    for(int k=1;;k<<=1){
        auto cmp = [&](int a,int b){
            if(r[a]!=r[b]) return r[a]<r[b];
            int ra = (a+k<=n)? r[a+k] : -1;
            int rb = (b+k<=n)? r[b+k] : -1;
            return ra<rb;
        };
        sort(sa.begin(), sa.end(), cmp);
        tmp[sa[0]] = 0;
        for(int i=1;i<n;i++) tmp[sa[i]] = tmp[sa[i-1]] + (cmp(sa[i-1], sa[i])?1:0);
        for(int i=0;i<n;i++) r[i]=tmp[i];
        if(r[sa[n-1]]==n-1) break;
    }
    return sa;
}

vector<int> build_lcp(const string &s, const vector<int> &sa){
    int n = s.size();
    vector<int> rank(n), lcp(max(0,n-1));
    for(int i=0;i<n;i++) rank[sa[i]] = i;
    int h=0;
    for(int i=0;i<n;i++){
        if(rank[i]>0){
            int j = sa[rank[i]-1];
            while(i+h<n && j+h<n && s[i+h]==s[j+h]) h++;
            lcp[rank[i]-1] = h;
            if(h>0) h--;
        }
    }
    return lcp;
}

// Example usage:
// string s = "banana";
// auto sa = build_sa(s);
// auto lcp = build_lcp(s, sa);

```

Бележки:
- За много големи азбуки или критични към скорост задачи, използвайте алгоритми за изграждане на SA като SA-IS (O(n)).
- Много задачи изискват и суфиксни масиви върху целочислени масиви — преобразувайте стойностите към рангове първо.

