# `std::bitset` and bit tricks

Short: `std::bitset<N>` provides fast bitwise operations, counting, shifts. Useful for compact sets and fast convolution-like shifts.

When to use: boolean DP over small domains, fast set operations, masks where N is compile-time constant.

Complexity: operations are O(N/word) but highly optimized.

Pitfalls:
- `std::bitset` requires compile-time size. For runtime-size use vector<uint64_t> or `boost::dynamic_bitset`.
- Beware operator overloads precedence in expressions.

Common operations:
```cpp
bitset<1000> b; b.set(5); b.reset(3); b.flip(); b<<=2; auto c = (b & other); size_t cnt = b.count();
```

Tips:
- Tip1: Use bitset for knapsack boolean DP: shift and OR trick.
- Tip2: Use builtin popcount `__builtin_popcountll` on words when using custom bit arrays.
