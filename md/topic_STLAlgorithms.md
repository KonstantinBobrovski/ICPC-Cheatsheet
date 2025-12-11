# STL Алгоритми — сортиране, търсене и трансформации

Кратко: основни STL алгоритми: sort, двоично търсене (lower_bound/upper_bound), next_permutation, accumulate, transform, find_if, partition.

Когато да се използва: задачи за сортиране/търсене, генериране на пермутации, филтриране/трансформиране на контейнери.

Сложност: sort O(n log n), двоично търсене O(log n), пермутация O(n), transform O(n).

Капани:
- Двоичното търсене изисква сортиран вход; проверете преди извикване на lower_bound/upper_bound.
- next_permutation модифицира контейнера и връща false при достигане на последната пермутация.
- Сравнението на потребителски обекти със sort изисква компаратор; по подразбиране се използва оператор `<`.

Компактен C++ шаблон:

```cpp
#include <algorithm>
// Sort in descending order
sort(arr.begin(), arr.end(), greater<int>());
// Binary search
auto it = lower_bound(arr.begin(), arr.end(), x); // first >= x
auto it2 = upper_bound(arr.begin(), arr.end(), x); // first > x
// Find first element satisfying condition
auto pos = find_if(arr.begin(), arr.end(), [](int x) { return x > 5; });
// Count elements satisfying condition
int cnt = count_if(arr.begin(), arr.end(), [](int x) { return x % 2 == 0; });
// Prefix sum using transform
vector<int> prefix(arr.size());
partial_sum(arr.begin(), arr.end(), prefix.begin());
// Next permutation
do { /* process permutation */ } while (next_permutation(arr.begin(), arr.end()));
// Partition: move all satisfying elements to front
auto mid = partition(arr.begin(), arr.end(), [](int x) { return x > 5; });
```

Съвети:
- Съвет1: Използвайте lower_bound + upper_bound за намиране на диапазон от равни елементи; разликата дава брой.
- Съвет2: За потребителски компаратори на двойки, сортирайте по първи, после по втори: `[](pair<int,int> a, pair<int,int> b){ return a.first != b.first ? a.first < b.first : a.second < b.second; }`.
- Съвет3: stable_sort запазва относителния ред на равните елементи; малко по-бавно от sort, но полезно когато е нужно.

