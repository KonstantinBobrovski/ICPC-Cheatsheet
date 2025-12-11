# Алгоритъм на Мо

Накратко: Офлайн sqrt-декомпозиция за отговаряне на много заявки за диапазон с скъпи операции add/remove.

Когато да се използва: Много статични заявки за диапазон (напр. брой различни елементи, отговори базирани на честоти), когато актуализации не са необходими.

Сложност: O((N+Q) * sqrt(N)) типично, с цена на add/remove в зависимост от задачата.

Капани: Подредете заявките по блокове и R; може да е нужна компресия на координати; внимавайте с 0-базирани срещу 1-базирани индекси.

Шаблон (C++):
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

Съвети: Използвайте поредица на Hilbert за практически ускорения; имплементирайте `add/remove` внимателно и пазете външен `res`, който `answer` запазва.
