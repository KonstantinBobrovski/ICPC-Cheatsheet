# Knuth–Morris–Pratt (KMP) — търсене в низ

Кратко: намиране на срещания на шаблон в текст в O(n+m) чрез предизчисляване на префикс-функцията (pi).

Когато да се използва: точно търсене на подниз, изчисления на граници, низови автомати.

Сложност: O(n+m).

Капани:
- Грешка с единица в индексирането на префикс-функцията; бъдете последователни (0-базирано или 1-базирано).
- Големите азбуки не влияят на сложността, но могат да повлияят на избора на имплементация.

Компактен C++ шаблон:

```cpp
vector<int> prefix_function(const string& s){
  int n=s.size(); vector<int> pi(n); for(int i=1;i<n;i++){ int j=pi[i-1]; while(j>0 && s[i]!=s[j]) j=pi[j-1]; if(s[i]==s[j]) ++j; pi[i]=j; }
  return pi;
}
vector<int> kmp_search(const string& t,const string& p){
  string s = p + '#' + t; auto pi = prefix_function(s); vector<int> occ;
  for(int i=(int)p.size()+1;i<(int)s.size();i++) if(pi[i]==(int)p.size()) occ.push_back(i-2*(int)p.size());
  return occ; // starting indices in t
}
```

Съвети:
- Съвет1: Използвайте pi за минимални циклични ротации и проверки за периодичност.
- Съвет2: За множество шаблони, разгледайте Aho-Corasick.
