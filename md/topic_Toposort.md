# Топологично сортиране

Кратко: линейно подреждане на върхове в DAG. Използвайте алгоритъм на Кан (BFS) или DFS post-order.

Когато да се използва: разрешаване на зависимости, DAG DP, ограничения за подредба, планиране.

Сложност: O(n+m).

Капани:
- Графът трябва да е ацикличен. Откривайте цикли чрез проверка на броя обработени върхове.
- Използвайте опашка за Кан; дълбочината на рекурсия за DFS може да е проблем при големи графи.

Компактни C++ шаблони:

Кан (BFS):
```cpp
vector<int> kahn(int n,const vector<vector<int>>& g){
  vector<int> indeg(n+1,0), order; queue<int> q;
  for(int u=1;u<=n;u++) for(int v: g[u]) indeg[v]++;
  for(int u=1;u<=n;u++) if(indeg[u]==0) q.push(u);
  while(!q.empty()){ int u=q.front(); q.pop(); order.push_back(u); for(int v:g[u]) if(--indeg[v]==0) q.push(v); }
  if((int)order.size()!=n) return {}; // cycle
  return order;
}
```

DFS вариант: обратен post-order.

Съвети:
- Съвет1: За лексикографски най-малко топо, използвайте min-heap вместо опашка.
- Съвет2: Използвайте топо ред за DP по DAG върхове.
