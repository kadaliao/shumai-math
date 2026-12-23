---
id: g-hom-dercat
summary: 把拟同构形式地变成同构得到导出范畴；它是三角范畴，用好三角代替正合列，用 t-结构找回阿贝尔范畴。
---

# 直觉

计算 $\operatorname{Ext}$ 与 $\operatorname{Tor}$ 时，我们先取分解，作用函子，得到一个复形，最后取同调。最后一步其实丢了信息：复形 $\operatorname{Hom}(P_\bullet,B)$ 本身比它的各个同调群加起来知道得更多（例如同调群之间如何“粘”在一起）。更糟的是，连续做两次导出函子时，必须从复形出发而不是从同调群出发。于是产生一个想法：**把复形本身当作基本对象**，只是要把“同调相同”的复形看成一样的。

困难在于“看成一样”的标准。$\Z/2$ 与它的自由分解 $(\Z\xrightarrow{2}\Z)$ 应当是同一个东西，连接它们的是拟同构 $(\Z\xrightarrow{2}\Z)\to\Z/2$；但这个拟同构没有逆，连链同伦意义下的逆都没有。Verdier（在 Grothendieck 的指引下）的解决办法干脆利落：**强行给所有拟同构添上逆**，就像从 $\Z$ 造 $\Q$ 时强行给非零整数添上逆一样。所得范畴称为导出范畴 $D(\mathcal{A})$。

代价是 $D(\mathcal{A})$ 不再是阿贝尔范畴，没有核与余核，“短正合列”失去意义。取而代之的结构是**三角**：每个态射 $f\colon X\to Y$ 可以补成 $X\to Y\to\operatorname{Cone}(f)\to X[1]$，它同时扮演核与余核的角色，并在任何上同调函子下展开成长正合列。$\operatorname{Ext}^n(A,B)$ 也有了朴素的解释：它就是 $D(\mathcal{A})$ 中从 $A$ 到 $B[n]$ 的态射集。

# 讲解

## 约定：平移与映射锥

本节用上同调记号：复形 $X=(X^n,d^n\colon X^n\to X^{n+1})$。$\mathcal{A}$ 的对象看作集中在次数 $0$ 的复形。

- **平移** $X[1]$：$(X[1])^n=X^{n+1}$，$d_{X[1]}=-d_X$。于是 $H^n(X[k])=H^{n+k}(X)$，$A[-n]$ 是把 $A$ 放在次数 $n$。
- **映射锥**：对链映射 $f\colon X\to Y$，$\operatorname{Cone}(f)^n=X^{n+1}\oplus Y^n$，$d(x,y)=(-dx,\ f(x)+dy)$。有自然的链映射 $Y\to\operatorname{Cone}(f)$（含入）与 $\operatorname{Cone}(f)\to X[1]$（投影）。

$0\to Y\to\operatorname{Cone}(f)\to X[1]\to0$ 是复形的短正合列，其上同调长正合列的连接同态恰为 $H^n(f)$。因此 **$f$ 是拟同构当且仅当 $\operatorname{Cone}(f)$ 零调**。

## 同伦范畴与导出范畴

**同伦范畴** $K(\mathcal{A})$：对象是复形，态射是链映射的链同伦类。

**导出范畴** $D(\mathcal{A})$ 是 $K(\mathcal{A})$ 关于拟同构类的**局部化**：存在函子 $Q\colon K(\mathcal{A})\to D(\mathcal{A})$ 把拟同构变成同构，并且任何把拟同构变成同构的函子 $K(\mathcal{A})\to\mathcal{C}$ 都唯一地经 $Q$ 分解。

具体地，$D(\mathcal{A})$ 的对象仍是复形，从 $X$ 到 $Y$ 的态射由“屋顶”表示：

$$X\xleftarrow{\ s\ }X'\xrightarrow{\ g\ }Y,\qquad s\ \text{是拟同构},$$

读作“$g\circ s^{-1}$”。两个屋顶等价，若它们被第三个屋顶同时支配（存在 $X''$ 及到两个顶点的态射，使相应的图在 $K(\mathcal{A})$ 中交换，且到 $X$ 的复合是拟同构）。之所以先过渡到 $K(\mathcal{A})$，是因为拟同构在 $K(\mathcal{A})$ 中满足 Ore 条件（可以“通分”：任意 $X\xrightarrow{f}Y\xleftarrow{s}Y'$ 可以补成交换方块，其中 $s$ 对面的边也是拟同构），屋顶才能复合；在链映射范畴里这一点不成立。

加上有界性条件得到 $D^+$（下有界）、$D^-$（上有界）、$D^b$（有界）。

**三个基本事实.**

1. 若 $P$ 是由投射对象组成的上有界复形，则对任意 $Y$ 有 $\operatorname{Hom}_{D(\mathcal{A})}(P,Y)=\operatorname{Hom}_{K(\mathcal{A})}(P,Y)$：不需要屋顶，态射就是链映射的同伦类。对偶地，若 $I$ 是内射对象组成的下有界复形，则 $\operatorname{Hom}_{D}(X,I)=\operatorname{Hom}_{K}(X,I)$。
2. 因此，若 $\mathcal{A}$ 有足够多的投射对象，则 $D^-(\mathcal{A})\simeq K^-(\mathrm{Proj}\,\mathcal{A})$；有足够多的内射对象，则 $D^+(\mathcal{A})\simeq K^+(\mathrm{Inj}\,\mathcal{A})$。“取分解”成了这个等价的拟逆。
3. 对 $\mathcal{A}$ 的对象 $A,B$：

$$\operatorname{Hom}_{D(\mathcal{A})}(A,B[n])\cong\operatorname{Ext}^n_{\mathcal{A}}(A,B)\quad(n\ge0),\qquad\operatorname{Hom}_{D(\mathcal{A})}(A,B[n])=0\quad(n<0).$$

特别地 $n=0$ 说明 $\mathcal{A}\to D(\mathcal{A})$ 全忠实。验证（有足够投射对象时）：取投射分解 $P\to A$，由事实 1，$\operatorname{Hom}_D(A,B[n])=\operatorname{Hom}_K(P,B[n])$；到 $B[n]$ 的链映射是满足 $\varphi\circ d=0$ 的 $\varphi\colon P_n\to B$，同伦于零当且仅当 $\varphi$ 经 $d\colon P_n\to P_{n-1}$ 分解，这正是 $H^n(\operatorname{Hom}(P_\bullet,B))$。

## 三角范畴

**三角范畴**是一个加性范畴 $\mathcal{T}$，带一个自等价 $[1]$ 和一类称为**好三角**的图 $X\xrightarrow{u}Y\xrightarrow{v}Z\xrightarrow{w}X[1]$，满足：

- **TR1** 同构于好三角的三角是好三角；$X\xrightarrow{\mathrm{id}}X\to0\to X[1]$ 是好三角；每个态射 $u\colon X\to Y$ 都能补成好三角。
- **TR2（旋转）** $X\xrightarrow{u}Y\xrightarrow{v}Z\xrightarrow{w}X[1]$ 是好三角当且仅当 $Y\xrightarrow{v}Z\xrightarrow{w}X[1]\xrightarrow{-u[1]}Y[1]$ 是好三角。
- **TR3** 给定两个好三角及前两项之间使方块交换的态射 $f\colon X\to X'$、$g\colon Y\to Y'$，存在（不必唯一的）$h\colon Z\to Z'$ 把它们补成三角的态射。
- **TR4（八面体公理）** 对可复合的 $X\xrightarrow{u}Y\xrightarrow{v}Z$，三个锥之间有好三角 $\operatorname{Cone}(u)\to\operatorname{Cone}(vu)\to\operatorname{Cone}(v)\to\operatorname{Cone}(u)[1]$，并与原有的三角相容。它是第三同构定理 $(Z/X)/(Y/X)\cong Z/Y$ 的类比。

**定理.** $K(\mathcal{A})$ 与 $D(\mathcal{A})$ 都是三角范畴，好三角是同构于 $X\xrightarrow{f}Y\to\operatorname{Cone}(f)\to X[1]$ 的三角。

由公理推出的基本性质：

- 好三角中相邻两个态射的复合为零；
- 对任意对象 $W$，$\operatorname{Hom}(W,-)$ 与 $\operatorname{Hom}(-,W)$ 把好三角变成长正合列（称为**上同调函子**）；
- $u$ 是同构当且仅当它的锥为零；三角的“五引理”成立：三角的态射中若两个是同构，则第三个也是；
- 锥在同构意义下唯一，但同构**不唯一**（TR3 中的 $h$ 不唯一），所以“取锥”不是函子。这是三角范畴最著名的缺陷。

在 $D(\mathcal{A})$ 中，$H^0\colon D(\mathcal{A})\to\mathcal{A}$ 是上同调函子：好三角 $X\to Y\to Z\to X[1]$ 给出长正合列 $\cdots\to H^n(X)\to H^n(Y)\to H^n(Z)\to H^{n+1}(X)\to\cdots$。

**短正合列变成三角.** 若 $0\to X\xrightarrow{f}Y\xrightarrow{g}Z\to0$ 是复形的短正合列，则 $\operatorname{Cone}(f)\to Z$，$(x,y)\mapsto g(y)$ 是拟同构，所以在 $D(\mathcal{A})$ 中有好三角 $X\to Y\to Z\xrightarrow{w}X[1]$。当 $X,Y,Z$ 是 $\mathcal{A}$ 的对象时，$w\in\operatorname{Hom}_D(Z,X[1])=\operatorname{Ext}^1(Z,X)$ 正是这个扩张的类。

## 全导出函子

设 $F\colon\mathcal{A}\to\mathcal{B}$ 左正合，$\mathcal{A}$ 有足够多的内射对象。定义 $RF\colon D^+(\mathcal{A})\to D^+(\mathcal{B})$：把 $X$ 换成拟同构的下有界内射复形 $I$，令 $RF(X)=F(I)$。它把好三角变成好三角，并且 $R^nF(A)=H^n(RF(A))$ 回到经典的导出函子。对偶地用投射分解定义 $LF$。例如 $R\!\operatorname{Hom}(A,B)$ 与 $A\otimes^{L}B$ 满足 $H^n(R\!\operatorname{Hom}(A,B))=\operatorname{Ext}^n(A,B)$，$H^{-n}(A\otimes^LB)=\operatorname{Tor}_n(A,B)$。

这个框架的回报是复合公式：若 $F$ 把内射对象送到 $G$-零调对象，则 $R(G\circ F)\cong RG\circ RF$。在经典语言里，这句话要用一个谱序列才能表达。

## 复形由它的上同调决定吗

若 $\mathcal{A}$ 的 $\operatorname{Ext}^2$ 恒为零（如 $\mathbf{Ab}$、域上的向量空间、主理想整环上的模），则 $D^b(\mathcal{A})$ 的每个对象都（非典范地）同构于 $\bigoplus_nH^n(X)[-n]$。一般情形则不然（例 3）。即使对象由上同调决定，**态射也不是**：$D(\mathbf{Ab})$ 中有非零态射 $\Z/2\to\Z/2[1]$，它在所有上同调上诱导零（例 1）。

## t-结构

三角范畴 $\mathcal{D}$ 上的 **t-结构**是一对全子范畴 $(\mathcal{D}^{\le0},\mathcal{D}^{\ge0})$。记 $\mathcal{D}^{\le n}=\mathcal{D}^{\le0}[-n]$，$\mathcal{D}^{\ge n}=\mathcal{D}^{\ge0}[-n]$，要求：

1. $\mathcal{D}^{\le0}\subseteq\mathcal{D}^{\le1}$，$\mathcal{D}^{\ge1}\subseteq\mathcal{D}^{\ge0}$；
2. 若 $X\in\mathcal{D}^{\le0}$，$Y\in\mathcal{D}^{\ge1}$，则 $\operatorname{Hom}(X,Y)=0$；
3. 每个对象 $X$ 都位于某个好三角 $A\to X\to B\to A[1]$ 中，其中 $A\in\mathcal{D}^{\le0}$，$B\in\mathcal{D}^{\ge1}$。

$D(\mathcal{A})$ 上的**标准 t-结构**：$\mathcal{D}^{\le0}=\{X:H^i(X)=0,\ i>0\}$，$\mathcal{D}^{\ge0}=\{X:H^i(X)=0,\ i<0\}$。条件 3 中的三角由**截断**给出：

$$\tau^{\le0}X=(\cdots\to X^{-1}\to\ker d^0\to0\to\cdots),\qquad\tau^{\ge1}X=(\cdots\to0\to X^1/\operatorname{im}d^0\to X^2\to\cdots),$$

它们分别保留次数 $\le0$ 与 $\ge1$ 的上同调。条件 2 是“负次数的 Ext 为零”的推广。

t-结构的**心** $\mathcal{D}^{\le0}\cap\mathcal{D}^{\ge0}$ 总是阿贝尔范畴（Beilinson–Bernstein–Deligne），其中的短正合列就是三个顶点都在心里的好三角。标准 t-结构的心是上同调集中在次数 $0$ 的复形，等价于 $\mathcal{A}$：阿贝尔范畴被找回来了。同一个三角范畴可以有许多不同的 t-结构，它们的心是不同的阿贝尔范畴（反常层就是这样得到的）；两个不等价的阿贝尔范畴也可以有等价的导出范畴。

# 例题

## 例 1：导出范畴中“看不见”的态射

在 $D(\mathbf{Ab})$ 中计算 $\operatorname{Hom}(\Z/2,\Z/2[n])$，并把 $n=1$ 时的非零态射用屋顶具体写出来。

### 解

由事实 3，$\operatorname{Hom}_D(\Z/2,\Z/2[n])=\operatorname{Ext}^n_{\Z}(\Z/2,\Z/2)$：$n=0$ 时是 $\operatorname{Hom}(\Z/2,\Z/2)=\Z/2$；$n=1$ 时是 $\Z/2$；$n\ge2$ 或 $n<0$ 时为 $0$。

**$n=1$ 的屋顶。** 取自由分解 $P=(\Z\xrightarrow{2}\Z)$，两项位于次数 $-1,0$；$s\colon P\to\Z/2$ 在次数 $0$ 处是商映射，是拟同构。定义 $g\colon P\to\Z/2[1]$（$\Z/2[1]$ 是把 $\Z/2$ 放在次数 $-1$）：在次数 $-1$ 处是模 $2$ 约化 $\Z\to\Z/2$，在次数 $0$ 处为零。因为目标在次数 $0$ 处是零对象，$g$ 自动与微分交换。屋顶 $\Z/2\xleftarrow{s}P\xrightarrow{g}\Z/2[1]$ 代表一个态射 $w=g\circ s^{-1}$。

**$w\ne0$。** 由事实 1，只需证 $g$ 不同伦于零。同伦由 $h\colon P^0=\Z\to\Z/2$ 给出，它在次数 $-1$ 处贡献 $h\circ d_P=h\circ2=0$，不可能等于模 $2$ 约化。

**$w$ 在上同调上为零。** $H^{-1}(\Z/2)=0$ 而 $H^0(\Z/2[1])=0$，所以每个 $H^n(w)$ 的定义域或值域为零。

$w$ 就是扩张 $0\to\Z/2\to\Z/4\to\Z/2\to0$ 在 $\operatorname{Ext}^1(\Z/2,\Z/2)$ 中的类，即好三角 $\Z/2\to\Z/4\to\Z/2\xrightarrow{w}\Z/2[1]$ 的第三个态射。

## 例 2：一个锥与两条长正合列

把 $f=2\colon\Z\to\Z$ 看作 $D(\mathbf{Ab})$ 中的态射。求 $\operatorname{Cone}(f)$，并写出好三角在函子 $H^\bullet$ 与 $\operatorname{Hom}(\Z/2,-)$ 下的长正合列。

### 解

$\operatorname{Cone}(f)^{-1}=\Z$，$\operatorname{Cone}(f)^0=\Z$，微分 $d(x)=f(x)=2x$。即 $\operatorname{Cone}(f)=(\Z\xrightarrow{2}\Z)$（次数 $-1,0$），它拟同构于 $\Z/2$。好三角为

$$\Z\xrightarrow{\ 2\ }\Z\to\Z/2\to\Z[1].$$

**作用 $H^\bullet$：** $0\to H^0(\Z)\xrightarrow{2}H^0(\Z)\to H^0(\Z/2)\to H^1(\Z)=0$，即 $0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$，回到了原来的短正合列。

**作用 $\operatorname{Hom}_D(\Z/2,-)$：** 用 $\operatorname{Hom}_D(\Z/2,M[n])=\operatorname{Ext}^n(\Z/2,M)$，

$$\underbrace{\operatorname{Hom}(\Z/2,\Z)}_{0}\to\underbrace{\operatorname{Hom}(\Z/2,\Z/2)}_{\Z/2}\to\underbrace{\operatorname{Ext}^1(\Z/2,\Z)}_{\Z/2}\xrightarrow{\ 2\ }\underbrace{\operatorname{Ext}^1(\Z/2,\Z)}_{\Z/2}\to\underbrace{\operatorname{Ext}^1(\Z/2,\Z/2)}_{\Z/2}\to\underbrace{\operatorname{Ext}^2(\Z/2,\Z)}_{0}.$$

中间的乘 $2$ 是零映射，所以第一个箭头 $\Z/2\to\Z/2$ 与最后一个箭头 $\Z/2\to\Z/2$ 都是同构，序列正合。这就是 $\operatorname{Ext}$ 的长正合列；在导出范畴里它只是“$\operatorname{Hom}(W,-)$ 是上同调函子”的一个实例。

## 例 3：不由上同调决定的复形

设 $R=\Z/4$，$X=(\Z/4\xrightarrow{2}\Z/4)$，两项位于次数 $-1,0$。证明在 $D(R\text{-}\mathbf{Mod})$ 中 $X\not\cong H^{-1}(X)[1]\oplus H^0(X)$。

### 解

$H^{-1}(X)=\ker(2)=\{0,2\}\cong\Z/2$，$H^0(X)=\operatorname{coker}(2)\cong\Z/2$。假设存在同构 $X\cong\Z/2[1]\oplus\Z/2$，与到第一个直和项的投影复合，得到态射 $p\colon X\to\Z/2[1]$，它在 $H^{-1}$ 上诱导同构 $\{0,2\}\to\Z/2$。

$X$ 是自由（投射）模组成的有界复形，由事实 1，$p$ 由一个真正的链映射代表。到 $\Z/2[1]$ 的链映射只有次数 $-1$ 处的分量 $\varphi\colon\Z/4\to\Z/2$（次数 $0$ 处目标为零，交换性自动成立）。$R$-模同态 $\varphi$ 只有两个：零映射与模 $2$ 约化。无论哪个，在 $H^{-1}(X)=\{0,2\}$ 上都有 $\varphi(2)=2\varphi(1)=0$。所以**任何**态射 $X\to\Z/2[1]$ 在 $H^{-1}$上都诱导零映射，与 $p$ 诱导同构矛盾。

用截断的语言：好三角 $\tau^{\le-1}X\to X\to\tau^{\ge0}X\xrightarrow{w}(\tau^{\le-1}X)[1]$ 即 $\Z/2[1]\to X\to\Z/2\xrightarrow{w}\Z/2[2]$。若 $w=0$ 则三角分裂，就会有上面那样的 $p$；所以 $w$ 是 $\operatorname{Ext}^2_{\Z/4}(\Z/2,\Z/2)\cong\Z/2$ 的非零元。把上同调“粘”成 $X$ 的胶水是一个 $\operatorname{Ext}^2$ 类；在 $\Z$ 上 $\operatorname{Ext}^2=0$，所以没有这种现象。

# 易错点

- 以为导出范畴里的态射就是链映射的同伦类。一般需要屋顶；只有当源是上有界投射复形或靶是下有界内射复形时才可以直接用链映射。$\Z/2\to\Z/2[1]$ 的非零态射不能由任何链映射 $\Z/2\to\Z/2[1]$ 代表（那样的链映射只有零）。
- 以为在所有上同调上诱导零的态射就是零态射，或上同调同构的两个复形就同构。前者有例 1，后者有例 3；拟同构要求**存在链映射**（或屋顶）实现上同调的同构。
- 把好三角当成短正合列，以为 $D(\mathcal{A})$ 是阿贝尔范畴。三角范畴中一般没有核与余核，锥同时扮演两者的角色。
- 认为锥是函子。锥在同构意义下唯一，但同构不典范；这是 TR3 中“存在但不唯一”造成的。
- 平移的符号与方向：$(X[1])^n=X^{n+1}$，微分变号；$A[-n]$ 才是把 $A$ 放在次数 $n$。写错方向会把 $\operatorname{Ext}^n$ 算成 $\operatorname{Ext}^{-n}$。

# 题库

## [fill] 难度2
设复形 $X$ 满足 $H^3(X)\cong\Z/5$，其余次数的上同调都为零。则使 $H^n(X[2])\ne0$ 的唯一整数 $n=$ ____。

= 1

### 解析
$(X[2])^n=X^{n+2}$，所以 $H^n(X[2])=H^{n+2}(X)$。它非零当且仅当 $n+2=3$，即 $n=1$。平移 $[k]$ 把上同调的次数**降低** $k$；答成 $5$ 是把方向弄反了。

## [fill] 难度2
把 $f=6\colon\Z\to\Z$ 看作集中在次数 $0$ 的复形之间的链映射。则 $H^0(\operatorname{Cone}(f))$ 是有限群，它的阶是 ____。

= 6

### 解析
$\operatorname{Cone}(f)^{-1}=\Z$，$\operatorname{Cone}(f)^0=\Z$，微分是乘 $6$。所以 $H^{-1}=\ker(6)=0$，$H^0=\Z/6\Z$，阶为 $6$。锥拟同构于 $\operatorname{coker}f=\Z/6$；一般地，单射的锥是余核，满射的锥是核的平移。

## [tf] 难度2
设 $f\colon X\to Y$ 是链映射。$f$ 在导出范畴 $D(\mathcal{A})$ 中的像是同构，当且仅当 $f$ 是拟同构。

= 对

### 解析
“当”：导出范畴的构造就是把拟同构变成同构。“仅当”：上同调函子 $H^n$ 把拟同构变成同构，因此经 $D(\mathcal{A})$ 分解；若 $f$ 在 $D(\mathcal{A})$ 中可逆，则每个 $H^n(f)$ 可逆，$f$ 是拟同构。

## [choice] 难度3
在 $D(\mathbf{Ab})$ 中，$\operatorname{Hom}(\Z/4,\ \Z/6[1])$ 同构于

- ( ) $0$
- (x) $\Z/2$
- ( ) $\Z/12$
- ( ) $\Z/24$

### 解析
$\operatorname{Hom}_{D}(A,B[1])\cong\operatorname{Ext}^1(A,B)$，而 $\operatorname{Ext}^1_{\Z}(\Z/4,\Z/6)\cong\Z/\gcd(4,6)=\Z/2$。答 $0$ 是误以为只有链映射 $\Z/4\to\Z/6[1]$（确实只有零映射）才算态射；导出范畴的态射要先把 $\Z/4$ 换成自由分解。

## [tf] 难度3
在三角范畴中，态射 $u\colon X\to Y$ 的锥 $Z$（即好三角 $X\to Y\to Z\to X[1]$ 的第三项）在同构意义下唯一，并且任意两个锥之间与三角相容的同构是唯一的。

= 错

### 解析
前半句对：若 $Z,Z'$ 都是 $u$ 的锥，TR3 给出三角的态射 $(\mathrm{id},\mathrm{id},h)$，由三角的五引理 $h$ 是同构。后半句错：TR3 只保证 $h$ 存在，不保证唯一。正因如此，“取锥”不能做成函子，这是三角范畴公理体系的一个著名缺陷。

## [multi] 难度4
设 $\mathcal{A}$ 是阿贝尔范畴，$A,B,C$ 是 $\mathcal{A}$ 的对象。关于 $D(\mathcal{A})$，下列说法正确的有

- (x) 当 $n<0$ 时 $\operatorname{Hom}_{D(\mathcal{A})}(A,B[n])=0$
- (x) 标准 t-结构的心等价于 $\mathcal{A}$
- ( ) $D(\mathcal{A})$ 总是阿贝尔范畴，其中的短正合列就是好三角
- (x) $\mathcal{A}$ 中的短正合列 $0\to A\to B\to C\to0$ 给出 $D(\mathcal{A})$ 中的好三角 $A\to B\to C\to A[1]$

### 解析
“$n<0$ 时 $\operatorname{Hom}(A,B[n])=0$”就是“负次数的 Ext 为零”，也是标准 t-结构公理 2 的特例（$A\in\mathcal{D}^{\le0}$，$B[n]\in\mathcal{D}^{\ge-n}\subseteq\mathcal{D}^{\ge1}$）。关于心的说法成立：心由上同调集中在次数 $0$ 的复形组成，$H^0$ 给出它与 $\mathcal{A}$ 的等价。短正合列给出好三角也成立：单射 $A\to B$ 的锥拟同构于余核 $C$。“$D(\mathcal{A})$ 总是阿贝尔范畴”是错的：三角范畴一般没有核与余核，例如 $D(\mathbf{Ab})$ 中 $2\colon\Z\to\Z$ 的“核”与“余核”被同一个锥 $\Z/2$ 取代。

## [open] 难度4
设 $f\colon X\to Y$ 是阿贝尔群复形的链映射，$\operatorname{Cone}(f)^n=X^{n+1}\oplus Y^n$，$d(x,y)=(-dx,f(x)+dy)$。证明：$f$ 是拟同构当且仅当 $\operatorname{Cone}(f)$ 零调。

### 解析
含入 $i\colon Y\to\operatorname{Cone}(f)$，$y\mapsto(0,y)$ 与投影 $p\colon\operatorname{Cone}(f)\to X[1]$，$(x,y)\mapsto x$ 都是链映射（$d(0,y)=(0,dy)$；$p(d(x,y))=-dx=d_{X[1]}(x)$），并且 $0\to Y\to\operatorname{Cone}(f)\to X[1]\to0$ 在每个次数上正合。它给出长正合列

$$\cdots\to H^{n}(Y)\to H^{n}(\operatorname{Cone}f)\to H^{n}(X[1])\xrightarrow{\ \partial\ }H^{n+1}(Y)\to\cdots,$$

其中 $H^n(X[1])=H^{n+1}(X)$。

**连接同态是 $H^{n+1}(f)$。** 取 $X[1]$ 的 $n$ 次闭链，即 $x\in X^{n+1}$，$dx=0$。提升为 $(x,0)\in\operatorname{Cone}(f)^n$，$d(x,0)=(-dx,f(x))=(0,f(x))=i(f(x))$。按连接同态的定义 $\partial[x]=[f(x)]$。

于是长正合列形如

$$\cdots\to H^n(X)\xrightarrow{H^n(f)}H^n(Y)\to H^n(\operatorname{Cone}f)\to H^{n+1}(X)\xrightarrow{H^{n+1}(f)}H^{n+1}(Y)\to\cdots$$

若所有 $H^n(f)$ 是同构，则由正合性 $H^n(Y)\to H^n(\operatorname{Cone}f)$ 的像为零（它的核是全体）且 $H^n(\operatorname{Cone}f)\to H^{n+1}(X)$ 的像为零（等于单射 $H^{n+1}(f)$ 的核），故 $H^n(\operatorname{Cone}f)=0$。反之若所有 $H^n(\operatorname{Cone}f)=0$，则 $H^n(f)$ 的核是 $H^{n-1}(\operatorname{Cone}f)$ 的像，为零；余核嵌入 $H^n(\operatorname{Cone}f)=0$，为零；所以 $H^n(f)$ 是同构。

## [open] 难度5
设 $\mathcal{T}$ 是三角范畴，$X\xrightarrow{u}Y\xrightarrow{v}Z\xrightarrow{w}X[1]$ 是好三角，$W$ 是任意对象。只用公理 TR1–TR3 证明：（1）$v\circ u=0$；（2）序列 $\operatorname{Hom}(W,X)\xrightarrow{u_*}\operatorname{Hom}(W,Y)\xrightarrow{v_*}\operatorname{Hom}(W,Z)$ 在中间正合。

### 解析
**（1）** 由 TR1，$X\xrightarrow{\mathrm{id}}X\to0\to X[1]$ 是好三角。态射 $\mathrm{id}_X\colon X\to X$ 与 $u\colon X\to Y$ 使第一个方块交换（$u\circ\mathrm{id}=u\circ\mathrm{id}$）。由 TR3 存在 $h\colon0\to Z$ 使三角的态射成立，第二个方块的交换性给出 $v\circ u=h\circ(X\to0)=0$。

**（2）** 由（1），$v_*u_*=0$，即 $\operatorname{im}u_*\subseteq\ker v_*$。反过来设 $g\colon W\to Y$ 满足 $v\circ g=0$，要找 $f\colon W\to X$ 使 $u\circ f=g$。

把两个好三角各旋转一次（TR2）：由 $W\xrightarrow{\mathrm{id}}W\to0\to W[1]$ 得好三角

$$W\to0\to W[1]\xrightarrow{-\mathrm{id}}W[1],$$

由给定的三角得好三角

$$Y\xrightarrow{v}Z\xrightarrow{w}X[1]\xrightarrow{-u[1]}Y[1].$$

取前两项之间的态射 $g\colon W\to Y$ 与 $0\to Z$。第一个方块交换：一条路是 $W\to0\to Z$，为零；另一条是 $v\circ g$，按假设也为零。由 TR3，存在 $k\colon W[1]\to X[1]$ 把它们补成三角的态射。第三个方块的交换性说

$$(-u[1])\circ k=g[1]\circ(-\mathrm{id}_{W[1]}),\qquad\text{即}\qquad u[1]\circ k=g[1].$$

$[1]$ 是自等价，所以 $k=f[1]$ 对唯一的 $f\colon W\to X$ 成立，并且 $(u\circ f)[1]=g[1]$ 推出 $u\circ f=g$。故 $g\in\operatorname{im}u_*$。

再结合旋转公理，对三角的每个位置重复这一论证，就得到完整的长正合列：$\operatorname{Hom}(W,-)$ 是上同调函子。
