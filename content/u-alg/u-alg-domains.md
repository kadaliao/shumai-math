---
id: u-alg-domains
summary: 欧氏环一定是主理想整环，主理想整环一定是唯一分解整环；以 Gauss 整数为例看清三者的关系。
---

# 直觉

算术基本定理说，每个大于 $1$ 的整数都能唯一地分解成素数的乘积。这件事太熟悉，容易被当成理所当然。换一个环看看：在 $\Z[\sqrt{-5}]=\{a+b\sqrt{-5}\mid a,b\in\Z\}$ 中，

$$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5}),$$

四个因子都不能再分解，两种分解又确实不同。唯一分解在这里失效了。

那么 $\Z$ 到底靠什么保证唯一分解？回想证明的链条：带余除法 $\Rightarrow$ 辗转相除与 Bézout 等式 $\Rightarrow$ Euclid 引理（$p\mid ab$ 推出 $p\mid a$ 或 $p\mid b$）$\Rightarrow$ 唯一分解。把这几个环节分别抽象出来，就得到三类整环：能做带余除法的**欧氏环**，理想都由一个元素生成的**主理想整环**，以及**唯一分解整环**。前一类总是包含在后一类里。

Gauss 整数环 $\Z[\mathrm i]$ 是第一个超出 $\Z$ 的例子。它能做带余除法，所以有唯一分解，还顺带回答了一个古老的问题：哪些素数能写成两个平方数之和。

# 讲解

本篇出现的环都是整环。

## 整除、相伴、不可约元与素元

设 $R$ 是整环，$a,b\in R$。

- **整除**：$a\mid b$ 指存在 $c\in R$ 使 $b=ac$，等价于 $(b)\subseteq(a)$。
- **相伴**：$a\mid b$ 且 $b\mid a$，记作 $a\sim b$。它等价于 $(a)=(b)$，也等价于存在单位 $u$ 使 $a=ub$。（若 $a=bc$、$b=ad$ 且 $a\ne0$，则 $a=adc$，消去 $a$ 得 $dc=1$。）
- **不可约元**：非零、非单位的 $p$，并且只要 $p=ab$，就有 $a$ 或 $b$ 是单位。
- **素元**：非零、非单位的 $p$，并且只要 $p\mid ab$，就有 $p\mid a$ 或 $p\mid b$。换句话说，$(p)$ 是非零的素理想。

在 $\Z$ 中两个概念指的都是 $\pm$ 素数，但它们的定义不同，在一般的整环里也确实不同。

**命题** 整环中，素元一定是不可约元。

证明：设 $p$ 是素元，$p=ab$。则 $p\mid ab$，不妨设 $p\mid a$，$a=pc$。于是 $p=pcb$，消去 $p$ 得 $cb=1$，$b$ 是单位。

反过来不对，见后面 $\Z[\sqrt{-5}]$ 中的 $2$。

## 三类整环

**唯一分解整环（UFD）**：整环 $R$ 中每个非零非单位的元素都能写成有限个不可约元的乘积，并且分解在“不计次序、不计相伴”的意义下唯一。也就是说，若 $p_1\cdots p_r=q_1\cdots q_s$，各因子都不可约，则 $r=s$，并且适当调整次序后 $p_i\sim q_i$。

- UFD 中不可约元都是素元：若 $p$ 不可约且 $p\mid ab$，写 $ab=pc$，把两边都分解，由唯一性 $p$ 必与 $a$ 或 $b$ 的某个不可约因子相伴。
- UFD 中任意两个元素都有最大公因子（比较两个分解式里各不可约因子的指数）。

**主理想整环（PID）**：每个理想都是主理想的整环。

- 设 $(a,b)=(d)$，则 $d$ 是 $a,b$ 的最大公因子，并且 Bézout 等式成立：存在 $u,v$ 使 $d=ua+vb$。
- PID 中不可约元 $p$ 生成极大理想。若 $(p)\subseteq(a)\ne R$，则 $p=ab$，$a$ 不是单位，所以 $b$ 是单位，$(a)=(p)$。极大理想是素理想，所以 **PID 中不可约元都是素元**；也由此可见 **PID 的非零素理想都是极大理想**。

**欧氏环（ED）**：整环 $R$ 上存在函数 $\delta:R\setminus\{0\}\to\N$，使得对任意 $a\in R$ 和 $b\ne0$，都能找到 $q,r\in R$ 满足

$$a=bq+r,\qquad r=0\ \text{或}\ \delta(r)<\delta(b).$$

| 欧氏环 | $\delta$ |
| --- | --- |
| $\Z$ | 绝对值 |
| $F[x]$（$F$ 是域） | 多项式的次数 |
| $\Z[\mathrm i]$ | 范数 $N(a+b\mathrm i)=a^2+b^2$ |

## 两个包含关系

**定理 1** 欧氏环是主理想整环。

证明与“$\Z$ 的理想都是主理想”完全一样。设 $I\ne\{0\}$ 是理想，取 $I$ 的非零元中 $\delta$ 值最小的 $b$。任取 $a\in I$，$a=bq+r$，则 $r=a-bq\in I$。如果 $r\ne0$，就有 $\delta(r)<\delta(b)$，与 $b$ 的取法矛盾。所以 $r=0$，$I=(b)$。

**定理 2** 主理想整环是唯一分解整环。

证明思路分两步。

- **分解存在。** 先说明 PID 中理想的升链 $(a_1)\subseteq(a_2)\subseteq\cdots$ 一定会停住：这些理想的并集仍是理想，因而等于某个 $(c)$；$c$ 落在某个 $(a_N)$ 里，于是从第 $N$ 项起链不再变大。现在假设某个非零非单位的 $a$ 不能写成不可约元之积。那么 $a$ 本身可约，$a=bc$，$b,c$ 都不是单位，其中至少有一个（记为 $a_1$）也不能分解，并且 $(a)\subsetneq(a_1)$。对 $a_1$ 重复这个过程，得到一条永不停住的严格升链，矛盾。
- **分解唯一。** 设 $p_1\cdots p_r=q_1\cdots q_s$。$p_1$ 是素元，所以它整除某个 $q_j$；$q_j$ 不可约，故 $p_1\sim q_j$。两边消去 $p_1$ 后对因子个数归纳。

把域也算进来，就有一串包含关系

$$\text{域}\subset\text{欧氏环}\subset\text{主理想整环}\subset\text{唯一分解整环}\subset\text{整环},$$

每一个包含都是严格的：

| 整环 | ED | PID | UFD | 说明 |
| --- | --- | --- | --- | --- |
| $\Z$，$F[x]$，$\Z[\mathrm i]$ | 是 | 是 | 是 | 有带余除法，但不是域 |
| $\Z\left[\frac{1+\sqrt{-19}}{2}\right]$ | 否 | 是 | 是 | 经典例子，证明较长，这里不证 |
| $\Z[x]$ | 否 | 否 | 是 | $(2,x)$ 不是主理想；是 UFD 的证明见下一篇 |
| $\Z[\sqrt{-5}]$ | 否 | 否 | 否 | $6$ 有两种分解 |

## Gauss 整数

在 $\Z[\mathrm i]$ 上定义**范数** $N(a+b\mathrm i)=a^2+b^2$，即复数模的平方，所以 $N(\alpha\beta)=N(\alpha)N(\beta)$。

- **单位。** $\alpha$ 是单位 $\iff N(\alpha)=1$，所以单位只有 $\pm1,\pm\mathrm i$。
- **带余除法。** 给定 $\alpha$ 和 $\beta\ne0$，先在 $\C$ 中算出 $\frac\alpha\beta=x+y\mathrm i$（$x,y\in\Q$），再取与 $x,y$ 最接近的整数 $m,n$，即 $|x-m|\le\frac12$、$|y-n|\le\frac12$。令 $q=m+n\mathrm i$，$r=\alpha-\beta q$，则

$$N(r)=N(\beta)\cdot\left|\frac\alpha\beta-q\right|^2\le N(\beta)\left(\frac14+\frac14\right)<N(\beta).$$

所以 $\Z[\mathrm i]$ 是欧氏环，从而是 PID，也是 UFD。

- **一个判别法。** 若 $N(\alpha)$ 是素数，则 $\alpha$ 不可约：$\alpha=\beta\gamma$ 时 $N(\beta)N(\gamma)$ 是素数，必有一个因子的范数为 $1$。逆命题不成立，例如 $3$。

**$\Z[\mathrm i]$ 的素元。** 设 $\pi$ 是素元。$\pi$ 整除 $N(\pi)=\pi\overline\pi$，而 $N(\pi)$ 是若干个整数素数的乘积，所以 $\pi$ 整除某个整数素数 $p$。因此只需弄清每个素数 $p$ 在 $\Z[\mathrm i]$ 中怎样分解。由 $N(p)=p^2$，$p$ 要么不可约，要么是两个范数为 $p$ 的元素之积，后者意味着 $p=a^2+b^2$。

1. $p=2$：$2=(1+\mathrm i)(1-\mathrm i)=-\mathrm i(1+\mathrm i)^2$，$1+\mathrm i$ 是素元。
2. $p\equiv3\pmod4$：$p$ 仍是素元。平方数模 $4$ 只能余 $0$ 或 $1$，$a^2+b^2$ 模 $4$ 不可能余 $3$，所以没有范数为 $p$ 的元素。
3. $p\equiv1\pmod4$：$p=(a+b\mathrm i)(a-b\mathrm i)$，两个因子是互不相伴的素元。

第 3 条的理由：数论中知道，$p\equiv1\pmod4$ 时 $-1$ 是模 $p$ 的平方剩余，即存在整数 $n$ 使 $p\mid n^2+1=(n+\mathrm i)(n-\mathrm i)$。但 $\frac{n\pm\mathrm i}{p}$ 不是 Gauss 整数，所以 $p$ 不整除 $n\pm\mathrm i$，$p$ 不是素元。$\Z[\mathrm i]$ 是 UFD，不可约元都是素元，故 $p$ 可约：$p=\pi\rho$，$N(\pi)=N(\rho)=p$。设 $\pi=a+b\mathrm i$，就有 $p=a^2+b^2$，$\rho=\overline\pi$。两个因子不相伴：$\pi$ 的相伴元是 $\pm(a+b\mathrm i)$、$\pm(-b+a\mathrm i)$，若其中有 $a-b\mathrm i$，则 $ab=0$ 或 $a=\pm b$，$p$ 就是平方数或 $2a^2$，与 $p$ 是奇素数矛盾。

**推论（Fermat 两平方和定理）** 奇素数 $p$ 能写成两个整数的平方和，当且仅当 $p\equiv1\pmod4$。

## 反例：$\Z[\sqrt{-5}]$

定义 $N(a+b\sqrt{-5})=a^2+5b^2$，它同样是乘性的。$N(\alpha)=1$ 只有 $\alpha=\pm1$，所以单位只有 $\pm1$。

- 方程 $a^2+5b^2=2$ 和 $a^2+5b^2=3$ 都没有整数解，所以没有范数为 $2$ 或 $3$ 的元素。
- $2$、$3$、$1\pm\sqrt{-5}$ 的范数分别是 $4$、$9$、$6$。它们如果能分解成两个非单位之积，就会有因子的范数是 $2$ 或 $3$，不可能。所以这四个元素都不可约。
- $2$ 与 $1\pm\sqrt{-5}$ 不相伴，所以 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 是两种本质不同的分解，$\Z[\sqrt{-5}]$ 不是 UFD。
- $2\mid(1+\sqrt{-5})(1-\sqrt{-5})$，但 $\frac{1\pm\sqrt{-5}}{2}$ 不在环中，$2$ 不整除任何一个因子。所以 $2$ 是不可约元而不是素元。

# 例题

## 例 1：在 $\Z[\mathrm i]$ 中辗转相除

求 $11+3\mathrm i$ 与 $1+8\mathrm i$ 在 $\Z[\mathrm i]$ 中的最大公因子。

### 解

和整数一样反复作带余除法，每一步的商取“精确商”四舍五入后的 Gauss 整数。

**第一步。**

$$\frac{11+3\mathrm i}{1+8\mathrm i}=\frac{(11+3\mathrm i)(1-8\mathrm i)}{65}=\frac{35-85\mathrm i}{65}=\frac{7}{13}-\frac{17}{13}\mathrm i.$$

取 $q_1=1-\mathrm i$。因为 $(1+8\mathrm i)(1-\mathrm i)=9+7\mathrm i$，余数 $r_1=(11+3\mathrm i)-(9+7\mathrm i)=2-4\mathrm i$，$N(r_1)=20<65=N(1+8\mathrm i)$。

**第二步。**

$$\frac{1+8\mathrm i}{2-4\mathrm i}=\frac{(1+8\mathrm i)(2+4\mathrm i)}{20}=\frac{-30+20\mathrm i}{20}=-\frac32+\mathrm i.$$

实部离 $-1$ 和 $-2$ 一样近，任取其一，这里取 $q_2=-1+\mathrm i$。因为 $(2-4\mathrm i)(-1+\mathrm i)=2+6\mathrm i$，余数 $r_2=(1+8\mathrm i)-(2+6\mathrm i)=-1+2\mathrm i$，$N(r_2)=5<20$。

**第三步。** $\frac{2-4\mathrm i}{-1+2\mathrm i}=-2$，整除，余数为 $0$。

最后一个非零余数 $-1+2\mathrm i$ 就是最大公因子。最大公因子只确定到相伴，$-\mathrm i(-1+2\mathrm i)=2+\mathrm i$，所以也可以说最大公因子是 $2+\mathrm i$。

**验算。** $(2+\mathrm i)(5-\mathrm i)=11+3\mathrm i$，$(2+\mathrm i)(2+3\mathrm i)=1+8\mathrm i$。

## 例 2：分解 Gauss 整数

把 $7+\mathrm i$ 分解成 $\Z[\mathrm i]$ 中素元的乘积。

### 解

**看范数。** $N(7+\mathrm i)=50=2\cdot5^2$。素因子的范数相乘等于 $50$，所以素因子只能是范数为 $2$ 的 $1+\mathrm i$ 和范数为 $5$ 的 $2\pm\mathrm i$（以及它们的相伴元）。

**除去 $1+\mathrm i$。**

$$\frac{7+\mathrm i}{1+\mathrm i}=\frac{(7+\mathrm i)(1-\mathrm i)}{2}=\frac{8-6\mathrm i}{2}=4-3\mathrm i.$$

**分解 $4-3\mathrm i$（范数 $25$）。** 试除 $2+\mathrm i$：

$$\frac{4-3\mathrm i}{2+\mathrm i}=\frac{(4-3\mathrm i)(2-\mathrm i)}{5}=\frac{5-10\mathrm i}{5}=1-2\mathrm i,$$

而 $1-2\mathrm i=-\mathrm i(2+\mathrm i)$。（试除 $2-\mathrm i$ 得 $\frac{11-2\mathrm i}{5}$，除不尽。）

**结论。**

$$7+\mathrm i=-\mathrm i\,(1+\mathrm i)(2+\mathrm i)^2.$$

**验算。** $(2+\mathrm i)^2=3+4\mathrm i$，$(1+\mathrm i)(3+4\mathrm i)=-1+7\mathrm i$，$-\mathrm i(-1+7\mathrm i)=7+\mathrm i$。

## 例 3：$\Z[\sqrt{-5}]$ 中一个不是主理想的理想

证明 $\Z[\sqrt{-5}]$ 的理想 $I=(2,\ 1+\sqrt{-5})$ 不是主理想。

### 解

**先证 $I$ 不是整个环。** $I$ 的一般元素是

$$2(x+y\sqrt{-5})+(1+\sqrt{-5})(u+v\sqrt{-5})=(2x+u-5v)+(2y+u+v)\sqrt{-5},$$

其中 $x,y,u,v\in\Z$。两个系数之差是 $2x-2y-6v$，为偶数。所以 $I$ 中元素 $a+b\sqrt{-5}$ 都满足 $a\equiv b\pmod2$，而 $1=1+0\sqrt{-5}$ 不满足，故 $1\notin I$。

**再用范数。** 假设 $I=(d)$。由 $2\in(d)$ 得 $d\mid2$，于是 $N(d)\mid N(2)=4$；由 $1+\sqrt{-5}\in(d)$ 得 $N(d)\mid6$。所以 $N(d)\mid2$，$N(d)=1$ 或 $2$。范数为 $2$ 的元素不存在；若 $N(d)=1$，则 $d=\pm1$，$I$ 是整个环，与上一步矛盾。

所以 $I$ 不是主理想，$\Z[\sqrt{-5}]$ 不是主理想整环。这与它不是唯一分解整环是一致的：PID 一定是 UFD。

# 易错点

- **把不可约元和素元当成同一个概念。** 定义不同：一个说“不能分解”，一个说“整除乘积就整除某个因子”。素元一定不可约；反过来要在 UFD（特别地，在 PID）里才对。$\Z[\sqrt{-5}]$ 中的 $2$ 不可约而不是素元。
- **以为整数里的素数到了大环里仍是素元。** 在 $\Z[\mathrm i]$ 中 $2=(1+\mathrm i)(1-\mathrm i)$、$5=(2+\mathrm i)(2-\mathrm i)$ 都可约，$3,7,11$ 才保持为素元。
- **把相伴的分解当成不同的分解。** $5=(2+\mathrm i)(2-\mathrm i)=(1+2\mathrm i)(1-2\mathrm i)$ 不违反唯一分解，因为 $1+2\mathrm i=\mathrm i(2-\mathrm i)$，$1-2\mathrm i=-\mathrm i(2+\mathrm i)$。
- **把包含关系记反。** 条件越强的类越小：欧氏环最小，唯一分解整环最大。$\Z[x]$ 是 UFD，但不是 PID。
- **“范数为素数则不可约”倒过来用。** $3$ 在 $\Z[\mathrm i]$ 中不可约，范数却是 $9$。
- **认为带余除法的商和余数唯一。** 欧氏环的定义只要求存在。例 1 第二步取 $q_2=-2+\mathrm i$ 同样合法。

# 题库

## [tf] 难度1
在 $\Z[\mathrm i]$ 中，$2$ 是不可约元。

= 错

### 解析
$2=(1+\mathrm i)(1-\mathrm i)$，两个因子的范数都是 $2$，都不是单位（单位的范数是 $1$），所以 $2$ 可约。整数里的素数到了 $\Z[\mathrm i]$ 中不一定还不可约。

## [fill] 难度1
Gauss 整数 $3-4\mathrm i$ 的范数 $N(3-4\mathrm i)=$ ____

= 25

### 解析
$N(a+b\mathrm i)=a^2+b^2$，所以 $N(3-4\mathrm i)=9+16=25$。注意范数是模的平方，不是模 $5$。

## [choice] 难度2
下列整数中，在 $\Z[\mathrm i]$ 里仍然是素元的是

- ( ) $2$
- ( ) $5$
- (x) $7$
- ( ) $13$

### 解析
奇素数 $p$ 在 $\Z[\mathrm i]$ 中仍是素元当且仅当 $p\equiv3\pmod4$。$7\equiv3\pmod4$，保持为素元。其余三个都能写成两平方和，因而可约：$2=(1+\mathrm i)(1-\mathrm i)$，$5=(2+\mathrm i)(2-\mathrm i)$，$13=(3+2\mathrm i)(3-2\mathrm i)$。

## [fill] 难度2
$\Z[\mathrm i]$ 中范数等于 $5$ 的元素共有 ____ 个。

= 8

### 解析
解 $a^2+b^2=5$：$(a,b)=(\pm1,\pm2)$ 或 $(\pm2,\pm1)$，符号任意搭配，共 $4+4=8$ 个。它们分成两组相伴元：$2+\mathrm i$ 的 $4$ 个相伴元和 $2-\mathrm i$ 的 $4$ 个相伴元。

## [tf] 难度2
每个主理想整环都是欧氏环。

= 错

### 解析
包含关系是“欧氏环 $\subset$ 主理想整环”，方向不能反。$\Z\left[\frac{1+\sqrt{-19}}{2}\right]$ 是主理想整环，但找不到任何满足带余除法要求的函数 $\delta$，不是欧氏环。

## [choice] 难度3
下列整环中，不是唯一分解整环的是

- (x) $\Z[\sqrt{-5}]$
- ( ) $\Z[\mathrm i]$
- ( ) $\Q[x]$
- ( ) $\Z[x]$

### 解析
$\Z[\sqrt{-5}]$ 中 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$，四个因子都不可约且 $2$ 与 $1\pm\sqrt{-5}$ 不相伴，分解不唯一。$\Z[\mathrm i]$ 和 $\Q[x]$ 是欧氏环，因而是 UFD。$\Z[x]$ 不是 PID，但仍是 UFD。

## [multi] 难度3
下列结论正确的有

- (x) 域 $F$ 上的多项式环 $F[x]$ 是主理想整环
- (x) 主理想整环中，非零素理想都是极大理想
- ( ) 唯一分解整环中，每个理想都是主理想
- (x) 整环中，素元一定是不可约元
- ( ) 整环中，不可约元一定是素元

### 解析
$F[x]$ 以次数为 $\delta$ 可以做带余除法，是欧氏环，因而是 PID。PID 中非零素理想 $(p)$ 由素元生成，素元不可约，不可约元生成极大理想。素元不可约在任何整环中都成立。“唯一分解整环中每个理想都是主理想”的反例是 $\Z[x]$：它是 UFD，但 $(2,x)$ 不是主理想。“不可约元一定是素元”的反例是 $\Z[\sqrt{-5}]$ 中的 $2$。

## [choice] 难度3
关于 $5$ 在 $\Z[\mathrm i]$ 中的分解，下列说法正确的是

- (x) $5=(2+\mathrm i)(2-\mathrm i)$，两个因子是互不相伴的素元
- ( ) $5$ 是素元，不能再分解
- ( ) $5$ 与 $(2+\mathrm i)^2$ 相伴
- ( ) $5=(2+\mathrm i)(2-\mathrm i)$ 与 $5=(1+2\mathrm i)(1-2\mathrm i)$ 是两种本质不同的分解

### 解析
$2\pm\mathrm i$ 的范数是素数 $5$，所以都是素元。$2+\mathrm i$ 的相伴元是 $2+\mathrm i,\ -2-\mathrm i,\ -1+2\mathrm i,\ 1-2\mathrm i$，其中没有 $2-\mathrm i$，两者不相伴。$(2+\mathrm i)^2=3+4\mathrm i$，它的相伴元是 $\pm(3+4\mathrm i)$、$\pm(-4+3\mathrm i)$，都不是 $5$。因为 $1+2\mathrm i=\mathrm i(2-\mathrm i)$、$1-2\mathrm i=-\mathrm i(2+\mathrm i)$，$(1+2\mathrm i)(1-2\mathrm i)$ 与 $(2+\mathrm i)(2-\mathrm i)$ 只差单位，是同一个分解，不是“本质不同”的两种。

## [choice] 难度3
在 $\Z[\mathrm i]$ 中，$2$ 与 $1+3\mathrm i$ 的最大公因子（不计相伴）是

- (x) $1+\mathrm i$
- ( ) $1$
- ( ) $2$
- ( ) $1+3\mathrm i$

### 解析
分解两个数：$2=-\mathrm i(1+\mathrm i)^2$，$1+3\mathrm i=(1+\mathrm i)(2+\mathrm i)$（验算：$2+\mathrm i+2\mathrm i+\mathrm i^2=1+3\mathrm i$）。$2+\mathrm i$ 的范数是 $5$，是与 $1+\mathrm i$ 不相伴的素元。公共的素因子只有一个 $1+\mathrm i$，所以最大公因子是 $1+\mathrm i$。$2$ 不整除 $1+3\mathrm i$，因为 $\frac{1+3\mathrm i}{2}$ 不是 Gauss 整数。

## [tf] 难度3
在 $\Z[\sqrt{-5}]$ 中，$3$ 是不可约元，但不是素元。

= 对

### 解析
$N(3)=9$。若 $3=\alpha\beta$ 且两个因子都不是单位，则 $N(\alpha)=N(\beta)=3$，但 $a^2+5b^2=3$ 无整数解，所以 $3$ 不可约。另一方面 $3\mid6=(1+\sqrt{-5})(1-\sqrt{-5})$，而 $\frac{1\pm\sqrt{-5}}{3}$ 不在环中，$3$ 不整除任何一个因子，所以 $3$ 不是素元。

## [fill] 难度4
把 $30$ 在 $\Z[\mathrm i]$ 中分解成素元的乘积，素因子（重复的按重数计，单位不计）共有 ____ 个。

= 5

### 解析
$30=2\cdot3\cdot5$。在 $\Z[\mathrm i]$ 中 $2=-\mathrm i(1+\mathrm i)^2$，贡献 $2$ 个素因子；$3\equiv3\pmod4$ 仍是素元，贡献 $1$ 个；$5=(2+\mathrm i)(2-\mathrm i)$，贡献 $2$ 个。所以

$$30=-\mathrm i\,(1+\mathrm i)^2\cdot3\cdot(2+\mathrm i)(2-\mathrm i),$$

共 $5$ 个素因子。答成 $3$ 是把整数的分解当成了 Gauss 整数的分解。

## [open] 难度3
设 $\alpha\in\Z[\mathrm i]$。证明：若 $N(\alpha)$ 是素数，则 $\alpha$ 是不可约元；并举例说明逆命题不成立。

### 解析
设 $N(\alpha)=p$ 是素数。$p\ne0$，所以 $\alpha\ne0$；$p\ne1$，所以 $\alpha$ 不是单位。若 $\alpha=\beta\gamma$，由范数的乘性 $N(\beta)N(\gamma)=p$。两个正整数之积为素数，必有一个等于 $1$，比如 $N(\beta)=1$，则 $\beta$ 是单位。所以 $\alpha$ 不可约。

逆命题不成立：取 $\alpha=3$，$N(3)=9$ 不是素数。但 $3$ 不可约：若 $3=\beta\gamma$ 且都不是单位，则 $N(\beta)=N(\gamma)=3$，即存在整数 $a,b$ 使 $a^2+b^2=3$，这不可能（平方数只能是 $0,1,4,\dots$）。

## [open] 难度4
证明 $\Z[\sqrt{-2}]=\{a+b\sqrt{-2}\mid a,b\in\Z\}$ 关于 $N(a+b\sqrt{-2})=a^2+2b^2$ 是欧氏环。

### 解析
$\Z[\sqrt{-2}]$ 是 $\C$ 的子环，是整环。$N(\alpha)=|\alpha|^2$ 是复数模的平方，对任意复数都是乘性的；对非零的 $\alpha\in\Z[\sqrt{-2}]$，$N(\alpha)$ 是正整数。

任给 $\alpha$ 和 $\beta\ne0$。在 $\C$ 中

$$\frac\alpha\beta=\frac{\alpha\overline\beta}{N(\beta)}=x+y\sqrt{-2},\qquad x,y\in\Q,$$

因为 $\alpha\overline\beta\in\Z[\sqrt{-2}]$ 而 $N(\beta)$ 是正整数。取整数 $m,n$ 使 $|x-m|\le\frac12$，$|y-n|\le\frac12$，令 $q=m+n\sqrt{-2}$，$r=\alpha-\beta q\in\Z[\sqrt{-2}]$。于是

$$N(r)=N(\beta)\cdot\left|\frac\alpha\beta-q\right|^2=N(\beta)\left((x-m)^2+2(y-n)^2\right)\le N(\beta)\left(\frac14+\frac24\right)=\frac34N(\beta)<N(\beta).$$

所以 $\alpha=\beta q+r$，并且 $r=0$ 或 $N(r)<N(\beta)$，带余除法成立，$\Z[\sqrt{-2}]$ 是欧氏环。

同样的估计用到 $\Z[\sqrt{-5}]$ 上只能得到 $\frac14+\frac54>1$，论证走不通，这与它不是唯一分解整环相符。

## [open] 难度4
证明 $\Z[\sqrt{-3}]=\{a+b\sqrt{-3}\mid a,b\in\Z\}$ 不是唯一分解整环。

### 解析
取范数 $N(a+b\sqrt{-3})=a^2+3b^2$，它是复数模的平方，所以是乘性的。

**单位。** 若 $\alpha\beta=1$，则 $N(\alpha)N(\beta)=1$，$N(\alpha)=1$。$a^2+3b^2=1$ 只有 $b=0$、$a=\pm1$，所以单位只有 $\pm1$。

**没有范数为 $2$ 的元素。** $a^2+3b^2=2$ 无整数解：$b\ne0$ 时左边至少是 $3$，$b=0$ 时 $a^2=2$ 无解。

**三个不可约元。** $2$、$1+\sqrt{-3}$、$1-\sqrt{-3}$ 的范数都是 $4$。若其中某个等于两个非单位之积，则两个因子的范数都是 $2$，不可能。所以三者都不可约。

**两种分解。**

$$4=2\cdot2=(1+\sqrt{-3})(1-\sqrt{-3}).$$

单位只有 $\pm1$，$2$ 的相伴元只有 $\pm2$，与 $1\pm\sqrt{-3}$ 都不相伴。于是 $4$ 有两种本质不同的不可约分解，$\Z[\sqrt{-3}]$ 不是唯一分解整环。
