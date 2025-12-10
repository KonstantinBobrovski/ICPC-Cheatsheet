# Trie (prefix tree)

Short: tree storing strings by characters along edges. Useful for prefix queries, auto-complete, and Aho-Corasick base.

When to use: many strings with common prefixes, dictionary lookups, multi-pattern search base.

Complexity: insert/search O(length) per string.

Pitfalls:
- Memory heavy for large alphabets; compress with maps or vectors with alphabet mapping.

Compact C++ template (lowercase a-z):

```cpp
struct Node{ int next[26]; bool leaf=false; Node(){ fill(next,next+26,-1); } };
vector<Node> trie(1);
void insert(const string& s){ int v=0; for(char ch: s){ int c=ch-'a'; if(trie[v].next[c]==-1){ trie[v].next[c]=trie.size(); trie.emplace_back(); } v=trie[v].next[c]; } trie[v].leaf=true; }
bool find_str(const string& s){ int v=0; for(char ch:s){ int c=ch-'a'; if(trie[v].next[c]==-1) return false; v=trie[v].next[c]; } return trie[v].leaf; }
```

Tips:
- Tip1: For large alphabets use `unordered_map<char,int>` per node or compress alphabet.
- Tip2: Aho-Corasick builds failure links on trie for multi-pattern matching.
