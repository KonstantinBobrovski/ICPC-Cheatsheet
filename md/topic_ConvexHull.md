# Convex Hull — Graham scan / Monotone chain

Short: compute the convex hull of a point set in O(n log n) using sorted points and angle sweep.

When to use: computational geometry, polygon containment, extremal point queries.

Complexity: O(n log n) for sorting, O(n) for hull construction.

Pitfalls:
- Collinear points handling: decide whether to include them (affects output size).
- Ensure consistent orientation (clockwise or counter-clockwise); cross product sign determines turn direction.
- 2D cross product: (p2-p1) × (p3-p1) = (p2.x-p1.x)*(p3.y-p1.y) - (p2.y-p1.y)*(p3.x-p1.x).

Compact C++ template:

```cpp
struct Point { long long x, y; };
long long cross(Point o, Point a, Point b) {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}
vector<Point> convexHull(vector<Point> p) {
  int n = p.size(), k = 0;
  if (n <= 3) return p;
  sort(p.begin(), p.end(), [](Point a, Point b) { return a.x < b.x || (a.x == b.x && a.y < b.y); });
  vector<Point> h(2 * n);
  // Lower hull
  for (int i = 0; i < n; i++) {
    while (k >= 2 && cross(h[k-2], h[k-1], p[i]) <= 0) k--;
    h[k++] = p[i];
  }
  // Upper hull
  for (int i = n - 2, t = k + 1; i >= 0; i--) {
    while (k >= t && cross(h[k-2], h[k-1], p[i]) <= 0) k--;
    h[k++] = p[i];
  }
  h.resize(k - 1); return h;
}
```

Tips:
- Tip1: Use `<=` in cross product check to exclude collinear points; use `<` to include them.
- Tip2: Resulting hull is counter-clockwise; reverse if clockwise needed.
- Tip3: For monotone chain variant, build lower hull then upper hull separately.
