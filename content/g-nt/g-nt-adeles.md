---
id: g-nt-adeles
summary: 把数域的所有完备化用限制直积装进阿代尔环 $\mathbb{A}_K$；它的单位群（伊代尔）统一了类群与单位群。
---

# 直觉

研究 $\Q$ 的算术时，每个素数 $p$ 提供一个局部域 $\Q_p$，通常的绝对值提供 $\R$。上一节的局部–整体原理要求我们“同时”在所有这些域里看一个有理数。自然的想法是造一个大环，把 $\R$ 和所有 $\Q_p$ 都装进去，让 $\Q$ 沿对角线嵌入。

直接取乘积 $\R\times\prod_p\Q_p$ 太大了：它不是局部紧的，拓扑性质很差。注意到一个有理数只有有限个素数出现在分母里，也就是说它在**几乎所有** $p$ 处都是 $p$ 进整数。所以只需保留那些“除有限个分量外都落在 $\Z_p$ 中”的向量。这样得到的**限制直积**就是阿代尔环 $\mathbb{A}_\Q$。它局部紧，可以做调和分析；而 $\Q$ 在其中的位置恰如 $\Z$ 在 $\R$ 中：离散，商是紧的。

乘法的版本更有趣。阿代尔环的单位群（伊代尔群）$\mathbb{I}_K$ 中，$K^\times$ 仍是离散子群。商群 $C_K=\mathbb{I}_K/K^\times$ 一方面记住了每个素理想处的赋值（因而看得见理想类群），另一方面记住了无穷位处的大小（因而看得见单位群）。“类数有限”与“单位定理”这两个看起来不相干的定理，在这里合并成一句话：范数为 $1$ 的伊代尔类群是紧的。类域论正是用 $C_K$ 来描述 $K$ 的全部阿贝尔扩张。

# 讲解

## 位与规范化绝对值

数域 $K$ 的一个**位** $v$ 是非平凡绝对值的等价类。

- **有限位**对应 $\mathcal{O}_K$ 的非零素理想 $\mathfrak p$；完备化 $K_v=K_{\mathfrak p}$ 是 $\Q_p$ 的有限扩张，赋值环记作 $\mathcal{O}_v$。规范化绝对值取 $|x|_v=N(\mathfrak p)^{-v_{\mathfrak p}(x)}$。
- **无穷位**对应实嵌入（$K_v=\R$，$|x|_v=|\sigma(x)|$）和共轭的复嵌入对（$K_v=\C$，$|x|_v=|\sigma(x)|^2$），共 $r_1+r_2$ 个。记号 $v\mid\infty$ 与 $v\nmid\infty$ 分别表示无穷位与有限位。

**乘积公式** 对 $x\in K^\times$，$\prod_v|x|_v=1$。（有限位部分的乘积是 $N((x))^{-1}$，无穷位部分的乘积是 $|N_{K/\Q}(x)|$。）

## 限制直积与阿代尔环

设有一族拓扑群 $G_v$ 及开子群 $H_v\subseteq G_v$（对几乎所有 $v$ 给定）。**限制直积**是
$${\prod_v}'(G_v:H_v)=\{(x_v)\in\prod_vG_v:\ x_v\in H_v\text{ 对几乎所有 }v\},$$
拓扑以形如 $\prod_vU_v$（$U_v\subseteq G_v$ 开，且对几乎所有 $v$ 有 $U_v=H_v$）的集合为基。当 $G_v$ 局部紧、$H_v$ 紧时，限制直积是局部紧的。

**阿代尔环**定义为
$$\mathbb{A}_K={\prod_v}'(K_v:\mathcal{O}_v),$$
按分量加、乘。对 $K=\Q$：
$$\mathbb{A}_\Q=\R\times\mathbb{A}_f,\qquad\mathbb{A}_f={\prod_p}'(\Q_p:\Z_p)=\widehat{\Z}\otimes_\Z\Q,\qquad\widehat{\Z}=\prod_p\Z_p=\varprojlim\Z/n\Z.$$
$K$ 通过**对角嵌入** $x\mapsto(x,x,x,\dots)$ 成为 $\mathbb{A}_K$ 的子环（有定义是因为 $x\in\mathcal{O}_v$ 对几乎所有 $v$ 成立）。

**定理** $K$ 是 $\mathbb{A}_K$ 的离散子群，商 $\mathbb{A}_K/K$ 是紧的。

对 $K=\Q$ 可以写得很具体：$\mathbb{A}_\Q=\Q+(\R\times\widehat\Z)$，$\Q\cap(\R\times\widehat\Z)=\Z$，$[0,1)\times\widehat\Z$ 是一个基本区域，于是 $\mathbb{A}_\Q/\Q\cong(\R\times\widehat\Z)/\Z$（见例 1）。类比：

| | 加法 | 离散子群 | 紧商 |
| --- | --- | --- | --- |
| 经典 | $\R$ | $\Z$ | $\R/\Z$ |
| 阿代尔 | $\mathbb{A}_K$ | $K$ | $\mathbb{A}_K/K$ |

## 逼近定理

**弱逼近** 对任意有限个位的集合 $S$，$K$ 在 $\prod_{v\in S}K_v$ 中稠密。它说不同的绝对值彼此“独立”，是中国剩余定理的推广。

**强逼近** 任取一个位 $v_0$，$K$ 在去掉 $v_0$ 分量的阿代尔环 ${\prod}'_{v\ne v_0}K_v$ 中稠密；等价地，$K+K_{v_0}$ 在 $\mathbb{A}_K$ 中稠密。

取 $K=\Q$，$v_0=\infty$：$\Q$ 在有限阿代尔 $\mathbb{A}_f$ 中稠密。翻译出来就是：给定有限个素数 $p_i$、目标 $a_i\in\Q_{p_i}$ 和精度，总有有理数 $x$ 在每个 $p_i$ 处逼近 $a_i$，同时在其余所有素数处是 $p$ 进整数。注意离散性定理与强逼近并不矛盾：丢掉一个位，$K$ 就从离散变为稠密。

## 伊代尔群

**伊代尔群**是阿代尔环的单位群
$$\mathbb{I}_K=\mathbb{A}_K^\times={\prod_v}'(K_v^\times:\mathcal{O}_v^\times),$$
带限制直积拓扑。这个拓扑**不是**从 $\mathbb{A}_K$ 继承的子空间拓扑（在子空间拓扑下取逆不连续）；它等于通过 $x\mapsto(x,x^{-1})$ 嵌入 $\mathbb{A}_K\times\mathbb{A}_K$ 得到的子空间拓扑。

**伊代尔范数** $|x|=\prod_v|x_v|_v$ 是连续同态 $\mathbb{I}_K\to\R_{>0}$，核记作 $\mathbb{I}_K^1$。由乘积公式，对角嵌入的 $K^\times$ 落在 $\mathbb{I}_K^1$ 中。

**定理** $K^\times$ 是 $\mathbb{I}_K$ 的离散子群，$\mathbb{I}_K^1/K^\times$ 是紧的。

商群 $C_K=\mathbb{I}_K/K^\times$ 称为**伊代尔类群**。

**与理想的关系。** 每个伊代尔 $x$ 决定一个分式理想 $(x)=\prod_{\mathfrak p}\mathfrak p^{v_{\mathfrak p}(x_{\mathfrak p})}$（有限乘积）。这是满同态 $\mathbb{I}_K\to I_K$，核为
$$U_K=\prod_{v\mid\infty}K_v^\times\times\prod_{v\nmid\infty}\mathcal{O}_v^\times.$$
主伊代尔映到主理想，所以
$$\mathbb{I}_K/(K^\times\cdot U_K)\cong\operatorname{Cl}(K).$$
紧性定理蕴含 $\operatorname{Cl}(K)$ 有限（它是紧群 $\mathbb{I}_K^1/K^\times$ 的离散商），也蕴含 Dirichlet 单位定理（单位的对数像在超平面中是满秩格）。两个经典定理在这里是同一个事实的两个侧面。

**$K=\Q$ 的情形。** 因为 $h_\Q=1$ 且 $\Z^\times=\{\pm1\}$，有直积分解
$$\mathbb{I}_\Q=\Q^\times\times\R_{>0}\times\widehat\Z^\times,\qquad C_\Q\cong\R_{>0}\times\widehat\Z^\times.$$
其中 $\widehat\Z^\times=\varprojlim(\Z/n)^\times$ 正是全体分圆域合起来的 Galois 群 $\operatorname{Gal}(\Q(\zeta_\infty)/\Q)$。这不是巧合：类域论说 $C_K$ 的有限指数开子群与 $K$ 的有限阿贝尔扩张一一对应，相应的商群就是扩张的 Galois 群。

# 例题

## 例 1：$\mathbb{A}_\Q/\Q$ 的基本区域

证明 $\mathbb{A}_\Q=\Q+\big([0,1)\times\widehat\Z\big)$ 且分解唯一，并对阿代尔 $x=(x_\infty;x_2,x_3,x_5,\dots)=\left(2.7;\ \tfrac12,\ \tfrac13,\ 1,\ 1,\dots\right)$ 写出这个分解。

### 解

**存在性。** 设 $x\in\mathbb{A}_\Q$，$S$ 是使 $x_p\notin\Z_p$ 的有限个素数。对 $p\in S$，把 $x_p$ 的 $p$ 进展开中负幂次的部分记作 $r_p=\sum_{i<0}a_ip^i$。它是分母为 $p$ 的幂的有理数，$x_p-r_p\in\Z_p$，并且对 $q\ne p$ 有 $r_p\in\Z_q$。令 $r=\sum_{p\in S}r_p\in\Q$，则 $x-r$ 的每个有限分量都是 $p$ 进整数。再减去整数 $m=\lfloor x_\infty-r\rfloor$（不影响有限分量的整性），实分量落入 $[0,1)$。于是 $x=(r+m)+y$，$y\in[0,1)\times\widehat\Z$。

**唯一性。** 若两个分解相差 $q\in\Q$，则 $q\in\R\times\widehat\Z$：$q$ 在每个 $p$ 处都是 $p$ 进整数，所以 $q\in\Z$；又实分量之差在 $(-1,1)$ 中，故 $q=0$。

**具体计算。** $S=\{2,3\}$，$r_2=\frac12$，$r_3=\frac13$，$r=\frac56$。$x-r$ 的分量：$2$ 处是 $\frac12-\frac56=-\frac13\in\Z_2$；$3$ 处是 $\frac13-\frac56=-\frac12\in\Z_3$；$p\ge5$ 处是 $1-\frac56=\frac16\in\Z_p$；实分量 $2.7-\frac56\approx1.867$，取 $m=1$。所以
$$x=\frac{11}{6}+y,\qquad y=\left(2.7-\tfrac{11}{6};\ -\tfrac43,\ -\tfrac32,\ -\tfrac56,\ -\tfrac56,\dots\right)\in[0,1)\times\widehat\Z.$$

由此，$\Q$ 离散（$0$ 的邻域 $(-\frac12,\frac12)\times\widehat\Z$ 中只有有理数 $0$），$\mathbb{A}_\Q/\Q$ 是紧集 $[0,1]\times\widehat\Z$ 的连续像，是紧的。

## 例 2：分解一个有理数域的伊代尔

设伊代尔 $x\in\mathbb{I}_\Q$ 的分量为 $x_\infty=-6$，$x_2=4$，$x_3=\frac13$，$x_5=2$，其余 $x_p=1$。求它的范数，并按 $\mathbb{I}_\Q=\Q^\times\times\R_{>0}\times\widehat\Z^\times$ 分解。

### 解

**范数。** $|x|=|{-6}|_\infty\cdot|4|_2\cdot\left|\tfrac13\right|_3\cdot|2|_5=6\cdot\frac14\cdot3\cdot1=\frac92$。

**有理部分。** 要找 $q\in\Q^\times$ 使 $q^{-1}x$ 的实分量为正、每个有限分量是单位。$q$ 的符号与各素数处的赋值被迫与 $x$ 一致：
$$q=\operatorname{sgn}(x_\infty)\prod_pp^{v_p(x_p)}=-2^2\cdot3^{-1}=-\frac43.$$

**其余部分。** $q^{-1}x$ 的分量：实分量 $\frac{-6}{-4/3}=\frac92$；$2$ 处 $-3\in\Z_2^\times$；$3$ 处 $-\frac14\in\Z_3^\times$；$5$ 处 $-\frac32\in\Z_5^\times$；其余 $-\frac34\in\Z_p^\times$。

所以 $x=q\cdot(t,u)$，$q=-\frac43$，$t=\frac92$，$u=(-3,-\frac14,-\frac32,-\frac34,\dots)\in\widehat\Z^\times$。$t$ 恰好等于 $|x|$，这与乘积公式 $|q|=1$ 以及 $|u|=1$ 一致。

## 例 3：伊代尔拓扑比子空间拓扑细

设 $p_n$ 是第 $n$ 个素数，$x^{(n)}\in\mathbb{I}_\Q$ 在 $p_n$ 处的分量为 $p_n$，其余分量（包括实分量）为 $1$。讨论 $x^{(n)}$ 在 $\mathbb{A}_\Q$ 的拓扑下和在 $\mathbb{I}_\Q$ 的拓扑下是否收敛于 $1$。

### 解

**在 $\mathbb{A}_\Q$ 中。** $1$ 的基本邻域形如 $\prod U_v$，其中除有限个位以外 $U_p=\Z_p$。当 $n$ 足够大，$p_n$ 不在例外位中，而 $p_n\in\Z_{p_n}$，其余分量恰为 $1$，所以 $x^{(n)}$ 落入该邻域。故 $x^{(n)}\to1$。

**在 $\mathbb{I}_\Q$ 中。** $1$ 的基本邻域在几乎所有位上是 $\Z_p^\times$，但 $p_n\notin\Z_{p_n}^\times$。所以对任何这样的邻域，$n$ 充分大时 $x^{(n)}$ 都不在其中，$x^{(n)}\not\to1$。

这同时说明取逆在子空间拓扑下不连续：$(x^{(n)})^{-1}$ 在 $p_n$ 处的分量是 $\frac1{p_n}\notin\Z_{p_n}$，在 $\mathbb{A}_\Q$ 中不收敛于 $1$。伊代尔范数也印证了这一点：$|x^{(n)}|=\frac1{p_n}\to0\ne|1|$，而范数在伊代尔拓扑下连续。

# 易错点

- 把阿代尔环当成全直积 $\prod_vK_v$。必须加上“几乎所有分量是整的”这个限制，否则既不局部紧，也得不到 $K$ 的离散性。
- 混淆“$K$ 在 $\mathbb{A}_K$ 中离散”与强逼近。$K$ 在完整的阿代尔环里离散；一旦去掉一个位，$K$ 就稠密。两者都对，针对的是不同的空间。
- 以为 $\mathbb{I}_K/K^\times$ 是紧的。伊代尔范数给出到 $\R_{>0}$ 的满射，所以它不紧；紧的是范数为 $1$ 的部分 $\mathbb{I}_K^1/K^\times$。
- 给伊代尔群用 $\mathbb{A}_K$ 的子空间拓扑。这样乘法逆不连续，$\mathbb{I}_K$ 不成为拓扑群。
- 复位处的规范化绝对值是通常模长的**平方**；漏掉平方，乘积公式就不成立。

# 题库

## [tf] 难度2
$\Q$ 在有限阿代尔环 $\mathbb{A}_f={\prod_p}'(\Q_p:\Z_p)$ 中稠密。

= 对

### 解析
这是强逼近定理在 $K=\Q$、$v_0=\infty$ 时的情形，本质上是中国剩余定理：给定有限个素数处的目标与精度，可以找到一个有理数同时逼近它们，并且在其余素数处是 $p$ 进整数。

## [tf] 难度2
$\Q$ 在阿代尔环 $\mathbb{A}_\Q=\R\times\mathbb{A}_f$ 中稠密。

= 错

### 解析
恰恰相反，$\Q$ 在 $\mathbb{A}_\Q$ 中是离散的：$0$ 的邻域 $(-\frac12,\frac12)\times\widehat\Z$ 中的有理数必须在每个 $p$ 处整（故为整数）且绝对值小于 $\frac12$，只能是 $0$。加上实分量之后，稠密变成了离散。

## [fill] 难度3
设伊代尔 $x\in\mathbb{I}_\Q$ 的分量为 $x_\infty=-10$，$x_2=\frac12$，$x_5=25$，其余 $x_p=1$。它的伊代尔范数 $|x|=$ ____

= 4/5

### 解析
$|x|=|{-10}|_\infty\cdot\left|\tfrac12\right|_2\cdot|25|_5=10\cdot2\cdot\frac1{25}=\frac45$。注意 $\left|\frac12\right|_2=2$（分母里的 $2$ 使 $2$ 进绝对值变大），$|25|_5=5^{-2}$。

## [choice] 难度3
作为拓扑群，$\mathbb{A}_\Q/\Q$ 同构于

- (x) $(\R\times\widehat\Z)/\Z$，其中 $\Z$ 对角嵌入
- ( ) $\R/\Z$
- ( ) $\widehat\Z$
- ( ) $\R\times\widehat\Z$

### 解析
由 $\mathbb{A}_\Q=\Q+(\R\times\widehat\Z)$ 与 $\Q\cap(\R\times\widehat\Z)=\Z$，第二同构定理给出 $\mathbb{A}_\Q/\Q\cong(\R\times\widehat\Z)/\Z$。它是紧的（基本区域 $[0,1)\times\widehat\Z$），所以不可能是非紧的 $\R\times\widehat\Z$；它是连通的（$\R\times\{0\}$ 的像在其中稠密），所以不是完全不连通的 $\widehat\Z$；它比 $\R/\Z$ 大，$\R/\Z$ 只是它的商。

## [multi] 难度3
设 $K$ 是数域。下列命题中正确的有

- (x) $K$ 是 $\mathbb{A}_K$ 的离散子群
- (x) $\mathbb{A}_K/K$ 是紧的
- ( ) $\mathbb{I}_K/K^\times$ 是紧的
- (x) $\mathbb{I}_K^1/K^\times$ 是紧的

### 解析
“$K$ 在 $\mathbb{A}_K$ 中离散”和“$\mathbb{A}_K/K$ 紧”是阿代尔的基本定理。伊代尔范数诱导满同态 $\mathbb{I}_K/K^\times\to\R_{>0}$（乘积公式保证它在商上有定义），而 $\R_{>0}$ 不紧，所以 $\mathbb{I}_K/K^\times$ 不紧。限制到范数为 $1$ 的伊代尔之后，$\mathbb{I}_K^1/K^\times$ 是紧的：这是伊代尔的紧性定理，它蕴含类数有限与单位定理。

## [choice] 难度4
同构 $\mathbb{I}_K/(K^\times\cdot U)\cong\operatorname{Cl}(K)$ 中的子群 $U$ 应取为

- (x) $\prod_{v\mid\infty}K_v^\times\times\prod_{v\nmid\infty}\mathcal{O}_v^\times$
- ( ) $\mathbb{I}_K^1$
- ( ) $\prod_{v\mid\infty}K_v^\times$
- ( ) $\prod_{v\mid\infty}\{1\}\times{\prod}'_{v\nmid\infty}K_v^\times$

### 解析
映射 $x\mapsto\prod_{\mathfrak p}\mathfrak p^{v_{\mathfrak p}(x_{\mathfrak p})}$ 把伊代尔满射到分式理想群，核恰是“每个有限分量都是单位、无穷分量任意”的伊代尔，即 $\prod_{v\mid\infty}K_v^\times\times\prod_{v\nmid\infty}\mathcal{O}_v^\times$；再模去主伊代尔（对应主理想）就得到类群。取 $U=\mathbb{I}_K^1$ 时，因为 $K^\times\subseteq\mathbb{I}_K^1$，商是 $\mathbb{I}_K/\mathbb{I}_K^1\cong\R_{>0}$，丢失了类群的信息；只取无穷分量时商远大于类群（没有模掉各处的局部单位）；取全体有限伊代尔时商里完全看不到理想。

## [open] 难度3
对 $K=\Q$ 证明乘积公式：对任意 $x\in\Q^\times$，$|x|_\infty\prod_p|x|_p=1$。

### 解析
左边记作 $\Phi(x)$。对固定的 $x$，只有有限个 $p$ 使 $|x|_p\ne1$，所以乘积有意义；每个 $|\cdot|_v$ 都是乘性的，故 $\Phi(xy)=\Phi(x)\Phi(y)$。

$\Q^\times$ 由 $-1$ 和全体素数生成，只需对它们验证。

- $x=-1$：所有绝对值都是 $1$，$\Phi(-1)=1$。
- $x=q$ 为素数：$|q|_\infty=q$，$|q|_q=q^{-1}$，对 $p\ne q$ 有 $|q|_p=1$。所以 $\Phi(q)=q\cdot q^{-1}=1$。

因此 $\Phi\equiv1$。换个说法：对 $x=\pm\prod p^{n_p}$，有限位贡献 $\prod p^{-n_p}$，无穷位贡献 $\prod p^{n_p}$，恰好抵消。

## [open] 难度4
证明每个 $x\in\mathbb{I}_\Q$ 可以唯一地写成 $x=q\cdot(t,u)$，其中 $q\in\Q^\times$（对角嵌入），$t\in\R_{>0}$，$u\in\widehat\Z^\times=\prod_p\Z_p^\times$。并由此求 $\mathbb{I}_\Q^1/\Q^\times$。

### 解析
**存在性。** 因为 $x$ 是伊代尔，$v_p(x_p)=0$ 对几乎所有 $p$ 成立，所以
$$q=\operatorname{sgn}(x_\infty)\prod_pp^{v_p(x_p)}$$
是有限乘积，$q\in\Q^\times$。令 $y=q^{-1}x$。实分量 $y_\infty=x_\infty/q$ 与 $1$ 同号，即 $t=y_\infty>0$。对每个素数 $p$，$v_p(y_p)=v_p(x_p)-v_p(q)=0$，即 $y_p\in\Z_p^\times$。所以 $u=(y_p)_p\in\widehat\Z^\times$，$x=q\cdot(t,u)$。

**唯一性。** 若 $q(t,u)=q'(t',u')$，则 $q/q'\in\Q^\times\cap(\R_{>0}\times\widehat\Z^\times)$。这样的有理数是正的，且在每个素数处赋值为 $0$，只能是 $1$。于是 $q=q'$，进而 $t=t'$，$u=u'$。

**推论。** 于是 $\mathbb{I}_\Q\cong\Q^\times\times\R_{>0}\times\widehat\Z^\times$，$C_\Q=\mathbb{I}_\Q/\Q^\times\cong\R_{>0}\times\widehat\Z^\times$。伊代尔范数满足 $|q|=1$（乘积公式）、$|u|=1$、$|t|=t$，所以 $|x|=t$，范数为 $1$ 的部分对应 $t=1$：
$$\mathbb{I}_\Q^1/\Q^\times\cong\widehat\Z^\times=\prod_p\Z_p^\times.$$
每个 $\Z_p^\times$ 是紧的，由 Tychonoff 定理乘积是紧的。这验证了紧性定理在 $K=\Q$ 时的情形，它对应于 $h_\Q=1$ 与 $\Z^\times$ 有限。
