# STL Containers & Usage — choosing and using the right container

Short: reference for vector, deque, set, map, unordered_map, priority_queue; operations, complexity, and common pitfalls.

When to use: every competitive programming problem; select container based on required operations.

Complexity: See operations below; hash-based containers average O(1), tree-based O(log n).

Pitfalls:
- Erasing from vector/deque invalidates iterators; use erase-remove idiom or iterate carefully.
- unordered_map/set can have hash collisions causing O(n) worst-case; use map if worst-case matters.
- priority_queue is max-heap by default; use `greater<int>()` for min-heap.

Compact C++ template:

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

Tips:
- Tip1: Use vector for most cases; switch to set/map only if ordered access or O(log n) erase is needed.
- Tip2: For frequency counting, use map<element, count> or unordered_map for faster average.
- Tip3: When erasing from vector inside loop, use erase-remove idiom: `v.erase(remove_if(v.begin(), v.end(), pred), v.end())`.

