# Trie (префиксно дърво)

Кратко: дърво, съхраняващо низове по символи по ребрата. Полезно за префиксни заявки, auto-complete и база за Aho-Corasick.

Когато да се използва: много низове с общи префикси, срещания в речник, база за мулти-шаблонно търсене.

Сложност: insert/search O(дължина) на низ.

Капани:
- Тежко за памет за големи азбуки; компресирайте с maps или вектори с преобразуване на азбуката.

Компактен C++ шаблон (малки букви a-z):

```cpp
struct Node{ int next[26]; bool leaf=false; Node(){ fill(next,next+26,-1); } };
vector<Node> trie(1);
void insert(const string& s){ int v=0; for(char ch: s){ int c=ch-'a'; if(trie[v].next[c]==-1){ trie[v].next[c]=trie.size(); trie.emplace_back(); } v=trie[v].next[c]; } trie[v].leaf=true; }
bool find_str(const string& s){ int v=0; for(char ch:s){ int c=ch-'a'; if(trie[v].next[c]==-1) return false; v=trie[v].next[c]; } return trie[v].leaf; }
```

Съвети:
- Съвет1: За големи азбуки използвайте `unordered_map<char,int>` на върхове или компресирайте азбуката.
- Съвет2: Aho-Corasick изгражда failure връзки върху trie за мулти-шаблонно съвпадение.
