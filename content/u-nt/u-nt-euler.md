---
id: u-nt-euler
summary: 欧拉函数、Euler 定理与 Fermat 小定理、Wilson 定理，以及刻画幂的周期的“阶”。
---

# 直觉

把 $3$ 的各次幂模 $7$ 写出来：

$$3,\ 2,\ 6,\ 4,\ 5,\ 1,\ 3,\ 2,\ 6,\ 4,\ 5,\ 1,\ \dots$$

每 $6$ 项循环一次。换成 $2$ 的幂：$2,4,1,2,4,1,\dots$，周期是 $3$。无论底数是几（只要不是 $7$ 的倍数），到第 $6$ 次幂一定回到 $1$。这不是巧合：$6=7-1$ 正是与 $7$ 互素的剩余类的个数。

背后的道理出奇地简单。模 $7$ 的非零剩余 $\{1,2,3,4,5,6\}$ 每个都乘以 $3$，得到 $\{3,6,2,5,1,4\}$——还是这六个数，只是换了顺序。把两组数分别乘起来，两个乘积模 $7$ 相等，而后一组的乘积比前一组多出因子 $3^6$，约去公共的部分就得到 $3^6\equiv1$。这就是 Fermat 小定理，把素数 $7$ 换成一般的模 $n$ 就是 Euler 定理。

有了它，$7^{222}$ 的末两位、$2^{100}$ 模 $13$ 的余数这类“天文数字”的问题都能在几行内解决；而“幂何时第一次回到 $1$”这个更精细的问题引出了**阶**的概念，它是原根、离散对数和公钥密码的起点。

# 讲解

## 欧拉函数

$\varphi(n)$ 表示 $1,2,\dots,n$ 中与 $n$ 互素的数的个数，也就是模 $n$ 的简化剩余系的大小。

- **素数幂**：$1,\dots,p^k$ 中不与 $p^k$ 互素的恰是 $p$ 的倍数，共 $p^{k-1}$ 个，所以 $\varphi(p^k)=p^k-p^{k-1}$。
- **积性**：若 $\gcd(m,n)=1$，则 $\varphi(mn)=\varphi(m)\varphi(n)$。

积性的证明思路：把 $1,2,\dots,mn$ 排成 $n$ 行 $m$ 列，第 $r$ 列是 $r,\ m+r,\ 2m+r,\ \dots,\ (n-1)m+r$。一个数与 $mn$ 互素当且仅当它与 $m$、与 $n$ 都互素。同一列的数模 $m$ 都余 $r$，所以只有 $\gcd(r,m)=1$ 的 $\varphi(m)$ 列需要考虑；而每一列的 $n$ 个数构成模 $n$ 的完全剩余系（因 $\gcd(m,n)=1$），其中恰有 $\varphi(n)$ 个与 $n$ 互素。

两条合起来，对 $n=p_1^{a_1}\cdots p_k^{a_k}$ 有

$$\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right).$$

例如 $\varphi(360)=360\cdot\frac12\cdot\frac23\cdot\frac45=96$。

## Euler 定理与 Fermat 小定理

**定理（Euler）.** 若 $\gcd(a,n)=1$，则 $a^{\varphi(n)}\equiv1\pmod n$。

证明：设 $r_1,\dots,r_{\varphi(n)}$ 是模 $n$ 的一个简化剩余系。因为 $\gcd(a,n)=1$，$ar_1,\dots,ar_{\varphi(n)}$ 也是一个简化剩余系，即它们模 $n$ 只是 $r_1,\dots,r_{\varphi(n)}$ 的一个重排。于是

$$\prod_i(ar_i)\equiv\prod_i r_i\pmod n,\quad\text{即}\quad a^{\varphi(n)}\prod_i r_i\equiv\prod_i r_i\pmod n.$$

$\prod r_i$ 与 $n$ 互素，可以约去，得 $a^{\varphi(n)}\equiv1$。

**推论（Fermat 小定理）.** 设 $p$ 是素数。若 $p\nmid a$，则 $a^{p-1}\equiv1\pmod p$；对任意整数 $a$，都有 $a^p\equiv a\pmod p$。

**用法：降幂。** 当 $\gcd(a,n)=1$ 时，$a^k\bmod n$ 只依赖于 $k\bmod\varphi(n)$。另外 $a^{-1}\equiv a^{\varphi(n)-1}\pmod n$ 给出了逆元的一个公式。

## Wilson 定理

**定理（Wilson）.** 设整数 $p>1$，则 $p$ 是素数 $\iff(p-1)!\equiv-1\pmod p$。

“$\Rightarrow$”的证明：$p=2$ 时显然。$p$ 为奇素数时，把 $1,2,\dots,p-1$ 中的每个数与它的逆元配对。自己是自己的逆元的数满足 $x^2\equiv1$，即 $p\mid(x-1)(x+1)$，只有 $x\equiv1$ 和 $x\equiv p-1$。其余 $p-3$ 个数两两配成乘积为 $1$ 的对，所以

$$(p-1)!\equiv1\cdot(p-1)\cdot1\cdots1\equiv-1\pmod p.$$

“$\Leftarrow$”：若 $n>1$ 是合数，取它的一个因数 $d$，$1<d<n$，则 $d\mid(n-1)!$，若又有 $n\mid(n-1)!+1$ 则 $d\mid1$，矛盾。

## 阶

设 $\gcd(a,n)=1$。使 $a^k\equiv1\pmod n$ 成立的最小正整数 $k$ 称为 $a$ 模 $n$ 的**阶**，记作 $\operatorname{ord}_n(a)$。由 Euler 定理，阶存在且不超过 $\varphi(n)$。

记 $d=\operatorname{ord}_n(a)$，则：

1. $a^k\equiv1\pmod n\iff d\mid k$。（带余除法 $k=dq+r$，$a^r\equiv1$ 且 $0\le r<d$，由最小性 $r=0$。）
2. 特别地，$d\mid\varphi(n)$；模素数 $p$ 时 $d\mid p-1$。
3. $a^i\equiv a^j\pmod n\iff i\equiv j\pmod d$。所以 $1,a,a^2,\dots,a^{d-1}$ 两两不同余，幂的周期恰为 $d$。
4. $\operatorname{ord}_n(a^j)=\dfrac{d}{\gcd(d,j)}$。

性质 2 把求阶的范围缩小到 $\varphi(n)$ 的因数。例如模 $13$，$2$ 的阶整除 $12$；$2^4=16\equiv3$，$2^6=64\equiv-1$，都不是 $1$，所以阶不整除 $4$ 和 $6$，只能是 $12$。

## Fermat 小定理的逆命题不成立

$a^{n-1}\equiv1\pmod n$ 对某个 $a$ 成立并不说明 $n$ 是素数。例如 $341=11\times31$，但 $2^{10}=1024=3\times341+1$，所以 $2^{340}\equiv1\pmod{341}$。更极端的是 $561=3\times11\times17$：对每个与 $561$ 互素的 $a$ 都有 $a^{560}\equiv1\pmod{561}$。这类数称为 Carmichael 数，它们是用 Fermat 小定理检验素数时的“漏网之鱼”。

# 例题

## 例 1：求末两位

求 $7^{222}$ 的十进制末两位数字。

### 解

即求 $7^{222}\bmod100$。$\gcd(7,100)=1$，$\varphi(100)=100\cdot\frac12\cdot\frac45=40$，由 Euler 定理 $7^{40}\equiv1\pmod{100}$，所以只需看 $222\bmod40=22$，即求 $7^{22}$。

其实还能更省：直接算小次幂，$7^2=49$，$7^4=2401\equiv1\pmod{100}$。所以 $7$ 模 $100$ 的阶是 $4$（它整除 $\varphi(100)=40$，但比 $40$ 小得多）。$222=4\times55+2$，于是

$$7^{222}\equiv7^2=49\pmod{100}.$$

末两位是 $49$。

## 例 2：用 Wilson 定理算阶乘

求 $28!$ 除以 $31$ 的余数。

### 解

$31$ 是素数，由 Wilson 定理 $30!\equiv-1\pmod{31}$。而

$$30!=30\times29\times28!\equiv(-1)\times(-2)\times28!=2\times28!\pmod{31}.$$

所以 $2\times28!\equiv-1\equiv30\pmod{31}$，两边除以 $2$（$\gcd(2,31)=1$，可以约）：$28!\equiv15\pmod{31}$。

## 例 3：用阶来限制素因数

设 $p$ 是奇素数，且存在整数 $a$ 使 $p\mid a^2+1$。证明 $p\equiv1\pmod4$。

### 解

由 $a^2\equiv-1\pmod p$ 可知 $p\nmid a$，并且 $a^4\equiv1\pmod p$。设 $d=\operatorname{ord}_p(a)$，则 $d\mid4$，$d\in\{1,2,4\}$。

若 $d=1$ 或 $2$，则 $a^2\equiv1$，与 $a^2\equiv-1$ 联立得 $1\equiv-1$，即 $p\mid2$，与 $p$ 是奇素数矛盾。所以 $d=4$。

又由阶的性质 $d\mid p-1$，故 $4\mid p-1$，即 $p\equiv1\pmod4$。

这说明 $n^2+1$ 型的数的奇素因数只能是 $4k+1$ 型的，例如 $10^2+1=101$，$8^2+1=65=5\times13$。

# 易错点

- **忘记互素条件。** Euler 定理要求 $\gcd(a,n)=1$。$2^{\varphi(6)}=2^2=4\not\equiv1\pmod6$。
- **把 $\varphi(n)$ 当成阶。** $a^{\varphi(n)}\equiv1$ 只说明阶**整除** $\varphi(n)$；$7$ 模 $100$ 的阶是 $4$，不是 $40$。
- **对不互素的数用积性。** $\varphi(4)=2$，而 $\varphi(2)\varphi(2)=1$。$\varphi(mn)=\varphi(m)\varphi(n)$ 只在 $\gcd(m,n)=1$ 时成立。
- **降幂时把指数模 $n$。** 指数应当模 $\varphi(n)$（或模阶），底数才是模 $n$。
- **把 Fermat 小定理当成素数的判别法。** $2^{340}\equiv1\pmod{341}$，但 $341=11\times31$ 是合数。

# 题库

## [fill] 难度1
$\varphi(360)=$ ____

= 96

### 解析
$360=2^3\times3^2\times5$，$\varphi(360)=360\left(1-\frac12\right)\left(1-\frac13\right)\left(1-\frac15\right)=360\cdot\frac12\cdot\frac23\cdot\frac45=96$。也可以分别算 $\varphi(8)\varphi(9)\varphi(5)=4\times6\times4=96$。

## [tf] 难度1
对任意整数 $a$ 和任意素数 $p$，都有 $a^{p-1}\equiv1\pmod p$。

= 错

### 解析
需要条件 $p\nmid a$。当 $p\mid a$ 时 $a^{p-1}\equiv0\pmod p$。对所有整数 $a$ 都成立的形式是 $a^p\equiv a\pmod p$。

## [fill] 难度2
$2^{2025}$ 除以 $13$ 的余数是 ____

= 5

### 解析
由 Fermat 小定理 $2^{12}\equiv1\pmod{13}$。$2025=12\times168+9$，所以 $2^{2025}\equiv2^9=512=39\times13+5\equiv5\pmod{13}$。

## [choice] 难度3
$18!$ 除以 $23$ 的余数是

- ( ) $1$
- (x) $22$
- ( ) $11$
- ( ) $12$

### 解析
由 Wilson 定理 $22!\equiv-1\pmod{23}$。而 $22!=22\cdot21\cdot20\cdot19\cdot18!\equiv(-1)(-2)(-3)(-4)\cdot18!=24\cdot18!\equiv18!\pmod{23}$。所以 $18!\equiv-1\equiv22$。把四个负号乘成 $-24$ 会得到错误答案 $1$。

## [multi] 难度3
设 $\gcd(a,n)=1$，$d=\operatorname{ord}_n(a)$。下列说法正确的有

- (x) $d\mid\varphi(n)$
- (x) $a^i\equiv a^j\pmod n$ 当且仅当 $i\equiv j\pmod d$（$i,j$ 为非负整数）
- ( ) $a^2$ 模 $n$ 的阶总是 $\frac d2$
- ( ) 若 $a^k\equiv1\pmod n$（$k$ 为正整数），则 $k=d$

### 解析
$d\mid\varphi(n)$ 与“$a^i\equiv a^j$ 当且仅当 $i\equiv j\pmod d$”都是阶的基本性质。“$a^2$ 的阶总是 $\frac d2$”不对：$\operatorname{ord}(a^2)=\frac{d}{\gcd(d,2)}$，$d$ 为奇数时仍是 $d$（如模 $7$ 时 $2$ 的阶是 $3$，$4$ 的阶也是 $3$）。“$k=d$”也不对：$a^k\equiv1$ 只能推出 $d\mid k$，$k$ 可以是 $d$ 的任何正倍数。

## [choice] 难度3
满足 $\varphi(n)=4$ 的正整数 $n$ 共有

- ( ) $2$ 个
- ( ) $3$ 个
- (x) $4$ 个
- ( ) $5$ 个

### 解析
若素数 $p\mid n$，则 $(p-1)\mid\varphi(n)=4$，故 $p\in\{2,3,5\}$；若 $p^2\mid n$ 则 $p\mid\varphi(n)$，所以 $3$ 和 $5$ 至多出现一次。分情况：含 $5$ 时 $\varphi(5)=4$，其余部分的 $\varphi$ 值为 $1$，得 $n=5,10$；不含 $5$ 含 $3$ 时需 $\varphi(2^a)=2$，$a=2$，得 $n=12$；只含 $2$ 时 $2^{a-1}=4$，得 $n=8$。共 $5,8,10,12$ 四个。

## [tf] 难度3
设整数 $n>2$。若存在与 $n$ 互素的整数 $a$ 使 $a^{n-1}\equiv1\pmod n$，则 $n$ 是素数。

= 错

### 解析
反例：$n=341=11\times31$，$a=2$。因为 $2^{10}=1024=3\times341+1\equiv1\pmod{341}$，所以 $2^{340}=(2^{10})^{34}\equiv1$。$341$ 是“以 $2$ 为底的伪素数”。Fermat 小定理给出的是素数的必要条件，不是充分条件。

## [fill] 难度4
$7^{7^{7}}$（即 $7$ 的 $7^7$ 次幂）的个位数字是 ____

= 3

### 解析
模 $10$：$7^2\equiv-1$，$7^4\equiv1$，所以 $7$ 模 $10$ 的阶是 $4$，只需求指数 $7^7$ 模 $4$ 的余数。$7\equiv-1\pmod4$，$7^7\equiv(-1)^7=-1\equiv3\pmod4$。于是 $7^{7^7}\equiv7^3=343\equiv3\pmod{10}$。注意两层用的模不同：底数模 $10$，指数模 $4$。

## [open] 难度4
设整数 $a\ge2$，$n\ge1$。证明：$n\mid\varphi(a^n-1)$。

### 解析
记 $N=a^n-1$。若 $N=1$（即 $a=2,n=1$），$\varphi(1)=1$，结论显然。下设 $N>1$。

**第一步：$\gcd(a,N)=1$。** 因为 $a\cdot a^{n-1}-N=1$，$a$ 与 $N$ 的公因数整除 $1$。

**第二步：$a$ 模 $N$ 的阶恰为 $n$。** 首先 $a^n=N+1\equiv1\pmod N$。其次，对 $1\le k<n$，有 $0<a^k-1<a^n-1=N$，所以 $N\nmid a^k-1$，即 $a^k\not\equiv1\pmod N$。因此使 $a^k\equiv1$ 的最小正整数 $k$ 就是 $n$，$\operatorname{ord}_N(a)=n$。

**第三步：阶整除 $\varphi(N)$。** 由 Euler 定理 $a^{\varphi(N)}\equiv1\pmod N$，再由阶的性质（$a^k\equiv1\iff\operatorname{ord}\mid k$）得 $n\mid\varphi(N)=\varphi(a^n-1)$。

例如 $a=2$，$n=4$：$\varphi(15)=8$，确实被 $4$ 整除。
