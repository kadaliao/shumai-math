---
id: f-mp-cft
summary: 二维共形对称是无穷维的：Virasoro 代数、极小模型、顶点算子代数，以及高维的共形自举。
---

# 直觉

把一块铁磁体加热到居里温度，或把水调到临界点，系统里会出现各种尺度的涨落：大团簇里套着小团簇，放大任何一部分，统计上看起来都和整体一样。这种**尺度不变性**使临界现象由少数几个“临界指数”刻画，而且毫不相干的系统（磁体、气液临界点、合金）会共享同一组指数。

1970 年 Polyakov 指出，临界点处的对称性往往比尺度不变性更大：不仅可以整体放缩，还可以让放缩因子随位置变化，只要保持角度不变——这就是**共形不变性**。在二维，保角映射就是全纯函数，有无穷多个；于是二维共形场论拥有无穷维的对称性，强到可以把许多模型**精确解出来**。1984 年 Belavin、Polyakov 与 Zamolodchikov（BPZ）正是这样得到了二维 Ising 模型的全部临界指数，并发现了一整族可解模型。

同一套结构还从另外两个方向独立出现：弦在时空中扫出的二维世界面上的理论必须是共形场论；而数学家为了理解魔群，提炼出了“顶点算子代数”这一公理体系。共形场论因此成为量子场论中数学上理解得最透彻的一类，也是连接表示论、模形式、概率论与拓扑的枢纽。

# 讲解

## 从共形映射到 Virasoro 代数

平面上的无穷小共形变换是 $z\mapsto z+\epsilon z^{n+1}$，对应的向量场 $\ell_n=-z^{n+1}\frac{\dd}{\dd z}$（$n\in\Z$）满足 **Witt 代数**

$$[\ell_m,\ell_n]=(m-n)\,\ell_{m+n}.$$

其中 $\ell_{-1},\ell_0,\ell_1$（平移、伸缩旋转、特殊共形变换）张成一个 $\mathfrak{sl}_2$，积分后得到 Möbius 变换——它们是整个 Riemann 球面上有定义的共形映射。其余的 $\ell_n$ 只是局部的对称性，这是二维特有的“额外”对称。

量子理论中对称性一般只作射影表示，李代数要换成它的中心扩张。Witt 代数的非平凡中心扩张本质上唯一，就是 **Virasoro 代数**：

$$[L_m,L_n]=(m-n)L_{m+n}+\frac{c}{12}(m^3-m)\,\delta_{m+n,0}.$$

中心元在每个不可约表示上是一个数 $c$，称为**中心荷**，粗略地度量理论的“自由度数目”：一个自由玻色场 $c=1$，一个自由 Majorana 费米场 $c=\frac12$，独立理论相叠加时 $c$ 相加。注意 $m\in\{-1,0,1\}$ 时中心项为零，整体共形对称没有反常。一个完整的二维共形场论带有两份 Virasoro 代数，分别对应全纯坐标 $z$ 与反全纯坐标 $\bar z$。

## 最高权表示与酉性

Virasoro 代数的表示论与 $\mathfrak{sl}_2$ 的最高权理论同构异曲：$L_0$ 相当于 Cartan 元，$L_n$（$n>0$）降低 $L_0$ 的本征值，$L_{-n}$（$n>0$）升高它。**初级态** $|h\rangle$ 满足

$$L_0|h\rangle=h|h\rangle,\qquad L_n|h\rangle=0\ (n>0).$$

由它生成的 Verma 模以 $L_{-n_1}\cdots L_{-n_k}|h\rangle$（$n_1\ge\cdots\ge n_k\ge1$）为基，第 $N$ 层（$\sum n_i=N$）的维数是分拆数 $p(N)$。规定 $L_n^\dagger=L_{-n}$ 就得到一个 Hermite 型；物理上要求它半正定（**酉性**），并把范数为零的“零化向量”商掉。第 $N$ 层 Gram 矩阵的行列式由 **Kac 行列式公式**给出（Kac 提出，Feigin–Fuchs 证明），它的零点 $h=h_{r,s}(c)$ 完全已知。由此得到一个漂亮的分类定理（Friedan–Qiu–Shenker 证明必要性，Goddard–Kent–Olive 用陪集构造证明充分性）：

**定理。** Virasoro 代数的酉最高权表示恰好是以下两类：

- $c\ge1$，$h\ge0$；
- $c=1-\dfrac{6}{m(m+1)}$（$m=2,3,4,\dots$），且 $h=h_{r,s}=\dfrac{\big((m+1)r-ms\big)^2-1}{4m(m+1)}$，$1\le s\le r\le m-1$。

也就是说，在 $0\le c<1$ 的范围内，酉性只允许一列离散的中心荷，每个中心荷只允许有限多个 $h$：

| $m$ | $c$ | 允许的 $h$ | 对应的临界模型 |
| --- | --- | --- | --- |
| $3$ | $\frac12$ | $0,\ \frac1{16},\ \frac12$ | Ising 模型 |
| $4$ | $\frac7{10}$ | $0,\ \frac{3}{80},\ \frac1{10},\ \frac7{16},\ \frac35,\ \frac32$ | 三临界 Ising 模型 |
| $5$ | $\frac45$ | 共 $10$ 个 | 与三态 Potts 模型相关 |

## 极小模型与 Ising 模型

BPZ 发现，对上述每个中心荷，存在只含有限多个初级场的共形场论，称为**极小模型**。零化向量使关联函数满足线性常微分方程（四点函数满足超几何型方程），从而可以精确求出。

$m=3$ 的极小模型有三个初级场：恒等场 $\mathbf 1$、自旋场 $\sigma$（权 $(h,\bar h)=(\frac1{16},\frac1{16})$）与能量场 $\varepsilon$（权 $(\frac12,\frac12)$）。标度维数 $\Delta=h+\bar h$ 决定两点函数的衰减：$\langle\sigma(x)\sigma(0)\rangle\propto|x|^{-2\Delta_\sigma}=|x|^{-1/4}$。这与 Onsager、Yang 等人从格点模型精确解得到的结果完全一致。算子乘积的“融合规则”是 $\sigma\times\sigma=\mathbf 1+\varepsilon$，$\sigma\times\varepsilon=\sigma$，$\varepsilon\times\varepsilon=\mathbf 1$。

把理论放在环面 $\C/(\Z+\tau\Z)$ 上，配分函数由特征标 $\chi_h(\tau)=\operatorname{tr}q^{L_0-c/24}$（$q=e^{2\pi i\tau}$）组合而成，例如 Ising 模型 $Z=|\chi_0|^2+|\chi_{1/2}|^2+|\chi_{1/16}|^2$。环面的形状只依赖于 $\tau$ 的 $SL_2(\Z)$ 轨道，所以 $Z$ 必须**模不变**；这一条件极强（Cardy），极小模型的模不变配分函数有 ADE 型分类（Cappelli–Itzykson–Zuber）。共形场论与模形式的联系由此而来。

“二维临界 Ising 格点模型的尺度极限就是这个共形场论”在 BPZ 那里是物理论断；二十一世纪以来 Smirnov、Chelkak、Hongler、Izyurov 等人把它变成了定理：格点上的费米子可观测量、能量关联与自旋关联在尺度极限下收敛，极限共形协变，并与共形场论的公式一致。

## 顶点算子代数

顶点算子代数（VOA）是对共形场论“全纯一半”的公理化，由 Borcherds（1986）及 Frenkel–Lepowsky–Meurman（1988）提出。它的数据是：

- 分次向量空间 $V=\bigoplus_nV_n$，真空 $\mathbf 1\in V_0$，共形向量 $\omega\in V_2$；
- **态–场对应**：每个 $a\in V$ 对应一个场 $Y(a,z)=\sum_{n\in\Z}a_{(n)}z^{-n-1}$，其中 $a_{(n)}\in\operatorname{End}V$。

公理要求：$Y(\mathbf 1,z)=\mathrm{id}$，且 $Y(a,z)\mathbf 1$ 在 $z\to0$ 时趋于 $a$；$Y(\omega,z)=\sum L_nz^{-n-2}$ 的系数满足中心荷为 $c$ 的 Virasoro 关系，$L_0$ 给出分次，$Y(L_{-1}a,z)=\partial_zY(a,z)$；以及最关键的**局域性**：对任意 $a,b$，存在 $N$ 使

$$(z-w)^N\,[Y(a,z),Y(b,w)]=0.$$

局域性是物理上“算子乘积展开满足结合律与交换律”的精确表述；可以把 VOA 想成一个“乘法全纯地依赖于位置参数的交换结合代数”。基本例子有：Heisenberg 顶点代数（自由玻色子）、偶格 $L$ 的格顶点算子代数 $V_L$（$c=\operatorname{rank}L$）、仿射李代数在正整数水平 $k$ 的顶点算子代数（物理上的 WZW 模型，$c=\frac{k\dim\mathfrak g}{k+h^\vee}$）、Virasoro 极小模型，以及中心荷 $24$ 的月光模 $V^\natural$。

两个里程碑式的定理：

- **朱永昌（Zhu，1996）**：对“有理”且满足 $C_2$-余有限条件的 VOA，全体不可约模的特征标张成的有限维空间在 $SL_2(\Z)$ 作用下不变。物理上的模不变性成为定理。
- **黄一知（Huang，2005–2008）**：在类似条件下，VOA 的模范畴是**模张量范畴**，Verlinde 公式成立。这把共形场论与量子群、三维拓扑量子场论联系起来。

## 共形自举

共形场论可以不靠拉格朗日量来定义：给出所有初级算子的标度维数与自旋，以及算子乘积展开的系数，就确定了全部关联函数。这些数据必须满足**交叉对称**（算子乘积展开的结合律）和酉性。“只用自洽性条件把理论解出来”的想法称为共形自举，1970 年代由 Polyakov 等人提出；BPZ 在二维借助 Virasoro 对称实现了它。

高于二维时共形群只是有限维的 $SO(d+1,1)$，自举长期被认为无从下手。2008 年 Rattazzi、Rychkov、Tonni 与 Vichi 发现，交叉对称加酉性可以化成线性规划或半定规划问题，从而**严格地排除**大片参数区域。对三维 Ising 模型所属的普适类，允许区域收缩成一个极小的“岛”：

$$\Delta_\sigma\approx0.51815,\qquad\Delta_\varepsilon\approx1.41263.$$

这是目前对三维 Ising 临界指数最精确的确定，适用于气液临界点和单轴磁体。需要注意它的逻辑地位：数值界是在“存在一个满足相应公理的共形场论”的前提下严格成立的；“三维 Ising 临界点确实由这样的共形场论描述”本身尚未被数学证明。

## 已知与未知

- **已证明**：Virasoro 酉表示的分类；VOA 的模不变性与模张量范畴结构（在有理性等条件下）；二维 Ising 格点模型尺度极限的共形不变性及其关联函数；Liouville 共形场论的概率构造及其自举解（见“Liouville 量子引力与随机曲面”）。
- **物理上确信、数学上未证明**：大多数二维临界格点模型（Potts 模型、$O(n)$ 模型等）的尺度极限是相应的共形场论；三维 Ising 临界点的共形不变性。
- **开放问题**：包含两个手征与所有亏格曲面的“完整共形场论”的令人满意的一般数学定义与构造；有理 VOA 的分类（例如是否每个模张量范畴都来自某个 VOA）；VOA 与共形网（算子代数方法）两套公理体系的精确关系（2026 年 10 月 OpenAI 公开的模型生成稿件第 280 族声称处理了酉且“强有理”的情形：这样的 VOA 都给出完全有理的共形网，两边的表示范畴等价；所附 Lean 形式化只覆盖构造共形网这一步，全部内容截至 2026 年 12 月未经同行评议）；高维共形场论的严格存在性。

# 例题

## 例 1：第二层的 Gram 矩阵与 Ising 模型的共形权

设 $|h\rangle$ 是中心荷为 $c$ 的 Virasoro 代数的初级态，$\langle h|h\rangle=1$。(1) 计算第二层的基 $L_{-1}^2|h\rangle$、$L_{-2}|h\rangle$ 的 Gram 矩阵及其行列式；(2) 取 $c=\frac12$，求使行列式为零的 $h$。

### 解

反复使用对易关系把 $L_n$（$n>0$）移到右边，直到作用在 $|h\rangle$ 上为零。

**第一步，$\langle h|L_2L_{-2}|h\rangle$。** $[L_2,L_{-2}]=4L_0+\frac{c}{12}(8-2)=4L_0+\frac c2$，所以它等于 $4h+\frac c2$。

**第二步，$\langle h|L_1^2L_{-1}^2|h\rangle$。** 由 $[L_1,L_{-1}]=2L_0$，

$$L_1L_{-1}^2|h\rangle=\big(2L_0L_{-1}+L_{-1}\cdot2L_0\big)|h\rangle=\big(2(h+1)+2h\big)L_{-1}|h\rangle=(4h+2)L_{-1}|h\rangle,$$

再作用一次 $L_1$，$L_1L_{-1}|h\rangle=2h|h\rangle$，得 $4h(2h+1)$。

**第三步，交叉项。** $[L_2,L_{-1}]=3L_1$，所以 $L_2L_{-1}^2|h\rangle=3L_1L_{-1}|h\rangle+L_{-1}L_2L_{-1}|h\rangle=6h|h\rangle+3L_{-1}L_1|h\rangle=6h|h\rangle$。

于是

$$G=\begin{pmatrix}4h(2h+1)&6h\\6h&4h+\frac c2\end{pmatrix},\qquad\det G=4h(2h+1)\Big(4h+\frac c2\Big)-36h^2=2h\big(16h^2+2(c-5)h+c\big).$$

**第四步，代入 $c=\frac12$。** 括号内为 $16h^2-9h+\frac12$，判别式 $81-32=49$，根为 $h=\frac{9\pm7}{32}$，即 $h=\frac12$ 与 $h=\frac1{16}$；再加上因子 $2h$ 的根 $h=0$。

这三个数 $0,\frac1{16},\frac12$ 正是 Ising 模型的三个共形权。在这些 $h$ 处第二层有零化向量，商掉它之后表示“变小”，关联函数因此满足二阶微分方程——这就是极小模型可解的机制。（$h=0$ 时的零化向量其实出现在第一层：$L_{-1}|0\rangle$ 的范数为 $2h=0$。）

## 例 2：从共形权读出二维 Ising 模型的临界指数

已知二维 Ising 共形场论中 $\Delta_\sigma=\frac18$，$\Delta_\varepsilon=1$。求临界指数 $\eta$、$\nu$、$\beta$，其定义为：临界点处 $\langle\sigma(x)\sigma(0)\rangle\sim|x|^{-(d-2+\eta)}$；偏离临界温度 $t$ 时关联长度 $\xi\sim|t|^{-\nu}$；低温侧自发磁化 $M\sim|t|^{\beta}$。

### 解

**$\eta$。** 两点函数按 $|x|^{-2\Delta_\sigma}$ 衰减，$d=2$，所以 $\eta=2\Delta_\sigma=\frac14$。

**$\nu$。** 偏离临界点相当于在作用量中加上 $t\int\varepsilon(x)\,\dd^2x$。要使这一项无量纲，$t$ 的标度维数必须是 $d-\Delta_\varepsilon=1$，即 $t$ 像（长度）$^{-1}$ 一样变换，故 $\xi\sim|t|^{-1/(d-\Delta_\varepsilon)}$，$\nu=\frac{1}{2-1}=1$。

**$\beta$。** 磁化强度 $M=\langle\sigma\rangle$ 的标度维数是 $\Delta_\sigma$，唯一的长度尺度是 $\xi$，所以 $M\sim\xi^{-\Delta_\sigma}\sim|t|^{\nu\Delta_\sigma}$，$\beta=\frac18$。

这三个值与 Onsager、Yang 等人对格点模型的精确解一致。共形场论的优势在于：同样的推理只要换一张“共形权表”，就能给出整族模型的指数。

# 易错点

- 认为共形对称在任何维数都是无穷维的。只有二维如此；$d\ge3$ 时共形群是有限维的 $SO(d+1,1)$，所以高维共形场论要困难得多。
- 把 Witt 代数与 Virasoro 代数混同。经典的共形变换满足 Witt 代数；量子理论中出现中心项，中心荷 $c$ 是理论最基本的不变量，$c\ne0$ 才有非平凡的酉理论。
- 混淆共形权 $h$ 与标度维数 $\Delta=h+\bar h$。Ising 自旋场的 $h=\frac1{16}$，但两点函数的衰减指数是 $2\Delta_\sigma=\frac14$。
- 以为 $c<1$ 时中心荷可以连续取值。酉性把 $c<1$ 限制在离散序列 $1-\frac{6}{m(m+1)}$ 上；$c\ge1$ 才有连续的酉表示族。
- 把共形自举的数值结果误解为“证明了三维 Ising 模型是共形场论”。自举给出的是“若这样的理论存在，其数据必落在此区域”的严格结论，存在性本身是另一个问题。

# 题库

## [fill] 难度2
酉极小模型的中心荷为 $c=1-\frac{6}{m(m+1)}$。$m=4$（三临界 Ising 模型）时，$c=$ ____

= 7/10

### 解析
$c=1-\frac{6}{4\times5}=1-\frac{3}{10}=\frac{7}{10}$。作为对照，$m=3$ 给出 Ising 模型的 $c=\frac12$。

## [choice] 难度2
Witt 代数的生成元 $\ell_n=-z^{n+1}\frac{\dd}{\dd z}$ 中，生成 Riemann 球面上整体共形变换（Möbius 变换）的是

- (x) $\ell_{-1},\ \ell_0,\ \ell_1$
- ( ) $\ell_0,\ \ell_1,\ \ell_2$
- ( ) $\ell_{-2},\ \ell_0,\ \ell_2$
- ( ) 全体 $\ell_n$（$n\ge0$）

### 解析
$\ell_{-1}=-\partial_z$ 是平移，$\ell_0=-z\partial_z$ 是伸缩与旋转，$\ell_1=-z^2\partial_z$ 是特殊共形变换，三者张成 $\mathfrak{sl}_2$ 并积分成 Möbius 变换。向量场 $z^{n+1}\partial_z$ 在 $n\ge2$ 时在 $\infty$ 处有极点、$n\le-2$ 时在 $0$ 处有极点，不能在整个球面上定义。$\ell_{-2},\ell_0,\ell_2$ 虽然也张成一个同构于 $\mathfrak{sl}_2$ 的子代数，但对应的不是球面的整体变换。

## [tf] 难度3
对任意满足 $0<c<1$ 的实数 $c$，Virasoro 代数都存在 $h>0$ 的酉最高权表示。

= 错

### 解析
Friedan–Qiu–Shenker 定理表明，$c<1$ 时酉性只允许离散序列 $c=1-\frac{6}{m(m+1)}$，并且每个这样的 $c$ 只允许有限多个 $h=h_{r,s}$。例如 $c=\frac12$ 时只有 $h=0,\frac1{16},\frac12$。连续的酉表示族出现在 $c\ge1$。

## [fill] 难度3
设 $|h\rangle$ 是归一化的初级态，$c=\frac12$，$h=\frac12$。则 $\langle h|L_2L_{-2}|h\rangle=$ ____

= 9/4

### 解析
$L_2|h\rangle=0$，所以 $\langle h|L_2L_{-2}|h\rangle=\langle h|[L_2,L_{-2}]|h\rangle$。由 Virasoro 关系 $[L_2,L_{-2}]=4L_0+\frac{c}{12}(2^3-2)=4L_0+\frac c2$，得 $4h+\frac c2=2+\frac14=\frac94$。

## [choice] 难度3
二维临界 Ising 模型中自旋场的共形权为 $(h,\bar h)=(\frac1{16},\frac1{16})$。两点函数 $\langle\sigma(x)\sigma(0)\rangle$ 在大距离下按 $|x|^{-a}$ 衰减，其中 $a$ 等于

- ( ) $\frac1{16}$
- ( ) $\frac18$
- (x) $\frac14$
- ( ) $1$

### 解析
标度维数 $\Delta_\sigma=h+\bar h=\frac18$，两点函数按 $|x|^{-2\Delta_\sigma}=|x|^{-1/4}$ 衰减。选 $\frac1{16}$ 是只看了 $h$；选 $\frac18$ 是忘了两点函数里有两个场，指数要乘 $2$；$a=1$ 对应的是能量场 $\varepsilon$ 的标度维数。

## [multi] 难度4
下列陈述中，截至 2026 年属于已被严格证明的数学定理的有

- (x) 满足有理性与 $C_2$-余有限条件的顶点算子代数，其不可约模的特征标张成的空间在 $SL_2(\Z)$ 作用下不变
- (x) $c<1$ 的 Virasoro 酉最高权表示恰好由离散序列 $c=1-\frac{6}{m(m+1)}$ 及相应的 $h_{r,s}$ 给出
- (x) 二维临界 Ising 格点模型的自旋关联函数在尺度极限下收敛到共形协变的极限
- ( ) 三维 Ising 模型的临界点具有共形不变性
- ( ) 每个模张量范畴都是某个顶点算子代数的模范畴

### 解析
特征标空间的模不变性是朱永昌的定理；$c<1$ 的酉表示分类由 Friedan–Qiu–Shenker 与 Goddard–Kent–Olive 给出；二维 Ising 自旋关联函数的收敛是 Chelkak、Hongler 与 Izyurov 的定理（建立在 Smirnov 等人的工作之上）。三维 Ising 临界点的共形不变性有极强的数值与理论证据，但没有数学证明；“模张量范畴是否都来自 VOA”是公开问题。

## [open] 难度4
设 $|h\rangle$ 是中心荷为 $c$ 的 Virasoro 代数的归一化初级态，并约定 $L_n^\dagger=L_{-n}$。证明：若这个最高权表示是酉的（Hermite 型半正定），则 $h\ge0$ 且 $c\ge0$。

### 解析
对 $n\ge1$，考虑向量 $L_{-n}|h\rangle$ 的范数平方。因为 $L_n|h\rangle=0$，

$$\|L_{-n}|h\rangle\|^2=\langle h|L_nL_{-n}|h\rangle=\langle h|[L_n,L_{-n}]|h\rangle=2nh+\frac{c}{12}(n^3-n).$$

酉性要求对所有 $n\ge1$ 这个量非负。

- 取 $n=1$：$2h\ge0$，即 $h\ge0$。
- 对一般的 $n$：$\frac{c}{12}(n^3-n)\ge-2nh$，即 $c\,(n^2-1)\ge-24h$。若 $c<0$，左边在 $n\to\infty$ 时趋于 $-\infty$，而右边是固定的数，矛盾。所以 $c\ge0$。

这只是必要条件。完整的酉性条件要考察每一层的整个 Gram 矩阵（Kac 行列式），结果是正文中的分类定理：$c\ge1$ 时 $h\ge0$ 即可，$0\le c<1$ 时只剩离散序列。特别地，真空 $h=0$ 时 $\|L_{-2}|0\rangle\|^2=\frac c2$，这正是能动张量两点函数 $\langle T(z)T(0)\rangle=\frac{c/2}{z^4}$ 的系数：$c$ 度量的是能动张量涨落的强度。

## [open] 难度5
自由玻色子的 Fock 空间由 Heisenberg 代数 $[a_m,a_n]=m\,\delta_{m+n,0}$ 生成：真空 $|0\rangle$ 满足 $a_n|0\rangle=0$（$n\ge0$），基向量为 $a_{-n_1}\cdots a_{-n_k}|0\rangle$（$n_1\ge\cdots\ge n_k\ge1$），其 $L_0$ 本征值为 $n_1+\cdots+n_k$，中心荷 $c=1$。(1) 证明特征标 $\chi(\tau)=\operatorname{tr}q^{L_0-c/24}$ 等于 $1/\eta(\tau)$，其中 $\eta(\tau)=q^{1/24}\prod_{n\ge1}(1-q^n)$；(2) 利用 $\eta(-1/\tau)=\sqrt{-i\tau}\,\eta(\tau)$ 说明移位 $-\frac{c}{24}$ 的作用，并验证 $(\operatorname{Im}\tau)^{-1/2}|\eta(\tau)|^{-2}$ 在 $\tau\mapsto\tau+1$ 与 $\tau\mapsto-1/\tau$ 下不变。

### 解析
**(1)** $L_0$ 本征值为 $N$ 的基向量与 $N$ 的分拆 $n_1\ge\cdots\ge n_k\ge1$ 一一对应，所以该本征空间的维数为分拆数 $p(N)$。由 Euler 的分拆生成函数，

$$\operatorname{tr}q^{L_0}=\sum_{N\ge0}p(N)q^N=\prod_{n\ge1}\frac{1}{1-q^n}.$$

（第 $n$ 个因子 $\frac{1}{1-q^n}=1+q^n+q^{2n}+\cdots$ 记录振子 $a_{-n}$ 被使用的次数。）乘上 $q^{-c/24}=q^{-1/24}$ 得 $\chi(\tau)=q^{-1/24}\prod_{n\ge1}(1-q^n)^{-1}=1/\eta(\tau)$。

**(2)** 无穷乘积 $\prod(1-q^n)$ 本身在 $\tau\mapsto-1/\tau$ 下没有简单的变换规律；乘上 $q^{1/24}$ 之后得到的 $\eta$ 才是权为 $\frac12$ 的模形式（带一个乘子）。所以特征标定义中的 $-\frac{c}{24}$ 不是随意的约定，而是模性所要求的；物理上它是把理论从平面搬到柱面时由中心荷引起的真空能量移动。

验证不变性，记 $F(\tau)=(\operatorname{Im}\tau)^{-1/2}|\eta(\tau)|^{-2}$。

- $\tau\mapsto\tau+1$：$q$ 不变，$q^{1/24}$ 乘上相位 $e^{2\pi i/24}$，故 $|\eta|$ 不变；$\operatorname{Im}\tau$ 也不变。所以 $F(\tau+1)=F(\tau)$。
- $\tau\mapsto-1/\tau$：$|\eta(-1/\tau)|^2=|\tau|\,|\eta(\tau)|^2$，而 $\operatorname{Im}(-1/\tau)=\frac{\operatorname{Im}\tau}{|\tau|^2}$，所以

$$F(-1/\tau)=\Big(\frac{\operatorname{Im}\tau}{|\tau|^2}\Big)^{-1/2}\frac{1}{|\tau|\,|\eta(\tau)|^2}=\frac{|\tau|}{(\operatorname{Im}\tau)^{1/2}}\cdot\frac{1}{|\tau|\,|\eta(\tau)|^2}=F(\tau).$$

这两个变换生成 $SL_2(\Z)$，所以 $F$ 是模不变的。$F$ 正是（非紧）自由玻色子环面配分函数的主要部分：因子 $|\eta|^{-2}$ 来自全纯与反全纯两份振子，$(\operatorname{Im}\tau)^{-1/2}$ 来自对连续动量的高斯积分。可见单独的手征特征标一般不是模不变的，全纯与反全纯部分恰当组合之后才是。
