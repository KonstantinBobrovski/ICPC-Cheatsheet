# Sparse Table

Накратко: Неизменяема RMQ структура, която отговаря на идемпотентни заявки (min/max/gcd) в O(1) след O(n log n) изграждане.

Когато да се използва: Статични масиви с много заявки за мин/макс/gcd на диапазон и без актуализации.

Сложност: Изграждане O(n log n), заявка O(1).

Капани: Работи само за идемпотентни операции (min/max/gcd); не е подходяща за сума, освен ако се използва идемпотентна трансформация.

Шаблон (C++):
```cpp
struct SparseTable {
  vector<vector<int>> st; vector<int> lg;
  SparseTable(const vector<int>& a){
    int n=a.size(), K=32-__builtin_clz(n);
    st.assign(K, vector<int>(n)); lg.assign(n+1,0);
    for(int i=2;i<=n;++i) lg[i]=lg[i/2]+1;
    for(int i=0;i<n;++i) st[0][i]=a[i];
    for(int k=1;k<K;++k) for(int i=0;i + (1<<k) <= n; ++i)
      st[k][i] = min(st[k-1][i], st[k-1][i + (1<<(k-1))]);
  }
  int query(int l,int r){ int k=lg[r-l+1]; return min(st[k][l], st[k][r-(1<<k)+1]); }
};
```

Съвети: Предизчислете `lg` за бързо k; заменете `min` с `max`/`gcd` при нужда. Използвайте 0-базирани индекси.
