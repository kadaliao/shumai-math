---
id: u-top-spaces
summary: 只保留“哪些集合是开集”这一信息来定义连续；拓扑、基、闭包与内部、同胚、子空间是这门语言的基本词汇。
---

# 直觉

度量空间里有一个值得回味的事实：映射连续，当且仅当开集的原像是开集。这句话里没有出现距离。也就是说，连续性只关心“哪些集合算开集”，距离只是用来指定开集的一种手段。

那么不妨把手段扔掉，直接把“开集族”当作基本数据，这就是**拓扑**。这样做至少有三个好处：

- **抓住本质。** 把橡皮膜拉伸、弯曲（不撕裂、不粘合）时，距离全变了，但“谁挨着谁”没变。咖啡杯和甜甜圈在这个意义下是同一个东西，区别它们的距离信息对很多问题而言是噪音。
- **容纳更多的收敛。** 分析中一些重要的收敛方式（例如 $[0,1]$ 上全体函数的逐点收敛）不能由任何度量给出，却可以由拓扑给出。
- **便于造新空间。** 把线段两端粘起来得到圆周，把正方形对边粘起来得到环面。粘合出来的空间往往没有现成的距离，但开集很容易描述。

代价是失去一些熟悉的直觉：在一般拓扑空间里，点列的极限可以不唯一，单点集可以不是闭集。学习点集拓扑的一大任务，就是弄清哪些结论只靠开集公理就成立，哪些需要额外条件。

# 讲解

## 拓扑的定义

设 $X$ 是集合。$X$ 的子集族 $\mathcal T$ 称为 $X$ 上的一个**拓扑**，如果

1. $\varnothing\in\mathcal T$，$X\in\mathcal T$；
2. $\mathcal T$ 中任意多个成员的并属于 $\mathcal T$；
3. $\mathcal T$ 中有限个成员的交属于 $\mathcal T$。

$(X,\mathcal T)$ 称为**拓扑空间**，$\mathcal T$ 的成员称为**开集**，开集的补集称为**闭集**。含点 $x$ 的开集称为 $x$ 的一个（开）**邻域**。

| 名称 | 开集 | 备注 |
| --- | --- | --- |
| 平凡拓扑 | 只有 $\varnothing$ 和 $X$ | 最粗的拓扑 |
| 离散拓扑 | $X$ 的所有子集 | 最细的拓扑 |
| 度量拓扑 | 度量空间意义下的开集 | 能由某个度量给出的拓扑称为**可度量化**的 |
| 余有限拓扑 | $\varnothing$ 以及补集为有限集的集合 | $X$ 无限时不可度量化 |
| Sierpiński 空间 | $X=\{0,1\}$，开集为 $\varnothing,\{1\},X$ | 最小的“不对称”空间 |

若 $\mathcal T_1\subseteq\mathcal T_2$，称 $\mathcal T_2$ 比 $\mathcal T_1$ **细**（开集更多），$\mathcal T_1$ 比 $\mathcal T_2$ **粗**。

## 基

逐个列出所有开集通常不现实。$\R$ 的通常拓扑是由开区间“生成”的：开集就是开区间的并。这种生成元族称为基。

> **定义** 拓扑 $\mathcal T$ 的子族 $\mathcal B$ 称为 $\mathcal T$ 的一个**基**，如果每个开集都是 $\mathcal B$ 中若干成员的并。等价地：对每个开集 $U$ 和 $x\in U$，存在 $B\in\mathcal B$ 使 $x\in B\subseteq U$。

反过来，给定 $X$ 的一族子集 $\mathcal B$，它能成为某个拓扑的基，当且仅当

- (B1) $\mathcal B$ 的成员盖住 $X$；
- (B2) 若 $x\in B_1\cap B_2$（$B_1,B_2\in\mathcal B$），则存在 $B_3\in\mathcal B$ 使 $x\in B_3\subseteq B_1\cap B_2$。

此时“$\mathcal B$ 中成员的并”全体构成一个拓扑，称为由 $\mathcal B$ **生成**的拓扑。

**例（Sorgenfrey 直线）** 在 $\R$ 上取 $\mathcal B=\{[a,b):a<b\}$。它满足 (B1)(B2)，生成的拓扑称为**下限拓扑**，记这个空间为 $\R_\ell$。因为 $(a,b)=\bigcup_{n}\left[a+\frac1n,b\right)$，通常的开集在 $\R_\ell$ 中都是开集；而 $[0,1)$ 在 $\R_\ell$ 中开、在通常拓扑下不开。所以下限拓扑严格细于通常拓扑。$\R_\ell$ 是点集拓扑中最常用的反例来源之一。

## 闭集、闭包、内部与边界

闭集族满足对偶的性质：$\varnothing$、$X$ 是闭集；任意多个闭集的交、有限个闭集的并是闭集。

设 $A\subseteq X$。

- **闭包** $\overline A$：包含 $A$ 的所有闭集的交，即包含 $A$ 的最小闭集。
- **内部** $A^\circ$：含于 $A$ 的所有开集的并，即含于 $A$ 的最大开集。
- **边界** $\partial A=\overline A\setminus A^\circ$。
- 若 $\overline A=X$，称 $A$ 在 $X$ 中**稠密**。

> **命题** $x\in\overline A$ 当且仅当 $x$ 的每个邻域都与 $A$ 相交。

**证明** 若 $x$ 有邻域 $U$ 与 $A$ 不交，则 $X\setminus U$ 是包含 $A$ 的闭集而不含 $x$，故 $x\notin\overline A$。反之若 $x\notin\overline A$，则 $U=X\setminus\overline A$ 是 $x$ 的邻域且与 $A$ 不交。

验证时只需检查基中的邻域。闭包与内部通过补集互相转化：$X\setminus\overline A=(X\setminus A)^\circ$。常用运算律：

$$\overline{A\cup B}=\overline A\cup\overline B,\qquad\overline{A\cap B}\subseteq\overline A\cap\overline B,\qquad(A\cap B)^\circ=A^\circ\cap B^\circ.$$

中间的包含可以是真包含：在 $\R$ 中取 $A=(0,1)$，$B=(1,2)$，则 $\overline{A\cap B}=\varnothing$ 而 $\overline A\cap\overline B=\{1\}$。

## 连续映射与同胚

> **定义** 设 $X,Y$ 是拓扑空间。映射 $f:X\to Y$ **连续**，是指 $Y$ 中每个开集 $V$ 的原像 $f^{-1}(V)$ 是 $X$ 中的开集。

等价的说法：闭集的原像是闭集；对每个 $A\subseteq X$ 有 $f(\overline A)\subseteq\overline{f(A)}$；只对 $Y$ 的某个基中的成员验证原像是开集。连续映射的复合连续。

连续性同时依赖两边的拓扑：定义域的拓扑越细、值域的拓扑越粗，越容易连续。从离散空间出发的映射、到平凡空间去的映射都连续。恒等映射 $(X,\mathcal T_1)\to(X,\mathcal T_2)$ 连续当且仅当 $\mathcal T_2\subseteq\mathcal T_1$。

> **定义** 若 $f:X\to Y$ 是双射，且 $f$ 与 $f^{-1}$ 都连续，称 $f$ 是**同胚**，$X$ 与 $Y$ **同胚**，记 $X\cong Y$。

同胚是拓扑学中的“相等”：它在两个空间的开集之间建立一一对应。在同胚下保持的性质称为**拓扑性质**（如后面要学的连通性、紧致性），有界性、完备性则不是。例子：

- $f(x)=\dfrac{x}{1-|x|}$ 是 $(-1,1)\to\R$ 的同胚，逆为 $y\mapsto\dfrac{y}{1+|y|}$；
- 任意两个开区间同胚；圆周去掉一点与 $\R$ 同胚（球极投影）。

连续双射未必是同胚，见例 3。把开集映为开集的映射称为**开映射**；连续双射是同胚当且仅当它是开映射。

## 子空间拓扑

设 $Y\subseteq X$。$\mathcal T_Y=\{U\cap Y:U\in\mathcal T\}$ 是 $Y$ 上的拓扑，称为**子空间拓扑**。$Y$ 中的闭集恰是 $F\cap Y$（$F$ 是 $X$ 的闭集）。

“开”是相对的：$[0,1)$ 在 $\R$ 中不开，但在子空间 $[0,2]$ 中是开集，因为 $[0,1)=(-1,1)\cap[0,2]$。只有当 $Y$ 本身是 $X$ 的开集时，“在 $Y$ 中开”才等价于“在 $X$ 中开”。

连续映射限制在子空间上仍连续；含入映射 $Y\hookrightarrow X$ 连续，并且子空间拓扑是使它连续的最粗的拓扑。

## 点列的收敛与 Hausdorff 性

在拓扑空间中，$x_n\to x$ 是指 $x$ 的每个邻域都包含点列中除有限项外的所有项。没有距离以后，极限可以不唯一：在平凡拓扑下，任何点列收敛于任何点。

> **定义** 若任意两个不同的点 $x\ne y$ 都有不相交的邻域 $U\ni x$、$V\ni y$，称 $X$ 是 **Hausdorff 空间**（$T_2$ 空间）。

度量空间是 Hausdorff 空间（取半径为 $\frac12d(x,y)$ 的两个球）。Hausdorff 空间中点列的极限唯一，单点集是闭集。绝大多数分析和几何中的空间都是 Hausdorff 的，但商空间、代数几何中的 Zariski 拓扑提供了不满足它的自然例子。

# 例题

## 例 1：余有限拓扑

在 $\R$ 上取余有限拓扑 $\mathcal T=\{\varnothing\}\cup\{U:\R\setminus U\text{ 是有限集}\}$。(1) 验证它是拓扑；(2) 求 $\Z$ 与 $\{1,2,3\}$ 的闭包；(3) 说明点列 $x_n=n$ 收敛于每一个实数。

### 解

**(1)** $\varnothing\in\mathcal T$；$\R$ 的补集是空集（有限），故 $\R\in\mathcal T$。一族非空开集 $U_i$ 的并的补集是 $\bigcap_i(\R\setminus U_i)$，含于某一个有限集，仍有限。有限个非空开集的交的补集是有限个有限集的并，仍有限（若其中有空集，交为空集）。三条公理成立。

**(2)** 闭集是开集的补集，所以闭集恰好是：有限集，以及 $\R$ 本身。$\Z$ 是无限集，包含它的闭集只有 $\R$，故 $\overline{\Z}=\R$：$\Z$ 在这个拓扑下稠密。$\{1,2,3\}$ 是有限集，本身就是闭集，闭包是它自己。

**(3)** 任取 $a\in\R$ 及其邻域 $U$。$\R\setminus U$ 是有限集，所以只有有限个 $n$ 使 $x_n=n\notin U$。按定义 $x_n\to a$。由于 $a$ 任意，这个点列收敛于每一个实数。特别地，余有限拓扑不是 Hausdorff 的，因而不可度量化。

## 例 2：Sorgenfrey 直线上的开与闭

在 $\R_\ell$（基为全体 $[a,b)$）中：(1) 证明 $[0,1)$ 既开又闭；(2) 求 $(0,1)$ 的闭包。

### 解

**(1)** $[0,1)$ 是基中的成员，当然是开集。它的补集

$$(-\infty,0)\cup[1,+\infty)=\bigcup_{n\ge1}[-n,0)\ \cup\ \bigcup_{n\ge2}[1,n)$$

是基中成员的并，也是开集。所以 $[0,1)$ 既开又闭。同理每个 $[a,b)$ 都既开又闭。

**(2)** 用“每个邻域都与 $A$ 相交”来判断，且只需检查形如 $[x,x+\varepsilon)$ 的基本邻域。

- $x=0$：$[0,\varepsilon)$ 与 $(0,1)$ 相交，故 $0\in\overline{(0,1)}$；
- $x=1$：$[1,1+\varepsilon)$ 与 $(0,1)$ 不交，故 $1\notin\overline{(0,1)}$；
- $x<0$ 或 $x>1$：取足够小的 $\varepsilon$，$[x,x+\varepsilon)$ 与 $(0,1)$ 不交。

所以在 $\R_\ell$ 中 $\overline{(0,1)}=[0,1)$，而在通常拓扑下是 $[0,1]$。拓扑变细，闭集变多，闭包变小。左右不对称来自基本邻域 $[x,x+\varepsilon)$ 只向右伸展：从右边可以逼近一个点，从左边不行。

## 例 3：连续双射不一定是同胚

设 $S^1=\{(x,y)\in\R^2:x^2+y^2=1\}$（子空间拓扑），$f:[0,2\pi)\to S^1$，$f(t)=(\cos t,\sin t)$。证明 $f$ 是连续双射，但不是同胚。

### 解

**连续双射。** $\cos$、$\sin$ 连续，故 $f$ 连续；圆周上每个点恰有唯一的辐角 $t\in[0,2\pi)$，故 $f$ 是双射。

**不是同胚。** 只需找一个开集，它的像不是开集。$U=[0,\pi)$ 是 $[0,2\pi)$ 的开集（$U=(-1,\pi)\cap[0,2\pi)$）。$f(U)$ 是从 $(1,0)$ 出发的上半圆弧（含起点 $(1,0)$，不含 $(-1,0)$）。点 $(1,0)\in f(U)$，但它的任何邻域都含有下半圆周上的点 $(\cos s,\sin s)$（$s$ 略小于 $2\pi$），这些点不在 $f(U)$ 中。所以 $f(U)$ 不是 $S^1$ 的开集，$f^{-1}$ 不连续。

直观上，$f$ 把线段的两头接了起来，$f^{-1}$ 要在 $(1,0)$ 处把圆周“剪开”，而剪开不是连续操作。后面会看到 $[0,2\pi)$ 与 $S^1$ 根本不同胚（前者不紧，后者紧）。

# 易错点

- 认为“开”是集合自身的属性。开不开取决于放在哪个空间、用哪个拓扑：$[0,1)$ 在 $\R$ 中不开，在 $[0,2]$ 中开，在 $\R_\ell$ 中既开又闭。
- 把拓扑公理记成“任意交封闭”。开集只对**有限**交封闭，对任意并封闭；闭集正好相反。
- 认为连续双射就是同胚。必须另外验证逆映射连续（或 $f$ 是开映射）。离散拓扑到通常拓扑的恒等映射 $\R\to\R$ 也是连续双射而非同胚。
- 以为 $\overline{A\cap B}=\overline A\cap\overline B$。闭包与并可交换，与交只有包含关系；内部则与交可交换，与并只有包含关系。
- 把度量空间里“极限唯一”“闭包就是点列极限的全体”当作一般事实。前者需要 Hausdorff 性，后者在一般拓扑空间里也可能失败。

# 题库

## [choice] 难度1
设 $X=\{a,b,c\}$。下列子集族中，是 $X$ 上的拓扑的是

- ( ) $\{\varnothing,\ X,\ \{a\},\ \{b\}\}$
- (x) $\{\varnothing,\ X,\ \{a\},\ \{a,b\}\}$
- ( ) $\{\varnothing,\ \{a\},\ \{b\},\ \{a,b\}\}$
- ( ) $\{\varnothing,\ X,\ \{a,b\},\ \{b,c\}\}$

### 解析
逐条检查公理。$\{\varnothing,X,\{a\},\{b\}\}$ 缺 $\{a\}\cup\{b\}=\{a,b\}$，对并不封闭；$\{\varnothing,\{a\},\{b\},\{a,b\}\}$ 不含 $X$；$\{\varnothing,X,\{a,b\},\{b,c\}\}$ 缺 $\{a,b\}\cap\{b,c\}=\{b\}$，对交不封闭。$\{\varnothing,X,\{a\},\{a,b\}\}$ 是一串套着的集合 $\varnothing\subset\{a\}\subset\{a,b\}\subset X$，任意并、交都还在族里，是拓扑。

## [fill] 难度2
两个元素的集合 $X=\{a,b\}$ 上一共有 ____ 个不同的拓扑。

= 4

### 解析
拓扑必须含 $\varnothing$ 和 $X$，剩下的子集 $\{a\}$、$\{b\}$ 可以各自选或不选，四种情况都满足公理：$\{\varnothing,X\}$（平凡拓扑）、$\{\varnothing,\{a\},X\}$、$\{\varnothing,\{b\},X\}$（这两个是 Sierpiński 型）、$\{\varnothing,\{a\},\{b\},X\}$（离散拓扑）。共 $4$ 个。

## [tf] 难度2
设 $Y$ 是拓扑空间 $X$ 的子空间。若 $A$ 是 $Y$ 中的开集，则 $A$ 也是 $X$ 中的开集。

= 错

### 解析
$Y$ 中的开集是 $U\cap Y$（$U$ 在 $X$ 中开），它在 $X$ 中未必开。例如 $X=\R$，$Y=[0,2]$，$A=[0,1)=(-1,1)\cap Y$ 在 $Y$ 中开，在 $\R$ 中不开。当 $Y$ 本身是 $X$ 的开集时命题才成立。

## [choice] 难度2
在 Sorgenfrey 直线 $\R_\ell$（以全体 $[a,b)$ 为基）中，闭区间 $[0,1]$ 的内部是

- ( ) $(0,1)$
- (x) $[0,1)$
- ( ) $(0,1]$
- ( ) $[0,1]$

### 解析
点 $x$ 是内点当且仅当存在 $\varepsilon>0$ 使 $[x,x+\varepsilon)\subseteq[0,1]$。对 $0\le x<1$ 取 $\varepsilon=1-x$ 即可，所以 $0$ 也是内点；对 $x=1$，任何 $[1,1+\varepsilon)$ 都伸出了 $[0,1]$，所以 $1$ 不是内点。内部为 $[0,1)$。选 $(0,1)$ 是沿用了通常拓扑的结论。

## [multi] 难度3
在 $\R$ 上取余有限拓扑（开集是 $\varnothing$ 以及补集有限的集合）。下列说法正确的有

- (x) 任意两个非空开集都相交
- (x) $[0,1]$ 的内部是空集
- ( ) $(0,1)$ 是开集
- (x) 每个单点集都是闭集

### 解析
两个非空开集的补集都有限，补集的并仍有限，不可能是整个 $\R$，所以两个开集必相交。非空开集的补集有限，因而非空开集不可能含于 $[0,1]$（$[0,1]$ 的补集无限），$[0,1]$ 的内部为空。$(0,1)$ 的补集无限，不是开集。单点集的补集是“补集有限”的集合，是开集，所以单点集是闭集。

## [tf] 难度3
设 $\mathcal T_1$、$\mathcal T_2$ 是集合 $X$ 上的两个拓扑。恒等映射 $\mathrm{id}:(X,\mathcal T_1)\to(X,\mathcal T_2)$ 连续，当且仅当 $\mathcal T_2\subseteq\mathcal T_1$。

= 对

### 解析
$\mathrm{id}$ 连续是指对每个 $V\in\mathcal T_2$，原像 $\mathrm{id}^{-1}(V)=V$ 属于 $\mathcal T_1$，这正是 $\mathcal T_2\subseteq\mathcal T_1$。所以定义域的拓扑越细越容易连续。例如恒等映射 $\R_\ell\to\R$ 连续，反方向不连续。

## [choice] 难度3
设 $A,B$ 是拓扑空间 $X$ 的任意两个子集。下列等式中总是成立的是

- (x) $\overline{A\cup B}=\overline A\cup\overline B$
- ( ) $\overline{A\cap B}=\overline A\cap\overline B$
- ( ) $(A\cup B)^\circ=A^\circ\cup B^\circ$
- ( ) $\overline{A^\circ}=\overline A$

### 解析
$\overline A\cup\overline B$ 是包含 $A\cup B$ 的闭集，故 $\overline{A\cup B}\subseteq\overline A\cup\overline B$；又 $\overline A,\overline B\subseteq\overline{A\cup B}$，得反向包含。其余三个在 $\R$ 中都有反例：$A=(0,1)$、$B=(1,2)$ 时 $\overline{A\cap B}=\varnothing$ 而 $\overline A\cap\overline B=\{1\}$；$A=[0,1]$、$B=[1,2]$ 时 $(A\cup B)^\circ=(0,2)$ 而 $A^\circ\cup B^\circ$ 不含 $1$；$A=\{0\}$ 时 $\overline{A^\circ}=\varnothing$ 而 $\overline A=\{0\}$。

## [choice] 难度4
在 Sorgenfrey 直线 $\R_\ell$ 中考虑点列 $x_n=-\dfrac1n$ 与 $y_n=\dfrac1n$。下列说法正确的是

- ( ) 两个点列都收敛于 $0$
- ( ) $(x_n)$ 收敛于 $0$，$(y_n)$ 不收敛
- (x) $(y_n)$ 收敛于 $0$，$(x_n)$ 不收敛
- ( ) 两个点列都不收敛

### 解析
$0$ 的基本邻域是 $[0,\varepsilon)$。$y_n=\frac1n$ 从某项起落在 $[0,\varepsilon)$ 中，故 $y_n\to0$。$x_n=-\frac1n$ 没有一项落在 $[0,1)$ 中，故 $x_n\not\to0$。$(x_n)$ 也不收敛于别的点：若 $a<0$，取邻域 $\left[a,\frac a2\right)$，当 $n$ 足够大时 $x_n>\frac a2$，落在邻域之外；若 $a>0$，邻域 $[a,a+1)$ 不含任何 $x_n$。在 $\R_\ell$ 中只能“从右边”逼近一个点。

## [open] 难度4
设 $X,Y$ 是拓扑空间，$f:X\to Y$ 是映射。证明：$f$ 连续当且仅当对 $X$ 的每个子集 $A$ 都有 $f(\overline A)\subseteq\overline{f(A)}$。

### 解析
先说明一个等价形式：$f$ 连续当且仅当 $Y$ 中每个闭集的原像是闭集。这是因为 $f^{-1}(Y\setminus V)=X\setminus f^{-1}(V)$，取补集即可在“开集的原像开”与“闭集的原像闭”之间转换。

**必要性。** 设 $f$ 连续，$A\subseteq X$。$\overline{f(A)}$ 是 $Y$ 的闭集，故 $f^{-1}\bigl(\overline{f(A)}\bigr)$ 是 $X$ 的闭集。又 $A\subseteq f^{-1}(f(A))\subseteq f^{-1}\bigl(\overline{f(A)}\bigr)$。$\overline A$ 是包含 $A$ 的最小闭集，所以 $\overline A\subseteq f^{-1}\bigl(\overline{f(A)}\bigr)$，即 $f(\overline A)\subseteq\overline{f(A)}$。

**充分性。** 设条件成立，$F$ 是 $Y$ 的任一闭集，令 $A=f^{-1}(F)$。则 $f(A)\subseteq F$，于是

$$f(\overline A)\subseteq\overline{f(A)}\subseteq\overline F=F,$$

即 $\overline A\subseteq f^{-1}(F)=A$。又总有 $A\subseteq\overline A$，所以 $A=\overline A$ 是闭集。闭集的原像是闭集，$f$ 连续。

**注** 这个刻画的直观含义是“连续映射不会把贴着 $A$ 的点扯离 $f(A)$”，它是 $\varepsilon$–$\delta$ 定义在没有距离时的翻版。
