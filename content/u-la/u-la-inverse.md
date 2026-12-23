---
id: u-la-inverse
summary: 方阵可逆当且仅当行列式非零；初等变换等于乘初等矩阵，由此得到用行变换求逆和解矩阵方程的方法。
---

# 直觉

解一元方程 $ax=b$ 时，只要 $a\ne0$，两边乘以 $a^{-1}$ 就得到 $x=a^{-1}b$。线性方程组写成 $Ax=b$ 以后，自然想照搬这个办法：找一个矩阵 $A^{-1}$，使 $A^{-1}A=I$，于是 $x=A^{-1}b$，而且换一个 $b$ 不必重新消元。

但矩阵没有“除法”，“$A\neq O$”也不是能求逆的正确条件。看 $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$：它不是零矩阵，却把非零向量 $\begin{pmatrix}2\\-1\end{pmatrix}$ 乘成了零向量。假如存在 $A^{-1}$，在 $A\begin{pmatrix}2\\-1\end{pmatrix}=0$ 两边左乘 $A^{-1}$ 就得到 $\begin{pmatrix}2\\-1\end{pmatrix}=0$，矛盾。一个矩阵一旦把某个非零向量“压”成零，这个信息就无法恢复，逆矩阵也就不存在。

所以要回答三个问题：什么样的方阵可逆？逆矩阵怎么算？它和高斯消元是什么关系？答案的线索是上一篇的行列式，以及这样一个观察：每做一次初等行变换，相当于在左边乘上一个很简单的矩阵。消元的全过程因此可以写成一串矩阵的乘积，这串乘积正是 $A^{-1}$。

# 讲解

## 定义与基本性质

设 $A$ 是 $n$ 阶方阵。如果存在 $n$ 阶方阵 $B$ 使

$$AB=BA=I,$$

就称 $A$ **可逆**（或非奇异），$B$ 是 $A$ 的**逆矩阵**，记作 $A^{-1}$。不可逆的方阵也叫奇异矩阵。

逆矩阵如果存在就是唯一的：若 $B$、$C$ 都满足定义，则 $B=BI=B(AC)=(BA)C=IC=C$。

设 $A$、$B$ 是同阶可逆矩阵，$k\neq0$，则下列矩阵都可逆，并且

| 矩阵 | 它的逆 |
| --- | --- |
| $A^{-1}$ | $A$ |
| $kA$ | $\dfrac1kA^{-1}$ |
| $AB$ | $B^{-1}A^{-1}$ |
| $A^{\mathrm T}$ | $(A^{-1})^{\mathrm T}$ |
| $A^m$（$m$ 为正整数） | $(A^{-1})^m$ |

验证的办法都一样：把声称的逆乘上去，看是不是 $I$。例如 $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$，另一侧同理。“穿袜子再穿鞋，脱的时候先脱鞋再脱袜子”，所以顺序要颠倒。

可逆矩阵可以从等式中“消去”：若 $A$ 可逆且 $AB=AC$，两边左乘 $A^{-1}$ 得 $B=C$。但和没有类似的规律：$A$、$B$ 可逆时 $A+B$ 不一定可逆，即使可逆，一般也有 $(A+B)^{-1}\ne A^{-1}+B^{-1}$。

## 伴随矩阵与可逆的条件

设 $A_{ij}$ 是 $\det A$ 中元素 $a_{ij}$ 的代数余子式。把它们**转置着**排成的矩阵叫 $A$ 的**伴随矩阵**：

$$A^*=\begin{pmatrix}A_{11}&A_{21}&\cdots&A_{n1}\\A_{12}&A_{22}&\cdots&A_{n2}\\\vdots&\vdots&&\vdots\\A_{1n}&A_{2n}&\cdots&A_{nn}\end{pmatrix},$$

即 $A^*$ 的第 $i$ 行第 $j$ 列是 $A_{ji}$。它满足基本恒等式

$$AA^*=A^*A=(\det A)\,I.$$

原因：$AA^*$ 的第 $i$ 行第 $k$ 列元素是 $a_{i1}A_{k1}+a_{i2}A_{k2}+\cdots+a_{in}A_{kn}$，由按行展开定理，$i=k$ 时它等于 $\det A$；由“串行得零”，$i\neq k$ 时它等于 $0$。另一个等式用按列展开。

**定理。** $n$ 阶方阵 $A$ 可逆的充分必要条件是 $\det A\neq0$。此时

$$A^{-1}=\frac{1}{\det A}A^*,\qquad\det(A^{-1})=\frac{1}{\det A}.$$

证明：若 $A$ 可逆，对 $AA^{-1}=I$ 取行列式，由乘法公式得 $\det A\cdot\det(A^{-1})=1$，所以 $\det A\ne0$。反之若 $\det A\neq0$，把基本恒等式两边除以 $\det A$，就看出 $\frac{1}{\det A}A^*$ 满足逆矩阵的定义。

二阶的情形值得背下来：当 $ad-bc\ne0$ 时，

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$

（主对角线对调，副对角线变号，再除以行列式）。

**推论。** 设 $A$、$B$ 都是 $n$ 阶方阵。若 $AB=I$，则 $A$ 可逆且 $B=A^{-1}$，于是 $BA=I$ 自动成立。因为 $\det A\cdot\det B=1$ 说明 $\det A\ne0$，$A$ 可逆，再在 $AB=I$ 两边左乘 $A^{-1}$ 即得 $B=A^{-1}$。所以验证方阵的逆只需验证一侧。

## 初等矩阵

对单位矩阵 $I$ 做**一次**初等变换得到的矩阵叫**初等矩阵**，共三类。以 $3$ 阶为例：

$$E(1,2)=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix},\qquad E(2(k))=\begin{pmatrix}1&0&0\\0&k&0\\0&0&1\end{pmatrix}\ (k\neq0),\qquad E(3,1(k))=\begin{pmatrix}1&0&0\\0&1&0\\k&0&1\end{pmatrix}.$$

一般地，$E(i,j)$ 是交换 $I$ 的第 $i$、$j$ 两行；$E(i(k))$ 是把 $I$ 的第 $i$ 行乘以 $k\ne0$；$E(i,j(k))$ 是把 $I$ 的第 $j$ 行的 $k$ 倍加到第 $i$ 行，它在第 $i$ 行第 $j$ 列的位置上是 $k$。

**定理（左行右列）。** 对矩阵 $A$ 做一次初等**行**变换，等于在 $A$ 的**左**边乘上相应的初等矩阵；做一次初等**列**变换，等于在 $A$ 的**右**边乘上相应的初等矩阵。

例如 $E(3,1(k))A$ 是把 $A$ 的第 1 行的 $k$ 倍加到第 3 行；而 $AE(3,1(k))$ 是把 $A$ 的第 3 列的 $k$ 倍加到第 1 列。用矩阵乘法的定义直接算一遍就能验证。

初等矩阵都可逆，逆矩阵是同一类的初等矩阵（对应“还原”的那个变换）：

$$E(i,j)^{-1}=E(i,j),\qquad E(i(k))^{-1}=E\big(i(\tfrac1k)\big),\qquad E(i,j(k))^{-1}=E(i,j(-k)).$$

它们的行列式分别是 $-1$、$k$、$1$。

## 可逆的等价刻画

**定理。** 对 $n$ 阶方阵 $A$，下列条件等价：

1. $A$ 可逆；
2. $\det A\neq0$；
3. 齐次方程组 $Ax=0$ 只有零解；
4. $A$ 可以经初等行变换化为单位矩阵 $I$（即 $A$ 的行最简形是 $I$）；
5. $A$ 可以写成若干个初等矩阵的乘积；
6. 对任意 $b$，方程组 $Ax=b$ 都有唯一解（就是 $x=A^{-1}b$）。

证明梗概。$1\Leftrightarrow2$ 已证。$1\Rightarrow3$：在 $Ax=0$ 两边左乘 $A^{-1}$ 得 $x=0$。$3\Rightarrow4$：只有零解说明没有自由未知量，$n$ 列都有主元；$n$ 阶的行最简形有 $n$ 个主元，只能是 $I$。$4\Rightarrow5$：行变换化到 $I$ 意味着存在初等矩阵使 $E_s\cdots E_2E_1A=I$，于是 $A=E_1^{-1}E_2^{-1}\cdots E_s^{-1}$，而初等矩阵的逆仍是初等矩阵。$5\Rightarrow1$：可逆矩阵的乘积可逆。$1\Rightarrow6$：$x=A^{-1}b$ 是解，并且任何解都满足 $x=A^{-1}Ax=A^{-1}b$。$6\Rightarrow3$：取 $b=0$。

## 用初等行变换求逆

如果一串行变换把 $A$ 化成了 $I$，即 $E_s\cdots E_1A=I$，那么 $E_s\cdots E_1=A^{-1}$，也就是

$$E_s\cdots E_1I=A^{-1}.$$

这句话的意思是：**把 $A$ 化成 $I$ 的同一串行变换，会把 $I$ 化成 $A^{-1}$**。于是把 $A$ 和 $I$ 并排写成 $n\times2n$ 矩阵，一起做行变换：

$$(A\mid I)\xrightarrow{\text{初等行变换}}(I\mid A^{-1}).$$

如果左半边在消元过程中出现了全零行，说明 $A$ 化不成 $I$，$A$ 不可逆。

同样的想法可以解矩阵方程。$A$ 可逆时，$AX=B$ 的解是 $X=A^{-1}B$，可以由 $(A\mid B)\to(I\mid A^{-1}B)$ 一步算出；$XA=B$ 的解是 $X=BA^{-1}$，要在**右边**乘 $A^{-1}$。

伴随矩阵公式适合二阶矩阵和理论推导；三阶以上的具体矩阵，用行变换求逆的计算量小得多。

## 补证：$\det(AB)=\det A\cdot\det B$

先看 $A$ 是初等矩阵 $E$ 的情形。$EB$ 是对 $B$ 做一次行变换，由行列式的性质，交换两行时 $\det(EB)=-\det B$，某行乘 $k$ 时 $\det(EB)=k\det B$，倍加时 $\det(EB)=\det B$。对照三类初等矩阵的行列式 $-1$、$k$、$1$，三种情形都是 $\det(EB)=\det E\cdot\det B$。

对一般的 $A$，用行变换把它化成行最简形 $R$，于是 $A=E_1E_2\cdots E_sR$，其中 $E_i$ 是初等矩阵。反复用上一段的结论：

$$\det A=\det E_1\cdots\det E_s\cdot\det R,\qquad\det(AB)=\det E_1\cdots\det E_s\cdot\det(RB).$$

$n$ 阶的行最简形只有两种可能。若 $R=I$，第二式就是 $\det(AB)=\det E_1\cdots\det E_s\cdot\det B=\det A\cdot\det B$。若 $R\neq I$，则 $R$ 的主元不足 $n$ 个，最后一行全为零，$RB$ 的最后一行也全为零，于是 $\det R=0$，$\det(RB)=0$，等式两边都是 $0$。

# 例题

## 例 1：用行变换求逆

求 $A=\begin{pmatrix}1&2&3\\2&5&7\\1&3&5\end{pmatrix}$ 的逆矩阵。

### 解

对 $(A\mid I)$ 做初等行变换。先向下消元：

$$\left(\begin{array}{ccc|ccc}1&2&3&1&0&0\\2&5&7&0&1&0\\1&3&5&0&0&1\end{array}\right)\xrightarrow[r_3-r_1]{r_2-2r_1}\left(\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&1&-2&1&0\\0&1&2&-1&0&1\end{array}\right)\xrightarrow{r_3-r_2}\left(\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&1&-2&1&0\\0&0&1&1&-1&1\end{array}\right)$$

左半边已是上三角形且对角线全非零，$A$ 可逆。再自下而上把主元上方消成零：

$$\xrightarrow[r_1-3r_3]{r_2-r_3}\left(\begin{array}{ccc|ccc}1&2&0&-2&3&-3\\0&1&0&-3&2&-1\\0&0&1&1&-1&1\end{array}\right)\xrightarrow{r_1-2r_2}\left(\begin{array}{ccc|ccc}1&0&0&4&-1&-1\\0&1&0&-3&2&-1\\0&0&1&1&-1&1\end{array}\right)$$

所以

$$A^{-1}=\begin{pmatrix}4&-1&-1\\-3&2&-1\\1&-1&1\end{pmatrix}.$$

检验 $AA^{-1}$ 的第一行：$(1\cdot4+2\cdot(-3)+3\cdot1,\ 1\cdot(-1)+2\cdot2+3\cdot(-1),\ 1\cdot(-1)+2\cdot(-1)+3\cdot1)=(1,0,0)$，正确。求逆之后乘回去验算一行或一列，是值得养成的习惯。

## 例 2：由矩阵等式求逆

设 $n$ 阶方阵 $A$ 满足 $A^2-A-2I=O$。证明 $A$ 与 $A+2I$ 都可逆，并用 $A$ 表示它们的逆。

### 解

思路是把等式改写成“某矩阵 $\times$ 某矩阵 $=$ 非零数 $\times I$”的形状，再用“方阵只需验证一侧”的推论。

**$A$ 的逆。** 由 $A^2-A=2I$ 得 $A(A-I)=2I$，即 $A\cdot\frac12(A-I)=I$。所以 $A$ 可逆，$A^{-1}=\frac12(A-I)$。

**$A+2I$ 的逆。** 希望凑出 $(A+2I)(A+cI)=dI$。展开左边：$A^2+(2+c)A+2cI$。为了用上已知条件 $A^2=A+2I$，取 $2+c=-1$，即 $c=-3$：

$$(A+2I)(A-3I)=A^2-A-6I=(A^2-A-2I)-4I=-4I.$$

所以 $(A+2I)\cdot\left(-\frac14\right)(A-3I)=I$，$A+2I$ 可逆，$(A+2I)^{-1}=\frac14(3I-A)$。

这里的凑法相当于多项式的带余除法：$x^2-x-2=(x+2)(x-3)+4$。因为 $A$ 的多项式之间可交换，所以可以像数的多项式一样做因式分解。

## 例 3：左乘还是右乘

设 $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$，$B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$。分别解矩阵方程 $AX=B$ 与 $YA=B$。

### 解

$\det A=2\times3-1\times5=1\neq0$，$A$ 可逆。由二阶公式，

$$A^{-1}=\frac11\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}.$$

对 $AX=B$，两边**左乘** $A^{-1}$：

$$X=A^{-1}B=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}0&2\\1&-2\end{pmatrix}.$$

对 $YA=B$，两边**右乘** $A^{-1}$：

$$Y=BA^{-1}=\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}-7&3\\-11&5\end{pmatrix}.$$

$X\neq Y$。写成“$\frac{B}{A}$”是没有意义的，因为看不出 $A^{-1}$ 乘在哪一边。检验 $AX$ 的第一行：$(2\cdot0+1\cdot1,\ 2\cdot2+1\cdot(-2))=(1,2)$，与 $B$ 的第一行一致。

# 易错点

- **逆的顺序和转置一样要颠倒。** $(AB)^{-1}=B^{-1}A^{-1}$，不是 $A^{-1}B^{-1}$。
- **对和求逆。** $(A+B)^{-1}\neq A^{-1}+B^{-1}$；$A$、$B$ 可逆也推不出 $A+B$ 可逆，例如 $I+(-I)=O$。
- **伴随矩阵忘了转置。** $A^*$ 的第 $i$ 行第 $j$ 列是 $A_{ji}$。二阶时就是“主对角线对调、副对角线变号”，不是把四个元素都变号，也不是主对角线变号。
- **求逆时行变换和列变换混用。** $(A\mid I)\to(I\mid A^{-1})$ 的依据是“同一串左乘”，全程只能做行变换。
- **不分左乘右乘。** $AX=B$ 的解是 $A^{-1}B$，$XA=B$ 的解是 $BA^{-1}$，两者一般不同。
- **把“非零”当成“可逆”。** 可逆的判据是 $\det A\neq0$。$\begin{pmatrix}1&2\\2&4\end{pmatrix}$ 每个元素都非零，照样不可逆。另外只有方阵才谈可逆。

# 题库

## [choice] 难度1
矩阵 $\begin{pmatrix}1&2\\3&4\end{pmatrix}$ 的逆矩阵是

- (x) $\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$
- ( ) $\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$
- ( ) $\begin{pmatrix}2&-1\\-\frac32&\frac12\end{pmatrix}$
- ( ) $\begin{pmatrix}1&\frac12\\\frac13&\frac14\end{pmatrix}$

### 解析
行列式为 $1\times4-2\times3=-2$。主对角线对调、副对角线变号得 $\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$，再除以 $-2$ 得 $\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$。只写出 $\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$ 是忘了除以行列式；$\begin{pmatrix}2&-1\\-\frac32&\frac12\end{pmatrix}$ 是把行列式算成了 $+2$；把每个元素取倒数则完全不是逆矩阵。

## [tf] 难度1
只要 $n$ 阶方阵 $A$ 不是零矩阵，$A$ 就可逆。

= 错

### 解析
可逆的条件是 $\det A\neq0$，不是 $A\ne O$。例如 $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}\neq O$，但 $\det A=0$，它把非零向量 $(2,-1)^{\mathrm T}$ 乘成零向量，不可逆。

## [tf] 难度2
若 $A$、$B$ 都是 $n$ 阶可逆矩阵，则 $A+B$ 也是可逆矩阵。

= 错

### 解析
取 $A=I$，$B=-I$，两者都可逆，但 $A+B=O$ 不可逆。可逆性对乘法封闭（$AB$ 可逆），对加法不封闭。

## [tf] 难度2
设 $A$、$B$ 都是 $n$ 阶方阵。若 $AB=I$，则必有 $BA=I$。

= 对

### 解析
对 $AB=I$ 取行列式得 $\det A\cdot\det B=1$，所以 $\det A\neq0$，$A$ 可逆。在 $AB=I$ 两边左乘 $A^{-1}$ 得 $B=A^{-1}$，因此 $BA=A^{-1}A=I$。注意这个结论依赖于 $A$、$B$ 都是方阵。

## [choice] 难度2
设 $A$、$B$ 都是 $n$ 阶可逆矩阵，则 $(AB^{\mathrm T})^{-1}$ 等于

- (x) $(B^{-1})^{\mathrm T}A^{-1}$
- ( ) $A^{-1}(B^{-1})^{\mathrm T}$
- ( ) $B^{-1}(A^{-1})^{\mathrm T}$
- ( ) $(A^{-1})^{\mathrm T}B^{-1}$

### 解析
乘积的逆要颠倒顺序：$(AB^{\mathrm T})^{-1}=(B^{\mathrm T})^{-1}A^{-1}$；再用 $(B^{\mathrm T})^{-1}=(B^{-1})^{\mathrm T}$，得 $(B^{-1})^{\mathrm T}A^{-1}$。$A^{-1}(B^{-1})^{\mathrm T}$ 是没有颠倒顺序；另外两个把转置安到了 $A$ 上。

## [choice] 难度2
下列矩阵中，是初等矩阵的是

- (x) $\begin{pmatrix}1&0&0\\0&1&0\\2&0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}1&0&0\\0&0&0\\0&0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}0&1&0\\1&0&0\\0&0&2\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$

### 解析
初等矩阵是对单位矩阵做**一次**初等变换的结果。$\begin{pmatrix}1&0&0\\0&1&0\\2&0&1\end{pmatrix}$ 是把 $I$ 的第 1 行的 $2$ 倍加到第 3 行。$\begin{pmatrix}1&0&0\\0&0&0\\0&0&1\end{pmatrix}$ 是把第 2 行乘以 $0$，倍乘变换不允许乘 $0$（它也不可逆）。$\begin{pmatrix}0&1&0\\1&0&0\\0&0&2\end{pmatrix}$ 既交换了第 1、2 行又把第 3 行乘了 $2$，是两次变换。$\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$ 需要两次倍加才能得到。

## [choice] 难度3
设 $A$ 是 $3$ 阶方阵，把 $A$ 的第 1 行的 $2$ 倍加到第 3 行得到矩阵 $B$。记 $P=\begin{pmatrix}1&0&0\\0&1&0\\2&0&1\end{pmatrix}$，则

- (x) $B=PA$
- ( ) $B=AP$
- ( ) $B=P^{\mathrm T}A$
- ( ) $B=AP^{\mathrm T}$

### 解析
$P$ 是把单位矩阵第 1 行的 $2$ 倍加到第 3 行得到的初等矩阵。行变换对应左乘，所以 $B=PA$：$PA$ 的第 3 行等于 $2\times$（$A$ 的第 1 行）$+$（$A$ 的第 3 行），前两行不变。$AP$ 是列变换（把第 3 列的 $2$ 倍加到第 1 列）；$P^{\mathrm T}A$ 是把第 3 行的 $2$ 倍加到第 1 行；$AP^{\mathrm T}$ 是把第 1 列的 $2$ 倍加到第 3 列。

## [fill] 难度3
设 $A$ 是 $3$ 阶可逆矩阵，$\det A=4$，则 $\det(2A^{-1})=$ ____

= 2

### 解析
$\det(A^{-1})=\frac{1}{\det A}=\frac14$。$2A^{-1}$ 是 $3$ 阶矩阵的 $2$ 倍，行列式要乘 $2^3=8$：$\det(2A^{-1})=8\times\frac14=2$。若只乘一个 $2$ 会得到错误答案 $\frac12$。

## [fill] 难度3
设 $A=\begin{pmatrix}1&0&0\\2&1&0\\3&2&1\end{pmatrix}$，则 $A^{-1}$ 的第 $3$ 行第 $1$ 列的元素是 ____

= 1

### 解析
对 $(A\mid I)$ 做行变换：$r_2-2r_1$、$r_3-3r_1$ 后右半边为 $\begin{pmatrix}1&0&0\\-2&1&0\\-3&0&1\end{pmatrix}$，左半边第 3 行还剩 $(0,2,1)$；再做 $r_3-2r_2$，右半边第 3 行变为 $(-3,0,1)-2(-2,1,0)=(1,-2,1)$。所以 $A^{-1}=\begin{pmatrix}1&0&0\\-2&1&0\\1&-2&1\end{pmatrix}$，所求元素是 $1$。“把对角线下方的元素都变号”得到 $-3$ 是错的，那只对单个初等矩阵成立。

## [fill] 难度3
设方阵 $A$ 满足 $A^2-2A-4I=O$，则 $(A-3I)^{-1}=A+kI$，其中常数 $k=$ ____

= 1

### 解析
凑出 $A-3I$ 的因子：$(A-3I)(A+I)=A^2-2A-3I=(A^2-2A-4I)+I=I$。所以 $A-3I$ 可逆，逆矩阵是 $A+I$，$k=1$。对应的多项式除法是 $x^2-2x-4=(x-3)(x+1)-1$。

## [multi] 难度3
设 $A$ 是 $n$ 阶方阵。下列条件中，与“$A$ 可逆”**等价**的有

- (x) $\det A\neq0$
- (x) 齐次线性方程组 $Ax=0$ 只有零解
- (x) $A$ 可以写成若干个初等矩阵的乘积
- ( ) $A$ 的每个元素都不为 $0$
- ( ) $A\ne O$

### 解析
“$\det A\neq0$”“$Ax=0$ 只有零解”“$A$ 是初等矩阵的乘积”都在等价刻画定理中。“每个元素都不为 $0$”既不必要也不充分：单位矩阵有很多零元素却可逆，$\begin{pmatrix}1&2\\2&4\end{pmatrix}$ 没有零元素却不可逆。“$A\neq O$”只是可逆的必要条件，不充分。

## [choice] 难度3
设 $A=\begin{pmatrix}3&2\\1&3\end{pmatrix}$，矩阵 $X$ 满足 $AX=A+2X$，则 $X$ 等于

- (x) $\begin{pmatrix}-1&4\\2&-1\end{pmatrix}$
- ( ) $\begin{pmatrix}1&-4\\-2&1\end{pmatrix}$
- ( ) $\begin{pmatrix}5&8\\4&5\end{pmatrix}$
- ( ) $\begin{pmatrix}3&2\\4&5\end{pmatrix}$

### 解析
移项得 $AX-2X=A$，即 $(A-2I)X=A$（提取公因子时 $2X$ 要写成 $2IX$）。$A-2I=\begin{pmatrix}1&2\\1&1\end{pmatrix}$，行列式为 $-1$，逆矩阵为 $\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$。所以 $X=(A-2I)^{-1}A=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}\begin{pmatrix}3&2\\1&3\end{pmatrix}=\begin{pmatrix}-1&4\\2&-1\end{pmatrix}$。$\begin{pmatrix}5&8\\4&5\end{pmatrix}$ 是 $(A-2I)A$，忘了求逆；$\begin{pmatrix}1&-4\\-2&1\end{pmatrix}$ 是求逆时行列式的符号弄错；$\begin{pmatrix}3&2\\4&5\end{pmatrix}$ 是把 $A-2I$ 错写成每个元素都减 $2$。

## [fill] 难度4
设 $A$ 是 $3$ 阶方阵，$\det A=2$，$A^*$ 是 $A$ 的伴随矩阵，则 $\det(A^*)=$ ____

= 4

### 解析
由 $AA^*=(\det A)I=2I$，两边取行列式：$\det A\cdot\det(A^*)=\det(2I)=2^3=8$，所以 $\det(A^*)=\frac82=4$。一般地，$n$ 阶可逆矩阵满足 $\det(A^*)=(\det A)^{n-1}$。把 $\det(2I)$ 当成 $2$ 会得到错误答案 $1$。

## [open] 难度3
设 $n$ 阶方阵 $A$ 满足 $A^k=O$（$k$ 是某个正整数）。证明 $I-A$ 可逆，并且

$$(I-A)^{-1}=I+A+A^2+\cdots+A^{k-1}.$$

### 解析
直接把两个矩阵相乘。$A$ 的各次幂之间可交换，展开后中间的项两两抵消：

$$(I-A)(I+A+A^2+\cdots+A^{k-1})=(I+A+\cdots+A^{k-1})-(A+A^2+\cdots+A^k)=I-A^k=I.$$

$I-A$ 与 $I+A+\cdots+A^{k-1}$ 都是 $n$ 阶方阵，乘积为 $I$，由“方阵只需验证一侧”的推论，$I-A$ 可逆，逆矩阵就是 $I+A+\cdots+A^{k-1}$。

这是等比数列求和公式 $\frac{1}{1-x}=1+x+x^2+\cdots$ 在矩阵中的类比；因为 $A^k=O$，级数自动在有限项处截断。

## [open] 难度5
设 $A$、$B$ 都是 $n$ 阶方阵，且 $I-AB$ 可逆。证明 $I-BA$ 也可逆，并且

$$(I-BA)^{-1}=I+B(I-AB)^{-1}A.$$

### 解析
记 $C=(I-AB)^{-1}$，即 $(I-AB)C=I$。只需验证 $(I-BA)(I+BCA)=I$，因为两个因子都是 $n$ 阶方阵，一侧乘积为 $I$ 就足以说明可逆。

展开：

$$(I-BA)(I+BCA)=I+BCA-BA-BABCA.$$

把含 $C$ 的两项合并，左边提出 $B$，右边提出 $CA$：

$$BCA-BABCA=B(I-AB)CA=B\cdot I\cdot A=BA.$$

所以 $(I-BA)(I+BCA)=I+BA-BA=I$。于是 $I-BA$ 可逆，逆矩阵为 $I+B(I-AB)^{-1}A$。

注意全程没有用到 $AB=BA$，每一步只用了结合律和分配律，并且始终保持各因子的左右顺序。
