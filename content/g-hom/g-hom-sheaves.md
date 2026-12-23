---
id: g-hom-sheaves
summary: 层记录“局部数据如何粘成整体”；整体截面函子只是左正合的，其导出函子即层上同调，可用 Čech 复形计算。
---

# 直觉

数学里大量对象是“局部定义、整体拼合”的：连续函数、光滑函数、全纯函数、微分形式、向量场。它们有两个共同点：可以限制到更小的开集上；一族在各个小开集上给定、在重叠处一致的函数，可以唯一地粘成大开集上的一个函数。**层**就是把这两条抽象出来的结构。

层论关心的核心问题是：**局部能解的问题，整体能不能解？** 一个经典例子：在 $\C\setminus\{0\}$ 上，函数 $z$ 处处非零，所以在每一点附近都可以取对数；但整体的单值 $\log z$ 不存在，绕原点一圈会多出 $2\pi i$。局部解存在而整体解不存在，阻碍是一个整数（绕数）。层上同调 $H^1$ 就是系统地度量这类“局部到整体的阻碍”的工具。

从同调代数的角度看，原因很简单：取整体截面 $\Gamma(X,-)$ 是左正合而非正合的函子。层的满射在每点附近都能提升，但未必能整体提升。于是按上一节的套路取右导出函子，就得到层上同调 $H^n(X,\mathcal{F})$。而 **Čech 上同调**提供了一种只用开覆盖和重叠处的数据就能动手算的办法。

# 讲解

## 预层与层

设 $X$ 是拓扑空间。$X$ 上的（阿贝尔群）**预层** $\mathcal{F}$ 对每个开集 $U$ 指定一个阿贝尔群 $\mathcal{F}(U)$（其元素称为 $U$ 上的**截面**），对每对开集 $V\subseteq U$ 指定**限制同态** $\rho_{UV}\colon\mathcal{F}(U)\to\mathcal{F}(V)$，记 $s|_V=\rho_{UV}(s)$，满足 $\rho_{UU}=\mathrm{id}$ 与 $\rho_{VW}\rho_{UV}=\rho_{UW}$。换言之，预层是函子 $\mathrm{Open}(X)^{\mathrm{op}}\to\mathbf{Ab}$；预层的态射是自然变换。

预层 $\mathcal{F}$ 称为**层**，若对每个开集 $U$ 及其任意开覆盖 $U=\bigcup_iU_i$：

- **（局部性）** 若 $s\in\mathcal{F}(U)$ 满足 $s|_{U_i}=0$ 对所有 $i$ 成立，则 $s=0$；
- **（粘合）** 若 $s_i\in\mathcal{F}(U_i)$ 满足 $s_i|_{U_i\cap U_j}=s_j|_{U_i\cap U_j}$ 对所有 $i,j$ 成立，则存在 $s\in\mathcal{F}(U)$ 使 $s|_{U_i}=s_i$。

两条合起来等价于序列

$$0\to\mathcal{F}(U)\to\prod_i\mathcal{F}(U_i)\to\prod_{i,j}\mathcal{F}(U_i\cap U_j)$$

正合（后一个映射是 $(s_i)\mapsto(s_i|_{U_i\cap U_j}-s_j|_{U_i\cap U_j})$）。对空集的空覆盖用这条公理，得 $\mathcal{F}(\varnothing)=0$。

| 例子 | 是否为层 | 说明 |
| --- | --- | --- |
| 连续（光滑、全纯）函数 $U\mapsto C(U)$ | 是 | 连续性等是局部性质 |
| 常值层 $\underline{A}$：$U\mapsto\{U\to A\ \text{的局部常值函数}\}$ | 是 | 连通开集上截面就是 $A$ 的元素 |
| 摩天大楼层：$x\in U$ 时 $\mathcal{F}(U)=A$，否则为 $0$ | 是 | 集中在一点 $x$ |
| 常值预层：非空 $U\mapsto A$，限制为恒等 | 一般不是 | 两个不交开集上的不同常数粘不成常数 |
| 有界连续函数 | 一般不是 | 有界不是局部性质，粘合后可能无界 |

## 茎与芽

预层 $\mathcal{F}$ 在点 $x$ 处的**茎**是

$$\mathcal{F}_x=\varinjlim_{U\ni x}\mathcal{F}(U)=\{(U,s):x\in U,\ s\in\mathcal{F}(U)\}/\sim,$$

其中 $(U,s)\sim(V,t)$ 当且仅当存在 $x$ 的开邻域 $W\subseteq U\cap V$ 使 $s|_W=t|_W$。$s$ 在 $\mathcal{F}_x$ 中的类 $s_x$ 称为 $s$ 在 $x$ 处的**芽**。例如全纯函数层在 $0\in\C$ 处的茎是收敛幂级数环；常值层 $\underline{A}$ 的茎是 $A$。

茎是函子性的：态射 $\varphi\colon\mathcal{F}\to\mathcal{G}$ 诱导 $\varphi_x\colon\mathcal{F}_x\to\mathcal{G}_x$。对**层**而言，局部信息决定一切：

- $s\in\mathcal{F}(U)$ 为零当且仅当 $s_x=0$ 对所有 $x\in U$ 成立；
- 层态射 $\varphi$ 是同构当且仅当每个 $\varphi_x$ 是同构；$\varphi(U)$ 对所有 $U$ 是单射当且仅当每个 $\varphi_x$ 是单射。

对满射，相应的结论**不成立**，这正是上同调的来源。

## 层化

**定理.** 对任意预层 $\mathcal{F}$，存在层 $\mathcal{F}^+$ 与态射 $\theta\colon\mathcal{F}\to\mathcal{F}^+$，使得每个到层 $\mathcal{G}$ 的态射 $\mathcal{F}\to\mathcal{G}$ 都唯一地经 $\theta$ 分解；并且 $\theta$ 在每个茎上是同构。

构造：$\mathcal{F}^+(U)$ 由满足下述条件的函数 $\sigma\colon U\to\bigsqcup_{x\in U}\mathcal{F}_x$ 组成——$\sigma(x)\in\mathcal{F}_x$，且每点有邻域 $V$ 和 $t\in\mathcal{F}(V)$ 使 $\sigma(y)=t_y$ 对 $y\in V$ 成立（“局部上来自 $\mathcal{F}$ 的截面”）。按泛性质，层化是包含函子 $\mathrm{Sh}(X)\hookrightarrow\mathrm{PSh}(X)$ 的左伴随。常值预层的层化就是常值层 $\underline{A}$。

## 层范畴是阿贝尔范畴

$X$ 上阿贝尔群层的范畴 $\mathrm{Sh}(X)$ 是阿贝尔范畴：

- $\ker\varphi$：$U\mapsto\ker\varphi(U)$，它已经是层；
- $\operatorname{coker}\varphi$ 与 $\operatorname{im}\varphi$：预层 $U\mapsto\operatorname{coker}\varphi(U)$、$U\mapsto\operatorname{im}\varphi(U)$ 一般不是层，要再层化。

**正合性在茎上检验**：$\mathcal{F}'\to\mathcal{F}\to\mathcal{F}''$ 在 $\mathrm{Sh}(X)$ 中正合，当且仅当对每个 $x$，$\mathcal{F}'_x\to\mathcal{F}_x\to\mathcal{F}''_x$ 正合。特别地，层的满态射是“茎上满”，意思是每个截面**局部地**有原像。

**指数序列.** 在复流形（如 $\C$ 的开集）$X$ 上，设 $\mathcal{O}$ 是全纯函数层，$\mathcal{O}^*$ 是处处非零的全纯函数层（乘法群）。则

$$0\to\underline{\Z}\xrightarrow{\ 2\pi i\ }\mathcal{O}\xrightarrow{\ \exp\ }\mathcal{O}^*\to0$$

是层的短正合列：非零全纯函数在小圆盘上有对数，所以 $\exp$ 在茎上满；但它在整体截面上未必满（例 3）。

## 整体截面与层上同调

**命题.** 整体截面函子 $\Gamma(X,-)\colon\mathrm{Sh}(X)\to\mathbf{Ab}$，$\mathcal{F}\mapsto\mathcal{F}(X)$ 是左正合的。

（证明见题库。）$\mathrm{Sh}(X)$ 有足够多的内射对象，于是可以定义**层上同调**为右导出函子：

$$H^n(X,\mathcal{F})=R^n\Gamma(X,-)(\mathcal{F})=H^n\bigl(\Gamma(X,\mathcal{I}^\bullet)\bigr),\qquad0\to\mathcal{F}\to\mathcal{I}^0\to\mathcal{I}^1\to\cdots\ \text{是内射分解}.$$

于是 $H^0(X,\mathcal{F})=\mathcal{F}(X)$，并且层的短正合列 $0\to\mathcal{F}'\to\mathcal{F}\to\mathcal{F}''\to0$ 诱导长正合列

$$0\to\mathcal{F}'(X)\to\mathcal{F}(X)\to\mathcal{F}''(X)\xrightarrow{\ \delta\ }H^1(X,\mathcal{F}')\to H^1(X,\mathcal{F})\to H^1(X,\mathcal{F}'')\to H^2(X,\mathcal{F}')\to\cdots$$

$\delta(s'')$ 正是“把 $s''$ 整体提升到 $\mathcal{F}$”的阻碍。

内射分解几乎无法具体写出，实际计算靠 **$\Gamma$-零调层**（$H^n=0$，$n\ge1$）组成的分解，它们同样能算出导出函子。常用的零调层：**松弛层**（所有限制映射 $\mathcal{F}(X)\to\mathcal{F}(U)$ 满；内射层都是松弛层），以及仿紧 Hausdorff 空间上的**细层**（有单位分解，如光滑函数层、光滑微分形式层）。

## Čech 上同调

设 $\mathcal{U}=\{U_i\}_{i\in I}$ 是 $X$ 的开覆盖，$I$ 取定全序，记 $U_{i_0\cdots i_p}=U_{i_0}\cap\cdots\cap U_{i_p}$。**Čech 复形**为

$$C^p(\mathcal{U},\mathcal{F})=\prod_{i_0<\cdots<i_p}\mathcal{F}(U_{i_0\cdots i_p}),\qquad(d\alpha)_{i_0\cdots i_{p+1}}=\sum_{k=0}^{p+1}(-1)^k\,\alpha_{i_0\cdots\widehat{i_k}\cdots i_{p+1}}\big|_{U_{i_0\cdots i_{p+1}}} .$$

可以验证 $d^2=0$。其上同调 $\check H^p(\mathcal{U},\mathcal{F})$ 称为关于覆盖 $\mathcal{U}$ 的 **Čech 上同调**。

- $\check H^0(\mathcal{U},\mathcal{F})=\mathcal{F}(X)$：$0$-上闭链是在重叠处一致的一族截面，由层公理它们恰好粘成整体截面。
- $1$-上闭链是一族 $g_{ij}\in\mathcal{F}(U_{ij})$ 满足 $g_{jk}-g_{ik}+g_{ij}=0$；上边缘是 $g_{ij}=a_j-a_i$。这正是“转移函数”与“改变局部选择”的关系。

**定理（Leray）.** 若覆盖 $\mathcal{U}$ 的所有有限交 $U_{i_0\cdots i_p}$ 都满足 $H^q(U_{i_0\cdots i_p},\mathcal{F})=0$（$q\ge1$），则对所有 $p$ 有 $\check H^p(\mathcal{U},\mathcal{F})\cong H^p(X,\mathcal{F})$。

条件不可少：只含一个开集 $X$ 的覆盖的 Čech 复形只有 $C^0=\mathcal{F}(X)$，算不出任何高阶上同调。对流形上的常值层，取“好覆盖”（所有有限非空交都可缩）即满足条件。展望：对流形、CW 复形这样的好空间，$H^n(X,\underline{A})$ 与代数拓扑中以 $A$ 为系数的奇异上同调一致，层上同调因此是拓扑不变量的推广。

# 例题

## 例 1：圆周的 Čech 上同调

用两段开弧覆盖 $S^1$，计算常值层 $\underline{\Z}$ 的 Čech 上同调。

### 解

取开弧 $U,V$ 使 $U\cup V=S^1$，$U\cap V=W_1\sqcup W_2$ 是两段不相交的小弧。常值层在连通开集上的截面是一个整数，在 $U\cap V$ 上的截面是一对整数（两个分支上各一个）。

$$C^0=\underline{\Z}(U)\oplus\underline{\Z}(V)=\Z^2,\qquad C^1=\underline{\Z}(U\cap V)=\Z^2,\qquad d(a,b)=(b-a,\ b-a).$$

- $\check H^0=\ker d=\{(a,a)\}\cong\Z$，即整体的常值函数，与 $S^1$ 连通一致。
- $\check H^1=\Z^2/\{(c,c)\}\cong\Z$，同构由 $(x,y)\mapsto x-y$ 给出。
- 没有三重交，$\check H^p=0$（$p\ge2$）。

$U$、$V$、$W_1$、$W_2$ 都是区间，常值层在其上没有高阶上同调，Leray 定理的条件满足，所以 $H^1(S^1,\underline{\Z})\cong\Z$。生成元 $(1,0)$ 的含义：在 $W_1$ 上两侧的选择差 $1$，在 $W_2$ 上一致，绕一圈后无法调和。这就是“对数多值性”的拓扑内核。

## 例 2：常值预层为什么不是层

设 $X=\{p,q\}$ 带离散拓扑，$\mathcal{P}$ 是常值预层：$\mathcal{P}(U)=\Z$（$U\ne\varnothing$），$\mathcal{P}(\varnothing)=0$，非空开集之间的限制是恒等。说明 $\mathcal{P}$ 不是层，并求它的层化。

### 解

取 $U=X$ 的开覆盖 $\{p\}\cup\{q\}$。取 $s_p=0\in\mathcal{P}(\{p\})$，$s_q=1\in\mathcal{P}(\{q\})$。重叠是空集，$\mathcal{P}(\varnothing)=0$，相容条件自动成立。若能粘合，需要 $s\in\mathcal{P}(X)=\Z$ 使 $s|_{\{p\}}=0$ 且 $s|_{\{q\}}=1$；但限制是恒等，$s$ 不能同时等于 $0$ 和 $1$。粘合公理失败。

层化：茎 $\mathcal{P}_p=\mathcal{P}(\{p\})=\Z$，$\mathcal{P}_q=\Z$。$\mathcal{P}^+(X)$ 由“局部上来自 $\mathcal{P}$”的函数 $\sigma$ 组成，即任意一对 $(\sigma(p),\sigma(q))\in\Z^2$。所以

$$\mathcal{P}^+(X)=\Z^2,\qquad\mathcal{P}^+(\{p\})=\mathcal{P}^+(\{q\})=\Z,\qquad\mathcal{P}^+(\varnothing)=0,$$

这正是常值层 $\underline{\Z}$（局部常值函数层）。层化没有改变茎，只是补上了本该能粘出来的截面。

## 例 3：指数映射与绕数

设 $X=\C\setminus\{0\}$。证明 $\exp\colon\mathcal{O}(X)\to\mathcal{O}^*(X)$ 的余核同构于 $\Z$。

### 解

对 $f\in\mathcal{O}^*(X)$，定义绕数

$$n(f)=\frac1{2\pi i}\oint_{|z|=1}\frac{f'(z)}{f(z)}\,\dd z\in\Z .$$

它等于闭曲线 $t\mapsto f(e^{it})$（$0\le t\le2\pi$）绕原点的圈数，所以是整数（$f$ 在原点可以有本性奇点，不能直接用“零点数减极点数”来解释）；又 $(fg)'/(fg)=f'/f+g'/g$，故 $n(fg)=n(f)+n(g)$，所以 $n\colon\mathcal{O}^*(X)\to\Z$ 是群同态。$n(z)=1$，故 $n$ 是满射。

**$\exp$ 的像在 $\ker n$ 中。** 若 $f=e^h$，则 $f'/f=h'$ 有原函数，沿闭曲线的积分为零。

**$\ker n$ 在 $\exp$ 的像中。** 设 $n(f)=0$。$X$ 上的全纯函数 $f'/f$ 沿单位圆的积分为零；而 $X$ 中任一闭曲线同伦于单位圆的若干倍，所以 $f'/f$ 沿所有闭曲线的积分为零，从而有整体原函数 $h$。于是 $(fe^{-h})'=(f'-fh')e^{-h}=0$，$fe^{-h}$ 是非零常数 $c=e^{c'}$，即 $f=e^{h+c'}$。

由同构定理 $\mathcal{O}^*(X)/\exp(\mathcal{O}(X))\cong\Z$。在长正合列中，这个 $\Z$ 就是 $\delta\colon\mathcal{O}^*(X)\to H^1(X,\underline{\Z})\cong\Z$ 的像：例 1 的拓扑计算与这里的复分析计算吻合。

# 易错点

- 认为“层的满态射在每个开集上都是满射”。满性是在茎上（局部）定义的；$\exp\colon\mathcal{O}\to\mathcal{O}^*$ 是满态射，但 $z$ 在 $\C\setminus\{0\}$ 上没有整体对数。
- 认为层的余核、像可以逐开集计算。预层 $U\mapsto\operatorname{coker}\varphi(U)$ 一般不是层，必须层化；只有核可以逐开集取。
- 把常值预层当成常值层。常值层的截面是**局部常值**函数，在不连通的开集上比“常数”多。
- 用任意覆盖的 Čech 上同调代替层上同调。只有当覆盖的所有有限交都零调（Leray 条件）时二者才相等；覆盖太粗会丢信息。
- 混淆茎上的结论与截面上的结论。“每点的芽为零则截面为零”对层成立，对一般预层不成立。

# 题库

## [choice] 难度2
设 $\varphi\colon\mathcal{F}\to\mathcal{G}$ 是拓扑空间 $X$ 上阿贝尔群层的态射。下列哪个条件等价于 $\varphi$ 是层的同构？

- ( ) 整体截面上的映射 $\varphi(X)\colon\mathcal{F}(X)\to\mathcal{G}(X)$ 是同构
- (x) 对每个点 $x\in X$，茎上的映射 $\varphi_x\colon\mathcal{F}_x\to\mathcal{G}_x$ 是同构
- ( ) 对每个点 $x\in X$，$\varphi_x$ 是满射
- ( ) 群 $\mathcal{F}(X)$ 与 $\mathcal{G}(X)$ 抽象同构

### 解析
层的同构可以在茎上检验：若每个 $\varphi_x$ 是同构，则每个 $\varphi(U)$ 是同构（单性由局部性得到，满性由“局部原像唯一因而可粘合”得到）。只看整体截面远远不够：例如在 $X=\R$ 上，从常值层 $\underline{\Z}$ 到原点处的摩天大楼层（群取 $\Z$）的“在原点取值”态射在整体截面上是同构 $\Z\to\Z$，却不是层的同构（在不含原点的开区间上它是 $\Z\to0$）。只有茎上满也不够，那只说明 $\varphi$ 是满态射。

## [tf] 难度2
设 $\mathcal{F}$ 是层，$s\in\mathcal{F}(U)$。若对每个 $x\in U$，$s$ 在 $x$ 处的芽 $s_x=0$，则 $s=0$。

= 对

### 解析
$s_x=0$ 意味着存在 $x$ 的开邻域 $W_x\subseteq U$ 使 $s|_{W_x}=0$。这些 $W_x$ 构成 $U$ 的开覆盖，由层的局部性公理 $s=0$。对一般的预层这不成立：局部性公理正是为此而设。

## [fill] 难度3
用三段开弧 $U_1,U_2,U_3$ 覆盖 $S^1$，使得两两之交 $U_1\cap U_2$、$U_1\cap U_3$、$U_2\cap U_3$ 各是一段（连通的）弧，三重交为空。对常值层 $\underline{\Z}$，Čech 微分 $d\colon C^0=\Z^3\to C^1=\Z^3$ 的像的秩是 ____。

= 2

### 解析
$d(a_1,a_2,a_3)=(a_2-a_1,\ a_3-a_1,\ a_3-a_2)$。它的核是 $a_1=a_2=a_3$，秩为 $1$，所以像的秩是 $3-1=2$。像恰是 $\{(x,y,z):y=x+z\}$，于是 $\check H^1=\Z^3/\operatorname{im}d\cong\Z$（经 $(x,y,z)\mapsto x-y+z$），与两段弧的覆盖算出的结果相同：两种覆盖都满足 Leray 条件。

## [tf] 难度3
若 $\varphi\colon\mathcal{F}\to\mathcal{G}$ 是层范畴 $\mathrm{Sh}(X)$ 中的满态射，则对每个开集 $U$，$\varphi(U)\colon\mathcal{F}(U)\to\mathcal{G}(U)$ 都是满射。

= 错

### 解析
满态射等价于每个茎上 $\varphi_x$ 满，即 $\mathcal{G}$ 的截面**局部地**有原像。反例：$X=\C\setminus\{0\}$ 上的 $\exp\colon\mathcal{O}\to\mathcal{O}^*$，每点附近非零全纯函数都有对数，但 $z\in\mathcal{O}^*(X)$ 没有整体对数。截面层面不满的程度由 $H^1(X,\ker\varphi)$ 控制。

## [multi] 难度3
在实直线 $\R$ 上考虑下列预层（限制映射都是函数的限制）。其中哪些是层？

- (x) $U\mapsto U$ 上的连续实值函数
- (x) $U\mapsto U$ 上的局部常值整数值函数
- ( ) $U\mapsto U$ 上的有界连续实值函数
- ( ) $U\mapsto U$ 上的常值实函数（$U=\varnothing$ 时取零群）

### 解析
连续、局部常值都是局部性质，相容的局部函数粘成的函数仍具有该性质。有界不是局部性质：在覆盖 $\R=\bigcup_n(-n,n)$ 上取 $s_n(x)=x$，各自有界且相容，粘成的 $x\mapsto x$ 在 $\R$ 上无界。常值也不是局部性质：在 $(0,1)\cup(2,3)$ 上，一段取 $0$、一段取 $1$ 的函数局部常值但不是常值。

## [choice] 难度4
设 $X=\C\setminus\{0\}$，$\mathcal{O}$ 与 $\mathcal{O}^*$ 分别是全纯函数层与处处非零全纯函数层。整体截面上的同态 $\exp\colon\mathcal{O}(X)\to\mathcal{O}^*(X)$ 的余核同构于

- ( ) $0$
- (x) $\Z$
- ( ) $\C$
- ( ) $\Z/2$

### 解析
绕数 $n(f)=\frac1{2\pi i}\oint_{|z|=1}\frac{f'}{f}\,\dd z$ 给出满同态 $\mathcal{O}^*(X)\to\Z$，其核恰为 $\exp$ 的像：绕数为零时 $f'/f$ 有整体原函数 $h$，$f=c\,e^{h}$。每个 $f$ 都可写成 $z^ne^{h}$，其中整数 $n$ 唯一确定。从层上同调看，余核嵌入 $H^1(X,\underline{\Z})\cong\Z$。答 $0$ 是把茎上的满性当成了截面上的满性。

## [open] 难度3
设 $X=\C\setminus\{0\}$。证明：（1）$\exp\colon\mathcal{O}\to\mathcal{O}^*$ 在每个茎上是满射；（2）函数 $z\in\mathcal{O}^*(X)$ 不在 $\exp\colon\mathcal{O}(X)\to\mathcal{O}^*(X)$ 的像中。

### 解析
**（1）** 取 $a\in X$ 与 $a$ 处的芽，由某个邻域上处处非零的全纯函数 $f$ 代表。取以 $a$ 为心、含于该邻域的开圆盘 $D$。$f'/f$ 在单连通区域 $D$ 上全纯，故有原函数 $g$；加上常数可设 $e^{g(a)}=f(a)$（$f(a)\ne0$，所以有对数）。则 $(fe^{-g})'=(f'-fg')e^{-g}=0$，$fe^{-g}$ 在 $D$ 上是常数，等于它在 $a$ 处的值 $1$。即 $f=e^g$ 在 $D$ 上成立，$f$ 的芽是 $g$ 的芽在 $\exp$ 下的像。

**（2）** 假设 $z=e^{h(z)}$，$h\in\mathcal{O}(X)$。求导得 $1=h'(z)e^{h(z)}=z\,h'(z)$，即 $h'(z)=1/z$ 在 $X$ 上成立。于是

$$\oint_{|z|=1}\frac{\dd z}{z}=\oint_{|z|=1}h'(z)\,\dd z=0,$$

因为 $h'$ 有整体原函数 $h$。但左边等于 $2\pi i$，矛盾。

所以 $\exp$ 是层的满态射，却不是整体截面上的满射。

## [open] 难度4
设 $0\to\mathcal{F}'\xrightarrow{\varphi}\mathcal{F}\xrightarrow{\psi}\mathcal{F}''$ 是 $X$ 上阿贝尔群层的正合列（即在每个茎上正合）。证明 $0\to\mathcal{F}'(X)\to\mathcal{F}(X)\to\mathcal{F}''(X)$ 是阿贝尔群的正合列。

### 解析
以下论证对任意开集 $U$ 代替 $X$ 同样成立。

**单性。** 设 $s\in\mathcal{F}'(X)$，$\varphi(s)=0$。对每个 $x$，$\varphi_x(s_x)=(\varphi(s))_x=0$；$\varphi_x$ 单，故 $s_x=0$。所有芽为零，由局部性 $s=0$。

**$\psi\varphi=0$。** 对 $s\in\mathcal{F}'(X)$，$(\psi\varphi(s))_x=\psi_x\varphi_x(s_x)=0$ 对所有 $x$ 成立，故 $\psi\varphi(s)=0$。

**$\ker\psi(X)\subseteq\operatorname{im}\varphi(X)$。** 设 $t\in\mathcal{F}(X)$，$\psi(t)=0$。对每个 $x$，$\psi_x(t_x)=0$，由茎上的正合性 $t_x=\varphi_x(\sigma)$，$\sigma\in\mathcal{F}'_x$。取代表：存在 $x$ 的开邻域 $U_x$ 和 $s^x\in\mathcal{F}'(U_x)$ 使 $\varphi(s^x)$ 与 $t|_{U_x}$ 在 $x$ 处芽相同；缩小 $U_x$ 后可设 $\varphi(s^x)=t|_{U_x}$。

在 $U_x\cap U_y$ 上，$\varphi(s^x-s^y)=t-t=0$。由已证的单性（用于开集 $U_x\cap U_y$），$s^x|_{U_x\cap U_y}=s^y|_{U_x\cap U_y}$。于是 $\{s^x\}$ 相容，由 $\mathcal{F}'$ 的粘合公理存在 $s\in\mathcal{F}'(X)$ 使 $s|_{U_x}=s^x$。此时 $\varphi(s)|_{U_x}=\varphi(s^x)=t|_{U_x}$ 对所有 $x$ 成立，由 $\mathcal{F}$ 的局部性 $\varphi(s)=t$。

注意最后一步用到了 $\varphi$ 的单性来保证局部原像相容。对满射 $\psi$ 做同样的尝试时，局部原像只在相差 $\mathcal{F}'$ 的截面的意义下确定，无法直接粘合；这就是 $\Gamma$ 不右正合的原因，差异构成 $\mathcal{F}'$ 的一个 Čech $1$-上闭链。
