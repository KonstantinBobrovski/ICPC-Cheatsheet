# STL Контейнери и употреба — избор и използване на правилния контейнер

Кратко: справочник за vector, deque, set, map, unordered_map, priority_queue; операции, сложност и чести капани.

Когато да се използва: всяка задача за състезателно програмиране; избирайте контейнер според изискваните операции.

Сложност: Вижте операциите по-долу; хеш-базирани контейнери средно O(1), дървовидни O(log n).

Капани:
- Изтриването от vector/deque инвалидира итераторите; използвайте erase-remove идиом или итерирайте внимателно.
- unordered_map/set могат да имат хеш колизии, причиняващи O(n) най-лош случай; използвайте map ако най-лошият случай има значение.
- priority_queue е max-heap по подразбиране; използвайте `greater<int>()` за min-heap.

Компактен C++ шаблон:

```cpp
// Vector: dynamic array, fast random access, slow erase middle
vector<int> v; v.push_back(x); v.pop_back(); v[i]; v.size(); sort(v.begin(), v.end());
// Deque: fast front/back operations
deque<int> dq; dq.push_back(x); dq.push_front(x); dq.pop_back(); dq.pop_front();
// Set: ordered, unique elements, O(log n) insert/find/erase
set<int> s; s.insert(x); s.erase(x); auto it = s.find(x); // returns end() if not found
// Map: key-value pairs, ordered by key, O(log n) operations
map<int, int> m; m[key] = val; m.erase(key); if (m.count(key)) {...}
// Unordered_map: hash-based, faster average but O(n) worst-case
unordered_map<int, int> um; um[key] = val; auto it = um.find(key);
// Priority queue (max-heap by default)
priority_queue<int> pq; pq.push(x); int top = pq.top(); pq.pop();
priority_queue<int, vector<int>, greater<int>> minpq; // min-heap
// Multiset/multimap: allow duplicate keys
multiset<int> ms; ms.insert(x); auto range = ms.equal_range(x); // [first, last) with key x
```

Съвети:
- Съвет1: Използвайте vector за повечето случаи; преминете към set/map само ако е нужен подреден достъп или O(log n) изтриване.
- Съвет2: За броене на честоти, използвайте map<element, count> или unordered_map за по-бързо средно.
- Съвет3: При изтриване от vector във вътрешен цикъл, използвайте erase-remove идиом: `v.erase(remove_if(v.begin(), v.end(), pred), v.end())`.

