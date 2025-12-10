# Erase–Remove Idiom and Container Erase Patterns

Short: C++ `erase-remove` idiom removes elements matching a predicate efficiently from sequence containers. For associative containers use `erase(it)` while iterating safely.

When to use: filter elements from `vector`, `deque`, or remove-by-value.

Complexity: `erase-remove` is O(n).

Pitfalls:
- `v.erase(remove(v.begin(), v.end(), x), v.end());` removes by value.
- For predicate: `v.erase(remove_if(v.begin(), v.end(), pred), v.end());`.
- When erasing while iterating maps/sets, use `it = m.erase(it)` in C++11+.

Examples:

```cpp
vector<int> v = {1,2,3,2,4}; v.erase(remove(v.begin(), v.end(), 2), v.end());
for(auto it = m.begin(); it!=m.end();){ if(cond(*it)) it = m.erase(it); else ++it; }
```

Tips:
- Tip1: `remove` shifts elements and returns new logical end — always pair with `erase`.
- Tip2: For performance, prefer swap-and-pop for removing when order doesn't matter.
