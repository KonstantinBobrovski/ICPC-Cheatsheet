# Основи на геометрията — точка в многоъгълник, пресичане на отсечки

Кратко: фундаментални геометрични предикати: точка в многоъгълник (ray casting), пресичане на отсечки, най-близка точка върху отсечка.

Когато да се използва: заявки за съдържане в многоъгълник, откриване на пресичане на отсечки, примитиви за геометрични задачи.

Сложност: O(n) за точка в n-върхов многоъгълник; O(1) за пресичане на отсечки.

Капани:
- Използвайте long long или висока точност за геометрични изчисления, за да избегнете грешки с плаваща запетая.
- Ray casting трябва да обработва гранични случаи: точка на границата, лъч паралелен на ребро.
- Тестът за ориентация (векторно произведение) определя ляво/дясно; използвайте последователни знаци.

Компактен C++ шаблон:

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

Съвети:
- Съвет1: За точка в неизпъкнал многоъгълник, използвайте ray casting (хоризонтален лъч от точката, брояне на пресичанията с границата).
- Съвет2: Избягвайте деление с плаваща запетая когато е възможно; използвайте векторни произведения и цялочислена аритметика.
- Съвет3: Комбинирайте пресичане на отсечки с двоично търсене за най-близка точка на пресичане.
