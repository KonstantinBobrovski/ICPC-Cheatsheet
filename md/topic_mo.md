# Mo's Algorithm

One-line: Offline sqrt-decomposition technique to answer many range queries with expensive add/remove operations.

When to use: Many static range queries (e.g., number of distinct elements, frequency-based answers) where updates are not required.

Complexity: O((N+Q) * sqrt(N)) typical, with per-add/remove cost depending on the problem.

Pitfalls: Order queries by blocks and R; coordinate compression may be necessary; careful with 0-based vs 1-based indices.

Template (C++):
```cpp
struct Query{int l,r,idx;};
long long mo_solve(int n, vector<Query>& qs, auto add, auto remove, auto answer){
  int B = max(1,(int)(sqrt(n)));
  sort(qs.begin(), qs.end(), [&](const Query&a,const Query&b){
    if(a.l/B != b.l/B) return a.l < b.l; return (a.l/B & 1) ? a.r > b.r : a.r < b.r;
  });
  int L=0,R=-1; for(auto &q: qs){ while(L>q.l) add(--L); while(R<q.r) add(++R); while(L<q.l) remove(L++); while(R>q.r) remove(R--); answer(q.idx); }
  return 0; }
```

Tips: Use Hilbert order for practical speedups; implement `add/remove` carefully and keep an external `res` that `answer` stores.
