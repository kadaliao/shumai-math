---
id: g-hom-groupcoh
summary: 群上同调 $H^n(G,M)$ 是取不变量函子的导出函子；$H^1$ 管交叉同态，$H^2$ 分类群扩张。
---

# 直觉

群 $G$ 作用在阿贝尔群 $M$ 上时，最先想看的是不动点 $M^G$。但“取不动点”有个毛病：它不保持满射。例如 $\Z/2$ 以 $x\mapsto-x$ 作用在 $\Z$ 上，也就作用在商 $\Z/2$ 上；$\Z/2$ 的元素 $1$ 是不动的，但它在 $\Z$ 中的原像 $\pm1,\pm3,\dots$ 没有一个是不动的（$\Z$ 的不动点只有 $0$）。不动元素不能提升为不动元素，阻碍是什么？按同调代数的惯例，答案是取不变量函子的导出函子 $H^n(G,M)$，即**群的上同调**。

这些群在提出导出函子之前很久就以别的面目出现过。$H^2(G,M)$ 的元素是 Schreier 在 1920 年代研究群扩张时发现的“因子组”：已知正规子群 $M$ 和商群 $G$，有多少种方式拼出大群 $E$？$\Z/4$ 与 $\Z/2\times\Z/2$ 都是 $\Z/2$ 被 $\Z/2$ 的扩张，区分它们的正是 $H^2(\Z/2,\Z/2)=\Z/2$ 的两个元素。$H^1$ 则出现在更早的 Hilbert“定理 90”中：范数为 $1$ 的元素一定形如 $y/\sigma(y)$。

所以群上同调是一座桥：一端是同调代数的一般机器（$\operatorname{Ext}$、分解、长正合列），另一端是群论与数论中非常具体的问题（扩张是否分裂、补子群是否共轭、范数方程是否可解）。

# 讲解

## $G$-模与不变量函子

设 $G$ 是群。**$G$-模**是带有 $G$ 的（保持加法的）左作用的阿贝尔群 $M$，等价于群环 $\Z[G]$ 上的左模。$\Z$ 带平凡作用是一个 $G$-模。**不变量**

$$M^G=\{m\in M:gm=m,\ \forall g\in G\}\cong\operatorname{Hom}_{\Z[G]}(\Z,M)$$

（同态由 $1$ 的像决定，像必须是不动的）。于是 $M\mapsto M^G$ 是左正合函子。

**定义.** $H^n(G,M)=\operatorname{Ext}^n_{\Z[G]}(\Z,M)$，即 $(-)^G$ 的第 $n$ 个右导出函子。

所以 $H^0(G,M)=M^G$，且 $G$-模的短正合列 $0\to M'\to M\to M''\to0$ 给出长正合列

$$0\to M'^G\to M^G\to M''^G\xrightarrow{\ \delta\ }H^1(G,M')\to H^1(G,M)\to H^1(G,M'')\to H^2(G,M')\to\cdots$$

## 用上链具体计算

取 $\Z$ 作为 $\Z[G]$-模的标准（bar）自由分解，作用 $\operatorname{Hom}_{\Z[G]}(-,M)$ 后得到如下复形：$C^n(G,M)$ 是所有映射 $\varphi\colon G^n\to M$ 的群（$C^0=M$），微分为

$$(d\varphi)(g_1,\dots,g_{n+1})=g_1\varphi(g_2,\dots,g_{n+1})+\sum_{i=1}^{n}(-1)^i\varphi(g_1,\dots,g_ig_{i+1},\dots,g_{n+1})+(-1)^{n+1}\varphi(g_1,\dots,g_n).$$

低次数时：

- $n=0$：$(dm)(g)=gm-m$；
- $n=1$：$(d\varphi)(g,h)=g\varphi(h)-\varphi(gh)+\varphi(g)$；
- $n=2$：$(d\varphi)(g,h,k)=g\varphi(h,k)-\varphi(gh,k)+\varphi(g,hk)-\varphi(g,h)$。

## $H^1$：交叉同态

$1$-上闭链是**交叉同态**：$\varphi(gh)=\varphi(g)+g\varphi(h)$。$1$-上边缘是**主交叉同态**：$\varphi(g)=gm-m$。于是

$$H^1(G,M)=\{\text{交叉同态}\}/\{\text{主交叉同态}\}.$$

- 若 $G$ 平凡地作用于 $M$，交叉同态就是普通同态，主交叉同态只有 $0$，所以 $H^1(G,M)=\operatorname{Hom}(G,M)=\operatorname{Hom}(G^{\mathrm{ab}},M)$。
- **群论解释**：在半直积 $M\rtimes G$ 中，$M$ 的**补子群**（与 $M$ 交平凡且与 $M$ 一起生成全群的子群）恰是 $\{(\varphi(g),g):g\in G\}$，其中 $\varphi$ 是交叉同态；两个补子群被 $M$ 中元素共轭当且仅当相应的 $\varphi$ 相差主交叉同态。所以 $H^1(G,M)$ 与补子群的 $M$-共轭类一一对应。

## $H^2$：群扩张

设 $1\to M\to E\xrightarrow{\pi}G\to1$ 是群的短正合列，$M$ 是阿贝尔群。$E$ 在 $M$ 上的共轭作用经 $G$ 分解，使 $M$ 成为 $G$-模。取集合论截面 $s\colon G\to E$（$\pi s=\mathrm{id}$，$s(1)=1$）。$s$ 一般不是同态，偏差是

$$s(g)s(h)=f(g,h)\,s(gh),\qquad f\colon G\times G\to M .$$

$E$ 中乘法的结合律等价于 $f$ 是 $2$-上闭链；换一个截面 $s'(g)=c(g)s(g)$ 使 $f$ 改变一个上边缘 $dc$。反过来，由 $2$-上闭链 $f$ 可以在集合 $M\times G$ 上定义乘法 $(m,g)(m',g')=(m+gm'+f(g,g'),\ gg')$ 得到一个扩张。

**定理.** 设 $M$ 是 $G$-模。诱导出给定作用的扩张 $1\to M\to E\to G\to1$ 的等价类与 $H^2(G,M)$ 一一对应；零元对应半直积 $M\rtimes G$（即分裂扩张）。

例：$H^2(\Z/2,\Z/2)\cong\Z/2$（平凡作用），两个类是 $\Z/2\times\Z/2$ 与 $\Z/4$。又 $H^2(\Z/2\times\Z/2,\ \Z/2)\cong(\Z/2)^3$（平凡作用），$8$ 个类的中间群分别是 $(\Z/2)^3$（$1$ 个类）、$\Z/4\times\Z/2$（$3$ 个）、二面体群 $D_4$（$3$ 个）、四元数群 $Q_8$（$1$ 个）。

## 循环群的上同调

设 $G=C_n=\langle\sigma\rangle$，$N=1+\sigma+\cdots+\sigma^{n-1}\in\Z[G]$（范数元）。在 $\Z[G]$ 中 $(\sigma-1)N=0$，并且乘 $\sigma-1$ 的核恰是乘 $N$ 的像、乘 $N$ 的核恰是乘 $\sigma-1$ 的像，所以 $\Z$ 有周期为 $2$ 的自由分解

$$\cdots\xrightarrow{\ N\ }\Z[G]\xrightarrow{\sigma-1}\Z[G]\xrightarrow{\ N\ }\Z[G]\xrightarrow{\sigma-1}\Z[G]\xrightarrow{\ \varepsilon\ }\Z\to0 .$$

作用 $\operatorname{Hom}_{\Z[G]}(-,M)$ 得复形 $M\xrightarrow{\sigma-1}M\xrightarrow{N}M\xrightarrow{\sigma-1}M\to\cdots$，于是对 $k\ge1$：

$$H^0=M^G,\qquad H^{2k-1}(G,M)=\ker N/(\sigma-1)M,\qquad H^{2k}(G,M)=M^G/NM .$$

| $G$ 与 $M$ | $H^0$ | 奇数次 | 正偶数次 |
| --- | --- | --- | --- |
| $C_n$ 平凡作用于 $\Z$ | $\Z$ | $0$ | $\Z/n$ |
| $C_n$ 平凡作用于 $\Z/n$ | $\Z/n$ | $\Z/n$ | $\Z/n$ |
| $C_2$ 以 $-1$ 作用于 $\Z$ | $0$ | $\Z/2$ | $0$ |

无限循环群 $G=\Z=\langle t\rangle$ 更简单：$0\to\Z[G]\xrightarrow{t-1}\Z[G]\to\Z\to0$ 是自由分解，所以 $H^0=M^G$，$H^1=M/(t-1)M$，$H^n=0$（$n\ge2$）。

## 有限群：阶数杀死上同调

**定理.** 设 $G$ 是 $m$ 阶有限群，则对所有 $G$-模 $M$ 与 $n\ge1$，$m\cdot H^n(G,M)=0$。

**推论.** 若乘 $m$ 是 $M$ 的自同构（例如 $M$ 是 $\Q$-向量空间，或 $M$ 有限且 $|M|$ 与 $m$ 互素），则 $H^n(G,M)=0$（$n\ge1$）。

$n=1$ 的证明是一个“取平均”的论证（见题库），它与 Maschke 定理同出一辙。群论推论（Schur–Zassenhaus 定理的阿贝尔情形）：若有限群 $E$ 的阿贝尔正规子群 $M$ 满足 $\gcd(|M|,|E/M|)=1$，则 $E\cong M\rtimes E/M$（因为 $H^2=0$），并且 $M$ 的任意两个补子群共轭（因为 $H^1=0$）。

## Hilbert 定理 90

设 $L/K$ 是有限 Galois 扩张，$G=\operatorname{Gal}(L/K)$。乘法群 $L^\times$ 是 $G$-模（运算写成乘法）。

**定理（Hilbert 90，Noether 的形式）.** $H^1(G,L^\times)=0$。即：若 $a\colon G\to L^\times$ 满足 $a_{\sigma\tau}=a_\sigma\cdot\sigma(a_\tau)$，则存在 $b\in L^\times$ 使 $a_\sigma=b/\sigma(b)$ 对所有 $\sigma$ 成立。

**经典形式.** 若 $L/K$ 是循环扩张，$\sigma$ 是 Galois 群的生成元，则 $x\in L^\times$ 满足 $N_{L/K}(x)=1$ 当且仅当存在 $y\in L^\times$ 使 $x=y/\sigma(y)$。这是把循环群公式 $H^1=\ker N/(\sigma-1)M$ 用乘法写出来。

证明的关键是 Dedekind 引理（不同的域自同构在 $L$ 上线性无关），见题库。相应的加法版本是 $H^n(G,L)=0$（$n\ge1$），来自正规基定理。$H^2$ 则不为零：$H^2(G,L^\times)$ 是相对 Brauer 群，例如 $H^2(\operatorname{Gal}(\C/\R),\C^\times)=\R^\times/N(\C^\times)=\R^\times/\R_{>0}\cong\Z/2$，非零元对应 Hamilton 四元数代数。

# 例题

## 例 1：二阶群作用在整数上

设 $C_2=\{1,\sigma\}$。分别对平凡作用的 $\Z$ 和以 $\sigma\cdot m=-m$ 作用的 $\Z$（记作 $\Z^-$）计算 $H^n(C_2,-)$，并解释 $H^1$、$H^2$ 的群论含义。

### 解

用循环群公式，$N=1+\sigma$。

**平凡作用。** $\sigma-1=0$，$N=2$。$H^0=\Z$；奇数次 $H^{2k-1}=\ker(2)/0=0$；正偶数次 $H^{2k}=\Z/2\Z=\Z/2$。

- $H^1=0$ 与 $H^1=\operatorname{Hom}(C_2,\Z)=0$ 一致。
- $H^2=\Z/2$：中心扩张 $0\to\Z\to E\to C_2\to1$ 有两类，分裂的 $E=\Z\times C_2$ 与不分裂的 $E=\Z$（子群是 $2\Z$）。

**符号作用。** $\sigma-1=-2$，$N=1+\sigma$ 作用为 $m\mapsto m-m=0$。$H^0=(\Z^-)^{C_2}=0$；奇数次 $H^{2k-1}=\ker N/(\sigma-1)M=\Z/2\Z=\Z/2$；正偶数次 $H^{2k}=M^G/NM=0$。

- $H^2=0$：以这种方式作用的扩张只有半直积 $\Z\rtimes C_2$，即无限二面体群 $D_\infty=\langle t,s\mid s^2=1,\ sts^{-1}=t^{-1}\rangle$。
- $H^1=\Z/2$：$D_\infty$ 中 $\langle t\rangle$ 的补子群是 $\{1,st^k\}$（$k\in\Z$）。由 $t^ms=st^{-m}$ 得 $t^m(st^k)t^{-m}=st^{k-2m}$，所以 $\langle t\rangle$-共轭类由 $k$ 的奇偶性决定，恰有 $2$ 个，与 $|H^1|=2$ 吻合。几何上，直线上的反射分为“关于整点”和“关于半整点”两类。

## 例 2：用 Hilbert 90 求单位圆上的有理点

用 Hilbert 定理 90 求出所有满足 $x^2+y^2=1$ 的有理数对 $(x,y)$。

### 解

取 $K=\Q$，$L=\Q(i)$，$\operatorname{Gal}(L/K)=\{1,\sigma\}$，$\sigma$ 是复共轭。对 $\alpha=x+iy\in L$，$N_{L/K}(\alpha)=\alpha\,\sigma(\alpha)=x^2+y^2$。所以方程的有理解恰是范数为 $1$ 的元素。

由 Hilbert 90 的经典形式，$N(\alpha)=1$ 当且仅当 $\alpha=\beta/\sigma(\beta)$，$\beta\in L^\times$。乘以公分母（有理数因子在 $\beta/\sigma(\beta)$ 中约掉），可设 $\beta=m+ni$，$m,n\in\Z$ 不全为零。于是

$$\alpha=\frac{m+ni}{m-ni}=\frac{(m+ni)^2}{m^2+n^2}=\frac{m^2-n^2}{m^2+n^2}+\frac{2mn}{m^2+n^2}\,i .$$

所以全部有理解为

$$(x,y)=\left(\frac{m^2-n^2}{m^2+n^2},\ \frac{2mn}{m^2+n^2}\right),\qquad(m,n)\in\Z^2\setminus\{(0,0)\}.$$

去分母即得勾股数的经典参数化 $(m^2-n^2,\ 2mn,\ m^2+n^2)$。本例中 Hilbert 90 可以直接验证：若 $\alpha\ne-1$ 且 $\alpha\bar\alpha=1$，取 $\beta=1+\alpha$，则 $\beta/\bar\beta=(1+\alpha)/(1+\alpha^{-1})=\alpha$；$\alpha=-1$ 时取 $\beta=i$。

## 例 3：正则表示的上同调为零

设 $C_2=\{1,\sigma\}$ 以交换坐标的方式作用在 $M=\Z^2$ 上：$\sigma(a,b)=(b,a)$。计算 $H^1(C_2,M)$，并与平凡作用的情形比较。

### 解

用公式 $H^{2k-1}=\ker N/(\sigma-1)M$。$N=1+\sigma$ 把 $(a,b)$ 送到 $(a+b,a+b)$，所以 $\ker N=\{(a,-a)\}$。另一方面 $(\sigma-1)(a,b)=(b-a,\ a-b)$，取 $a=0$ 即知 $(\sigma-1)M=\{(c,-c)\}=\ker N$。因此 $H^1(C_2,M)=0$，所有奇数次上同调都为零。

若 $C_2$ 平凡地作用在 $\Z^2$ 上，则 $H^1=\operatorname{Hom}(C_2,\Z^2)=0$ 也为零，但偶数次上同调是 $\Z^2/2\Z^2=(\Z/2)^2\ne0$。而对交换坐标的作用，偶数次上同调同样为零（见题库）。原因是这时 $M\cong\Z[C_2]$ 是“由平凡子群诱导上来的”模：对有限群 $G$ 与任意阿贝尔群 $A$，总有 $H^n(G,\Z[G]\otimes A)=0$（$n\ge1$）。上同调取决于作用，而不只是底层的阿贝尔群。

# 易错点

- 忽略作用。$H^n(G,M)$ 依赖于 $G$ 在 $M$ 上的作用：$H^1(C_2,\Z)$ 在平凡作用下为 $0$，在符号作用下为 $\Z/2$。
- 把 $H^1(G,M)=\operatorname{Hom}(G,M)$ 当作普遍公式。它只在平凡作用时成立；一般情形是交叉同态模主交叉同态。
- 认为 $H^2(G,M)$ 的元素与中间群 $E$ 的同构类一一对应。扩张的等价要求与 $M$、$G$ 上的恒等相容；不同的类可以有同构的 $E$（$H^2(\Z/3,\Z/3)$ 有 $3$ 个元素，$E$ 只有 $\Z/3\times\Z/3$ 与 $\Z/9$ 两种）。
- 把 Hilbert 90 记成“$L^\times$ 的所有高阶上同调为零”。它只说 $H^1(G,L^\times)=0$；$H^2(G,L^\times)$ 是 Brauer 群，通常非零。
- 对无限群套用“阶数杀死上同调”或周期性。$H^1(\Z,\Z)=\Z$ 无挠；周期为 $2$ 是有限循环群的特点。

# 题库

## [fill] 难度2
设循环群 $\Z/6$ 平凡地作用在 $\Z$ 上。则 $H^2(\Z/6,\Z)$ 的阶是 ____。

= 6

### 解析
对 $n$ 阶循环群与平凡模 $\Z$：$\sigma-1=0$，范数元 $N$ 作用为乘 $n$，所以 $H^{2k}=M^G/NM=\Z/n\Z$（$k\ge1$），$H^{2k-1}=\ker(n)=0$。取 $n=6$ 得 $H^2\cong\Z/6$。它分类中心扩张 $0\to\Z\to E\to\Z/6\to0$，例如 $E=\Z$（子群 $6\Z$）是一个生成元。

## [choice] 难度2
设群 $G$ **平凡地**作用在阿贝尔群 $M$ 上。则 $H^1(G,M)$ 同构于

- ( ) $M$
- (x) 群同态的群 $\operatorname{Hom}(G,M)$
- ( ) $M/|G|M$
- ( ) $G$ 的中心

### 解析
平凡作用下交叉同态条件 $\varphi(gh)=\varphi(g)+g\varphi(h)$ 变成 $\varphi(gh)=\varphi(g)+\varphi(h)$，即普通同态；主交叉同态 $g\mapsto gm-m$ 恒为零。所以 $H^1(G,M)=\operatorname{Hom}(G,M)$。$M$ 本身是 $H^0(G,M)=M^G$；$M/|G|M$ 是有限循环群平凡作用时正偶数次上同调的形状。

## [fill] 难度3
设对称群 $S_3$ 平凡地作用在 $\Z/2$ 上。则 $H^1(S_3,\Z/2)$ 的阶是 ____。

= 2

### 解析
平凡作用时 $H^1(S_3,\Z/2)=\operatorname{Hom}(S_3,\Z/2)=\operatorname{Hom}(S_3^{\mathrm{ab}},\Z/2)$。$S_3$ 的换位子群是 $A_3$，阿贝尔化为 $\Z/2$，所以同态只有平凡同态与符号同态两个。答成 $6$ 或 $3$ 是没有先过渡到阿贝尔化。

## [choice] 难度3
设 $C_2=\{1,\sigma\}$ 以交换坐标的方式作用在 $M=\Z^2$ 上，即 $\sigma(a,b)=(b,a)$。则 $H^2(C_2,M)$ 同构于

- (x) $0$
- ( ) $\Z/2$
- ( ) $\Z$
- ( ) $\Z/2\oplus\Z/2$

### 解析
$H^2=M^G/NM$。$M^G=\{(a,a)\}$；$N(a,b)=(a,b)+(b,a)=(a+b,a+b)$，取 $b=0$ 即知 $NM=\{(c,c)\}=M^G$。所以 $H^2=0$。若把作用当成平凡的，会得到 $M/2M=\Z/2\oplus\Z/2$；若只看到 $M^G\cong\Z$ 而把 $NM$ 误算成 $2M^G$，会得到 $\Z/2$。

## [tf] 难度3
设 $G=\operatorname{Gal}(\C/\R)$ 是由复共轭生成的二阶群，作用在乘法群 $\C^\times$ 上。则 $H^1(G,\C^\times)=0$，而 $H^2(G,\C^\times)\ne0$。

= 对

### 解析
$H^1(G,\C^\times)=0$ 是 Hilbert 定理 90；直接验证：范数 $z\bar z=1$ 的复数 $z=e^{i\theta}$ 可写成 $w/\bar w$，$w=e^{i\theta/2}$。对 $H^2$ 用循环群公式（乘法记号）：$H^2=(\C^\times)^G/N(\C^\times)=\R^\times/\R_{>0}\cong\Z/2\ne0$，因为范数 $z\bar z$ 只取正实数。非零元对应 Hamilton 四元数代数。可见 Hilbert 90 只管 $H^1$，不能推广成“所有高阶上同调为零”。

## [multi] 难度4
考虑中心扩张 $1\to\Z/2\to E\to\Z/2\times\Z/2\to1$（$\Z/2$ 的像落在 $E$ 的中心里）。下列群中，哪些可以作为这样的 $E$ 出现？

- (x) $\Z/2\times\Z/2\times\Z/2$
- (x) $\Z/4\times\Z/2$
- (x) $8$ 阶二面体群 $D_4$
- (x) 四元数群 $Q_8$
- ( ) 循环群 $\Z/8$

### 解析
$(\Z/2)^3$ 模掉任一个 $\Z/2$ 因子；$\Z/4\times\Z/2$ 模掉 $\langle(2,0)\rangle$；$D_4$ 与 $Q_8$ 模掉各自的 $2$ 阶中心，商都是 $\Z/2\times\Z/2$。$\Z/8$ 不行：它唯一的 $2$ 阶子群的商是 $\Z/4$，不是 $\Z/2\times\Z/2$。这与 $|H^2(\Z/2\times\Z/2,\Z/2)|=8$ 一致：$8$ 个类恰分配给 $(\Z/2)^3$、$\Z/4\times\Z/2$、$D_4$、$Q_8$ 这四个群，依次占 $1$、$3$、$3$、$1$ 个类。

## [open] 难度4
设 $G$ 是 $m$ 阶有限群，$M$ 是 $G$-模，且“乘 $m$”是 $M$ 的自同构（例如 $M$ 是 $\Q$-向量空间）。直接用交叉同态证明 $H^1(G,M)=0$。

### 解析
设 $f\colon G\to M$ 是交叉同态：$f(gh)=f(g)+gf(h)$。令 $S=\sum_{h\in G}f(h)\in M$。对任意 $g\in G$，

$$g\cdot S=\sum_{h\in G}gf(h)=\sum_{h\in G}\bigl(f(gh)-f(g)\bigr)=\sum_{h'\in G}f(h')-m\,f(g)=S-m\,f(g),$$

其中用到 $h\mapsto gh$ 是 $G$ 的置换。所以 $m\,f(g)=S-gS$。

因为乘 $m$ 是 $M$ 的自同构，存在唯一 $c\in M$ 使 $mc=-S$；乘 $m$ 与 $G$ 的作用交换，故 $m(gc)=g(mc)=-gS$。于是

$$m\,(gc-c)=-gS+S=m\,f(g).$$

乘 $m$ 是单射，所以 $f(g)=gc-c$，即 $f$ 是主交叉同态。因此 $H^1(G,M)=0$。

这是“对群取平均”的论证：$c=-\frac1m\sum_hf(h)$。同样的想法对所有 $n\ge1$ 都有效。

## [open] 难度5
证明 Hilbert 定理 90：设 $L/K$ 是有限 Galois 扩张，$G=\operatorname{Gal}(L/K)$，映射 $a\colon G\to L^\times$ 满足 $a_{\sigma\tau}=a_\sigma\cdot\sigma(a_\tau)$（$\sigma,\tau\in G$）。则存在 $b\in L^\times$ 使 $a_\sigma=b/\sigma(b)$ 对所有 $\sigma\in G$ 成立。（可以使用 Dedekind 引理：$G$ 的元素作为映射 $L\to L$ 在 $L$ 上线性无关。）

### 解析
考虑映射 $P\colon L\to L$，$P(c)=\sum_{\tau\in G}a_\tau\,\tau(c)$。它是 $G$ 中元素以系数 $a_\tau\in L^\times$ 作的线性组合，系数不全为零，由 Dedekind 引理 $P$ 不是零映射。取 $c\in L$ 使

$$b=\sum_{\tau\in G}a_\tau\,\tau(c)\ne0 .$$

对任意 $\sigma\in G$，$\sigma$ 是域自同构，故

$$\sigma(b)=\sum_{\tau}\sigma(a_\tau)\,(\sigma\tau)(c).$$

由上闭链条件 $\sigma(a_\tau)=a_\sigma^{-1}a_{\sigma\tau}$，代入得

$$\sigma(b)=a_\sigma^{-1}\sum_{\tau}a_{\sigma\tau}\,(\sigma\tau)(c)=a_\sigma^{-1}\sum_{\rho\in G}a_\rho\,\rho(c)=a_\sigma^{-1}\,b,$$

其中令 $\rho=\sigma\tau$，$\tau$ 取遍 $G$ 时 $\rho$ 也取遍 $G$。因此 $a_\sigma=b/\sigma(b)$。

用上同调的语言说：$a$ 是 $b^{-1}$ 的上边缘（$\sigma\mapsto\sigma(b^{-1})/b^{-1}$），所以每个 $1$-上闭链都是上边缘，$H^1(G,L^\times)=0$。当 $G=\langle\sigma\rangle$ 循环、$N(x)=1$ 时，令 $a_{\sigma^i}=x\,\sigma(x)\cdots\sigma^{i-1}(x)$（由 $N(x)=1$ 知良定义且满足上闭链条件），即得经典形式 $x=a_\sigma=b/\sigma(b)$。
