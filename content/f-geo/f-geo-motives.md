---
id: f-geo-motives
summary: 各种上同调的共同来源：用代数闭链造纯 motive，用 $\mathbb A^1$ 同伦论造 motivic 上同调。
---

# 直觉

一个定义在 $\Q$ 上的光滑射影簇 $X$ 有许多上同调：复点的拓扑给出奇异上同调；微分形式给出代数 de Rham 上同调；每个素数 $\ell$ 给出一套 $\ell$ 进上同调（见“Weil 猜想与 étale 上同调”）；模 $p$ 约化之后还有晶体上同调。它们的系数域不同，附加结构也不同——有的带 Hodge 分解，有的带 Galois 作用——可是维数总是相同，而且同一个几何构造在每一套里都做同样的事：胀开一个点，每一套都恰好多出一个一维的 $H^2$。

这不会是巧合。Grothendieck 在 1960 年代提出，每个簇 $X$ 应当有一个 **motive** $h(X)$，各种上同调只是它在不同语言中的“实现”。motive 的词义是音乐或绘画中的“母题”：同一个主题，由不同的乐器奏出来。

怎样直接构造 $h(X)$？各种上同调之间共同的映射来自代数几何本身：态射，以及更一般的，乘积 $X\times Y$ 中的代数闭链。所以把**代数闭链当作映射**，就能造出一个范畴，这是纯 motive。它的定义只有几行，但它是否具有应有的性质，取决于关于代数闭链存在性的一组猜想，半个多世纪以来几乎没有动过。

1990 年代，Voevodsky 换了一条路：不先解决闭链的存在问题，而是把拓扑学的整套工具搬进代数几何，用仿射直线 $\mathbb A^1$ 充当单位区间 $[0,1]$，对代数簇做同伦论。这条路没有证明 Grothendieck 的猜想，却证明了一个看上去只与域有关的大定理——Bloch–Kato 猜想。

# 讲解

设 $k$ 是域，光滑射影簇都定义在 $k$ 上。$CH^r(X)$ 表示余维数 $r$ 的代数闭链模去有理等价的群（$r=1$ 时就是除子类群）。

## 纯 motive：把闭链当作映射

设 $X,Y$ 是光滑射影簇，$X$ 是 $d$ 维的。从 $X$ 到 $Y$ 的**对应**是 $CH^d(X\times Y)\otimes\Q$ 的元素。态射 $f\colon Y\to X$ 的图像（转置后）就是一个对应。对应可以复合：

$$\beta\circ\alpha=(p_{13})_*\bigl(p_{12}^*\alpha\cdot p_{23}^*\beta\bigr),\qquad\alpha\in CH(X\times Y),\ \beta\in CH(Y\times Z),$$

$p_{ij}$ 是 $X\times Y\times Z$ 到两个因子的投影。单位元是对角线 $\Delta_X$。对应 $\alpha$ 在每一种（Weil）上同调上都诱导映射 $\alpha_*\colon H^*(X)\to H^*(Y)$，$u\mapsto(p_2)_*(p_1^*u\cdot[\alpha])$，与复合相容。

对应可以相加，所以可以谈论**幂等元**：$e\in CH^d(X\times X)\otimes\Q$，$e\circ e=e$。它在上同调上是投影，切出一个直和分量。

**定义.** **纯 motive** 是三元组 $(X,e,m)$，$e$ 是 $X$ 上的幂等对应，$m\in\Z$ 是 Tate 扭转。$h(X)=(X,\Delta_X,0)$。态射由对应给出，张量积由乘积给出。

若把对应按更粗的关系等同，得到不同的版本：**同调等价**（上同调类相同）、**数值等价**（与所有闭链的相交数相同）。

最重要的例子是射影直线。取有理点 $x$，$\Delta_{\mathbb P^1}\sim[x\times\mathbb P^1]+[\mathbb P^1\times x]$，两项是互相正交的幂等元（例 2），所以

$$h(\mathbb P^1)=\mathbf 1\oplus\mathbb L,\qquad\mathbf 1=h(\text{点}).$$

$\mathbb L$ 称为 **Lefschetz motive**，它的实现就是 $H^2(\mathbb P^1)$：在 Hodge 理论中是 $(1,1)$ 型的一维空间，在 $\ell$ 进理论中 Frobenius 以特征值 $q$ 作用。一般的公式都与点数、上同调的计算平行：

- $h(\mathbb P^n)=\mathbf 1\oplus\mathbb L\oplus\cdots\oplus\mathbb L^n$（$\mathbb L^i$ 指张量幂）；
- 沿余维数 $c$ 的光滑子簇 $Z$ 胀开：$h(\widetilde X)=h(X)\oplus\bigoplus_{i=1}^{c-1}h(Z)\otimes\mathbb L^i$；
- 有有理点的曲线：$h(C)=\mathbf 1\oplus h^1(C)\oplus\mathbb L$，而且 $\operatorname{Hom}(h^1(C),h^1(C'))\cong\operatorname{Hom}(J(C),J(C'))\otimes\Q$，$J$ 是 Jacobi 簇。所以曲线的 $h^1$ 就是（同源意义下的）阿贝尔簇，motive 可以看作阿贝尔簇向高次上同调的推广。

## 标准猜想

我们希望纯 motive 组成一个半单的阿贝尔范畴，$h(X)$ 能分解成 $\bigoplus_ih^i(X)$，各种实现都是忠实的函子。Grothendieck 把所需的条件归结为几条**标准猜想**：

- **Künneth 型**：$X\times X$ 的对角线类的每个 Künneth 分量都是代数的。有了它，$h(X)$ 才能按次数分解。
- **Lefschetz 型**：硬 Lefschetz 同构的逆由代数闭链给出。
- **同调等价 $=$ 数值等价**。
- **Hodge 型**：本原代数类上的相交形式有确定的符号。特征 $0$ 时它由 Hodge 理论成立。

Lefschetz 型与 Hodge 型合起来推出其余各条，也推出 Weil 猜想中的“黎曼猜想”。Weil 对曲线的证明正是这个模式：$C\times C$ 上的 Hodge 指标定理给出正定性。Deligne 在 1974 年用别的方法证明了 Weil 猜想，标准猜想至今未解决。

不依赖任何猜想的最好结果是：

**定理（Jannsen，1992）.** 用数值等价定义的纯 motive 范畴（$\Q$ 系数）是半单阿贝尔范畴；反之，若用某个等价关系定义的范畴是半单阿贝尔的，它必是数值等价。

代价是，不知道上同调在这个范畴上有没有定义，那正是“同调等价 $=$ 数值等价”的内容。

## 混合 motive 与 motivic 上同调

非射影或有奇点的簇，上同调会由几个不同“权”的部分扩张而成。例如亏格 $g$ 的曲线去掉两点，$H^1$ 是 $2g+1$ 维的：$2g$ 维来自原来的曲线，多出的一维像 $\mathbb L$ 而不像 $h^1(C)$，两部分一般不能拆成直和。相应地应当有**混合 motive** 的阿贝尔范畴 $\mathcal{MM}(k)$，其中的扩张群

$$\operatorname{Ext}^p_{\mathcal{MM}}(\mathbf 1,\mathbf 1(q))$$

携带算术信息：Beilinson 猜想这些群的“调整子”给出 $L$ 函数的特殊值。这个阿贝尔范畴至今没有在一般情形下构造出来。但如果它存在，它的**导出范畴**应当是什么样子，可以直接写出来。Voevodsky（以及 Levine、Hanamura）构造了三角范畴 $DM(k)$，在其中定义**motivic 上同调** $H^{p,q}(X;\Z)$，$p$ 是次数，$q$ 是权。它满足 Beilinson 与 Lichtenbaum 在 1980 年代预言的性质：

| 群 | 等于 |
| --- | --- |
| $H^{2q,q}(X;\Z)$ | $CH^q(X)$ |
| $H^{1,1}(X;\Z)$ | $\mathcal O^*(X)$，处处非零的正则函数 |
| $H^{n,n}(\operatorname{Spec}F;\Z)$ | Milnor K 群 $K_n^M(F)$ |
| $H^{p,q}(X;\Z)$，$p>q+\dim X$ | $0$ |

它与代数 K 理论的关系，如同奇异上同调与拓扑 K 理论的关系（见“拓扑 K 理论”）：有一个谱序列从 $H^{p,q}(X;\Z)$ 出发收敛到 Quillen 的代数 K 群 $K_{2q-p}(X)$，与 $\Q$ 作张量积后退化，$K_n(X)_{\Q}\cong\bigoplus_qH^{2q-n,q}(X;\Q)$。

## $\mathbb A^1$ 同伦论

Morel 与 Voevodsky（1999）为这些群找到了几何的来源。拓扑中两个映射同伦，是指有映射 $X\times[0,1]\to Y$。代数几何里没有区间，但有仿射直线 $\mathbb A^1$，它带着两个点 $0$ 与 $1$。

直接用 $\mathbb A^1$ 定义同伦行不通：代数簇的范畴里连商空间都不能随便取。构造分三步：

1. 把光滑 $k$-簇的范畴扩大为**空间**（单纯层）的范畴，在其中可以取任意的商、粘合与环路；
2. 规定用（Nisnevich 拓扑下的）覆盖粘合出来的东西就是原来的簇；
3. 强行令所有投影 $X\times\mathbb A^1\to X$ 成为等价。

得到的范畴 $\mathcal H(k)$ 中可以做同伦论，但有一个新现象：**有两种圆周**。一种是单纯圆周 $S^1$（线段的两端粘合），另一种是 $\mathbb G_m=\mathbb A^1\setminus\{0\}$。所以球面有两个指标：

$$S^{p,q}=(S^1)^{\wedge(p-q)}\wedge\mathbb G_m^{\wedge q}.$$

$\mathbb P^1$ 由两个 $\mathbb A^1$ 沿 $\mathbb G_m$ 粘成，$\mathbb A^1$ 可缩，所以 $\mathbb P^1\simeq S^1\wedge\mathbb G_m=S^{2,1}$。一般地

$$\mathbb A^n\setminus\{0\}\simeq S^{2n-1,n},\qquad\mathbb P^n/\mathbb P^{n-1}\simeq\mathbb A^n/(\mathbb A^n\setminus\{0\})\simeq S^{2n,n}.$$

当 $k\subset\R$ 时，取复点得到 $\mathbb G_m(\C)\simeq S^1$，$S^{p,q}$ 变成 $S^p$；取实点得到 $\mathbb G_m(\R)\simeq S^0$，$S^{p,q}$ 变成 $S^{p-q}$。一个 motivic 空间同时记住了复拓扑与实拓扑。

在相应的稳定范畴 $\mathcal{SH}(k)$ 中，motivic 上同调、代数 K 理论、代数配边都是可表示的上同调理论，代数 K 理论的 Bott 周期性是 $S^{2,1}=\mathbb P^1$ 的周期性。Morel 算出了球面的第一个稳定同伦群：

$$\pi_{0,0}(\mathbf 1)\cong GW(k),$$

$GW(k)$ 是 $k$ 上非退化对称双线性形式的 Grothendieck–Witt 环（特征不为 $2$ 时就是二次型）。拓扑中映射的度数是整数，这里的度数是二次型；$k=\C$ 时二次型只由秩决定，回到整数。由此产生了一门新的枚举几何：任意域上光滑三次曲面的直线，带权计数为 $15\langle1\rangle+12\langle-1\rangle$（Kass–Wickelgren）。它的秩 $27$ 是复直线的条数，符号差 $3$ 是实直线按两种类型作差得到的不变量。

## Bloch–Kato 猜想

设 $F$ 是域。**Milnor K 理论**是用生成元与关系定义的分次环：$K_n^M(F)$ 由符号 $\{a_1,\dots,a_n\}$（$a_i\in F^\times$）生成，关系是对每个 $a_i$ 可乘，以及

$$\{\dots,a,\dots,1-a,\dots\}=0\quad(a\ne0,1).$$

$K_0^M=\Z$，$K_1^M=F^\times$。设 $\ell$ 是素数，在 $F$ 中可逆。Kummer 理论给出 $F^\times/\ell\cong H^1(F,\mu_\ell)$（Galois 上同调），取杯积得到 **Galois 符号**

$$K_n^M(F)/\ell\longrightarrow H^n(F,\mu_\ell^{\otimes n}).$$

（关系 $\{a,1-a\}\mapsto0$ 需要验证，它就是 $1-a$ 是 $F(\sqrt[\ell]a)$ 中的元素的范数这一事实。）

**定理（Voevodsky、Rost 等；原为 Bloch–Kato 猜想，又称范剩余同构定理）.** 对任意 $n$、任意域 $F$ 和在 $F$ 中可逆的素数 $\ell$，Galois 符号是同构。

左边只用到域的四则运算，右边含有绝对 Galois 群的全部上同调。定理的一个推论是：$F$ 含 $\ell$ 次单位根时，环 $H^*(F,\Z/\ell)$ 由一次的元素生成，全部关系都在二次。这对哪些射有限群能成为绝对 Galois 群是很强的限制。

| 情形 | 证明 |
| --- | --- |
| $n=1$ | Kummer 理论（Hilbert 定理 90） |
| $n=2$ | Merkurjev–Suslin（1982） |
| $\ell=2$（Milnor 猜想） | Voevodsky（1996 年宣布，2003 年发表），他因此获得 2002 年 Fields 奖 |
| 一般情形 | Voevodsky、Rost，部分细节由 Weibel 等人补全，2011 年发表 |

**证明的轮廓.** 按 $n$ 归纳。命题等价于 motivic 上同调（Nisnevich 拓扑）与 étale 上同调在 $p\le q$ 的范围内一致。给定符号 $a=\{a_1,\dots,a_n\}$，要造一个簇 $X_a$，使 $a$ 在它的函数域上被 $\ell$ 整除，同时这个簇又足够“小”，不至于丢掉信息。$\ell=2$ 时 $X_a$ 是 Pfister 二次型的二次曲面，它的 motive 由 Rost 分解；一般的 $\ell$ 要用 Rost 的范簇。最后用 motivic 版本的 **Steenrod 运算**证明障碍为零。这一步没有同伦论的框架就无法表述，也是 Voevodsky 建立整套理论的动力。

**应用.** 它推出二次型的 Milnor 猜想，也确定了整数环的代数 K 群的大部分：例如 $K_{22}(\Z)\cong\Z/691$，$691$ 正来自 Bernoulli 数 $B_{12}=-\frac{691}{2730}$ 的分子。剩下的 $K_{4m}(\Z)$ 全为零则等价于数论中的 Vandiver 猜想，至今未解决。

## 现状与 2026 年下半年的新声明

**已是普遍接受的定理**：Jannsen 的半单性；$DM(k)$ 与 motivic 上同调的构造；$\mathbb A^1$ 同伦论的基础；范剩余同构定理。

**正在发展**：对奇异的簇和混合特征的概形，$\mathbb A^1$ 不变性是过强的要求，代数 K 理论本身在那里就不是 $\mathbb A^1$ 不变的。Elmanto–Morrow、Bouis 等人构造了不要求 $\mathbb A^1$ 不变的 motivic 上同调，Annala、Hoyois 与 Iwasa 建立了相应的同伦论，其中用到棱镜上同调（见“状似完备空间与棱镜上同调”）。

**仍未解决**：一般形式的标准猜想；混合 motive 的阿贝尔范畴（即 $DM(k)$ 上的 motivic $t$ 结构）；Beilinson–Soulé 猜想，即 $q>0$、$p\le0$ 时 $H^{p,q}(F;\Q)=0$（对数域由 Borel 的计算成立）。截至 2026 年 12 月，没有查到对这几条一般形式的可信证明声明。

与 motive 相邻的问题在 2026 年下半年有几项声明，都没有经过同行评议：

- **阿贝尔簇**。CM 阿贝尔簇的有理 Hodge 猜想（OpenAI，10 月 6 日；详见“Hodge 猜想”）若成立，由 Milne 早先的工作推出：Hodge 型标准猜想对任意特征的阿贝尔簇成立，有限域上阿贝尔簇的 Tate 猜想成立。这项证明已有数学家另行撰写的阐述，同样没有经过同行评议。
- **周期与多重 ζ 值**。$\Z$ 上混合 Tate motive 的理论（Terasoma、Deligne–Goncharov）给出多重 ζ 值的维数**上界**：权 $w$ 的多重 ζ 值张成的 $\Q$-空间维数不超过 $d_w$，$d_w=d_{w-2}+d_{w-3}$，$d_0=1$，$d_1=0$，$d_2=1$。Zagier 猜想等号成立，这需要超越数论的下界，长期没有任何办法。OpenAI 在 12 月公布的稿件（署期 12 月 11 日）声称证明了等号，以及 $\pi,\zeta(3),\zeta(5),\dots$ 代数无关，附有 Lean 形式化；同一组稿件中关于阿贝尔簇的 Mumford–Tate 猜想的部分不在形式化的覆盖范围内。第三方的独立编译目前只见于这组稿件中的 Schanuel 猜想等几项，没有查到对多重 ζ 值那几条的核验。形式化保证所写下的命题推导无误，不代替对陈述的核对和对证明思想的理解。
- **正特征除子的 Tate 猜想**。OpenAI 在 12 月 19 日公布的稿件声称，对正特征有限生成域上的光滑真簇，除子的 Tate 猜想成立。附带的 Lean 形式化只覆盖有限域上维数不超过 $2$ 的情形，这一部分已由第三方独立编译；详见“BSD 猜想”。

# 例题

## 例 1：Grassmann 簇的 motive

把 $h(G(2,4))$ 写成 $\mathbb L$ 的幂的直和，由此写出复点的 Betti 数、$\F_q$ 上的点数与 ζ 函数，并用独立的办法验证点数。

### 解

**第一步，分解。** $G(2,4)$ 中的点是 $4$ 维空间的 $2$ 维子空间，用 $2\times4$ 的行简化阶梯形矩阵表示。主元所在的两列 $\{i<j\}$ 有 $6$ 种，自由参数的个数依次是

| 主元列 | $\{1,2\}$ | $\{1,3\}$ | $\{1,4\}$ | $\{2,3\}$ | $\{2,4\}$ | $\{3,4\}$ |
| --- | --- | --- | --- | --- | --- | --- |
| 参数个数 | $4$ | $3$ | $2$ | $2$ | $1$ | $0$ |

所以 $G(2,4)$ 被分成仿射空间 $\mathbb A^4,\mathbb A^3,\mathbb A^2,\mathbb A^2,\mathbb A^1,\mathbb A^0$。带有这种胞腔分解的光滑射影簇，motive 中每个 $\mathbb A^i$ 贡献一个 $\mathbb L^i$：

$$h(G(2,4))=\mathbf 1\oplus\mathbb L\oplus(\mathbb L^2)^{\oplus2}\oplus\mathbb L^3\oplus\mathbb L^4 .$$

**第二步，两种实现。** $\mathbb L^i$ 在奇异上同调中是 $2i$ 次的一维空间，所以 $b_0,b_2,b_4,b_6,b_8=1,1,2,1,1$，奇数次为零，$\chi=6$。在 $\F_q$ 上 $\mathbb L^i$ 贡献 $q^i$ 个点，所以

$$\#G(2,4)(\F_q)=1+q+2q^2+q^3+q^4,\qquad Z(T)=\frac1{(1-T)(1-qT)(1-q^2T)^2(1-q^3T)(1-q^4T)}.$$

**第三步，验证。** 直接数：有序的线性无关向量对有 $(q^4-1)(q^4-q)$ 个，每个平面的基有 $(q^2-1)(q^2-q)$ 个，

$$\frac{(q^4-1)(q^4-q)}{(q^2-1)(q^2-q)}=(q^2+1)(q^2+q+1)=q^4+q^3+2q^2+q+1 .$$

一致。$q=2$ 时是 $35$ 个。Betti 数与点数由同一个分解读出，这就是“各种上同调有共同来源”的最简单的例子。

## 例 2：用对应切开一条曲线

设 $C$ 是亏格 $g$ 的光滑射影曲线，$x\in C(k)$。令

$$e_0=[x\times C],\qquad e_2=[C\times x],\qquad e_1=\Delta-e_0-e_2 .$$

(1) 证明三者是互相正交的幂等元。(2) 证明 $C=\mathbb P^1$ 时 $e_1=0$。(3) 用相交数算出 $e_1$ 切出的部分的维数。

### 解

**(1)** 用公式 $\beta\circ\alpha=(p_{13})_*(p_{12}^*\alpha\cdot p_{23}^*\beta)$ 在 $C\times C\times C$ 上计算。

- $e_0\circ e_0$：$[x\times C\times C]\cdot[C\times x\times C]=[x\times x\times C]$，投影到第 1、3 个因子得 $[x\times C]=e_0$。
- $e_2\circ e_2$：$[C\times x\times C]\cdot[C\times C\times x]=[C\times x\times x]$，投影得 $[C\times x]=e_2$。
- $e_2\circ e_0$：$[x\times C\times C]\cdot[C\times C\times x]=[x\times C\times x]$，投影把一维的闭链压成一点，结果为 $0$。
- $e_0\circ e_2$：$[C\times x\times C]\cdot[C\times x\times C]=[C\times(x\cdot x)\times C]=0$，因为曲线上两个点类的乘积落在余维数 $2$，为零。

$\Delta$ 是单位元，所以 $e_1=\Delta-e_0-e_2$ 满足 $e_1\circ e_1=\Delta-2(e_0+e_2)+(e_0+e_2)=e_1$，$e_1\circ e_0=e_0-e_0=0$，其余同理。

**(2)** $\mathbb P^1\times\mathbb P^1$ 的除子类由双次数决定。$\Delta=\{x_0y_1-x_1y_0=0\}$ 的双次数是 $(1,1)$，$e_0+e_2$ 也是 $(1,1)$，所以 $\Delta=e_0+e_2$，$e_1=0$，$h(\mathbb P^1)=\mathbf 1\oplus\mathbb L$。

**(3)** 由 Lefschetz 不动点公式，对应 $e$ 在上同调上的交错迹等于相交数 $e\cdot\Delta$：

$$\sum_i(-1)^i\operatorname{Tr}(e_*\mid H^i(C))=e\cdot\Delta .$$

$\Delta\cdot\Delta=2-2g$（对角线的法丛是切丛），$e_0\cdot\Delta=e_2\cdot\Delta=1$，所以 $e_1\cdot\Delta=-2g$。$e_{1*}$ 是到 $H^1$ 的投影，迹是 $\dim H^1$，前面带负号，故 $\dim H^1(C)=2g$。

整个计算没有指明用的是哪一种上同调，所以在每一种里 $\dim H^1$ 都是 $2g$。

## 例 3：Milnor K 理论的两个计算

(1) 证明 $K_2^M(\F_q)=0$。(2) 求 $K_n^M(\R)/2$，并与 Galois 上同调比较。

### 解

**准备.** 由 $-a=\frac{1-a}{1-a^{-1}}$（$a\ne1$），

$$\{a,-a\}=\{a,1-a\}-\{a,1-a^{-1}\}=0+\{a^{-1},1-a^{-1}\}=0 .$$

于是 $\{a,a\}=\{a,-1\}+\{a,-a\}=\{a,-1\}$。

**(1)** $\F_q^\times$ 由一个元素 $g$ 生成，所以 $K_2^M(\F_q)$ 由 $\{g,g\}=\{g,-1\}$ 生成。

- $q$ 为偶数：$-1=1$，$\{g,1\}=0$。
- $q$ 为奇数：$2\{g,-1\}=\{g,1\}=0$，所以 $\{g,g\}$ 的阶至多为 $2$。再找一对非平方元 $a,b$ 使 $a+b=1$：非平方元有 $\frac{q-1}2$ 个，$a$ 取遍它们时 $1-a$ 取 $\frac{q-1}2$ 个不同的值，都不是 $0$ 或 $1$；而除 $1$ 以外的非零平方元只有 $\frac{q-3}2$ 个，所以至少有一个 $1-a$ 不是平方元。写 $a=g^{2i+1}$，$b=g^{2j+1}$，则
$$0=\{a,1-a\}=(2i+1)(2j+1)\{g,g\}=\{g,g\}.$$

所以 $K_2^M(\F_q)=0$。例如 $q=7$，$a=3$、$b=5$ 都是非平方元，$3+5=8=1$。这与范剩余同构定理相符：$\F_q$ 的绝对 Galois 群是 $\widehat\Z$，$H^2(\F_q,\mu_\ell^{\otimes2})=0$。

**(2)** $\R^\times/(\R^\times)^2=\{\pm1\}$，所以 $K_n^M(\R)/2$ 由 $\{-1,\dots,-1\}$ 一个元素生成，阶至多为 $2$。它在 Galois 符号下的像是 $H^*(\Z/2;\F_2)=\F_2[t]$ 中的 $t^n\ne0$（$\operatorname{Gal}(\C/\R)=\Z/2$，$t$ 是 $-1$ 的类）。所以

$$K_n^M(\R)/2\cong\Z/2\cong H^n(\R,\Z/2)\qquad(n\ge0).$$

$\F_q$ 上二次以后全部消失，$\R$ 上永远不消失，差别来自 $-1$ 能否写成平方和：在 $\F_q$ 中能，在 $\R$ 中不能。

# 易错点

- **以为 motive 是一种新的上同调。** motive 是各种上同调的共同来源，取值在一个范畴里；motivic 上同调则是由它派生的一种具体的上同调理论，与 $\ell$ 进等 Weil 上同调性质不同，例如它不是有限维的。
- **混淆 motivic 上同调与 étale 上同调。** 有限系数时两者只在 $p\le q$ 的范围内一致，这正是范剩余同构定理的内容。$H^{2,1}(X;\Z/\ell)=\operatorname{Pic}(X)/\ell$ 一般与 $H^2_{\text{ét}}(X,\mu_\ell)$ 不同。
- **把 Milnor K 群当作 Quillen 的 K 群。** $n\le2$ 时对域两者相同，$n\ge3$ 时不同。
- **以为 Voevodsky 证明了 motive 的阿贝尔范畴存在。** 他构造的是三角范畴 $DM(k)$，它应当是那个阿贝尔范畴的导出范畴，而阿贝尔范畴本身仍属猜想。
- **记错球面的指标。** $S^{p,q}$ 中 $p$ 是总的次数，$q$ 是 $\mathbb G_m$ 的个数，所以 $\mathbb G_m=S^{1,1}$，$\mathbb P^1=S^{2,1}$。

# 题库

## [choice] 难度1
在纯 motive 的范畴里，从 $h(X)$ 到 $h(Y)$ 的态射由什么给出？

- ( ) $X$ 与 $Y$ 之间的连续映射
- ( ) 奇异上同调群之间的线性映射
- (x) $X\times Y$ 上的代数闭链（模去适当的等价关系）
- ( ) $X$ 到 $Y$ 的双有理映射

### 解析
对应就是乘积上的代数闭链，它在每种上同调中都诱导映射，这正是“共同来源”所需要的。连续映射和任意线性映射不来自代数几何，在 $\ell$ 进或晶体上同调中没有对应物。双有理映射的图像确实给出对应，但它们远远不够，也不能相加。

## [tf] 难度2
设 $k=\Q$。$\mathbb G_m$ 的复点同伦等价于 $S^1$，实点同伦等价于两个点 $S^0$，这与把 $\mathbb G_m$ 看作 $S^{1,1}$ 相容。

= 对

### 解析
$\mathbb G_m(\C)=\C^\times\simeq S^1$，$\mathbb G_m(\R)=\R^\times\simeq\{\pm1\}$。一般地 $S^{p,q}$ 的复点是 $S^p$，实点是 $S^{p-q}$；$p=q=1$ 时分别是 $S^1$ 与 $S^0$。

## [fill] 难度2
$h(\mathbb P^2\times\mathbb P^2)$ 分解成 $\mathbb L$ 的幂的直和，其中 $\mathbb L^2$ 出现的次数是 ____

= 3

### 解析
$(\mathbf 1+\mathbb L+\mathbb L^2)^{2}$ 中 $\mathbb L^2$ 的系数是 $1+1+1=3$，对应 $b_4=3$。次数的分布是 $1,2,3,2,1$，总和为 $9=\chi$。

## [fill] 难度3
设 $k\subset\R$。motivic 球面 $S^{7,3}$ 的实点（实现）是球面 $S^m$，$m=$ ____

= 4

### 解析
$S^{7,3}=(S^1)^{\wedge4}\wedge\mathbb G_m^{\wedge3}$。取实点时 $\mathbb G_m$ 变成 $S^0$，与 $S^0$ 作 smash 积不改变空间，剩下 $S^4$。一般地 $m=p-q$。复点则是 $S^7$，它也是 $\mathbb A^4\setminus\{0\}$ 的复点，但 $\mathbb A^4\setminus\{0\}\simeq S^{7,4}$，权不同，实点是 $S^3$。

## [fill] 难度3
设 $E\subset\mathbb P^3$ 是一条光滑的四次椭圆曲线，$\widetilde X$ 是 $\mathbb P^3$ 沿 $E$ 的胀开。$\widetilde X$ 的第三个 Betti 数 $b_3=$ ____

= 2

### 解析
余维数 $c=2$，$h(\widetilde X)=h(\mathbb P^3)\oplus h(E)\otimes\mathbb L$。$\mathbb L$ 把次数提高 $2$，所以 $H^3(\widetilde X)$ 来自 $H^1(E)$，$b_3=2$。$\mathbb P^3$ 自身没有奇数次上同调。同样可得 $b_2=1+b_0(E)=2$。

## [tf] 难度3
标准猜想未被证明，所以现在还不知道任何一种版本的纯 motive 范畴是半单阿贝尔范畴。

= 错

### 解析
Jannsen 在 1992 年无条件地证明，用数值等价定义的纯 motive 范畴是半单阿贝尔范畴。标准猜想所缺的是“同调等价等于数值等价”，没有它就不知道上同调能否定义在这个范畴上。

## [choice] 难度3
范剩余同构定理（Bloch–Kato 猜想）断言，对域 $F$ 与在 $F$ 中可逆的素数 $\ell$，

- ( ) 代数 K 群 $K_n(F)$ 都是有限群
- (x) $K_n^M(F)/\ell\to H^n(F,\mu_\ell^{\otimes n})$ 对所有 $n$ 是同构
- ( ) $K_n^M(F)\to H^n(F,\Z_\ell)$ 对所有 $n$ 是同构
- ( ) $H^n(F,\mu_\ell^{\otimes n})=0$ 对所有 $n\ge2$ 成立

### 解析
定理讨论的是模 $\ell$ 的 Milnor K 群，系数是扭转 $n$ 次的 $\mu_\ell^{\otimes n}$。不取模 $\ell$ 时不可能同构，例如 $K_1^M(F)=F^\times$ 而 $H^1$ 只看到它的 $\ell$ 进完备化，扭转也不能省。$K_1(\Q)=\Q^\times$ 不是有限群。$n\ge2$ 时上同调一般不为零，例如 $H^n(\R,\Z/2)=\Z/2$。

## [fill] 难度3
设 $F=\Q_5$，$\ell=2$。$K_1^M(F)/2\cong H^1(F,\mu_2)$ 的元素个数是 ____

= 4

### 解析
$\Q_5^\times=5^{\Z}\times\Z_5^\times$。由 Hensel 引理，单位是平方当且仅当模 $5$ 是平方，所以 $\Z_5^\times/2$ 有 $2$ 个元素。加上 $5$ 的指数的奇偶性，$\Q_5^\times/2=\{1,2,5,10\}$ 共 $4$ 个，对应平凡扩张与三个二次扩张。只数单位会得到 $2$。

## [multi] 难度3
下列结论中，截至 2026 年 12 月已经是经同行评议并被普遍接受的定理的有

- (x) Milnor 猜想，即 $\ell=2$ 时的范剩余同构定理
- ( ) 任意光滑射影簇的 Lefschetz 型标准猜想
- (x) 用数值等价定义的纯 motive 范畴是半单的
- ( ) 混合 motive 的阿贝尔范畴存在，且 $DM(k)$ 是它的导出范畴
- (x) $H^{2q,q}(X;\Z)\cong CH^q(X)$，$X$ 是域上的光滑簇

### 解析
Milnor 猜想由 Voevodsky 证明，论文在 2003 年发表。半单性是 Jannsen 定理。motivic 上同调与 Chow 群的比较是 Voevodsky 理论的基本性质。标准猜想在一般情形未解决，阿贝尔簇的 Lefschetz 型情形已知。混合 motive 的阿贝尔范畴在一般的域上仍属猜想。

## [fill] 难度4
由混合 Tate motive 的理论，权 $w$ 的多重 ζ 值张成的 $\Q$-空间维数至多为 $d_w$，其中 $d_w=d_{w-2}+d_{w-3}$，$d_0=1$，$d_1=0$，$d_2=1$。权 $8$ 的上界 $d_8=$ ____

= 4

### 解析
$d_3=d_1+d_0=1$，$d_4=d_2+d_1=1$，$d_5=d_3+d_2=2$，$d_6=d_4+d_3=2$，$d_7=d_5+d_4=3$，$d_8=d_6+d_5=4$。权 $8$ 的多重 ζ 值有 $2^{6}=64$ 个，它们之间至少有 $60$ 个独立的线性关系。这个上界是定理，不依赖任何未核对的声明；等号是否成立是另一个问题。

## [open] 难度4
在 $\mathbb A^1$ 同伦论中，两个开集 $U,V$ 覆盖 $X$ 时，$X$ 是 $U\leftarrow U\cap V\to V$ 的同伦推出；投影 $Y\times\mathbb A^1\to Y$ 是等价。约化纬悬 $\Sigma Y$ 是 $\mathrm{pt}\leftarrow Y\to\mathrm{pt}$ 的同伦推出，等于 $S^1\wedge Y$。

(1) 证明 $\mathbb P^1\simeq S^1\wedge\mathbb G_m=S^{2,1}$。

(2) 已知带基点的空间 $A,B$ 的推出 $A\leftarrow A\times B\to B$（两个投影）等价于 $S^1\wedge A\wedge B$。证明 $\mathbb A^2\setminus\{0\}\simeq S^{3,2}$。

(3) 用复点与实点检验 (1)、(2)，并说明 $\mathbb P^1$ 与 $\mathbb A^2\setminus\{0\}$ 为什么不能只用一个指标的球面描述。

### 解析
**(1)** $\mathbb P^1$ 由 $U_0=\{x_0\ne0\}\cong\mathbb A^1$ 与 $U_1=\{x_1\ne0\}\cong\mathbb A^1$ 覆盖，交为 $\mathbb G_m$。所以 $\mathbb P^1$ 是 $\mathbb A^1\leftarrow\mathbb G_m\to\mathbb A^1$ 的同伦推出。$\mathbb A^1\to\mathrm{pt}$ 是等价（取 $Y=\mathrm{pt}$），同伦推出在等价替换下不变，故

$$\mathbb P^1\simeq\bigl(\mathrm{pt}\leftarrow\mathbb G_m\to\mathrm{pt}\bigr)\text{ 的同伦推出}=\Sigma\mathbb G_m=S^1\wedge\mathbb G_m=S^{2,1}.$$

**(2)** $\mathbb A^2\setminus\{0\}$ 由 $U=\{x\ne0\}=\mathbb G_m\times\mathbb A^1$ 与 $V=\{y\ne0\}=\mathbb A^1\times\mathbb G_m$ 覆盖，交为 $\mathbb G_m\times\mathbb G_m$。$U\simeq\mathbb G_m$（投影到 $x$），$V\simeq\mathbb G_m$（投影到 $y$）。在这些等价之下，两个包含变成 $\mathbb G_m\times\mathbb G_m$ 到两个因子的投影。所以 $\mathbb A^2\setminus\{0\}$ 是

$$\mathbb G_m\leftarrow\mathbb G_m\times\mathbb G_m\to\mathbb G_m$$

的同伦推出，由已知等价于 $S^1\wedge\mathbb G_m\wedge\mathbb G_m=S^{3,2}$。

**(3)** 复点：$\mathbb P^1(\C)=S^2$，$(\C^2\setminus\{0\})\simeq S^3$，与 $S^{p,q}\mapsto S^p$ 一致。实点：$\mathbb P^1(\R)=\mathbb{RP}^1=S^1$，$\R^2\setminus\{0\}\simeq S^1$，与 $S^{p,q}\mapsto S^{p-q}$ 一致（$2-1=1$，$3-2=1$）。

只看复点，两者是 $S^2$ 与 $S^3$；只看实点，两者都是 $S^1$。一个指标的球面 $S^m$（单纯球面 $S^{m,0}$）的复点和实点都是 $S^m$，而 $\mathbb P^1$ 的复点与实点维数不同，所以它不可能等价于任何 $S^{m,0}$。第二个指标记录的正是 $\mathbb G_m$ 的个数，也就是 Tate 扭转：在 $\ell$ 进实现中，$S^{p,q}$ 的约化上同调是带有 $q$ 次 Tate 扭转的一维空间，Frobenius 在其上的特征值的绝对值由 $q$ 决定。
