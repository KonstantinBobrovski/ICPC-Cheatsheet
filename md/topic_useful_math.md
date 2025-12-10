# Useful Math Snippets

Short: commonly used math utilities and tricks: gcd/lcm, modular arithmetic, fast exponentiation, combinatorics (n choose k precomputation), modular inverses, and overflow-safe multiplication.

When to use: number theory tasks, combinatorics, modular-counting, geometry helpers.

Pitfalls:
- Beware overflow when multiplying large long longs; use `__int128` when needed.
- Modular inverse exists only when modulus is prime (use extended gcd for general case).

Compact C++ snippets:

```cpp
long long modpow(long long a,long long e,long long mod){ long long r=1; while(e){ if(e&1) r=(__int128)r*a%mod; a=(__int128)a*a%mod; e>>=1; } return r; }
long long modinv(long long a,long long mod){ return modpow(a, mod-2, mod); } // mod prime
long long gcdll(long long a,long long b){ return b?gcdll(b,a%b):a; }
// precompute factorials and invfact mod P

```

Tips:
- Tip1: Use `__int128` for safe multiply before mod reduction.
- Tip2: Precompute factorials and inverse factorials for repeated nCk queries.
