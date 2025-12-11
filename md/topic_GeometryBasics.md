# Geometry Basics — point-in-polygon, line intersection

Short: fundamental geometric predicates: point in polygon (ray casting), line segment intersection, closest point on segment.

When to use: polygon containment queries, segment intersection detection, geometry problem primitives.

Complexity: O(n) for point-in-polygon on n-vertex polygon; O(1) for segment intersection.

Pitfalls:
- Use long long or high precision for geometric calculations to avoid floating-point errors.
- Ray casting must handle edge cases: point on boundary, ray parallel to edge.
- Orientation test (cross product) determines left/right; use consistent signs.

Compact C++ template:

```cpp
struct Point { long long x, y; };
long long cross(Point a, Point b, Point c) { return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x); }
bool pointInConvexPolygon(Point p, vector<Point>& poly) {
  int n = poly.size();
  for (int i = 0; i < n; i++) {
    long long cp = cross(poly[i], poly[(i+1)%n], p);
    if (cp < 0) return false; // Assumes CCW polygon; change < to > for CW
  }
  return true;
}
bool onSegment(Point p, Point a, Point b) {
  return min(a.x, b.x) <= p.x && p.x <= max(a.x, b.x) &&
         min(a.y, b.y) <= p.y && p.y <= max(a.y, b.y);
}
bool segmentIntersect(Point a, Point b, Point c, Point d) {
  long long c1 = cross(a, b, c), c2 = cross(a, b, d);
  long long c3 = cross(c, d, a), c4 = cross(c, d, b);
  if ((c1 > 0 && c2 < 0) || (c1 < 0 && c2 > 0)) if ((c3 > 0 && c4 < 0) || (c3 < 0 && c4 > 0)) return true;
  if (c1 == 0 && onSegment(c, a, b)) return true;
  if (c2 == 0 && onSegment(d, a, b)) return true;
  if (c3 == 0 && onSegment(a, c, d)) return true;
  if (c4 == 0 && onSegment(b, c, d)) return true;
  return false;
}
```

Tips:
- Tip1: For point-in-polygon on non-convex polygons, use ray casting (horizontal ray from point, count boundary crossings).
- Tip2: Avoid floating-point division when possible; use cross products and integer arithmetic.
- Tip3: Combine segment intersection with binary search for closest intersection point.
