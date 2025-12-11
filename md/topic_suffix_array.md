# Suffix Array

Short description: Build the suffix array with a doubling algorithm (O(n log n)) and compute LCP with Kasai (O(n)). Useful for substring queries, number of distinct substrings, and many string problems.

- Complexity: construction O(n log n), LCP O(n)
- Memory: O(n)

When to use: substring search, counting distinct substrings, pattern queries over all suffixes.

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

Notes:
- For very large alphabets or speed-critical tasks, use SA construction algorithms like SA-IS (O(n)).
- Many problems also require suffix arrays on integer arrays — map values to ranks first.

