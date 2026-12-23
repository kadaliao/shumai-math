---
id: g-comb-extremal
summary: 禁止某个子图时最多能有多少条边：Turán 定理、Erdős–Stone 定理与 Szemerédi 正则性引理。
---

# 直觉

一场聚会有 $n$ 个人，如果其中不存在“两两都认识”的三个人，那么最多可以有多少对人互相认识？把人分成人数尽量相等的两组，组内互不认识、组间全都认识，就得到 $\lfloor n^2/4\rfloor$ 对，而且没有三角形。Mantel 在 1907 年证明这已经是最好的：一个图只要多出一条边，三角形就不可避免。

```geo
点: A(0,2) B(2,2) C(4,2) D(1,0) E(3,0)
线段: A-D B-D C-D A-E B-E C-E
文字: (2,2.5) T_2(5) = K_{2,3}：6 条边，没有三角形
```

极值图论把这个问题推到一般情形：给定一个“禁止子图” $H$，$n$ 个顶点的图在不含 $H$ 的前提下最多能有多少条边？这个最大值记作 $\mathrm{ex}(n,H)$。它是一类“局部结构被禁止，整体密度能有多大”的问题的原型。令人惊讶的是，答案的主项几乎完全由 $H$ 的色数决定（Erdős–Stone 定理），而证明这类结果的通用工具——Szemerédi 正则性引理——说的是：任何大图都可以切成有界多块，使得块与块之间的边“看起来像随机的”。

# 讲解

## Turán 数与 Turán 图

设 $H$ 是一个固定的图。称图 $G$ **不含** $H$（$H$-free），是指 $G$ 没有同构于 $H$ 的子图（不要求是导出子图）。定义

$$\mathrm{ex}(n,H)=\max\{e(G): |V(G)|=n,\ G\text{ 不含 }H\}.$$

**Turán 图** $T_r(n)$ 是把 $n$ 个顶点分成 $r$ 个大小尽量相等（两两至多差 $1$）的部分、不同部分之间连满边的完全 $r$ 部图，其边数记作 $t_r(n)$。它是 $r$ 可染色的，所以不含 $K_{r+1}$。若 $n=qr+s$（$0\le s<r$），则

$$t_r(n)=\Bigl(1-\frac1r\Bigr)\frac{n^2}{2}-\frac{s(r-s)}{2r}\ \le\ \Bigl(1-\frac1r\Bigr)\frac{n^2}{2},$$

等号成立当且仅当 $r\mid n$。

**定理（Turán，1941）** 设 $r\ge 1$。$n$ 个顶点且不含 $K_{r+1}$ 的图至多有 $t_r(n)$ 条边，并且达到 $t_r(n)$ 条边的图只有 $T_r(n)$（同构意义下）。即 $\mathrm{ex}(n,K_{r+1})=t_r(n)$。

$r=2$ 的情形就是 Mantel 定理：$\mathrm{ex}(n,K_3)=\lfloor n^2/4\rfloor$。

**证明梗概（对 $n$ 归纳，步长为 $r$）。** $n\le r$ 时 $T_r(n)=K_n$，结论平凡。设 $n>r$，$G$ 是不含 $K_{r+1}$ 的边数最多的图。由极大性，$G$ 含有 $K_r$（否则再加一条边也不会产生 $K_{r+1}$）。取一个 $K_r$，顶点集为 $A$。$A$ 之外的每个顶点至多与 $A$ 中 $r-1$ 个点相邻，否则出现 $K_{r+1}$。于是

$$e(G)\le\binom r2+(n-r)(r-1)+e(G-A)\le\binom r2+(n-r)(r-1)+t_r(n-r)=t_r(n).$$

最后一个等号是因为从 $T_r(n)$ 的每个部分各删去一个顶点恰好得到 $T_r(n-r)$。追踪等号成立的条件即得唯一性。

## Erdős–Stone 定理：色数决定主项

记 $K_{r+1}(t)$ 为每部分有 $t$ 个顶点的完全 $(r+1)$ 部图。

**定理（Erdős–Stone，1946）** 对任意整数 $r\ge1$、$t\ge1$ 和 $\varepsilon>0$，存在 $n_0$，使得顶点数 $n\ge n_0$、边数至少为 $\bigl(1-\frac1r+\varepsilon\bigr)\frac{n^2}{2}$ 的图都含有 $K_{r+1}(t)$。

也就是说，边密度一旦超过 Turán 密度 $1-\frac1r$ 一点点，不仅出现 $K_{r+1}$，还出现它的任意大的“吹胀”。由此立刻得到：

**推论（Erdős–Simonovits）** 对任何至少有一条边的图 $H$，

$$\mathrm{ex}(n,H)=\Bigl(1-\frac{1}{\chi(H)-1}+o(1)\Bigr)\binom n2 .$$

下界：$T_{\chi(H)-1}(n)$ 是 $(\chi(H)-1)$ 可染色的，不可能含 $H$。上界：$H$ 是 $K_{\chi(H)}(t)$ 的子图（取 $t=|V(H)|$），再用 Erdős–Stone 定理。

当 $\chi(H)=2$（$H$ 是二部图）时，推论只说 $\mathrm{ex}(n,H)=o(n^2)$，确切的阶需要另外的方法。例如 Kővári–Sós–Turán 定理给出 $\mathrm{ex}(n,K_{s,t})=O(n^{2-1/s})$（$s\le t$），而 $\mathrm{ex}(n,C_4)=\bigl(\tfrac12+o(1)\bigr)n^{3/2}$。一般二部图的 Turán 数的阶至今仍有大量未解决的情形（如 $C_8$、$K_{4,4}$）。

## Szemerédi 正则性引理

对不相交的顶点集 $A,B$，定义**密度** $d(A,B)=\dfrac{e(A,B)}{|A||B|}$。

**定义** 称 $(A,B)$ 为 **$\varepsilon$-正则对**，如果对所有满足 $|X|\ge\varepsilon|A|$、$|Y|\ge\varepsilon|B|$ 的 $X\subseteq A$、$Y\subseteq B$，都有 $|d(X,Y)-d(A,B)|\le\varepsilon$。

直观上，$A$ 与 $B$ 之间的边分布得很均匀，任何不太小的子集对上的密度都与整体密度差不多——这正是密度为 $d$ 的随机二部图的典型行为。

**定义** 顶点集的划分 $V=V_1\cup\dots\cup V_k$ 称为 **$\varepsilon$-正则划分**，如果各部分大小两两至多差 $1$，并且除了至多 $\varepsilon k^2$ 对之外，所有 $(V_i,V_j)$（$i<j$）都是 $\varepsilon$-正则对。

**定理（Szemerédi 正则性引理）** 对任意 $\varepsilon>0$ 和正整数 $m$，存在 $M=M(\varepsilon,m)$，使得每个顶点数至少为 $m$ 的图都有一个 $\varepsilon$-正则划分，其部分数 $k$ 满足 $m\le k\le M$。

关键在于 $M$ **与图的大小无关**。证明思路是“能量增量”：对划分 $\mathcal P$ 定义 $q(\mathcal P)=\sum_{i<j}\frac{|V_i||V_j|}{n^2}d(V_i,V_j)^2\le 1$。如果当前划分不是 $\varepsilon$-正则的，就用那些见证“不正则”的子集把它加细，$q$ 至少增加 $\varepsilon^5$ 量级的一个常数；因为 $q\le1$，至多 $O(\varepsilon^{-5})$ 步后必然停止。每一步部分数指数增长，所以得到的 $M$ 是高度为 $\varepsilon^{-O(1)}$ 的指数塔。Gowers 证明了塔型增长不可避免。

正则性引理通常与**计数引理**配合使用：若 $(A,B)$、$(B,C)$、$(A,C)$ 都是 $\varepsilon$-正则对且密度都远大于 $\varepsilon$，则横跨 $A,B,C$ 的三角形个数接近 $d(A,B)\,d(B,C)\,d(A,C)\,|A||B||C|$，与随机图中的期望一致。由此可得

- **三角形移除引理**：对任意 $\varepsilon>0$ 存在 $\delta>0$，若 $n$ 个顶点的图至多有 $\delta n^3$ 个三角形，则可以删去至多 $\varepsilon n^2$ 条边使它不含三角形；
- Erdős–Stone 定理的一个新证明；
- Roth 定理（正密度的整数集含三项等差数列），这是通向加性组合的桥梁。

# 例题

## 例 1：计算 Turán 数

求 $\mathrm{ex}(10,K_4)$，并说明 $10$ 个顶点、$34$ 条边的图一定含有 $K_4$。

### 解

由 Turán 定理，$\mathrm{ex}(10,K_4)=t_3(10)$。把 $10$ 个顶点分成尽量相等的三部分：$4,3,3$。不同部分之间连满边，边数为

$$t_3(10)=4\cdot3+4\cdot3+3\cdot3=33.$$

用公式核对：$n=10=3\cdot3+1$，$s=1$，$\bigl(1-\frac13\bigr)\frac{100}{2}-\frac{1\cdot2}{6}=\frac{100}{3}-\frac13=33$。

因此 $10$ 个顶点的图只要有 $34>33$ 条边，就一定含有 $K_4$；而 $T_3(10)$ 有 $33$ 条边却不含 $K_4$，说明 $34$ 不能再降低。

## 例 2：不含 $C_4$ 的图

证明：$n$ 个顶点且不含 $4$-圈 $C_4$ 的图的边数 $e$ 满足 $e\le\dfrac n4\bigl(1+\sqrt{4n-3}\bigr)$。

### 解

**数“樱桃”。** 称有序对（顶点 $v$，$v$ 的两个不同邻点组成的无序对 $\{x,y\}$）为一个樱桃。以 $v$ 为中心的樱桃有 $\binom{d(v)}{2}$ 个，所以樱桃总数是 $\sum_v\binom{d(v)}2$。

**不含 $C_4$ 的含义。** 若两个不同顶点 $x,y$ 有两个公共邻点 $v,v'$，则 $x\,v\,y\,v'$ 构成 $C_4$。所以每个无序对 $\{x,y\}$ 至多出现在一个樱桃里：

$$\sum_v\binom{d(v)}2\le\binom n2 .$$

**用凸性。** 函数 $t\mapsto\binom t2=\frac{t(t-1)}2$ 是凸的，平均度为 $\frac{2e}{n}$，由 Jensen 不等式

$$n\cdot\frac12\cdot\frac{2e}{n}\Bigl(\frac{2e}{n}-1\Bigr)\le\sum_v\binom{d(v)}2\le\frac{n(n-1)}2 .$$

整理得 $4e^2-2ne-n^2(n-1)\le0$，解这个关于 $e$ 的二次不等式：

$$e\le\frac{2n+\sqrt{4n^2+16n^2(n-1)}}{8}=\frac n4\bigl(1+\sqrt{4n-3}\bigr).$$

这说明 $\mathrm{ex}(n,C_4)=O(n^{3/2})$，远小于 $n^2$ 量级，与 Erdős–Stone 推论中 $\chi(C_4)=2$ 给出的 $o(n^2)$ 相符，但精确得多。

## 例 3：用色数读出主项

设 $H$ 是 Petersen 图。求 $\lim\limits_{n\to\infty}\mathrm{ex}(n,H)\big/\binom n2$。

### 解

Petersen 图含有 $5$-圈，不是二部图，所以 $\chi(H)\ge3$；另一方面它可以用 $3$ 种颜色正常染色（它是 $3$-正则的连通图，既不是完全图也不是奇圈，由 Brooks 定理 $\chi\le3$）。所以 $\chi(H)=3$。

由 Erdős–Simonovits 推论，

$$\lim_{n\to\infty}\frac{\mathrm{ex}(n,H)}{\binom n2}=1-\frac{1}{\chi(H)-1}=\frac12 .$$

注意：这只确定了主项 $\frac{n^2}{4}$；$\mathrm{ex}(n,H)$ 与 $t_2(n)$ 相差的低阶项不能由该推论得到。

# 易错点

- 把“不含 $H$”理解成“不含 $H$ 作为导出子图”。极值图论里的禁止子图是普通子图：$K_4$ 含有 $C_4$，尽管 $K_4$ 的任何 $4$ 个顶点导出的都不是 $C_4$。
- 误以为 Erdős–Stone 定理对二部图 $H$ 也给出了 $\mathrm{ex}(n,H)$ 的阶。$\chi(H)=2$ 时它只给出 $o(n^2)$，真正的阶（如 $C_4$ 的 $n^{3/2}$）要靠别的方法，许多情形仍未解决。
- 把 $t_r(n)$ 直接写成 $\bigl(1-\frac1r\bigr)\frac{n^2}{2}$。只有 $r\mid n$ 时才相等，其余情形要按“尽量均分”逐项计算或减去修正项 $\frac{s(r-s)}{2r}$。
- 以为正则划分中**每一对**部分都是 $\varepsilon$-正则的。引理允许至多 $\varepsilon k^2$ 个例外对，而且例外对一般不可避免（“半图”就是反例）。
- 以为正则性引理对稀疏图也有实质内容。若 $e(G)=o(n^2)$，所有密度都趋于 $0$，引理虽然成立却不提供信息；稀疏图需要专门的稀疏正则性理论。

# 题库

## [fill] 难度1
$\mathrm{ex}(7,K_3)=$ ____

= 12

### 解析
由 Mantel 定理（Turán 定理 $r=2$ 的情形），$\mathrm{ex}(7,K_3)=t_2(7)=\lfloor 49/4\rfloor=12$。极图是 $K_{3,4}$，边数 $3\times4=12$。

## [fill] 难度2
$\mathrm{ex}(8,K_4)=$ ____

= 21

### 解析
$\mathrm{ex}(8,K_4)=t_3(8)$。把 $8$ 个顶点尽量均分成三部分：$3,3,2$。边数 $=3\cdot3+3\cdot2+3\cdot2=21$。用公式核对：$8=3\cdot2+2$，$s=2$，$\bigl(1-\frac13\bigr)\frac{64}{2}-\frac{2\cdot1}{6}=\frac{64}{3}-\frac13=21$。直接写 $\bigl(1-\frac13\bigr)\frac{64}{2}=21.33\ldots$ 就错了：$3\nmid 8$ 时必须减去修正项 $\frac{s(r-s)}{2r}$。

## [choice] 难度2
一个 $10$ 个顶点的图，至少要有多少条边才能保证它含有三角形？

- ( ) $25$
- (x) $26$
- ( ) $30$
- ( ) $34$

### 解析
$\mathrm{ex}(10,K_3)=\lfloor100/4\rfloor=25$，$K_{5,5}$ 有 $25$ 条边而没有三角形，所以 $25$ 条边不够；$26$ 条边超过了极值，必含三角形。$34$ 是保证出现 $K_4$ 所需的边数（$t_3(10)+1$）。

## [choice] 难度3
设 $W$ 是“轮图”：一个 $5$-圈再加上一个与圈上 $5$ 个顶点都相邻的中心点。则 $\lim\limits_{n\to\infty}\mathrm{ex}(n,W)\big/\binom n2$ 等于

- ( ) $\dfrac12$
- (x) $\dfrac23$
- ( ) $\dfrac34$
- ( ) $0$

### 解析
奇圈 $C_5$ 需要 $3$ 种颜色，中心点与圈上所有点相邻，必须用第 $4$ 种颜色，所以 $\chi(W)=4$。由 Erdős–Simonovits 推论，极限为 $1-\frac{1}{\chi(W)-1}=1-\frac13=\frac23$。选 $\frac12$ 是把色数错算成 $3$；选 $\frac34$ 是把公式写成了 $1-\frac1{\chi}$。

## [tf] 难度2
Erdős–Stone 定理给出了 $\mathrm{ex}(n,C_4)$ 的渐近主项 $\frac12 n^{3/2}$。

= 错

### 解析
$C_4$ 是二部图，$\chi(C_4)=2$，Erdős–Stone（Erdős–Simonovits）只给出 $\mathrm{ex}(n,C_4)=o(n^2)$。阶 $n^{3/2}$ 的上界来自对“樱桃”的双重计数（Kővári–Sós–Turán 型论证），下界来自有限射影平面上的代数构造。

## [choice] 难度3
一个图有 $30$ 个顶点、$310$ 条边。仅凭 Turán 定理，能保证它含有的最大完全子图是

- ( ) $K_3$
- (x) $K_4$
- ( ) $K_5$
- ( ) $K_6$

### 解析
$t_3(30)=3\cdot10\cdot10=300$，$310>300=\mathrm{ex}(30,K_4)$，所以必含 $K_4$。而 $t_4(30)$ 对应划分 $8,8,7,7$，边数为 $\frac{900-(64+64+49+49)}{2}=337\ge310$，所以存在 $30$ 个顶点、$310$ 条边且不含 $K_5$ 的图（$T_4(30)$ 的子图），不能保证 $K_5$。

## [multi] 难度3
关于 Szemerédi 正则性引理，下列说法正确的有

- (x) 部分数的上界 $M(\varepsilon,m)$ 只依赖于 $\varepsilon$ 和 $m$，与图的顶点数无关
- (x) 引理对任意图都成立，不需要对边数作任何假设
- ( ) 总可以要求划分中每一对部分都是 $\varepsilon$-正则对
- ( ) $M(\varepsilon,m)$ 可以取成 $1/\varepsilon$ 的多项式

### 解析
“上界 $M(\varepsilon,m)$ 与图的顶点数无关”和“对任意图都成立”正是引理的内容（不过对边数为 $o(n^2)$ 的稀疏图，结论没有实质信息）。“每一对部分都是 $\varepsilon$-正则对”错：引理允许至多 $\varepsilon k^2$ 个例外对，“半图”表明例外对一般无法消除。“$M(\varepsilon,m)$ 可以取成 $1/\varepsilon$ 的多项式”错：Gowers 证明了部分数必须是 $1/\varepsilon$ 的塔型函数，不可能是多项式。

## [fill] 难度4
$\mathrm{ex}(5,C_4)=$ ____

= 6

### 解析
上界：由例 2 的不等式，$e\le\frac54\bigl(1+\sqrt{17}\bigr)\approx6.40$，所以 $e\le6$。下界：两个三角形共用一个顶点（“蝴蝶结”图）有 $5$ 个顶点、$6$ 条边；其中任意两个顶点至多有一个公共邻点，所以不含 $C_4$。因此 $\mathrm{ex}(5,C_4)=6$。

## [open] 难度3
证明 Mantel 定理：$n$ 个顶点且不含三角形的图至多有 $\dfrac{n^2}{4}$ 条边。

### 解析
设 $G$ 不含三角形，边数为 $e$。对任意一条边 $uv$，$u$ 与 $v$ 没有公共邻点（否则构成三角形），所以 $N(u)\cap N(v)=\varnothing$，从而

$$d(u)+d(v)\le n .$$

对所有边求和。每个顶点 $v$ 在 $d(v)$ 条边中各出现一次，所以左边之和为 $\sum_{v}d(v)^2$：

$$\sum_v d(v)^2=\sum_{uv\in E}\bigl(d(u)+d(v)\bigr)\le ne .$$

另一方面，由 Cauchy–Schwarz 不等式与握手引理 $\sum_v d(v)=2e$，

$$\sum_v d(v)^2\ge\frac1n\Bigl(\sum_v d(v)\Bigr)^2=\frac{4e^2}{n}.$$

两式合并得 $\frac{4e^2}{n}\le ne$，即 $e\le\frac{n^2}{4}$。因为 $e$ 是整数，实际上 $e\le\lfloor n^2/4\rfloor$，$K_{\lfloor n/2\rfloor,\lceil n/2\rceil}$ 达到等号。

## [open] 难度5
已知 Caro–Wei 不等式：任意图 $G$ 的独立数满足 $\alpha(G)\ge\sum_{v}\dfrac{1}{d(v)+1}$。由此证明 Turán 定理的弱形式：$n$ 个顶点且不含 $K_{r+1}$ 的图至多有 $\Bigl(1-\dfrac1r\Bigr)\dfrac{n^2}{2}$ 条边。

### 解析
设 $G$ 不含 $K_{r+1}$，有 $n$ 个顶点、$e$ 条边。考虑补图 $\overline G$：$G$ 中的团就是 $\overline G$ 中的独立集，所以 $\alpha(\overline G)=\omega(G)\le r$。顶点 $v$ 在 $\overline G$ 中的度是 $n-1-d(v)$，对 $\overline G$ 用 Caro–Wei 不等式：

$$r\ \ge\ \alpha(\overline G)\ \ge\ \sum_v\frac{1}{n-d(v)} .$$

对正数 $a_v=n-d(v)$ 用 Cauchy–Schwarz 不等式（或算术—调和平均不等式）：$\bigl(\sum_v\frac1{a_v}\bigr)\bigl(\sum_v a_v\bigr)\ge n^2$。而 $\sum_v a_v=n^2-2e$，所以

$$r\ \ge\ \frac{n^2}{n^2-2e}\quad\Longrightarrow\quad n^2-2e\ \ge\ \frac{n^2}{r}\quad\Longrightarrow\quad e\ \le\ \Bigl(1-\frac1r\Bigr)\frac{n^2}{2}.$$

（Caro–Wei 不等式本身可用概率方法证明：随机排列全体顶点，取所有“排在自己全部邻点之前”的顶点，它们构成独立集，而顶点 $v$ 入选的概率恰为 $\frac{1}{d(v)+1}$，再用期望的线性性。）
