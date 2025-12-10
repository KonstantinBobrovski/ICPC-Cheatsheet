# Output Precision / I/O formatting

Short: control floating output with `std::fixed`, `std::setprecision`, and fast I/O with `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`.

When to use: problems requiring exact decimal formatting or very large input sizes.

Complexity: formatting adds negligible time relative to algorithm runtime; prefer fast I/O for large data.

Pitfalls:
- `setprecision` affects number of digits after decimal when used with `fixed`.
- Use `printf`/`scanf` when micro-optimization needed (but keep safety in mind).

Common snippet:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
cout.setf(std::ios::fixed); cout<<setprecision(6)<<value<<"\n";
```

Tips:
- Tip1: For relative/absolute error checks, print at least 1e-6 precision, often 1e-9 for doubles in contests.
- Tip2: Use long double for more precision if needed and cast carefully.
