# Suffix Automaton

One-line: Compact automaton that represents all substrings of a string; supports distinct-substring counts and occurrence queries.

When to use: Substring frequency/occurrence queries, number of distinct substrings, longest common substring problems.

Complexity: Build O(n) (amortized), memory O(n * alphabet factor).

Pitfalls: Watch memory for large alphabets; avoid storing large maps per state for tight memory budgets.

# Suffix Automaton

One-line: Compact automaton that represents all substrings of a string; supports distinct-substring counts and occurrence queries.

When to use: Substring frequency/occurrence queries, number of distinct substrings, longest common substring problems.

Complexity: Build O(n) (amortized), memory O(n * alphabet factor).

Pitfalls: Watch memory for large alphabets; avoid storing large maps per state for tight memory budgets.

Template (C++):
```cpp
struct SA {
  struct Node { int link, len; unordered_map<char,int> next; };
  vector<Node> st; int last=0;
  SA(int n=0){ st.reserve(2*n); st.push_back({-1,0,{}}); }
  void extend(char c){
    int cur = st.size(); st.push_back({0, st[last].len+1, {}});
    int p = last;
    for(; p!=-1 && !st[p].next.count(c); p=st[p].link) st[p].next[c]=cur;
    if(p==-1) st[cur].link=0;
    else{
      int q = st[p].next[c];
      if(st[p].len+1 == st[q].len) st[cur].link = q;
      else{
        int clone = st.size(); st.push_back(st[q]);
        st[clone].len = st[p].len+1;
        for(; p!=-1 && st[p].next[c]==q; p=st[p].link) st[p].next[c]=clone;
        st[q].link = st[cur].link = clone;
      }
    }
    last = cur;
  }
};
```

Tips: For counting occurrences, propagate end-pos counts from longer to shorter states (topological by len).
