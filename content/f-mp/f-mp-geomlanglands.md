---
id: f-mp-geomlanglands
summary: 把朗兰兹对应里的函数换成层：Hecke 特征层、与规范理论对偶的联系，以及 2024 年公布的证明。
---

# 直觉

André Weil 在 1940 年的一封信里描述过一块数学的“罗塞塔石碑”，上面用三种文字写着同一段话：**数域**（$\Q$ 及其有限扩张）、**有限域上曲线的函数域**（如 $\F_q(t)$）、**Riemann 面**。素数 $p$ 对应曲线上的点；整数在素数处“取模”，对应函数在点上取值。朗兰兹纲领（见“朗兰兹纲领”）写在前两栏里：一边是 Galois 表示，一边是自守形式，对应的规则是“Frobenius 的迹等于 Hecke 特征值”。第三栏怎么办？Riemann 面上没有 Frobenius，也没有哪个函数空间能充当自守形式。

出路来自对第二栏的重新观察。在函数域上，（非分歧的）自守形式是一个离散集合上的函数，而这个集合恰好是曲线上全体 $G$ 主丛的同构类——也就是一个几何对象 $\mathrm{Bun}_G$（$G$ 丛的模空间）的 $\F_q$ 点。Grothendieck 教给我们：有限域上的簇的点集上“自然出现”的函数，往往是某个**层**的影子，函数值是 Frobenius 在层的茎上的迹。如果 Hecke 特征函数来自一个层，那么这个层在复数域上照样有意义，尽管函数已经没有了。另一边，Galois 表示在几何里就是曲线基本群的表示，即**局部系**，在复数域上也有意义。

于是有了几何朗兰兹纲领：对 Riemann 面 $X$ 上每一个取值在对偶群 $\check G$ 中的局部系 $\sigma$，在 $\mathrm{Bun}_G$ 上找一个层 $\mathcal F_\sigma$，使它是所有 Hecke 算子的“特征层”，“特征值”是 $\sigma$。再往上走一层，就不是逐个地找，而是要求两边的**范畴**整个等价，像 Fourier 变换把函数空间整个对应过去一样。这个范畴形式的猜想（非分歧情形）由九位数学家在 2024 年公布了证明。同一个对应还在物理里独立出现：它是四维规范理论电磁对偶的推论。

# 讲解

## 三栏对照

| | 数域 | 有限域上曲线 $X$ 的函数域 | 复曲线（Riemann 面）$X$ |
| --- | --- | --- | --- |
| “素点” | 素数 $p$ | $X$ 的闭点 $x$ | $X$ 的点 $x$ |
| Galois 侧 | Galois 群的 $\ell$ 进表示 | $\pi_1(X)$ 的 $\ell$ 进表示，即 $\ell$ 进局部系 | $\check G$-局部系（带平坦联络的 $\check G$ 丛） |
| 自守侧 | 自守形式 | $\mathrm{Bun}_G(\F_q)$ 上的函数 | $\mathrm{Bun}_G$ 上的层 |
| 对应的规则 | Frobenius 的迹等于 Hecke 特征值 | 同左 | Hecke 特征层的特征值是局部系 |

第二栏里“自守形式是 $\mathrm{Bun}_G(\F_q)$ 上的函数”来自 Weil 的一个观察。以 $G=\mathrm{GL}_n$ 为例：$X$ 上的秩 $n$ 向量丛在一般点处和在每个点的形式邻域里都是平凡的，把这些平凡化粘起来所需的数据恰好是 adèle 群的一个双陪集，于是

$$\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)/\mathrm{GL}_n(\mathcal O)\;=\;\{X\text{ 上秩 }n\text{ 向量丛的同构类}\}.$$

左边正是非分歧自守形式的定义域。$\mathrm{Bun}_G$ 不是簇而是一个代数叠（丛有自同构），它光滑，亏格 $g\ge2$ 时维数为 $(g-1)\dim G$。

## 函数–层对应

设 $Y$ 是 $\F_q$ 上的簇，$\mathcal F$ 是 $Y$ 上的 $\ell$ 进层。对每个点 $y\in Y(\F_q)$，Frobenius 作用在茎 $\mathcal F_{\bar y}$ 上，定义

$$f_{\mathcal F}(y)=\operatorname{tr}\left(\mathrm{Frob}_y,\mathcal F_{\bar y}\right).$$

层的运算与函数的运算一一对应：

| 层 | 函数 |
| --- | --- |
| 直和 $\mathcal F\oplus\mathcal G$ | 和 $f_{\mathcal F}+f_{\mathcal G}$ |
| 张量积 $\mathcal F\otimes\mathcal G$ | 积 $f_{\mathcal F}\cdot f_{\mathcal G}$ |
| 拉回 $\phi^*\mathcal F$ | 复合 $f_{\mathcal F}\circ\phi$ |
| 紧支推出 $\phi_!\mathcal F$ | 沿 $\phi$ 的纤维求和 |

最后一行是 Grothendieck–Lefschetz 迹公式。凡是用“拉回、相乘、沿纤维求和”写出来的函数运算（Fourier 变换、Hecke 算子都是），就都有层的版本。层比函数携带的信息多：它同时给出所有扩域 $\F_{q^m}$ 上的函数，而且定义不依赖基域，可以搬到 $\C$ 上。在 $\C$ 上，“层”通常取作 **D-模**：局部上看是一组线性偏微分方程，带平坦联络的向量丛是最简单的例子。

## Hecke 算子与 Hecke 特征层

仍以 $\mathrm{GL}_n$ 为例。向量丛 $E$ 在点 $x$ 处的一个（最简单的）**Hecke 修改**是一个子层 $E'\subset E$，使得 $E/E'$ 是支在 $x$ 上的一维摩天大楼层；这样的 $E'$ 由纤维 $E_x$ 的一个超平面决定，全体构成一个 $\mathbb P^{n-1}$。经典的 Hecke 算子把函数 $f$ 变成

$$(T_xf)(E)=\sum_{E'\subset E}f(E'),$$

求和取遍 $x$ 处的全部修改（$n=2$、$x$ 是 $\F_q$ 有理点时共 $q+1$ 项，对应模形式理论里 $T_p$ 的 $p+1$ 项）。它的层版本是 **Hecke 函子**：考虑全体三元组 $(E,E',x)$ 的空间，沿“忘掉 $E$”的投影把层拉回，再沿“忘掉 $E'$”的投影推出去。

对一般的 $G$，一个点处的修改有许多“型”。**几何 Satake 等价**（Lusztig、Ginzburg、Mirković–Vilonen）说：这些型构成的范畴，连同它的卷积运算，等价于对偶群 $\check G$ 的有限维表示范畴 $\operatorname{Rep}(\check G)$。对偶群在这里不是人为放进去的，而是从 $G$ 的几何里长出来的。于是每个表示 $V\in\operatorname{Rep}(\check G)$ 给出一个 Hecke 函子 $H_V$，把 $\mathrm{Bun}_G$ 上的层变成 $X\times\mathrm{Bun}_G$ 上的层。

**定义**。设 $\sigma$ 是 $X$ 上的 $\check G$-局部系。$\mathrm{Bun}_G$ 上的层 $\mathcal F$ 称为特征值为 $\sigma$ 的 **Hecke 特征层**，如果对每个 $V\in\operatorname{Rep}(\check G)$ 有（相容的）同构

$$H_V(\mathcal F)\;\cong\;V_\sigma\boxtimes\mathcal F,$$

其中 $V_\sigma$ 是 $\sigma$ 经表示 $V$ 得到的 $X$ 上的局部系。

注意“特征值”的形态：它不是每个点上一个数，而是整条曲线上的一个局部系。点 $x$ 在 $X$ 上移动时，不同点处的 Hecke 函子通过平行移动联系起来，这是函数的理论里看不到的结构。回到有限域取 Frobenius 的迹，上式就变回“$T_x$ 的特征值等于 $\operatorname{tr}\sigma(\mathrm{Frob}_x)$”。

## 从特征层到范畴等价

早期的结果是逐个构造特征层。

- **$\mathrm{GL}_1$**：$\mathrm{Bun}_{\mathrm{GL}_1}$ 是 Picard 簇 $\operatorname{Pic}(X)$，结论是几何类域论：$X$ 上的秩 $1$ 局部系与 $\operatorname{Pic}(X)$ 上“乘性”的秩 $1$ 局部系一一对应（Deligne 的证明见题库中的解答题）。
- **$\mathrm{GL}_2$ 与 $\mathrm{GL}_n$**：Drinfeld 在 1983 年处理了 $\mathrm{GL}_2$，Laumon 在 1987 年提出了 $\mathrm{GL}_n$ 的构造方案，Frenkel、Gaitsgory 与 Vilonen 在 2002 年前后完成：每个不可约的秩 $n$ 局部系都有 Hecke 特征层。
- **一般的 $G$**：Beilinson 与 Drinfeld 在 1990 年代借助共形场论（临界水平的仿射 Kac–Moody 代数）和 Hitchin 可积系统的量子化，对一类特殊的局部系（oper）构造了特征层。

Beilinson 与 Drinfeld 同时提出了一个整体性的设想：对应不该只是“$\sigma\mapsto\mathcal F_\sigma$”，而应该是范畴的等价

$$\text{D-mod}(\mathrm{Bun}_G)\;\simeq\;\mathrm{QCoh}(\mathrm{LocSys}_{\check G}),$$

右边是全体 $\check G$-局部系的模空间 $\mathrm{LocSys}_{\check G}$ 上的拟凝聚层。这是一种非交换的 Fourier 变换：右边支在一点 $\sigma$ 上的摩天大楼层，对应左边的特征层 $\mathcal F_\sigma$，正如 $\delta$ 函数对应平面波。Hecke 函子的作用变成右边“与万有局部系 $V_\sigma$ 作张量积”，摩天大楼层显然是它的特征对象。$G$ 是环面时这个等价成立，本质上是 Abel 簇上的 Fourier–Mukai 变换（Laumon、Rothstein）。

对非交换的 $G$，上面的式子并不成立，原因在可约的局部系（比如平凡局部系）处。那里 $\mathrm{LocSys}_{\check G}$ 是奇异的——它本来就必须当作**导出叠**来理解（见“导出代数几何”）——而 $\mathrm{Bun}_G$ 一侧有些对象，例如常值层，在 $\mathrm{QCoh}$ 里找不到对应。Arinkin 与 Gaitsgory（2012）给出了修正：在奇点处允许更多的“凝聚层”，但要求它们的**奇异支集**落在幂零锥里，记作 $\mathrm{IndCoh}_{\mathrm{Nilp}}$。它比 $\mathrm{QCoh}$ 大，在不可约局部系附近与 $\mathrm{QCoh}$ 没有区别。

## 2024 年公布的证明

**定理（Gaitsgory、Raskin 及合作者，2024 年公布）**。设 $X$ 是特征零的代数闭域上的光滑射影连通曲线，$G$ 是连通约化群，$\check G$ 是它的朗兰兹对偶群。则有范畴的等价

$$\mathbb L_G:\ \text{D-mod}(\mathrm{Bun}_G)\;\xrightarrow{\ \sim\ }\;\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}_{\check G}),$$

它与两边的 Hecke 作用相容。（左边严格说要取一个“半扭转”的版本；两边都是导出意义下的范畴。）

证明分五篇论文，合计八百页以上，作者共九人：Arinkin、Beraldo、Campbell、Chen、Faergeman、Gaitsgory、Lin、Raskin、Rozenblyum。大致的步骤是：

1. **构造函子**。左边有一个特别的对象 Poincaré 层，它是 Whittaker 系数（Fourier 系数的几何版本）的化身，好比包含了所有频率的白噪声；$\mathbb L_G$ 由“与 Hecke 作用相容，并把它送到右边的结构层”决定。
2. **与共形场论的构造相容**。验证 Beilinson–Drinfeld 用 Kac–Moody 代数造出的对象被送到预期的位置。
3. **对 Levi 子群归纳**。验证函子与 Eisenstein 级数（从较小的群诱导上来的对象）相容，把问题约化到“尖点”部分，即不可约局部系上方。
4. **在不可约部分证明等价**。最后一步是“重数一”定理：每个不可约局部系恰有一个 Hecke 特征层（至多差一个与向量空间的张量积）。

关于它的地位，要说准确。这组论文以预印本公布，此后仍有修订；截至 2026 年 12 月，arXiv 上各篇都还没有标注期刊信息。它是人写的、可以逐步检查的证明，建立在此前二十多年积累的大量工作之上，本领域的专家普遍认为它成立，Gaitsgory 因此获得 2025 年数学突破奖。也就是说，它正处在从“已公布”到“经同行评议并被普遍接受”的路上，并且已经被后续研究当作出发点。论文同时证明了这个猜想的几种形式（de Rham 与 Betti 版本等）在特征零时互相等价。

## 与规范理论的联系

2006 年，Kapustin 与 Witten 指出，几何朗兰兹对应是四维 $\mathcal N=4$ 超对称 Yang–Mills 理论的 **S 对偶**（电磁对偶）的推论。物理学家早在 1977 年就发现：规范群为 $G$ 的理论里，磁荷的取值恰好落在另一个群的权格里（Goddard–Nuyts–Olive），这个群正是朗兰兹对偶群 $\check G$；S 对偶猜想说，规范群 $G$、耦合常数 $g$ 的理论等价于规范群 $\check G$、耦合常数 $1/g$ 的理论。

| 几何朗兰兹 | 四维规范理论 |
| --- | --- |
| $G$ 与 $\check G$ | 电理论与磁理论的规范群 |
| 对应本身 | S 对偶 |
| Hecke 函子 | ’t Hooft 算子（磁性的线算子） |
| “乘以 $V_\sigma$” | Wilson 算子（电性的线算子） |
| $\mathrm{Bun}_G$ 上的 D-模 | Hitchin 模空间上的 A 膜 |
| $\mathrm{LocSys}_{\check G}$ 上的凝聚层 | Hitchin 模空间上的 B 膜 |

把四维理论放在 $\Sigma\times X$ 上并让 $X$ 很小，就得到 $\Sigma$ 上的一个二维理论，它的靶空间是 **Hitchin 模空间**（$X$ 上 Higgs 丛的模空间）。S 对偶此时变成 $G$ 与 $\check G$ 的两个 Hitchin 模空间之间的**镜像对称**，并且正是 SYZ 的图景：两个空间纤维化在同一个底空间上，一般纤维是互相对偶的复环面，镜像对称是沿纤维的 T 对偶（见“弦论中的数学”）。右边一个点 $\sigma$ 上的 B 膜，对偶到左边一根环面纤维上的 A 膜，这就是特征层。

这个推导不是数学证明，但它解释了对偶群为什么出现，并且指出了推广的方向：让曲线带穿孔，对应带分歧的版本；让理论的耦合参数取一般值，对应**量子几何朗兰兹**，它猜想的是两边都是扭 D-模范畴的等价 $\text{D-mod}_c(\mathrm{Bun}_G)\simeq\text{D-mod}_{-1/(rc)}(\mathrm{Bun}_{\check G})$，其中 $c$ 是扭转参数（水平），$r$ 是 $G$ 的根系中长根与短根长度平方之比。

## 已知、未知与 2026 年下半年的新声明

**这个定理没有说什么。** 它不蕴含数域上的朗兰兹对应，也不直接给出函数域上的经典结论（那些来自 Drinfeld、L. Lafforgue、V. Lafforgue 的工作）。它处理的是**非分歧**情形（曲线没有穿孔）和**特征零**。

**此后的进展与公开问题**（都由人完成、以通常方式公布的部分）：

- 正特征。2025 年，Gaitsgory 与 Raskin 把特征零的结果部分地搬到正特征域上的 $\ell$ 进层：自守一侧（幂零奇异支集的层）等价于谱一侧若干连通分支上的 $\mathrm{IndCoh}_{\mathrm{Nilp}}$，对 $\mathrm{GL}_n$ 是全部分支；一般的 $G$ 是否取到全部分支，他们作为猜想留下。
- 函数域上的应用。2026 年 12 月，Gaitsgory、V. Lafforgue 与 Raskin 的预印本（arXiv 2612.29494）由正特征的几何朗兰兹对应出发，给出了函数域上非分歧情形的 Arthur–Ramanujan 猜想的证明：为尖点 Hecke 特征函数构造 Arthur 参数，由此得到特征值应满足的估计；尚待同行评议。
- 带分歧的整体对应、局部几何朗兰兹、量子几何朗兰兹，在 2026 年秋天之前都只有特殊情形的结果。
- 把这些范畴层面的结论翻译回函数域上自守形式的具体性质，以及向数域的类比，是正在进行的工作。

**2026 年下半年的新声明。** 2026 年 10 月 6 日，OpenAI 在 GitHub 上公布了七百多篇由一个未发布的内部模型生成的数学稿件，其中有两组直接涉及上面的公开问题：

- 《Global quantum geometric Langlands at irrational level》：声称对每个连通单的复代数群 $G$、每条光滑射影复曲线和每个**无理**水平 $c\in\C\setminus\Q$ 证明了量子几何朗兰兹等价。范围限于非分歧、de Rham 版本；有理水平（包括临界水平和整数水平）、带分歧的情形和一般的约化群不在其内。论证以 2024 年的定理和已发表的局部结果为输入。
- 《The Restricted Geometric Langlands Equivalence in Positive Characteristic》及几篇相关稿件：声称在对特征 $p$ 的若干李论条件下，对正特征域上的 $\ell$ 进层证明了（“受限”形式的）完整等价，即上面 Gaitsgory–Raskin 留下的猜想；同一组稿件还声称构造了一些带温和分歧的 Hecke 特征层，并给出函数域上关于 Ramanujan 猜想的若干结论。

截至 2026 年 12 月，这两组稿件都**没有** Lean 形式化，没有经过同行评议，但核对的进度不同。正特征那一组里“完整等价”的稿件已经得到提出猜想的人的认可：Gaitsgory、V. Lafforgue 与 Raskin 在上述 12 月的预印本里写道，这个猜想“最近由它对任意 $G$ 证明”，其中两位作者打算另写一份解说；不过他们同时说明自己论文的主要结论不依赖它，并表示对同组关于 Ramanujan 猜想的稿件还不敢说完全理解。无理水平的那一篇还没有见到类似的公开意见。按状态分档，它们都仍属于“已公布、核对尚未完成的声明”：不能写成定理，也不能当作不存在。还要注意两点。第一，即使将来有了形式化证明，机器检查保证的也只是“从形式化的陈述出发推导无误”，形式化的陈述是否就是数学家所说的那个猜想、证明的思想是否被人理解，要另外核对。第二，这些声明即使全部成立，带分歧的一般情形、有理水平的量子版本、以及数域上的朗兰兹对应，仍然是公开问题。

# 例题

## 例 1：一个特征标怎样变成一个层

设 $p$ 是奇素数，考虑 $\F_p$ 上的平方映射 $\phi:\mathbb G_m\to\mathbb G_m$，$\phi(x)=x^2$（$\mathbb G_m$ 是去掉原点的直线）。(1) 求常值层 $\overline{\Q}_\ell$ 的推出 $\phi_*\overline{\Q}_\ell$ 所对应的函数；(2) 把它分解，说明 Legendre 符号 $\chi(y)=\left(\frac{y}{p}\right)$ 来自一个秩 $1$ 的层 $\mathcal L_\chi$；(3) 取 $p=7$ 验证；(4) 说明 $\mathcal L_\chi$ 在 $\C$ 上是什么。

### 解

**(1)** 常值层对应常值函数 $1$。推出对应沿纤维求和，所以 $\phi_*\overline{\Q}_\ell$ 对应的函数是

$$y\longmapsto\#\{x\in\F_p^\times:\ x^2=y\}.$$

**(2)** $y$ 是非零平方时右边为 $2$，不是平方时为 $0$，所以它等于 $1+\chi(y)$。层的一侧有相应的分解：$\phi$ 是二次覆盖，$x\mapsto-x$ 作用在 $\phi_*\overline{\Q}_\ell$ 上，把它分成不变部分和反不变部分，

$$\phi_*\overline{\Q}_\ell=\overline{\Q}_\ell\oplus\mathcal L_\chi.$$

不变部分是常值层，对应函数 $1$；于是秩 $1$ 的层 $\mathcal L_\chi$ 对应的函数恰是 $\chi$。直和对应函数的和：$1+\chi$。

**(3)** $p=7$ 时，$1^2=1$，$2^2=4$，$3^2=2$，所以非零平方是 $\{1,2,4\}$。纤维的点数在 $y=1,2,4$ 处为 $2$，在 $y=3,5,6$ 处为 $0$，正是 $1+\chi(y)$。总数 $2+2+2=6=\#\F_7^\times$，符合“推出就是求和”。

**(4)** 同样的构造在 $\C$ 上给出 $\C^\times$ 上的一个秩 $1$ 局部系：绕原点一圈，纤维上的两个点 $\pm\sqrt y$ 互换，反不变部分乘以 $-1$。它就是多值函数 $\sqrt y$ 所张成的局部系，也是微分方程 $y\frac{\dd f}{\dd y}=\frac12f$ 的解层。有限域上的特征标 $\chi$ 与复数域上的 $\sqrt y$ 是同一个层在两个世界里的面貌。

还有一层意思。$\chi$ 是乘性的：$\chi(y_1y_2)=\chi(y_1)\chi(y_2)$。翻译成层的语言是：沿乘法映射 $m:\mathbb G_m\times\mathbb G_m\to\mathbb G_m$ 有同构 $m^*\mathcal L_\chi\cong\mathcal L_\chi\boxtimes\mathcal L_\chi$。“特征标”变成了“满足一个同构的层”，这正是 Hecke 特征层定义的原型。

## 例 2：$\mathbb P^1$ 上秩 2 向量丛的 Hecke 修改

设 $X=\mathbb P^1$ 定义在 $\F_q$ 上，$x$ 是一个 $\F_q$ 有理点。由 Grothendieck 定理，$\mathbb P^1$ 上的秩 $2$ 向量丛都同构于 $\mathcal O(a)\oplus\mathcal O(b)$。(1) $E$ 在 $x$ 处的修改 $E'\subset E$（$E/E'$ 是 $x$ 处的一维摩天大楼层）有多少个？(2) 对 $E=\mathcal O\oplus\mathcal O$，各个 $E'$ 同构于什么？(3) 对 $E=\mathcal O\oplus\mathcal O(-1)$ 呢？(4) 说明常值函数是 Hecke 特征函数。

### 解

**(1)** 修改由纤维 $E_x$（$\F_q$ 上的二维空间）中的一条直线 $\ell$ 决定：$E'$ 由在 $x$ 处取值落在 $\ell$ 中的截面组成。二维空间里的直线构成 $\mathbb P^1(\F_q)$，共 $q+1$ 条。所以有 $q+1$ 个修改，且 $\deg E'=\deg E-1$。

**(2)** $E'$ 的次数是 $-1$，所以 $E'\cong\mathcal O(a)\oplus\mathcal O(b)$，$a+b=-1$，$a\ge b$。数整体截面：$E=\mathcal O\oplus\mathcal O$ 的整体截面是常值向量 $v\in\F_q^2$，它属于 $E'$ 当且仅当 $v\in\ell$，所以 $h^0(E')=1$。而 $h^0(\mathcal O(a)\oplus\mathcal O(b))=1$ 且 $a+b=-1$ 只有 $(a,b)=(0,-1)$ 一种可能。结论：全部 $q+1$ 个修改都同构于 $\mathcal O\oplus\mathcal O(-1)$。

**(3)** 现在 $\deg E'=-2$，$a+b=-2$。$E=\mathcal O\oplus\mathcal O(-1)$ 的整体截面只来自第一个直和项，是常数 $c$，在 $x$ 处的值是 $(c,0)$。

- 若 $\ell$ 恰是第一个直和项的纤维，则所有截面都在 $E'$ 里，$h^0(E')=1$，$E'\cong\mathcal O\oplus\mathcal O(-2)$。这样的 $\ell$ 只有 $1$ 条。
- 否则只有 $c=0$ 满足条件，$h^0(E')=0$，于是 $a\le-1$，只能 $(a,b)=(-1,-1)$，$E'\cong\mathcal O(-1)\oplus\mathcal O(-1)$。这样的 $\ell$ 有 $q$ 条。

所以 $q+1$ 个修改里，$1$ 个更“不平衡”，$q$ 个更“平衡”。同样的论证表明，对 $n\ge1$，$\mathcal O\oplus\mathcal O(-n)$ 的修改中有 $1$ 个是 $\mathcal O\oplus\mathcal O(-n-1)$，其余 $q$ 个是 $\mathcal O(-1)\oplus\mathcal O(-n)$。

**(4)** 对常值函数 $f\equiv1$，$(T_xf)(E)=\sum_{E'}1=q+1$ 对每个 $E$ 成立，所以 $T_xf=(q+1)f$。

层的一侧：$\mathrm{Bun}_2$ 上常值层的 Hecke 变换是“修改空间 $\mathbb P^1$ 的上同调”乘以常值层，而 $\mathbb P^1$ 的上同调在 $0$ 次和 $2$ 次各有一维，Frobenius 的迹是 $1+q$。这个特征层的“特征值”是平凡的秩 $2$ 局部系，但两个一维部分落在不同的上同调次数里。常值层就是讲解中说的在 $\mathrm{QCoh}$ 一侧找不到对应的对象；它的对应物是 $\mathrm{IndCoh}_{\mathrm{Nilp}}$ 里支在平凡局部系处的新对象。顺带说明：$\mathbb P^1$ 单连通，上面只有平凡的局部系，没有不可约的秩 $2$ 局部系，所以 $\mathbb P^1$ 的几何朗兰兹全部发生在平凡局部系这一点上，而这一点恰恰是最奇异的。

# 易错点

- 以为几何朗兰兹的证明解决了数论里的朗兰兹纲领。被证明的是复曲线（更一般地，特征零的域上的曲线）上两个范畴的等价，它是数论版本的类比，不能推出数域上的互反律或函子性。
- 把 Hecke 特征层的“特征值”想成一个数。特征值是曲线上的一个 $\check G$-局部系；只有在有限域上取 Frobenius 的迹之后，才在每个点得到一个数。
- 把范畴等价的右边写成 $\mathrm{QCoh}(\mathrm{LocSys}_{\check G})$。这只对环面成立；对非交换的 $G$，必须换成更大的 $\mathrm{IndCoh}_{\mathrm{Nilp}}$，差别集中在可约局部系处。
- 认为 Kapustin–Witten 的物理推导就是证明。S 对偶本身是物理猜想，路径积分也没有数学定义；这条路线提供的是解释和新的猜想，2024 年的证明用的是代数几何与表示论。
- 把“有形式化证明”“已公布的声明”“被普遍接受的定理”混为一谈。2024 年的证明是人写的、专家可读的证明；2026 年 10 月关于量子版本和正特征版本的 AI 生成稿件，截至 2026 年 12 月既无形式化也未经评议，状态不同，不能并列引用。

# 题库

## [choice] 难度1
几何朗兰兹纲领把经典朗兰兹对应里的“自守函数”换成了

- ( ) Riemann 面 $X$ 上的全纯函数
- (x) $G$ 丛的模空间 $\mathrm{Bun}_G$ 上的层
- ( ) 群 $G$ 的有限维表示
- ( ) 局部系的模空间 $\mathrm{LocSys}_{\check G}$ 上的函数

### 解析
函数域上的非分歧自守函数是 $\mathrm{Bun}_G(\F_q)$ 上的函数；按函数–层对应把它换成 $\mathrm{Bun}_G$ 上的层（$\ell$ 进层或 D-模），就能搬到复数域上。$X$ 上的全纯函数与此无关；$G$ 的表示不在这个位置上出现（出现的是对偶群的表示，用来标记 Hecke 函子）；$\mathrm{LocSys}_{\check G}$ 是 Galois 一侧（谱一侧）的对象。

## [fill] 难度2
在 $\F_{11}$ 上考虑平方映射 $\phi(x)=x^2$（定义在非零元上）。层 $\phi_*\overline{\Q}_\ell$ 在 $y=3$ 处的 Frobenius 迹等于纤维 $\{x:x^2=3\}$ 的 $\F_{11}$ 点数，这个数是 ____

= 2

### 解析
$5^2=25\equiv3$，$6^2=36\equiv3\pmod{11}$，所以 $3$ 是平方，纤维有 $2$ 个点。按例 1，这个数是 $1+\chi(3)$，$\chi(3)=1$。若换成 $y=2$（$2$ 不是模 $11$ 的平方），结果是 $0$。

## [fill] 难度2
$\F_4$ 上的一条曲线上，秩 $2$ 向量丛 $E$ 在一个 $\F_4$ 有理点 $x$ 处的 Hecke 修改（$E'\subset E$，商是 $x$ 处的一维摩天大楼层）共有 ____ 个

= 5

### 解析
修改由纤维 $E_x\cong\F_4^2$ 中的一条直线决定，直线的条数是 $\#\mathbb P^1(\F_4)=4+1=5$。一般地是 $q+1$ 个，对应经典 Hecke 算子 $T_p$ 的 $p+1$ 项。

## [choice] 难度2
设 $G=\mathrm{SL}_2$。$\mathrm{Bun}_G$ 上 Hecke 特征层的“特征值”是曲线上取值在哪个群里的局部系？

- ( ) $\mathrm{SL}_2$
- ( ) $\mathrm{GL}_2$
- (x) $\mathrm{PGL}_2$
- ( ) $\mathrm{SO}_2$

### 解析
特征值是**对偶群** $\check G$ 的局部系。对偶群由互换根与余根得到，$\mathrm{SL}_n$ 的对偶群是 $\mathrm{PGL}_n$。选 $\mathrm{SL}_2$ 是把对偶群当成了原来的群；自对偶的是 $\mathrm{GL}_n$，不是 $\mathrm{SL}_n$。

## [fill] 难度2
亏格 $g\ge2$ 的曲线上，$\mathrm{Bun}_G$ 的维数是 $(g-1)\dim G$。取 $G=\mathrm{SL}_2$、$g=3$，则 $\dim\mathrm{Bun}_G=$ ____

= 6

### 解析
$\dim\mathrm{SL}_2=3$，所以维数是 $(3-1)\times3=6$。这与“亏格 $g$ 曲线上稳定的秩 $2$、行列式平凡的向量丛的模空间是 $3g-3$ 维”一致：$3\times3-3=6$。

## [choice] 难度3
$\F_q$ 上的 $\mathbb P^1$，$x$ 是有理点。向量丛 $\mathcal O\oplus\mathcal O(-1)$ 在 $x$ 处的 $q+1$ 个 Hecke 修改中，同构于 $\mathcal O(-1)\oplus\mathcal O(-1)$ 的有

- ( ) $0$ 个
- ( ) $1$ 个
- (x) $q$ 个
- ( ) $q+1$ 个

### 解析
见例 2。修改由纤维中的直线 $\ell$ 决定。只有当 $\ell$ 是直和项 $\mathcal O$ 的纤维时，$E'$ 保留一个整体截面，得到 $\mathcal O\oplus\mathcal O(-2)$；其余 $q$ 条直线给出没有整体截面的 $E'$，只能是 $\mathcal O(-1)\oplus\mathcal O(-1)$。选 $q+1$ 是把它与 $\mathcal O\oplus\mathcal O$ 的情形混淆了：那里所有修改确实都同构，但都是 $\mathcal O\oplus\mathcal O(-1)$。

## [tf] 难度2
2024 年公布的几何朗兰兹猜想的证明，同时证明了数域上的朗兰兹互反律猜想。

= 错

### 解析
被证明的是特征零的域上、光滑射影曲线的非分歧几何朗兰兹猜想：两个范畴的等价。它是数论版本在“罗塞塔石碑”第三栏的类比，不蕴含数域上的结论，后者只在特殊情形已知。

## [tf] 难度3
在几何朗兰兹对应里，一个 Hecke 特征层的特征值不是数，而是曲线 $X$ 上的一个 $\check G$-局部系。

= 对

### 解析
特征层的定义是 $H_V(\mathcal F)\cong V_\sigma\boxtimes\mathcal F$：Hecke 函子作用的结果是 $X\times\mathrm{Bun}_G$ 上的层，其中 $X$ 方向的因子是局部系 $V_\sigma$。点 $x$ 在 $X$ 上变动时，各点的“特征值”由平行移动联系成一个整体。有限域上取 Frobenius 的迹，才在每个点得到数 $\operatorname{tr}\sigma(\mathrm{Frob}_x)$。

## [multi] 难度3
按照 Kapustin–Witten 的解释，下列对应或说法中正确的有

- (x) 朗兰兹对偶群 $\check G$ 是电磁对偶下“磁”理论的规范群
- (x) Hecke 函子对应 ’t Hooft 算子
- (x) 几何朗兰兹对应来自 S 对偶，在二维表现为 $G$ 与 $\check G$ 的 Hitchin 模空间之间的镜像对称
- ( ) 这一物理推导已经构成几何朗兰兹猜想的严格数学证明
- ( ) 曲线 $X$ 对应规范群的极大环面

### 解析
关于对偶群、’t Hooft 算子、Hitchin 模空间镜像对称的三条是 Kapustin–Witten 词典的内容：对偶群由 Goddard–Nuyts–Olive 在研究磁荷时独立发现；Hecke 修改是在一点处插入磁性的 ’t Hooft 算子；把四维理论紧化到 $X$ 上后，S 对偶变成 Hitchin 模空间的镜像对称。“已经构成严格证明”的说法错：S 对偶是物理猜想，路径积分没有数学定义，这条路线是解释而非证明。“$X$ 对应极大环面”是凑出来的：$X$ 是理论所在时空的一个因子，与极大环面无关。

## [choice] 难度4
范畴形式的几何朗兰兹猜想中，谱一侧用的是 $\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}_{\check G})$ 而不是 $\mathrm{QCoh}(\mathrm{LocSys}_{\check G})$，原因是

- ( ) $\mathrm{QCoh}$ 太大，需要用奇异支集条件把它缩小
- (x) $\mathrm{LocSys}_{\check G}$ 在可约局部系处奇异，$\mathrm{QCoh}$ 不足以容纳自守一侧的全部对象（例如 $\mathrm{Bun}_G$ 上的常值层），需要在奇点处放宽
- ( ) $\mathrm{LocSys}_{\check G}$ 上不存在拟凝聚层
- ( ) 只有这样才能使等价对环面 $G$ 成立

### 解析
$\mathrm{QCoh}\subset\mathrm{IndCoh}_{\mathrm{Nilp}}$，后者更大，所以“$\mathrm{QCoh}$ 太大、需要缩小”把方向说反了。差别只出现在 $\mathrm{LocSys}_{\check G}$ 的奇点即可约局部系处；自守一侧的常值层等“非缓增”对象对应的正是多出来的那部分。对环面，$\mathrm{LocSys}$ 没有这种奇性，$\mathrm{QCoh}$ 已经够用（Fourier–Mukai 变换），所以“为了让等价对环面成立”也不是理由。至于“不存在拟凝聚层”，结构层本身就是一个。

## [multi] 难度3
关于 2024 年公布的那个定理（Gaitsgory、Raskin 及合作者）本身的适用范围，下列说法正确的有

- (x) 基域的特征为零
- (x) 曲线是光滑射影的，不带穿孔（非分歧情形）
- (x) 结论是两个范畴之间的等价，而不只是对每个局部系存在特征层
- ( ) 它包含了带分歧（曲线带穿孔）的情形
- ( ) 它包含了正特征域上 $\ell$ 进层的情形

### 解析
这五篇论文处理的是特征零、非分歧、范畴形式的猜想。带分歧的情形和正特征的情形都不在这个定理之内：前者在 2026 年仍是公开问题；后者有 2025 年 Gaitsgory–Raskin 的部分结果，以及 2026 年 10 月一份尚待核对的 AI 生成稿件的声明。无论那份声明最终是否成立，它都不是 2024 年定理的内容。

## [choice] 难度3
2026 年 10 月公布的稿件《Global quantum geometric Langlands at irrational level》由 AI 模型生成，没有 Lean 形式化，也未经同行评议。截至 2026 年 12 月，对它最恰当的描述是

- ( ) 经同行评议并被普遍接受的定理
- ( ) 形式化证明已由第三方独立编译、只差同行评议的结果
- (x) 已公布、核对尚未完成的声明
- ( ) 已被证明有误并撤回的稿件

### 解析
它没有形式化证明，所以谈不上“已由第三方编译”；没有同行评议，也没有公开的完整核对结论，所以不是被接受的定理；同时也没有被撤回或被指出致命错误的记录。这个归类描述的是 2026 年 12 月的核对状态，与它最终是否成立无关。它声称的范围也要记准：非分歧、无理水平、连通单群。

## [tf] 难度2
一份证明如果有了通过编译检查的形式化版本，就可以断定：被证明的形式化陈述与数学家原来关心的猜想是同一个命题。

= 错

### 解析
编译通过保证的是“从形式化的陈述出发，每一步推导都合乎规则”。形式化的陈述是否忠实地表达了原来的猜想（定义有没有被弱化，条件有没有被悄悄改动），需要人逐条核对；证明的思想是否被理解，更是另一回事。所以“有形式化证明”与“问题已按原意解决”之间还隔着一步核对。

## [open] 难度4
设 $X=\mathbb P^1$ 定义在 $\F_q$ 上，$x$ 是有理点。把秩 $2$ 向量丛按“差一个线丛的张量积”分类，得到类 $c_n=[\mathcal O\oplus\mathcal O(-n)]$，$n\ge0$。由例 2，Hecke 算子 $T=T_x$ 在这些类上的函数 $f$ 上的作用是

$$(Tf)(c_0)=(q+1)f(c_1),\qquad(Tf)(c_n)=f(c_{n+1})+q\,f(c_{n-1})\quad(n\ge1).$$

(1) 证明对任意 $\lambda$，满足 $Tf=\lambda f$ 且 $f(c_0)=1$ 的函数存在且唯一；(2) 证明不存在非零的、只在有限多个 $c_n$ 上不为零的特征函数；(3) 结合 $\mathbb P^1$ 的拓扑解释 (2)。

### 解析
**(1)** 方程 $Tf=\lambda f$ 写出来是

$$(q+1)f(c_1)=\lambda f(c_0),\qquad f(c_{n+1})=\lambda f(c_n)-q\,f(c_{n-1})\quad(n\ge1).$$

给定 $f(c_0)=1$，第一式唯一确定 $f(c_1)=\frac{\lambda}{q+1}$，第二式依次唯一确定 $f(c_2),f(c_3),\dots$。所以解存在且唯一。例如 $\lambda=q+1$ 时得到 $f\equiv1$：$f(c_1)=1$，且 $1=(q+1)\cdot1-q\cdot1$。

**(2)** 设 $f\ne0$ 是特征函数且只在有限多个类上非零。取最大的 $N$ 使 $f(c_N)\ne0$，则 $f(c_{N+1})=f(c_{N+2})=0$。在 $n=N+1$ 处的方程是

$$f(c_{N+2})+q\,f(c_N)=\lambda f(c_{N+1}),$$

即 $q\,f(c_N)=0$，与 $f(c_N)\ne0$ 矛盾。

**(3)** 函数域上的**尖点形式**在 $\mathrm{Bun}_G(\F_q)$ 上（模去中心之后）只在有限多个点上非零，所以 (2) 说的是：$\mathbb P^1$ 上没有非分歧的尖点 Hecke 特征形式；(1) 中对每个 $\lambda$ 都有的那族解不是尖点的，属于 Eisenstein 级数一类。在朗兰兹对应下，尖点特征形式对应**不可约**的二维局部系。而 $\mathbb P^1$ 单连通，$\pi_1$ 平凡，上面只有平凡的局部系，没有不可约的二维局部系。两边都是空的，对应成立。几何朗兰兹里相应的事实是：$\mathbb P^1$ 上没有尖点的特征层，一切都集中在平凡局部系处（例 2 末尾）。

## [open] 难度5
（Deligne 对 $\mathrm{GL}_1$ 情形的证明）设 $X$ 是亏格 $g$ 的光滑射影曲线，$\sigma$ 是 $X$ 上的秩 $1$ 局部系。记 $X^{(d)}$ 为 $d$ 次对称积，它的点是 $X$ 上次数为 $d$ 的有效除子 $D=x_1+\cdots+x_d$；$\sigma$ 在 $X^{(d)}$ 上诱导一个秩 $1$ 局部系 $\sigma^{(d)}$，在 $D$ 处的纤维是 $\sigma_{x_1}\otimes\cdots\otimes\sigma_{x_d}$。考虑 Abel–Jacobi 映射 $\pi_d:X^{(d)}\to\operatorname{Pic}^d(X)$，$D\mapsto\mathcal O(D)$。(1) 证明 $d>2g-2$ 时 $\pi_d$ 的每根纤维都是 $d-g$ 维的射影空间；(2) 由此说明 $\sigma^{(d)}$ 可以下降为 $\operatorname{Pic}^d(X)$ 上的局部系 $A_\sigma$；(3) 说明 $A_\sigma$ 满足 $\mathrm{GL}_1$ 的 Hecke 特征性质：沿映射 $h:X\times\operatorname{Pic}^d\to\operatorname{Pic}^{d+1}$，$(x,L)\mapsto L(x)$，有 $h^*A_\sigma\cong\sigma\boxtimes A_\sigma$。

### 解析
**(1)** $\pi_d$ 在线丛 $L\in\operatorname{Pic}^d(X)$ 上的纤维是满足 $\mathcal O(D)\cong L$ 的有效除子 $D$ 的集合，即 $L$ 的非零整体截面的零点除子，也就是射影空间 $\mathbb P(H^0(X,L))$（截面差一个非零常数给出同一个除子）。由 Riemann–Roch，$h^0(L)-h^1(L)=d-g+1$；当 $d>2g-2$ 时 $\deg(K\otimes L^{-1})<0$，由 Serre 对偶 $h^1(L)=h^0(K\otimes L^{-1})=0$。所以 $h^0(L)=d-g+1$，纤维是 $\mathbb P^{d-g}$。

**(2)** 射影空间单连通，其上的局部系都是平凡的，所以 $\sigma^{(d)}$ 限制到每根纤维上平凡。$\pi_d$ 是纤维为 $\mathbb P^{d-g}$ 的射影丛，纤维连通且单连通，由同伦正合列 $\pi_1(X^{(d)})\to\pi_1(\operatorname{Pic}^d)$ 是同构，所以 $X^{(d)}$ 上的局部系都唯一地来自 $\operatorname{Pic}^d$ 上的局部系：存在唯一的 $A_\sigma$ 使 $\pi_d^*A_\sigma\cong\sigma^{(d)}$。

**(3)** 在对称积的层面，“加一个点”的映射 $\tilde h:X\times X^{(d)}\to X^{(d+1)}$，$(x,D)\mapsto D+x$ 满足

$$\tilde h^*\sigma^{(d+1)}\cong\sigma\boxtimes\sigma^{(d)},$$

因为 $\sigma^{(d+1)}$ 在 $D+x$ 处的纤维是 $\sigma_x\otimes\sigma_{x_1}\otimes\cdots\otimes\sigma_{x_d}$。$\tilde h$ 与 $h$ 通过 Abel–Jacobi 映射相容：$\mathcal O(D+x)=\mathcal O(D)(x)$。把上面的同构沿 $\pi_d$、$\pi_{d+1}$ 下降（用 (2) 中的唯一性），得到 $h^*A_\sigma\cong\sigma\boxtimes A_\sigma$（$d>2g-2$）。再用这个性质本身把 $A_\sigma$ 延拓到所有次数的分支上：对较小的 $d$，取定一点 $x_0$，用 $A_\sigma|_{\operatorname{Pic}^{d}}=\sigma_{x_0}^{-1}\otimes(\text{沿 }L\mapsto L(x_0)\text{ 的拉回})$ 逐次定义。

这就是 $\mathrm{GL}_1$ 的几何朗兰兹对应：Hecke 修改 $L\mapsto L(x)$ 作用在 $A_\sigma$ 上，结果是乘以 $\sigma$ 在 $x$ 处的纤维，$A_\sigma$ 是特征值为 $\sigma$ 的特征层。在有限域上取 Frobenius 的迹，$A_\sigma$ 给出 $\operatorname{Pic}(X)(\F_q)$ 的一个特征标，它在 $\mathcal O(x)$ 上的值是 $\operatorname{tr}\sigma(\mathrm{Frob}_x)$——这是非分歧类域论的 Artin 互反律。
