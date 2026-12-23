---
id: g-hom-complexes
summary: 链复形满足 $d^2=0$，同调度量它偏离正合的程度；链同伦、蛇引理与长正合列是基本计算工具。
---

# 直觉

“边界的边界是空的”：一个圆盘的边界是圆周，圆周没有边界；一个三角形的边界是三条边首尾相接，再取端点时两两抵消。把这句话写成代数，就是一串同态 $\cdots\to C_2\xrightarrow{d}C_1\xrightarrow{d}C_0$ 满足 $d\circ d=0$，这样的东西叫**链复形**。$d^2=0$ 说的是“边界一定是闭的（没有边界）”；反过来，闭的东西是不是都是边界？环面上绕一圈的闭曲线就不是任何曲面片的边界。**同调**正是“闭链模掉边界”，它精确记录了反过来不成立的程度。

换个角度，$d^2=0$ 只说明 $\operatorname{im}d\subseteq\ker d$，而正合性要求等号。所以同调 $H_n=\ker d_n/\operatorname{im}d_{n+1}$ 就是“这个序列在第 $n$ 处离正合差多少”。上一个知识点里函子破坏正合性留下的“缺口”，都将以同调群的形式被捕捉。

本节有三件工具。**链同伦**是“两个链映射在同调上看不出区别”的一个可以具体验证的充分条件；**蛇引理**从两行正合列的态射中变出一个把核与余核连起来的六项正合列；把它用到复形上，就得到整个学科的发动机——**同调长正合列**。

# 讲解

## 链复形与同调

设 $\mathcal{A}$ 是阿贝尔范畴（可以始终想成 $R\text{-}\mathbf{Mod}$）。$\mathcal{A}$ 中的**链复形** $C_\bullet$ 是一族对象 $C_n$（$n\in\Z$）与态射 $d_n\colon C_n\to C_{n-1}$（称为微分或边缘算子），满足 $d_{n-1}\circ d_n=0$。定义

$$Z_n=\ker d_n\ (\text{闭链}),\qquad B_n=\operatorname{im}d_{n+1}\ (\text{边缘}),\qquad H_n(C)=Z_n/B_n\ (\text{同调}).$$

$d^2=0$ 保证 $B_n\subseteq Z_n$。$C$ 在第 $n$ 处正合当且仅当 $H_n(C)=0$；所有同调为零的复形称为**零调的**（正合的）。微分升次数的版本 $C^n\to C^{n+1}$ 称为**上链复形**，其同调记作 $H^n$，称为上同调；令 $C_n=C^{-n}$ 即可互相转换。

**链映射** $f\colon C\to D$ 是一族 $f_n\colon C_n\to D_n$ 满足 $d f_n=f_{n-1}d$。链映射把闭链映为闭链、边缘映为边缘，因而诱导 $H_n(f)\colon H_n(C)\to H_n(D)$，$[z]\mapsto[f(z)]$。链复形与链映射构成范畴 $\mathrm{Ch}(\mathcal{A})$，它仍是阿贝尔范畴（核、余核逐次数取），每个 $H_n$ 都是加性函子 $\mathrm{Ch}(\mathcal{A})\to\mathcal{A}$。

诱导所有 $H_n$ 同构的链映射称为**拟同构**。

## 链同伦

两个链映射 $f,g\colon C\to D$ 称为**链同伦**的（记 $f\simeq g$），若存在一族态射 $s_n\colon C_n\to D_{n+1}$ 使得

$$f_n-g_n=d_{n+1}s_n+s_{n-1}d_n .$$

**命题.** 若 $f\simeq g$，则 $H_n(f)=H_n(g)$ 对所有 $n$ 成立。

**证明.** 对闭链 $z\in Z_n(C)$，$f(z)-g(z)=d(sz)+s(dz)=d(sz)$ 是边缘，故 $[f(z)]=[g(z)]$。

若存在 $g\colon D\to C$ 使 $gf\simeq\mathrm{id}_C$、$fg\simeq\mathrm{id}_D$，称 $f$ 为**链同伦等价**。由命题，链同伦等价一定是拟同构；反之不然（例 3）。若 $\mathrm{id}_C\simeq0$，称 $C$ **可缩**；可缩复形零调，反之不然：$0\to\Z/2\to\Z/4\to\Z/2\to0$ 零调，但它可缩当且仅当这个短正合列分裂，而它不分裂。

链同伦之所以重要，是因为它被**任何加性函子保持**：若 $f-g=ds+sd$，则 $F(f)-F(g)=dF(s)+F(s)d$。而拟同构不被保持（对 $0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$ 张量 $\Z/2$ 即知）。导出函子的良定义性正建立在这一点上。

## 蛇引理

**蛇引理.** 设有交换图，上行 $A\xrightarrow{f}B\xrightarrow{g}C\to0$ 正合，下行 $0\to A'\xrightarrow{f'}B'\xrightarrow{g'}C'$ 正合，竖直态射为 $\alpha\colon A\to A'$、$\beta\colon B\to B'$、$\gamma\colon C\to C'$。则存在**连接同态** $\delta\colon\ker\gamma\to\operatorname{coker}\alpha$，使得

$$\ker\alpha\to\ker\beta\to\ker\gamma\xrightarrow{\ \delta\ }\operatorname{coker}\alpha\to\operatorname{coker}\beta\to\operatorname{coker}\gamma$$

正合。若 $f$ 单，则 $\ker\alpha\to\ker\beta$ 单；若 $g'$ 满，则 $\operatorname{coker}\beta\to\operatorname{coker}\gamma$ 满。

**$\delta$ 的构造.** 取 $c\in\ker\gamma$。因 $g$ 满，取 $b\in B$ 使 $g(b)=c$。则 $g'(\beta(b))=\gamma(g(b))=0$，所以 $\beta(b)\in\ker g'=\operatorname{im}f'$，存在唯一 $a'\in A'$ 使 $f'(a')=\beta(b)$。令 $\delta(c)=a'+\alpha(A)$。口诀：**拉回、下推、再拉回**。它不依赖于 $b$ 的选取，正合性的验证都是追图（见题库）。

## 同调长正合列

**定理.** 设 $0\to A_\bullet\xrightarrow{i}B_\bullet\xrightarrow{p}C_\bullet\to0$ 是链复形的短正合列（即每个次数上都是短正合列）。则存在对短正合列自然的连接同态 $\partial\colon H_n(C)\to H_{n-1}(A)$，使得

$$\cdots\to H_n(A)\xrightarrow{i_*}H_n(B)\xrightarrow{p_*}H_n(C)\xrightarrow{\ \partial\ }H_{n-1}(A)\xrightarrow{i_*}H_{n-1}(B)\to\cdots$$

是正合列。

$\partial$ 的公式与蛇引理相同：对闭链 $c\in Z_n(C)$，取 $b\in B_n$ 使 $p(b)=c$；则 $p(db)=d(pb)=dc=0$，故 $db=i(a)$，其中 $a\in A_{n-1}$ 唯一；$a$ 是闭链（因为 $i(da)=d(db)=0$ 且 $i$ 单），令 $\partial[c]=[a]$。

**证明梗概.** 微分 $d$ 诱导态射 $C_n/B_n\to Z_{n-1}$，其核为 $H_n$、余核为 $H_{n-1}$。对三个复形同时这样做，得到两行正合的图

$$A_n/B_n(A)\to B_n/B_n(B)\to C_n/B_n(C)\to0,\qquad0\to Z_{n-1}(A)\to Z_{n-1}(B)\to Z_{n-1}(C),$$

对它用蛇引理，再把各个 $n$ 的六项正合列首尾相接即可。

**推论（三取二）.** 在复形的短正合列中，若其中两个零调，则第三个也零调。更一般地，$A$ 零调当且仅当 $p$ 是拟同构。

## Euler 示性数与映射锥

**命题.** 设 $C$ 是有限生成阿贝尔群（或有限维向量空间）的有界复形。则

$$\sum_n(-1)^n\operatorname{rank}C_n=\sum_n(-1)^n\operatorname{rank}H_n(C).$$

这是因为 $\operatorname{rank}C_n=\operatorname{rank}Z_n+\operatorname{rank}B_{n-1}$，$\operatorname{rank}H_n=\operatorname{rank}Z_n-\operatorname{rank}B_n$，交错求和时 $B$ 的项成对抵消。特别地，有界正合列各项秩的交错和为零。

链映射 $f\colon C\to D$ 的**映射锥**是复形 $\operatorname{cone}(f)_n=C_{n-1}\oplus D_n$，微分为 $d(c,x)=(-dc,\ f(c)+dx)$。它位于短正合列 $0\to D\to\operatorname{cone}(f)\to C[-1]\to0$ 中（$C[-1]_n=C_{n-1}$），对应长正合列的连接同态恰是 $H_n(f)$。于是：**$f$ 是拟同构当且仅当 $\operatorname{cone}(f)$ 零调**。锥把“关于态射的问题”化成了“关于对象的问题”。

# 例题

## 例 1：直接计算同调

设复形 $C$：$0\to\Z\xrightarrow{d_2}\Z^2\xrightarrow{d_1}\Z\to0$（三项依次位于次数 $2,1,0$），其中 $d_2(1)=(2,-2)$，$d_1(x,y)=x+y$。计算 $H_n(C)$ 并验证 Euler 示性数公式。

### 解

先检查 $d_1d_2(1)=2+(-2)=0$，确实是复形。

- $H_2=\ker d_2=0$（$d_2$ 是单射）。
- $\ker d_1=\{(x,-x)\}=\Z\cdot(1,-1)$，$\operatorname{im}d_2=\Z\cdot(2,-2)=2\,\Z\cdot(1,-1)$，所以 $H_1\cong\Z/2$。
- $d_1$ 是满射，$H_0=\Z/\operatorname{im}d_1=0$。

Euler 示性数：左边 $1-2+1=0$；右边各同调群的秩都是 $0$（$\Z/2$ 是挠群，秩为 $0$），也得 $0$。注意挠信息 $H_1\cong\Z/2$ 是 Euler 示性数看不到的。

## 例 2：蛇引理与“乘 $n$”

设 $0\to A\to B\to C\to0$ 是阿贝尔群的短正合列，$n$ 是正整数，记 $M[n]=\{m\in M:nm=0\}$。用蛇引理导出一个六项正合列，并对 $0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$、$n=2$ 写出它。

### 解

把同一个短正合列写两行，竖直态射都取“乘 $n$”。它与同态交换，所以图交换。乘 $n$ 的核是 $M[n]$，余核是 $M/nM$。蛇引理（两端的 $0$ 来自 $f$ 单、$g'$ 满）给出正合列

$$0\to A[n]\to B[n]\to C[n]\xrightarrow{\ \delta\ }A/nA\to B/nB\to C/nC\to0 .$$

对 $A=B=\Z$、$C=\Z/2$、$n=2$：$A[2]=B[2]=0$，$C[2]=\Z/2$，三个商都是 $\Z/2$。序列为

$$0\to0\to0\to\Z/2\xrightarrow{\ \delta\ }\Z/2\xrightarrow{\ 0\ }\Z/2\xrightarrow{\ \cong\ }\Z/2\to0 ,$$

其中 $A/2A\to B/2B$ 由乘 $2$ 诱导，是零映射。由正合性 $\delta$ 是同构。直接按构造验证：取 $c=1\in\Z/2$，拉回为 $b=1\in\Z$，下推（乘 $2$）得 $2\in\Z$，再沿 $f'=2$ 拉回得 $a'=1$，所以 $\delta(1)=[1]\ne0$。

这个六项序列正是后面 $\operatorname{Tor}$ 长正合列的特例：$M[n]\cong\operatorname{Tor}_1(\Z/n,M)$，$M/nM\cong\Z/n\otimes M$。

## 例 3：拟同构不一定是链同伦等价

设 $C$ 是复形 $0\to\Z\xrightarrow{2}\Z\to0$（次数 $1,0$），$D$ 是只在次数 $0$ 处为 $\Z/2$ 的复形，$f\colon C\to D$ 在次数 $0$ 处是商映射。证明 $f$ 是拟同构但不是链同伦等价。

### 解

$H_1(C)=\ker(2)=0$，$H_0(C)=\Z/2\Z$；$H_0(D)=\Z/2$，其余为零。$f$ 在 $H_0$ 上诱导恒等 $\Z/2\to\Z/2$，在其他次数上是 $0\to0$，所以是拟同构。

假设存在链映射 $g\colon D\to C$ 使 $fg\simeq\mathrm{id}_D$。$g_0\colon\Z/2\to\Z$ 只能是零同态（$\Z$ 无挠），所以 $g=0$，$fg=0$。但 $0\simeq\mathrm{id}_D$ 会推出 $H_0(D)$ 上的恒等映射等于零映射，与 $H_0(D)=\Z/2\ne0$ 矛盾。所以 $f$ 没有链同伦逆。

直观上，$C$ 是 $\Z/2$ 的“自由替身”（自由分解），从 $C$ 出发的映射比从 $\Z/2$ 出发的多；这种不对称正是导出函子理论的来源。

# 易错点

- 把“零调”与“可缩”混为一谈。可缩（$\mathrm{id}\simeq0$）推出零调，但零调复形不一定可缩；$0\to\Z/2\to\Z/4\to\Z/2\to0$ 是标准反例。
- 以为在同调上诱导相同映射的两个链映射一定链同伦。链同伦是更强的条件（见题库中的反例）。
- 写连接同态时方向或次数弄错。同调情形 $\partial\colon H_n(C)\to H_{n-1}(A)$ **降**一次；上同调情形 $\delta\colon H^n(C)\to H^{n+1}(A)$ **升**一次。
- 用蛇引理时忽略条件：上行要在右端正合（$g$ 满），下行要在左端正合（$f'$ 单）。缺了它们，$\delta$ 无法定义。
- 用 Euler 示性数推断同调群本身。秩的交错和相等不代表各个 $H_n$ 的秩等于 $C_n$ 的秩，更看不到挠子群。

# 题库

## [choice] 难度2
复形 $0\to\Z\xrightarrow{d_2}\Z^2\xrightarrow{d_1}\Z\to0$（次数 $2,1,0$）中 $d_2(1)=(3,6)$，$d_1(x,y)=2x-y$。则 $H_1$ 同构于

- ( ) $0$
- (x) $\Z/3$
- ( ) $\Z$
- ( ) $\Z/6$

### 解析
先验证 $d_1d_2(1)=2\cdot3-6=0$。$\ker d_1=\{(x,2x)\}=\Z\cdot(1,2)$，$\operatorname{im}d_2=\Z\cdot(3,6)=3\,\Z\cdot(1,2)$，所以 $H_1\cong\Z/3$。答 $\Z/6$ 是只看到了坐标 $6$；答 $0$ 是误以为 $\operatorname{im}d_2=\ker d_1$。

## [fill] 难度2
设 $C$ 是有限生成自由阿贝尔群的复形 $0\to\Z^2\to\Z^6\to\Z^3\to0$（三项位于次数 $2,1,0$）。已知 $H_2(C)=0$，$H_0(C)$ 的秩为 $1$，则 $H_1(C)$ 的秩是 ____。

= 2

### 解析
Euler 示性数：$\sum(-1)^n\operatorname{rank}C_n=3-6+2=-1$。它等于 $\operatorname{rank}H_0-\operatorname{rank}H_1+\operatorname{rank}H_2=1-r+0$，解得 $r=2$。也可逐项算：$d_2$ 单故 $\operatorname{rank}B_1=2$；$\operatorname{rank}H_0=1$ 故 $\operatorname{rank}B_0=2$，$\operatorname{rank}Z_1=6-2=4$；$\operatorname{rank}H_1=4-2=2$。

## [fill] 难度3
考虑周期复形 $\cdots\to\Z/8\xrightarrow{\ 4\ }\Z/8\xrightarrow{\ 4\ }\Z/8\to\cdots$（每个微分都是乘 $4$）。它在每个次数上的同调群的阶是 ____。

= 2

### 解析
$4\cdot4=16\equiv0\pmod8$，是复形。乘 $4$ 的核是 $\{0,2,4,6\}$（阶 $4$），像是 $\{0,4\}$（阶 $2$），所以同调群的阶是 $4/2=2$，同构于 $\Z/2$。对比 $\cdots\to\Z/4\xrightarrow{2}\Z/4\xrightarrow{2}\cdots$，那里核与像相等，复形是正合的。

## [tf] 难度3
若链复形 $C$ 是正合的（所有同调群为零），则恒等映射 $\mathrm{id}_C$ 一定链同伦于零映射。

= 错

### 解析
反例：$0\to\Z/2\xrightarrow{1\mapsto2}\Z/4\to\Z/2\to0$ 是正合复形。若 $\mathrm{id}\simeq0$，同伦 $s$ 在右端给出 $\Z/2\to\Z/4$ 的一个截面，于是该短正合列分裂，$\Z/4\cong\Z/2\oplus\Z/2$，矛盾。一般地，可缩等价于“正合且在每处分裂”。

## [choice] 难度3
设 $0\to A\to B\xrightarrow{p}C\to0$ 是阿贝尔群链复形的短正合列，且 $A$ 的所有同调群为零。下列结论中一定成立的是

- ( ) $B$ 的所有同调群为零
- ( ) $C$ 的所有同调群为零
- (x) $p$ 在每个次数的同调上诱导同构 $H_n(B)\cong H_n(C)$
- ( ) 该短正合列在每个次数上都分裂

### 解析
长正合列 $H_n(A)\to H_n(B)\xrightarrow{p_*}H_n(C)\to H_{n-1}(A)$ 中两端为零，所以 $p_*$ 是同构。$B,C$ 的同调不必为零（取 $A=0$、$B=C$ 任意）。逐次数分裂也不必成立：取 $A=B=(\Z\xrightarrow{\mathrm{id}}\Z)$，$A\to B$ 为乘 $2$，则 $C=(\Z/2\xrightarrow{\mathrm{id}}\Z/2)$，每个次数上都是不分裂的 $0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$。

## [multi] 难度4
关于阿贝尔群的链复形，下列说法正确的有

- (x) 链同伦等价一定是拟同构
- (x) 拟同构不一定存在链同伦逆
- ( ) 若两个链映射在所有同调群上诱导相同的映射，则它们链同伦
- (x) 在复形的短正合列 $0\to A\to B\to C\to0$ 中，若 $A$、$C$ 都正合，则 $B$ 也正合

### 解析
“链同伦等价一定是拟同构”由“链同伦的映射诱导相同的同调映射”直接得到。“拟同构不一定存在链同伦逆”的例子是 $(\Z\xrightarrow{2}\Z)\to\Z/2$。“$A$、$C$ 都正合则 $B$ 也正合”由长正合列 $H_n(A)\to H_n(B)\to H_n(C)$ 两端为零得到。“在同调上诱导相同映射的链映射一定链同伦”是错的：取 $C=(\Z\xrightarrow{2}\Z)$（次数 $1,0$），$D$ 只在次数 $1$ 处为 $\Z$。链映射 $f\colon C\to D$ 取 $f_1=\mathrm{id}$、$f_0=0$。因为 $H_1(C)=0$、$H_0(D)=0$，$f$ 与零映射在同调上都诱导零；但若 $f\simeq0$，则 $f_1=s_0\circ d_1=2s_0$（$D_2=0$，另一项不出现），而 $\mathrm{id}_{\Z}$ 不是偶数倍，矛盾。

## [open] 难度3
设 $C$ 是有限生成阿贝尔群的有界复形。证明 $\sum_n(-1)^n\operatorname{rank}C_n=\sum_n(-1)^n\operatorname{rank}H_n(C)$。

### 解析
秩对短正合列可加：若 $0\to M'\to M\to M''\to0$ 正合，则 $\operatorname{rank}M=\operatorname{rank}M'+\operatorname{rank}M''$（张量 $\Q$ 是正合函子，化为向量空间的维数公式）。

对每个 $n$ 有两个短正合列：

$$0\to Z_n\to C_n\xrightarrow{d}B_{n-1}\to0,\qquad0\to B_n\to Z_n\to H_n\to0 .$$

记 $c_n,z_n,b_n,h_n$ 为相应的秩，则 $c_n=z_n+b_{n-1}$，$h_n=z_n-b_n$。于是

$$\sum_n(-1)^nc_n=\sum_n(-1)^nz_n+\sum_n(-1)^nb_{n-1}=\sum_n(-1)^nz_n-\sum_n(-1)^{n}b_{n}=\sum_n(-1)^nh_n ,$$

其中第二个等号是把求和指标 $n-1$ 改写成 $n$，符号变号；复形有界保证所有和都是有限和。

## [open] 难度5
在蛇引理的条件下（上行 $A\xrightarrow{f}B\xrightarrow{g}C\to0$ 正合，下行 $0\to A'\xrightarrow{f'}B'\xrightarrow{g'}C'$ 正合，竖直同态 $\alpha,\beta,\gamma$ 使图交换，对象都是 $R$-模），证明：（1）连接同态 $\delta\colon\ker\gamma\to\operatorname{coker}\alpha$ 是良定义的；（2）序列 $\ker\beta\xrightarrow{g}\ker\gamma\xrightarrow{\delta}\operatorname{coker}\alpha$ 在 $\ker\gamma$ 处正合。

### 解析
**（1）** 取 $c\in\ker\gamma$。$g$ 满，取 $b$ 使 $g(b)=c$。由交换性 $g'(\beta(b))=\gamma(g(b))=\gamma(c)=0$，故 $\beta(b)\in\ker g'=\operatorname{im}f'$；$f'$ 单，存在唯一 $a'\in A'$ 使 $f'(a')=\beta(b)$。定义 $\delta(c)=a'+\alpha(A)$。

与 $b$ 的选取无关：若 $g(b_1)=c$，则 $b_1-b\in\ker g=\operatorname{im}f$，写 $b_1=b+f(a)$。于是 $\beta(b_1)=\beta(b)+\beta(f(a))=f'(a')+f'(\alpha(a))=f'(a'+\alpha(a))$，对应的元素是 $a'+\alpha(a)$，与 $a'$ 在 $\operatorname{coker}\alpha$ 中同类。

是同态：若 $b,\tilde b$ 分别是 $c,\tilde c$ 的提升，则 $b+\tilde b$ 是 $c+\tilde c$ 的提升，对应的 $a'$ 相加；数乘同理。

**（2）** 先证 $\delta\circ g=0$：设 $b\in\ker\beta$，$c=g(b)$（由交换性 $\gamma(c)=g'(\beta(b))=0$，$c\in\ker\gamma$）。用 $b$ 作为提升，$\beta(b)=0=f'(0)$，所以 $a'=0$，$\delta(c)=0$。

再证 $\ker\delta\subseteq g(\ker\beta)$：设 $\delta(c)=0$，即按构造得到的 $a'\in\alpha(A)$，写 $a'=\alpha(a)$。令 $b_1=b-f(a)$。则 $g(b_1)=g(b)-gf(a)=c$（因为 $gf=0$），且

$$\beta(b_1)=\beta(b)-\beta(f(a))=f'(a')-f'(\alpha(a))=0 .$$

所以 $b_1\in\ker\beta$ 且 $g(b_1)=c$，即 $c\in g(\ker\beta)$。两方面合起来就是在 $\ker\gamma$ 处的正合性。
