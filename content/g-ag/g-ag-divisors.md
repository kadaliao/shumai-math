---
id: g-ag-divisors
summary: 除子是余维一子簇的形式和，它与线丛、与到射影空间的映射是同一件事的三种说法；曲面上除子可以相交计数。
---

# 直觉

曲线上的除子是点的形式和，用来记录函数的零点与极点。到了高维，函数的零点集不再是点，而是余维数为 $1$ 的子簇——曲面上的曲线、三维簇里的曲面。把这些“超曲面”形式地加起来，就是高维的除子。

除子有三副面孔，代数几何的日常工作就是在它们之间来回翻译。第一副是**几何**的：一堆带重数的超曲面。第二副是**层论**的：一个线丛 $\mathcal O(D)$，它的截面是“极点不超过 $D$”的有理函数。第三副是**射影**的：线丛的一组截面 $s_0,\dots,s_N$ 给出映射 $x\mapsto[s_0(x):\dots:s_N(x)]$，把簇送进射影空间；$\mathcal O(1)$ 在 $\mathbb P^n$ 上就是“超平面”的线丛。一个线丛如果足够“正”，以至于它（的某个幂）能把簇嵌入射影空间，就叫丰沛的。

在曲面上，两条曲线一般交于有限个点，于是除子之间有了乘法：相交数。Bézout 定理（平面上 $d$ 次与 $e$ 次曲线交于 $de$ 个点）是它最简单的情形。相交数只依赖于线性等价类，这带来一个初看很怪的推论：一条曲线可以和自己相交，而且自交数可以是负的。全节约定 $k$ 是代数闭域。

# 讲解

## Weil 除子与除子类群

设 $X$ 是 Noether 的、分离的整概形，并且**余一维正则**：每个一维的局部环 $\mathcal O_{X,\eta}$ 都是离散赋值环（正规簇都满足）。

- **素除子**：余维数为 $1$ 的整闭子概形 $Y$。**Weil 除子**是素除子的形式整系数有限和，全体记作 $\operatorname{Div}X$。
- 每个素除子 $Y$ 的泛点处的局部环是 DVR，给出赋值 $v_Y\colon k(X)^\times\to\Z$。有理函数 $f$ 的除子 $\operatorname{div}(f)=\sum_Yv_Y(f)\,Y$（有限和）称为**主除子**。
- **除子类群** $\operatorname{Cl}(X)=\operatorname{Div}X/\{\text{主除子}\}$；$D\sim D'$ 表示线性等价。

基本计算：

| $X$ | $\operatorname{Cl}(X)$ | 说明 |
| --- | --- | --- |
| $\operatorname{Spec}A$，$A$ 是 Noether 整闭整环 | $0\iff A$ 是唯一分解整环 | 高度 $1$ 的素理想都是主理想 |
| $\mathbb A^n$ | $0$ | |
| $\mathbb P^n$ | $\Z$，由超平面类 $H$ 生成 | $d$ 次超曲面 $\sim dH$ |
| $\mathbb P^1\times\mathbb P^1$ | $\Z^2$ | 两族直母线 |
| $\mathbb P^2\setminus C$，$C$ 是 $d$ 次不可约曲线 | $\Z/d$ | 切除列 |
| 二次锥面 $\operatorname{Spec}k[x,y,z]/(xy-z^2)$ | $\Z/2$ | 见例 1 |

**切除列.** 若 $Z\subset X$ 是素除子，$U=X\setminus Z$，则 $\Z\xrightarrow{1\mapsto[Z]}\operatorname{Cl}(X)\to\operatorname{Cl}(U)\to0$ 正合；若 $Z$ 的余维数 $\ge2$，则 $\operatorname{Cl}(X)\cong\operatorname{Cl}(U)$。

## Cartier 除子与线丛

**Cartier 除子**是“局部由一个方程给出的除子”：一族 $\{(U_i,f_i)\}$，$U_i$ 覆盖 $X$，$f_i\in k(X)^\times$，且在 $U_i\cap U_j$ 上 $f_i/f_j$ 是处处非零的正则函数。它决定 Weil 除子 $\sum_Yv_Y(f_i)Y$。

**命题.** 若 $X$ **局部分解**（每个局部环都是唯一分解整环，例如 $X$ 光滑），则每个 Weil 除子都是 Cartier 除子，$\operatorname{Div}X$ 与 Cartier 除子群相同。

一般情形不然：二次锥面上的直母线是 Weil 除子，但在顶点附近不能由一个方程定义。

对 Cartier 除子 $D=\{(U_i,f_i)\}$，定义可逆层 $\mathcal O(D)$：它是常值层 $k(X)$ 的子层，在 $U_i$ 上由 $f_i^{-1}$ 生成。于是

$$\mathcal O(D+D')\cong\mathcal O(D)\otimes\mathcal O(D'),\qquad D\sim D'\iff\mathcal O(D)\cong\mathcal O(D').$$

可逆层的同构类在 $\otimes$ 下构成 **Picard 群** $\operatorname{Pic}X\cong H^1(X,\mathcal O_X^*)$。

**定理.** 对整概形 $X$，$D\mapsto\mathcal O(D)$ 给出 Cartier 除子类群到 $\operatorname{Pic}X$ 的同构。因此对光滑簇

$$\operatorname{Cl}(X)\cong\operatorname{Pic}(X).$$

例如 $\operatorname{Pic}(\mathbb P^n)=\Z\cdot\mathcal O(1)$，$\mathcal O(H)=\mathcal O(1)$；$\operatorname{Pic}(\mathbb P^1\times\mathbb P^1)=\Z^2$，元素记作 $\mathcal O(a,b)$。

**截面与有效除子.** 可逆层 $\mathcal L$ 的非零截面 $s$ 的零点除子 $\operatorname{div}(s)$ 是有效除子，且 $\mathcal O(\operatorname{div}(s))\cong\mathcal L$。与 $D$ 线性等价的有效除子全体 $|D|$ 称为**完全线性系**；$X$ 是射影簇时 $|D|=\mathbb P\big(H^0(X,\mathcal O(D))\big)$（截面相差常数倍给出同一个除子）。

## 到射影空间的映射与丰沛性

若 $\mathcal L$ 的截面 $s_0,\dots,s_N$ 没有公共零点（$\mathcal L$ **无基点**），则

$$\varphi\colon X\to\mathbb P^N,\qquad x\mapsto[s_0(x):\dots:s_N(x)]$$

是态射，且 $\varphi^*\mathcal O(1)\cong\mathcal L$。反之到 $\mathbb P^N$ 的态射都这样得到。

设 $X$ 是 $k$ 上的射影概形。可逆层 $\mathcal L$ 称为**非常丰沛**的，如果存在闭嵌入 $\varphi\colon X\hookrightarrow\mathbb P^N$ 使 $\mathcal L\cong\varphi^*\mathcal O(1)$；称为**丰沛**的，如果某个正幂 $\mathcal L^{\otimes m}$ 非常丰沛。

**定理（Serre 的上同调判别）.** $\mathcal L$ 丰沛，当且仅当对每个凝聚层 $\mathcal F$，$m$ 充分大时 $H^i(X,\mathcal F\otimes\mathcal L^m)=0$（$i>0$）。

- $\mathbb P^n$ 上：$\mathcal O(d)$ 丰沛 $\iff$ 非常丰沛 $\iff d>0$。$\mathcal O(d)$ 的全部截面给出 **Veronese 嵌入**。
- 亏格 $g$ 的曲线上：$D$ 丰沛 $\iff\deg D>0$；$\deg D\ge2g$ 时无基点；$\deg D\ge2g+1$ 时非常丰沛。
- $\mathbb P^1\times\mathbb P^1$ 上：$\mathcal O(a,b)$ 丰沛 $\iff a,b>0$。$\mathcal O(1,1)$ 给出 **Segre 嵌入**，像是 $\mathbb P^3$ 中的二次曲面 $x_0x_3=x_1x_2$。

## 曲面上的相交数

设 $X$ 是光滑射影曲面。

**定理.** 存在唯一的对称双线性型 $\operatorname{Div}X\times\operatorname{Div}X\to\Z$，$(C,D)\mapsto C\cdot D$，满足：

1. $C\cdot D$ 只依赖于 $C$、$D$ 的线性等价类；
2. 若 $C$、$D$ 是横截相交的光滑曲线，则 $C\cdot D=\#(C\cap D)$。

对没有公共分支的曲线，$C\cdot D=\sum_{P\in C\cap D}\dim_k\mathcal O_{X,P}/(f,g)$（$f,g$ 是局部方程）。若 $C$ 光滑，$C\cdot D=\deg\big(\mathcal O(D)|_C\big)$；特别地**自交数** $C^2=C\cdot C$ 是法丛 $\mathcal O(C)|_C$ 的次数，可以是负数。一般的定义可以用 $C\cdot D=\chi(\mathcal O)-\chi(\mathcal O(-C))-\chi(\mathcal O(-D))+\chi(\mathcal O(-C-D))$。

- **$\mathbb P^2$**：$H^2=1$，所以 $d$ 次与 $e$ 次曲线的相交数是 $de$（**Bézout 定理**）。
- **$\mathbb P^1\times\mathbb P^1$**：设 $f_1=\{\text{点}\}\times\mathbb P^1$，$f_2=\mathbb P^1\times\{\text{点}\}$，则 $f_1^2=f_2^2=0$，$f_1\cdot f_2=1$。型为 $(a,b)$（即 $\sim af_1+bf_2$）的除子满足 $(a,b)\cdot(a',b')=ab'+a'b$。
- **胀开**：设 $\pi\colon\widetilde X\to X$ 是在点 $p$ 处的胀开，$E$ 是例外曲线。则 $\operatorname{Pic}\widetilde X=\pi^*\operatorname{Pic}X\oplus\Z E$，且

$$\pi^*C\cdot\pi^*D=C\cdot D,\qquad\pi^*C\cdot E=0,\qquad E^2=-1.$$

若曲线 $C$ 在 $p$ 处的重数为 $m$，它的严格变换是 $\widetilde C=\pi^*C-mE$，于是 $\widetilde C^2=C^2-m^2$。典范除子满足 $K_{\widetilde X}=\pi^*K_X+E$。

## 伴随公式与曲面的 Riemann–Roch

**伴随公式.** 设 $C$ 是光滑射影曲面 $X$ 上的光滑曲线，$K_X$ 是典范除子。则

$$2g(C)-2=C\cdot(C+K_X).$$

- $\mathbb P^2$：$K=-3H$，$2g-2=d(d-3)$，即 $g=\frac{(d-1)(d-2)}{2}$。
- $\mathbb P^1\times\mathbb P^1$：$K$ 的型为 $(-2,-2)$，型 $(a,b)$ 的光滑曲线亏格为 $g=(a-1)(b-1)$。

**Riemann–Roch（曲面）.** $\chi(\mathcal O(D))=\frac12D\cdot(D-K_X)+\chi(\mathcal O_X)$。

**Nakai–Moishezon 判别法.** 曲面上的除子 $D$ 丰沛，当且仅当 $D^2>0$ 且对每条不可约曲线 $C$ 有 $D\cdot C>0$。

# 例题

## 例 1：二次锥面的除子类群

设 $A=k[x,y,z]/(xy-z^2)$，$X=\operatorname{Spec}A$（它是正规的），$L=V(x,z)$ 是一条直母线。证明 $\operatorname{div}(x)=2L$，并说明 $\operatorname{Cl}(X)\cong\Z/2$。

### 解

**$L$ 是素除子.** $\mathfrak p=(x,z)$，$A/\mathfrak p=k[y]$ 是整环，$\dim=1=\dim X-1$。

**$\operatorname{div}(x)=2L$.** 在 $X$ 上 $x=0$ 推出 $z^2=xy=0$，所以 $x$ 的零点集就是 $L$，$\operatorname{div}(x)=v_L(x)\cdot L$。在局部环 $A_{\mathfrak p}$ 中，$y\notin\mathfrak p$ 是单位，$x=\frac{z^2}{y}$，所以 $\mathfrak pA_{\mathfrak p}=(z)$，$z$ 是一致化元，$v_L(z)=1$，

$$v_L(x)=2v_L(z)-v_L(y)=2.$$

所以 $\operatorname{div}(x)=2L$，$2[L]=0$。

**$[L]$ 生成 $\operatorname{Cl}(X)$.** 用切除列：$X\setminus L=D(x)=\operatorname{Spec}A_x$。在 $A_x$ 中 $y=\frac{z^2}{x}$，所以 $A_x=k[x,x^{-1},z]$ 是唯一分解整环，$\operatorname{Cl}(X\setminus L)=0$。由 $\Z\to\operatorname{Cl}(X)\to\operatorname{Cl}(X\setminus L)\to0$，$\operatorname{Cl}(X)$ 由 $[L]$ 生成。

**$[L]\ne0$.** 若 $L=\operatorname{div}(f)$，在正规整环中这意味着 $\mathfrak p=(f)$ 是主理想。但令 $\mathfrak m=(x,y,z)$，$x$ 与 $z$ 在 $\mathfrak p/\mathfrak m\mathfrak p$ 中线性无关（$A$ 是分次环，$\mathfrak m\mathfrak p$ 中没有一次元素），$\mathfrak p$ 至少需要两个生成元。矛盾。

所以 $\operatorname{Cl}(X)\cong\Z/2$，由 $[L]$ 生成。$L$ 是 Weil 除子而不是 Cartier 除子（在顶点处不能由一个方程定义），$2L$ 才是 Cartier 除子。

## 例 2：二次曲面上的曲线

在 $X=\mathbb P^1\times\mathbb P^1$ 上，设 $C$ 是型为 $(2,3)$ 的光滑曲线，$H$ 是型为 $(1,1)$ 的曲线（Segre 嵌入下的平面截口）。求 $C^2$、$C\cdot H$ 与 $C$ 的亏格；并解释为什么扭三次曲线是型 $(1,2)$ 的曲线。

### 解

用 $(a,b)\cdot(a',b')=ab'+a'b$。

- $C^2=(2,3)\cdot(2,3)=2\cdot3+2\cdot3=12$。
- $C\cdot H=(2,3)\cdot(1,1)=2+3=5$：在 Segre 嵌入 $X\subset\mathbb P^3$ 下，$C$ 是一条 $5$ 次空间曲线。
- 伴随公式，$K_X$ 的型为 $(-2,-2)$：

$$2g-2=C\cdot(C+K_X)=(2,3)\cdot(0,1)=2\cdot1+0\cdot3=2,$$

所以 $g=2$，与 $(a-1)(b-1)=1\cdot2$ 一致。

**扭三次曲线.** 型 $(1,2)$ 的光滑曲线：次数 $(1,2)\cdot(1,1)=3$，亏格 $(1-1)(2-1)=0$。它是二次曲面上的三次有理曲线，就是扭三次曲线。它的自交数是 $(1,2)^2=4$。与一族直母线 $f_1$ 交 $(1,2)\cdot(1,0)=2$ 个点，与另一族 $f_2$ 交 $(1,2)\cdot(0,1)=1$ 个点。

## 例 3：胀开结点三次曲线

设 $C\subset\mathbb P^2$ 是结点三次曲线，$\pi\colon\widetilde X\to\mathbb P^2$ 是在结点 $p$ 处的胀开，$E$ 是例外曲线，$\widetilde C$ 是 $C$ 的严格变换。求 $\widetilde C^2$、$\widetilde C\cdot E$，并用伴随公式求 $\widetilde C$ 的亏格。

### 解

记 $h=\pi^*H$。$h^2=1$，$h\cdot E=0$，$E^2=-1$。结点是二重点，$m=2$：

$$\widetilde C=\pi^*C-2E=3h-2E.$$

**自交数.** $\widetilde C^2=9h^2-12\,h\cdot E+4E^2=9-0-4=5$。

**与 $E$ 的相交.** $\widetilde C\cdot E=3\,h\cdot E-2E^2=0+2=2$。严格变换与例外曲线交于两点，正是结点处的两个切线方向。

**亏格.** $K_{\widetilde X}=\pi^*K_{\mathbb P^2}+E=-3h+E$。

$$\widetilde C\cdot K_{\widetilde X}=(3h-2E)\cdot(-3h+E)=-9h^2+3\,h\cdot E+6\,E\cdot h-2E^2=-9+2=-7.$$

$\widetilde C$ 是光滑的（结点被消解了），伴随公式给出 $2g-2=\widetilde C^2+\widetilde C\cdot K_{\widetilde X}=5-7=-2$，$g=0$。所以 $\widetilde C\cong\mathbb P^1$：结点三次曲线是有理曲线，与公式 $\frac{(3-1)(3-2)}{2}-1=0$ 一致。

# 易错点

- 认为 Weil 除子总是 Cartier 除子。只在局部分解（如光滑）的簇上成立；二次锥面的直母线是标准反例。
- 把“有效”与“丰沛”混淆。$\mathbb P^1\times\mathbb P^1$ 上的 $f_1$ 是有效除子，$\mathcal O(1,0)$ 有截面、无基点，但 $f_1^2=0$，它不丰沛——它给出的映射是到 $\mathbb P^1$ 的投影而非嵌入。
- 以为自交数总是非负。胀开的例外曲线 $E^2=-1$；自交数是“把曲线挪动一下再相交”，挪不动的曲线自交数可以为负。
- 用严格变换时忘了减去 $mE$。$\pi^*C=\widetilde C+mE$，计算相交数时 $\pi^*C$ 与 $\widetilde C$ 不可混用。
- 对有公共分支的曲线逐点数交点。此时 $C\cdot D$ 仍有定义，但必须先用线性等价把一条曲线换开，或用相交型的双线性来算。

# 题库

## [fill] 难度1
$\mathbb P^2$ 中一条三次曲线与一条四次曲线没有公共分支，它们的相交数（交点个数，计重数）是 ____。

= 12

### 解析
Bézout 定理：三次曲线 $\sim3H$，四次曲线 $\sim4H$，$3H\cdot4H=12H^2=12$。

## [fill] 难度2
在 $\mathbb P^1\times\mathbb P^1$ 上，设除子 $D$ 的型为 $(3,5)$。自交数 $D^2=$ ____。

= 30

### 解析
$(a,b)\cdot(a',b')=ab'+a'b$，所以 $D^2=3\cdot5+3\cdot5=30$，即 $2ab$。答 $15$ 是漏了因子 $2$；答 $34$ 是按 $a^2+b^2$ 算的，但 $f_1^2=f_2^2=0$，平方项不贡献。

## [choice] 难度3
$\mathbb P^1\times\mathbb P^1$ 上型为 $(3,4)$ 的光滑曲线的亏格是

- (x) $6$
- ( ) $12$
- ( ) $15$
- ( ) $5$

### 解析
伴随公式：$2g-2=(3,4)\cdot(3-2,4-2)=(3,4)\cdot(1,2)=3\cdot2+1\cdot4=10$，$g=6$，即 $(a-1)(b-1)=2\cdot3$。选 $15$ 是把它当成平面 $7$ 次曲线套用 $\frac{6\cdot5}{2}$；选 $12$ 是算成了 $ab$。

## [tf] 难度3
在任意正规簇上，每个 Weil 除子都是 Cartier 除子。

= 错

### 解析
反例是二次锥面 $xy=z^2$：直母线 $L=V(x,z)$ 是 Weil 除子，但理想 $(x,z)$ 在顶点的局部环中不是主理想，$L$ 不是 Cartier 除子（$2L=\operatorname{div}(x)$ 才是）。结论成立的充分条件是局部分解，例如光滑。

## [multi] 难度3
下列说法正确的有

- (x) $\mathbb P^n$ 上的 $\mathcal O(1)$ 是非常丰沛的
- ( ) $\mathbb P^1\times\mathbb P^1$ 上的 $\mathcal O(1,0)$ 是丰沛的
- (x) 光滑射影曲线上的除子丰沛，当且仅当它的次数为正
- (x) 光滑射影曲面在一点处胀开，例外曲线 $E$ 满足 $E^2=-1$

### 解析
$\mathcal O(1)$ 由恒等嵌入给出，非常丰沛。$\mathcal O(1,0)$ 的自交数 $(1,0)^2=0$，由 Nakai–Moishezon 判别法不丰沛；它的截面给出投影 $\mathbb P^1\times\mathbb P^1\to\mathbb P^1$，$(p,q)\mapsto p$，把整条纤维压成点。曲线上次数为正的除子乘以足够大的倍数后次数 $\ge2g+1$，非常丰沛；次数 $\le0$ 的除子的倍数没有足够的截面。$E^2=-1$ 是胀开的基本性质。

## [fill] 难度4
设 $C\subset\mathbb P^2$ 是光滑二次曲线，$p\in C$。把 $\mathbb P^2$ 在 $p$ 处胀开，$\widetilde C$ 是 $C$ 的严格变换。自交数 $\widetilde C^2=$ ____。

= 3

### 解析
$C^2=2H\cdot2H=4$。$C$ 在 $p$ 处光滑，重数 $m=1$，$\widetilde C=\pi^*C-E$。于是 $\widetilde C^2=(\pi^*C)^2-2\,\pi^*C\cdot E+E^2=4-0-1=3$。一般地 $\widetilde C^2=C^2-m^2$。答 $4$ 是误以为严格变换的自交数不变；答 $5$ 是把 $E^2$ 的符号弄反了。

## [choice] 难度4
设 $C\subset\mathbb P^2$ 是光滑二次曲线。$\operatorname{Cl}(\mathbb P^2\setminus C)$ 同构于

- (x) $\Z/2$
- ( ) $0$
- ( ) $\Z$
- ( ) $\Z/4$

### 解析
切除列 $\Z\to\operatorname{Cl}(\mathbb P^2)\to\operatorname{Cl}(\mathbb P^2\setminus C)\to0$，其中 $\operatorname{Cl}(\mathbb P^2)=\Z H$，$1\mapsto[C]=2H$。所以商是 $\Z/2$。一般地去掉 $d$ 次不可约曲线得到 $\Z/d$；去掉直线（$d=1$）得到 $\operatorname{Cl}(\mathbb A^2)=0$。

## [open] 难度4
设 $X$ 是光滑射影曲面，$\pi\colon\widetilde X\to X$ 是在点 $p$ 处的胀开，$E$ 是例外曲线。承认以下事实：对 $X$ 上的任意除子 $D$ 有 $\pi^*D\cdot E=0$ 和 $(\pi^*D)^2=D^2$；$X$ 上存在一条过 $p$ 且在 $p$ 处光滑的曲线 $C$。证明 $E^2=-1$，并推出 $\widetilde C^2=C^2-1$。

### 解析
**局部计算.** 取 $p$ 处的局部坐标 $x,y$（$\mathfrak m_p$ 的一组生成元），使 $C$ 在 $p$ 附近的局部方程是 $y=0$（$C$ 在 $p$ 处光滑，其局部方程 $f\in\mathfrak m_p\setminus\mathfrak m_p^2$，可取作坐标之一）。在胀开的坐标卡 $(x,v)$，$y=xv$ 中，$\pi^*C$ 的方程是

$$xv=0.$$

$x=0$ 是例外曲线 $E$，$v=0$ 是严格变换 $\widetilde C$，两者各出现一次；在另一张卡 $(u,y)$，$x=uy$ 中，$\pi^*C$ 的方程是 $y=0$，只有 $E$。所以

$$\pi^*C=\widetilde C+E,$$

并且 $\widetilde C$ 与 $E$ 只交于一点（$x=v=0$），在该点两条曲线分别是坐标轴 $v=0$ 与 $x=0$，横截相交。因此 $\widetilde C\cdot E=1$。

**求 $E^2$.** 由已知 $\pi^*C\cdot E=0$：

$$0=(\widetilde C+E)\cdot E=\widetilde C\cdot E+E^2=1+E^2,$$

所以 $E^2=-1$。

**求 $\widetilde C^2$.** $\widetilde C=\pi^*C-E$，利用 $(\pi^*C)^2=C^2$ 与 $\pi^*C\cdot E=0$：

$$\widetilde C^2=(\pi^*C)^2-2\,\pi^*C\cdot E+E^2=C^2-0-1=C^2-1.$$

直观上，过 $p$ 的曲线 $C$ 与它在 $X$ 中“挪动”后的曲线相交 $C^2$ 次；胀开以后，过 $p$ 的不同方向被分开，少掉了 $p$ 处的那一个交点。
