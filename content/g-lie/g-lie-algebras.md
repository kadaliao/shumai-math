---
id: g-lie-algebras
summary: 可解、幂零李代数可同时三角化（Lie 定理、Engel 定理）；Killing 型判别可解性与半单性。
---

# 直觉

矩阵李代数里有两个极端的例子。一个是上三角矩阵全体 $\mathfrak b_n$：取一次换位子，对角线就没了；再取，非零元一层层退向右上角，有限步后变成 $0$。另一个是 $\mathfrak{sl}_n$：$[\mathfrak{sl}_n,\mathfrak{sl}_n]=\mathfrak{sl}_n$，怎么取换位子都不会变小，而且它没有非平凡的理想可以用来“拆开”。前一类叫**可解**，后一类叫**半单**。可解李代数“接近交换”，半单李代数“离交换最远”。

本节要说明，这两类例子基本上就是全部。一方面，Engel 定理和 Lie 定理说：幂零、可解的李代数在合适的域上总可以同时化成严格上三角、上三角矩阵——这是“一族两两交换的矩阵有公共特征向量”的推广，把交换减弱成了可解。另一方面，任何李代数都有一个最大的可解理想（根基），把它商掉以后剩下的部分是半单的，而半单李代数又是单李代数的直和。

要判断一个李代数属于哪一类，并不需要把理想全找出来，只要算一个对称双线性型——Killing 型 $\kappa(x,y)=\operatorname{tr}(\operatorname{ad}_x\operatorname{ad}_y)$。它非退化，当且仅当李代数半单。一个结构问题就这样变成了一个行列式是否为零的问题。

# 讲解

全节约定：李代数都是域 $k$ 上的有限维李代数，$\operatorname{char}k=0$（主要的例子是 $\R$ 和 $\C$）。

## 理想与两条下降列

子空间 $I\subseteq\mathfrak g$ 称为**理想**，如果 $[\mathfrak g,I]\subseteq I$。理想之于李代数，如同正规子群之于群：商空间 $\mathfrak g/I$ 自然成为李代数，同态的核是理想。若 $I,J$ 是理想，则 $I+J$、$I\cap J$、$[I,J]$（由所有 $[x,y]$ 张成）也是理想。两个特殊的理想是**中心** $Z(\mathfrak g)=\{x:[x,\mathfrak g]=0\}$ 和**导出代数** $[\mathfrak g,\mathfrak g]$；$\mathfrak g/[\mathfrak g,\mathfrak g]$ 是 $\mathfrak g$ 最大的交换商。

衡量“离交换有多远”有两条下降的理想列：

$$\text{导出列：}\ \mathfrak g^{(0)}=\mathfrak g,\ \ \mathfrak g^{(i+1)}=[\mathfrak g^{(i)},\mathfrak g^{(i)}];\qquad\text{降中心列：}\ \mathfrak g^{0}=\mathfrak g,\ \ \mathfrak g^{i+1}=[\mathfrak g,\mathfrak g^{i}].$$

若某个 $\mathfrak g^{(m)}=0$，称 $\mathfrak g$ **可解**；若某个 $\mathfrak g^{m}=0$，称 $\mathfrak g$ **幂零**。归纳可知 $\mathfrak g^{(i)}\subseteq\mathfrak g^{i}$，所以幂零 $\Rightarrow$ 可解，反过来不对。

| 李代数 | 导出代数 | 可解 | 幂零 |
| --- | --- | --- | --- |
| 交换李代数 | $0$ | 是 | 是 |
| 严格上三角矩阵 $\mathfrak n_n$ | 再往右上退一条对角线 | 是 | 是 |
| 上三角矩阵 $\mathfrak b_n$（$n\ge2$） | $\mathfrak n_n$ | 是 | 否 |
| 二维非交换李代数 $[x,y]=y$ | $ky$ | 是 | 否 |
| $\mathfrak{sl}_n$（$n\ge2$） | $\mathfrak{sl}_n$ | 否 | 否 |

$\mathfrak b_n$ 不幂零的原因：$[E_{ii},E_{ij}]=E_{ij}$（$i<j$），所以 $[\mathfrak b_n,\mathfrak n_n]=\mathfrak n_n$，降中心列停在 $\mathfrak n_n$ 不再下降。

**基本性质。**

- 可解（幂零）李代数的子代数与同态像仍可解（幂零）。
- 若理想 $I$ 与商 $\mathfrak g/I$ 都可解，则 $\mathfrak g$ 可解。对幂零性**没有**这样的结论（二维非交换李代数中 $I=ky$ 与商都是一维的）；代替它的是：若 $\mathfrak g/Z(\mathfrak g)$ 幂零，则 $\mathfrak g$ 幂零。非零幂零李代数的中心非零（降中心列最后一个非零项在中心里）。
- 两个可解理想之和 $I+J$ 可解，因为 $(I+J)/J\cong I/(I\cap J)$。所以 $\mathfrak g$ 有唯一的最大可解理想，称为**根基** $\operatorname{rad}\mathfrak g$。

## Engel 定理

若 $\mathfrak g$ 幂零，$\mathfrak g^m=0$，则每个 $\operatorname{ad}_x$ 都是幂零线性变换：$(\operatorname{ad}_x)^m\mathfrak g\subseteq\mathfrak g^m=0$。Engel 定理说反过来也对。它的核心是下面的线性代数命题。

**定理（Engel，线性形式）** 设 $V\ne0$ 是有限维向量空间，$\mathfrak g\subseteq\mathfrak{gl}(V)$ 是李子代数，并且 $\mathfrak g$ 的每个元素都是幂零线性变换。则存在非零向量 $v\in V$，使得对一切 $x\in\mathfrak g$ 都有 $xv=0$。

对 $V/kv$ 归纳，就得到 $V$ 的一组基，使 $\mathfrak g$ 的元素**同时**成为严格上三角矩阵。

**定理（Engel）** $\mathfrak g$ 幂零，当且仅当每个 $\operatorname{ad}_x$（$x\in\mathfrak g$）是幂零线性变换。

由线性形式推出它：$\operatorname{ad}\mathfrak g\subseteq\mathfrak{gl}(\mathfrak g)$ 由幂零变换组成，所以在某组基下同时严格上三角，是幂零李代数；而 $\operatorname{ad}\mathfrak g\cong\mathfrak g/Z(\mathfrak g)$，于是 $\mathfrak g$ 幂零。

**线性形式的证明梗概。** 对 $\dim\mathfrak g$ 归纳。

1. 若 $x\in\mathfrak{gl}(V)$ 幂零，则 $\operatorname{ad}_x$ 在 $\mathfrak{gl}(V)$ 上幂零：$\operatorname{ad}_x$ 是“左乘 $x$”与“右乘 $x$”之差，两者交换且都幂零。
2. 取 $\mathfrak g$ 的一个极大真子代数 $\mathfrak h$。$\mathfrak h$ 通过 $\operatorname{ad}$ 作用在 $\mathfrak g/\mathfrak h$ 上，由第 1 步这些作用都幂零。对 $\mathfrak h$ 用归纳假设，存在 $x\notin\mathfrak h$ 使 $[\mathfrak h,x]\subseteq\mathfrak h$。于是 $\mathfrak h+kx$ 是比 $\mathfrak h$ 大的子代数，只能等于 $\mathfrak g$；所以 $\mathfrak h$ 是余维数为 $1$ 的理想。
3. 由归纳假设，$W=\{v\in V:\mathfrak hv=0\}\ne0$。$W$ 在 $x$ 下不变：对 $h\in\mathfrak h$、$w\in W$，$h(xw)=x(hw)+[h,x]w=0$。幂零变换 $x|_W$ 有非零的核向量 $v$，它被整个 $\mathfrak g=\mathfrak h+kx$ 零化。

这个证明没有用到域的任何性质，Engel 定理对任意域成立。

要分清两句话：“$\mathfrak g$ 是幂零李代数”和“$\mathfrak g$ 由幂零矩阵组成”。对角矩阵全体是交换李代数，当然幂零，但其中的矩阵并不幂零。Engel 定理要求幂零的是 $\operatorname{ad}_x$，不是 $x$ 本身。

## Lie 定理

**定理（Lie）** 设 $k$ 是特征零的**代数闭域**，$V\ne0$ 有限维，$\mathfrak g\subseteq\mathfrak{gl}(V)$ 是可解李子代数。则 $\mathfrak g$ 的全体元素有公共特征向量：存在 $v\ne0$ 和线性函数 $\lambda:\mathfrak g\to k$，使 $xv=\lambda(x)v$ 对一切 $x\in\mathfrak g$ 成立。

**推论**（$k$ 代数闭、特征零）

1. 存在 $V$ 的一组基，使 $\mathfrak g$ 的元素同时成为上三角矩阵。
2. 可解李代数的有限维不可约表示都是一维的。
3. $\mathfrak g$ 可解，当且仅当 $[\mathfrak g,\mathfrak g]$ 幂零。（证明见题库；这一条对任意特征零的域都成立，把系数域扩张到代数闭包即可。）

**证明梗概。** 对 $\dim\mathfrak g$ 归纳。

1. $\mathfrak g$ 可解且非零，故 $[\mathfrak g,\mathfrak g]\ne\mathfrak g$。任取包含 $[\mathfrak g,\mathfrak g]$ 的余维 $1$ 子空间 $\mathfrak h$，它自动是理想，且可解。取 $x\notin\mathfrak h$，则 $\mathfrak g=\mathfrak h+kx$。
2. 由归纳假设，$\mathfrak h$ 有公共特征向量，设对应的线性函数为 $\lambda:\mathfrak h\to k$。令 $W=\{v\in V:hv=\lambda(h)v,\ \forall h\in\mathfrak h\}\ne0$。
3. **不变性引理**：$W$ 在 $x$ 下不变。因为 $h(xw)=x(hw)+[h,x]w=\lambda(h)xw+\lambda([h,x])w$，只需证 $\lambda([h,x])=0$。取 $0\ne w\in W$，令 $U=\operatorname{span}\{w,xw,x^2w,\dots\}$，$n=\dim U$。归纳可证每个 $h\in\mathfrak h$ 在基 $w,xw,\dots,x^{n-1}w$ 下是对角元全为 $\lambda(h)$ 的上三角矩阵，故 $\operatorname{tr}_U(h)=n\lambda(h)$。而 $[h,x]\in\mathfrak h$ 是 $U$ 上两个变换的换位子，迹为零：$n\lambda([h,x])=0$。特征为零，所以 $\lambda([h,x])=0$。
4. $k$ 代数闭，$x$ 在 $W$ 上有特征向量 $v$，它就是 $\mathfrak g$ 的公共特征向量。

两个假设都用到了，也都去不掉：

- **代数闭。** $\mathfrak{so}(2)=\R\begin{pmatrix}0&-1\\1&0\end{pmatrix}\subseteq\mathfrak{gl}_2(\R)$ 是交换的，从而可解，但它在 $\R^2$ 中没有特征向量。
- **特征零。** 第 3 步要除以 $n$；在特征 $p$ 的域上 Lie 定理不成立。

## Killing 型

**定义** $\mathfrak g$ 的 **Killing 型**是对称双线性型

$$\kappa(x,y)=\operatorname{tr}(\operatorname{ad}_x\operatorname{ad}_y),\qquad x,y\in\mathfrak g.$$

它最重要的性质是**不变性**（结合性）：

$$\kappa([x,y],z)=\kappa(x,[y,z]).$$

这来自矩阵恒等式 $\operatorname{tr}([A,B]C)=\operatorname{tr}(A[B,C])$ 和 $\operatorname{ad}_{[x,y]}=[\operatorname{ad}_x,\operatorname{ad}_y]$。由不变性立刻得到：

- 若 $I$ 是理想，则 $I^\perp=\{x:\kappa(x,I)=0\}$ 也是理想。特别地，$\kappa$ 的根 $\mathfrak g^\perp=\{x:\kappa(x,\mathfrak g)=0\}$ 是理想。
- 若 $I$ 是理想，则 $I$ 自己的 Killing 型就是 $\kappa$ 在 $I$ 上的限制：对 $x,y\in I$，$\operatorname{ad}_x\operatorname{ad}_y$ 把 $\mathfrak g$ 映进 $I$，在 $\mathfrak g$ 上的迹等于在 $I$ 上的迹。对一般的子代数这不成立。

**两个公式。** 在 $M_n(k)$ 上，线性变换 $z\mapsto azb$ 的迹是 $\operatorname{tr}(a)\operatorname{tr}(b)$。把 $\operatorname{ad}_x\operatorname{ad}_y(z)=xyz-xzy-yzx+zyx$ 逐项取迹，得

$$\kappa_{\mathfrak{gl}_n}(x,y)=2n\operatorname{tr}(xy)-2\operatorname{tr}(x)\operatorname{tr}(y),\qquad\kappa_{\mathfrak{sl}_n}(x,y)=2n\operatorname{tr}(xy),$$

第二式是因为 $\mathfrak{sl}_n$ 是 $\mathfrak{gl}_n$ 的理想。

**定理（Cartan 判别法）** 设 $\operatorname{char}k=0$。

1. $\mathfrak g$ 可解，当且仅当 $\kappa(x,y)=0$ 对一切 $x\in\mathfrak g$、$y\in[\mathfrak g,\mathfrak g]$ 成立。
2. $\mathfrak g$ 半单（定义见下），当且仅当 $\kappa$ 非退化。

第 1 条中“可解 $\Rightarrow$ 迹为零”由 Lie 定理得到：扩张到代数闭域后 $\operatorname{ad}\mathfrak g$ 同时上三角，$[\mathfrak g,\mathfrak g]$ 的元素严格上三角，与上三角矩阵相乘迹为零。反方向是真正困难的部分，要用线性变换的 Jordan 分解 $x=x_s+x_n$ 证明：在迹条件下 $[\mathfrak g,\mathfrak g]$ 的元素 $\operatorname{ad}$-幂零，再由 Engel 定理知 $[\mathfrak g,\mathfrak g]$ 幂零。

顺带一提：幂零李代数的 Killing 型恒为零（同时严格上三角），但 Killing 型恒为零只能推出可解，推不出幂零（见题库）。

## 半单李代数

**定义** $\mathfrak g$ 称为**半单**的，如果 $\operatorname{rad}\mathfrak g=0$；等价地，$\mathfrak g$ 没有非零的交换理想（若 $\operatorname{rad}\mathfrak g\ne0$，它的导出列的最后一个非零项就是 $\mathfrak g$ 的交换理想）。$\mathfrak g$ 称为**单**的，如果它不交换，并且除了 $0$ 和 $\mathfrak g$ 没有别的理想。单李代数是半单的；对任何 $\mathfrak g$，商 $\mathfrak g/\operatorname{rad}\mathfrak g$ 是半单的。

**Cartan 判别法第 2 条的证明。** 设 $\kappa$ 非退化，$\mathfrak a$ 是交换理想，$a\in\mathfrak a$，$y\in\mathfrak g$。变换 $T=\operatorname{ad}_a\operatorname{ad}_y$ 把 $\mathfrak g$ 映进 $\mathfrak a$，又把 $\mathfrak a$ 映到 $[a,\mathfrak a]=0$，所以 $T^2=0$，$\kappa(a,y)=\operatorname{tr}T=0$。于是 $\mathfrak a\subseteq\mathfrak g^\perp=0$，$\mathfrak g$ 半单。反之设 $\mathfrak g$ 半单，$S=\mathfrak g^\perp$ 是理想，$\kappa_S=\kappa|_S=0$，由判别法第 1 条 $S$ 可解，故 $S\subseteq\operatorname{rad}\mathfrak g=0$。

**定理（半单李代数的结构）** 设 $\mathfrak g$ 半单。

1. $\mathfrak g=\mathfrak g_1\oplus\cdots\oplus\mathfrak g_r$，其中每个 $\mathfrak g_i$ 是单理想；这个分解不计次序是唯一的，$\mathfrak g$ 的每个理想都是若干个 $\mathfrak g_i$ 的和。
2. $[\mathfrak g,\mathfrak g]=\mathfrak g$，$Z(\mathfrak g)=0$；$\mathfrak g$ 的理想和商都半单。
3. $\mathfrak g$ 的每个导子都是内导子，即 $\operatorname{Der}\mathfrak g=\operatorname{ad}\mathfrak g$。
4. （Weyl 完全可约性定理）$\mathfrak g$ 的每个有限维表示都是不可约表示的直和。

第 1 条的证明：任取理想 $I$，$I\cap I^\perp$ 是理想，其上 Killing 型为零，故可解，从而为 $0$；又 $\dim I+\dim I^\perp=\dim\mathfrak g$（$\kappa$ 非退化），所以 $\mathfrak g=I\oplus I^\perp$，再对维数归纳。

对一般的李代数，根基与半单部分可以分开：

**定理（Levi 分解）** 存在半单子代数 $\mathfrak s\subseteq\mathfrak g$ 使得 $\mathfrak g=\mathfrak s\oplus\operatorname{rad}\mathfrak g$（向量空间的直和），$\mathfrak s\cong\mathfrak g/\operatorname{rad}\mathfrak g$。

例如 $\mathfrak{gl}_n=\mathfrak{sl}_n\oplus kI$。典型李代数 $\mathfrak{sl}_n$（$n\ge2$）、$\mathfrak{so}_n$（$n\ge3$）、$\mathfrak{sp}_{2n}$ 都是半单的。于是李代数的分类归结为可解李代数（没有令人满意的分类）与单李代数（有漂亮的完整分类，是下一节的内容）。

# 例题

## 例 1：$\mathfrak{sl}_2$ 的 Killing 型

取 $\mathfrak{sl}_2(k)$ 的标准基 $e=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$h=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，$f=\begin{pmatrix}0&0\\1&0\end{pmatrix}$。求 Killing 型在这组基下的矩阵，并说明 $\mathfrak{sl}_2$ 是单李代数。

### 解

**括号关系。** $[h,e]=2e$，$[h,f]=-2f$，$[e,f]=h$。

**伴随矩阵。** 在有序基 $(e,h,f)$ 下，把像的坐标写成列：

$$\operatorname{ad}_h=\begin{pmatrix}2&0&0\\0&0&0\\0&0&-2\end{pmatrix},\quad\operatorname{ad}_e=\begin{pmatrix}0&-2&0\\0&0&1\\0&0&0\end{pmatrix},\quad\operatorname{ad}_f=\begin{pmatrix}0&0&0\\-1&0&0\\0&2&0\end{pmatrix}.$$

例如 $\operatorname{ad}_e$ 的三列分别是 $[e,e]=0$，$[e,h]=-2e$，$[e,f]=h$ 的坐标。

**计算。** $\kappa(h,h)=\operatorname{tr}(\operatorname{ad}_h^2)=4+0+4=8$。$\operatorname{ad}_e\operatorname{ad}_f$ 把 $e\mapsto-h\mapsto2e$，$h\mapsto2f\mapsto2h$，$f\mapsto0$，所以 $\kappa(e,f)=2+2+0=4$。$\operatorname{ad}_e^2$、$\operatorname{ad}_f^2$、$\operatorname{ad}_h\operatorname{ad}_e$、$\operatorname{ad}_h\operatorname{ad}_f$ 都是严格上三角或严格下三角矩阵，迹为零。于是

$$\big(\kappa\big)_{(e,h,f)}=\begin{pmatrix}0&0&4\\0&8&0\\4&0&0\end{pmatrix},\qquad\det=-128\ne0.$$

与公式 $\kappa(x,y)=2n\operatorname{tr}(xy)=4\operatorname{tr}(xy)$ 核对：$\operatorname{tr}(h^2)=2$，$\operatorname{tr}(ef)=1$，吻合。

**结论。** $\kappa$ 非退化，$\mathfrak{sl}_2$ 半单，因而是单理想的直和。单李代数的维数至少是 $3$：一维李代数交换；二维李代数或者交换、或者同构于 $[x,y]=y$，都可解。$\dim\mathfrak{sl}_2=3$ 容不下两个单理想，所以 $\mathfrak{sl}_2$ 是单的。

## 例 2：二维非交换李代数

设 $\mathfrak r=\operatorname{span}\{x,y\}$，$[x,y]=y$。判断它是否可解、是否幂零，求 Killing 型，并验证 Cartan 判别法和 Lie 定理。

### 解

**两条列。** 导出列：$\mathfrak r^{(1)}=[\mathfrak r,\mathfrak r]=ky$，$\mathfrak r^{(2)}=[ky,ky]=0$，可解。降中心列：$\mathfrak r^{1}=ky$，$\mathfrak r^{2}=[\mathfrak r,ky]=ky$（因为 $[x,y]=y$），此后不再变化，不幂零。这与 Engel 定理一致：$\operatorname{ad}_x$ 有特征值 $1$，不是幂零变换。

**Killing 型。** 在基 $(x,y)$ 下

$$\operatorname{ad}_x=\begin{pmatrix}0&0\\0&1\end{pmatrix},\qquad\operatorname{ad}_y=\begin{pmatrix}0&0\\-1&0\end{pmatrix},$$

所以 $\kappa(x,x)=1$，$\kappa(x,y)=\operatorname{tr}(\operatorname{ad}_x\operatorname{ad}_y)=0$，$\kappa(y,y)=0$。$\kappa$ 退化，它的根是 $ky$。

**Cartan 判别法。** $[\mathfrak r,\mathfrak r]=ky$，而 $\kappa(x,y)=\kappa(y,y)=0$，即 $\kappa(\mathfrak r,[\mathfrak r,\mathfrak r])=0$，与 $\mathfrak r$ 可解相符。注意 $\kappa$ 的根 $ky$ 比根基 $\operatorname{rad}\mathfrak r=\mathfrak r$ 小：一般只有 $\mathfrak g^\perp\subseteq\operatorname{rad}\mathfrak g$。

**Lie 定理。** 伴随表示中，$y$ 是公共特征向量：$\operatorname{ad}_x y=y$，$\operatorname{ad}_y y=0$。在基 $(y,x)$ 下 $\operatorname{ad}_x$、$\operatorname{ad}_y$ 同时上三角。$\mathfrak r$ 还可以直接实现成上三角矩阵：$x=E_{11}$，$y=E_{12}$，确有 $[E_{11},E_{12}]=E_{12}$。

这个例子还说明幂零性对扩张不封闭：理想 $ky$ 与商 $\mathfrak r/ky$ 都是一维交换李代数，$\mathfrak r$ 却不幂零。

## 例 3：$\mathfrak{gl}_n$ 的根基与 Killing 型的根

求 $\mathfrak{gl}_n(k)$ 的 Killing 型的根 $\mathfrak{gl}_n^\perp$，并证明 $\mathfrak{sl}_n(k)$ 半单、$\operatorname{rad}\mathfrak{gl}_n=kI$。

### 解

**Killing 型的根。** 由 $\kappa(x,y)=2n\operatorname{tr}(xy)-2\operatorname{tr}(x)\operatorname{tr}(y)=2\operatorname{tr}\big((nx-\operatorname{tr}(x)I)\,y\big)$。迹型 $(a,b)\mapsto\operatorname{tr}(ab)$ 在 $M_n$ 上非退化，所以 $x\in\mathfrak{gl}_n^\perp$ 当且仅当 $nx=\operatorname{tr}(x)I$，即 $x$ 是数量矩阵。因此 $\mathfrak{gl}_n^\perp=kI$，恰好是中心。

**$\mathfrak{sl}_n$ 半单。** $\kappa_{\mathfrak{sl}_n}(x,y)=2n\operatorname{tr}(xy)$。设 $x\in\mathfrak{sl}_n$ 使 $\operatorname{tr}(xy)=0$ 对一切迹零的 $y$ 成立。取 $y=E_{ij}$（$i\ne j$）得 $x_{ji}=0$，取 $y=E_{ii}-E_{jj}$ 得 $x_{ii}=x_{jj}$，故 $x=cI$；再由 $\operatorname{tr}x=nc=0$ 和特征为零得 $x=0$。$\kappa_{\mathfrak{sl}_n}$ 非退化，由 Cartan 判别法 $\mathfrak{sl}_n$ 半单。

**根基。** $kI$ 是交换理想，所以 $kI\subseteq\operatorname{rad}\mathfrak{gl}_n$。另一方面 $\mathfrak{gl}_n=\mathfrak{sl}_n\oplus kI$ 是理想的直和，$\mathfrak{gl}_n/kI\cong\mathfrak{sl}_n$ 半单；$\operatorname{rad}\mathfrak{gl}_n$ 在这个商中的像是可解理想，只能为 $0$，即 $\operatorname{rad}\mathfrak{gl}_n\subseteq kI$。所以 $\operatorname{rad}\mathfrak{gl}_n=kI$，$\mathfrak{gl}_n=\mathfrak{sl}_n\oplus kI$ 正是 Levi 分解。

# 易错点

- 混淆“幂零李代数”与“由幂零矩阵组成的李代数”。对角矩阵全体是幂零（交换）李代数，但矩阵本身不幂零；Engel 定理的条件是 $\operatorname{ad}_x$ 幂零。
- 把“理想与商都可解 $\Rightarrow$ 整体可解”照搬到幂零。二维非交换李代数是反例；幂零性只对**中心**扩张封闭。
- 在 $\R$ 上用 Lie 定理。公共特征向量需要代数闭域：$\mathfrak{so}(2)$ 作用在 $\R^2$ 上就没有。
- 用大李代数的 Killing 型去算子代数的 Killing 型。只有对理想才有 $\kappa_I=\kappa_{\mathfrak g}|_I$；例如 $\mathfrak{gl}_n$ 的对角子代数是交换的，自己的 Killing 型为零，但 $\kappa_{\mathfrak{gl}_n}$ 限制在它上面不为零。
- 认为 Killing 型为零就幂零，或认为半单就是单。前者只能推出可解；后者，$\mathfrak{sl}_2\oplus\mathfrak{sl}_2$ 半单而不单。

# 题库

## [tf] 难度1
幂零李代数一定是可解李代数。

= 对

### 解析
归纳证明 $\mathfrak g^{(i)}\subseteq\mathfrak g^{i}$：$i=0$ 时两边都是 $\mathfrak g$；若 $\mathfrak g^{(i)}\subseteq\mathfrak g^{i}$，则 $\mathfrak g^{(i+1)}=[\mathfrak g^{(i)},\mathfrak g^{(i)}]\subseteq[\mathfrak g,\mathfrak g^{i}]=\mathfrak g^{i+1}$。所以降中心列到 $0$ 时导出列也到 $0$。反过来不对，如二维非交换李代数。

## [choice] 难度2
设 $\mathfrak b_2$ 是 $2\times2$ 上三角矩阵构成的李代数（括号为换位子）。下列说法正确的是

- ( ) $\mathfrak b_2$ 幂零
- (x) $\mathfrak b_2$ 可解但不幂零
- ( ) $\mathfrak b_2$ 半单
- ( ) $\mathfrak b_2$ 既不可解也不半单

### 解析
两个上三角矩阵的换位子对角线为零，所以 $[\mathfrak b_2,\mathfrak b_2]=kE_{12}$，再取一次导出代数得 $0$，可解。但 $[E_{11},E_{12}]=E_{12}$，所以 $[\mathfrak b_2,kE_{12}]=kE_{12}$，降中心列停在 $kE_{12}$，不幂零。非零的可解李代数的根基是它自己，不可能半单。

## [fill] 难度2
在 $\mathfrak{sl}_2(\C)$ 中，$h=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，则 Killing 型的值 $\kappa(h,h)=$ ____。

= 8

### 解析
$\operatorname{ad}_h$ 在基 $e,h,f$ 上的特征值是 $2,0,-2$，所以 $\kappa(h,h)=\operatorname{tr}(\operatorname{ad}_h^2)=4+0+4=8$。也可以用 $\kappa(x,y)=4\operatorname{tr}(xy)$：$\operatorname{tr}(h^2)=2$。常见的错误是直接算 $\operatorname{tr}(h^2)=2$ 当成答案，那是迹型而不是 Killing 型。

## [tf] 难度2
设 $\mathfrak g\subseteq\mathfrak{gl}_n(\R)$ 是可解李子代数，则 $\mathfrak g$ 的全体元素在 $\R^n$ 中一定有公共特征向量。

= 错

### 解析
Lie 定理要求系数域代数闭。反例：$\mathfrak g=\R\begin{pmatrix}0&-1\\1&0\end{pmatrix}\subseteq\mathfrak{gl}_2(\R)$ 是一维的，交换因而可解，但这个矩阵的特征值是 $\pm i$，在 $\R^2$ 中没有特征向量。把系数扩张到 $\C$ 之后才有公共特征向量。

## [fill] 难度3
在 $\mathfrak{gl}_2(\C)$ 中，$E_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，则 $\mathfrak{gl}_2(\C)$ 的 Killing 型的值 $\kappa(E_{11},E_{11})=$ ____。

= 2

### 解析
$\operatorname{ad}_{E_{11}}$ 在基 $E_{11},E_{12},E_{21},E_{22}$ 上的作用：$[E_{11},E_{12}]=E_{12}$，$[E_{11},E_{21}]=-E_{21}$，其余为 $0$。特征值为 $0,1,-1,0$，所以 $\kappa(E_{11},E_{11})=0+1+1+0=2$。与公式 $2n\operatorname{tr}(x^2)-2(\operatorname{tr}x)^2=4-2=2$ 一致。若误用 $\mathfrak{sl}_n$ 的公式 $2n\operatorname{tr}(x^2)$ 会得到 $4$，但 $E_{11}\notin\mathfrak{sl}_2$，那个公式不适用。

## [fill] 难度3
$\mathfrak{sl}_3(\C)$ 的 Killing 型可以写成 $\kappa(x,y)=c\operatorname{tr}(xy)$，其中常数 $c=$ ____。

= 6

### 解析
一般地 $\kappa_{\mathfrak{sl}_n}(x,y)=2n\operatorname{tr}(xy)$，$n=3$ 时 $c=6$。可以用 $h=\operatorname{diag}(1,-1,0)$ 检验：$\operatorname{ad}_h$ 在 $E_{ij}$ 上的特征值是 $h_i-h_j$，即 $\pm2,\pm1,\pm1$（以及对角部分的 $0$），平方和为 $4+4+1+1+1+1=12$；而 $\operatorname{tr}(h^2)=2$，$12=6\times2$。

## [multi] 难度3
下列复李代数中，半单的有

- (x) $\mathfrak{sl}_2(\C)$
- ( ) $\mathfrak{gl}_2(\C)$
- (x) $\mathfrak{sl}_2(\C)\oplus\mathfrak{sl}_3(\C)$
- ( ) $3\times3$ 上三角矩阵构成的李代数 $\mathfrak b_3$

### 解析
$\mathfrak{sl}_n$ 的 Killing 型 $2n\operatorname{tr}(xy)$ 非退化，是半单的（实际上是单的）；半单李代数的直和仍半单（Killing 型是两块的直和，仍非退化）。$\mathfrak{gl}_2(\C)$ 有非零的交换理想 $\C I$（中心），不半单。$\mathfrak b_3$ 可解且非零，根基是它自己，不半单。

## [choice] 难度3
设 $\mathfrak n_3$ 是 $3\times3$ 严格上三角矩阵构成的李代数（Heisenberg 代数）。下列说法正确的是

- ( ) $\mathfrak n_3$ 是交换李代数
- ( ) $\mathfrak n_3$ 可解但不幂零
- (x) $\mathfrak n_3$ 幂零，中心是一维的
- ( ) $\mathfrak n_3$ 幂零，中心是二维的

### 解析
$\mathfrak n_3$ 的基是 $E_{12},E_{23},E_{13}$，唯一非零的括号是 $[E_{12},E_{23}]=E_{13}$，所以不交换。降中心列：$\mathfrak n_3^1=kE_{13}$，$\mathfrak n_3^2=[\mathfrak n_3,kE_{13}]=0$，幂零。设 $z=aE_{12}+bE_{23}+cE_{13}$ 在中心里，则 $[z,E_{23}]=aE_{13}=0$，$[z,E_{12}]=-bE_{13}=0$，得 $a=b=0$，中心是 $kE_{13}$，一维。

## [choice] 难度3
设 $V$ 是特征零的域上的有限维向量空间，$\mathfrak g\subseteq\mathfrak{gl}(V)$ 是李子代数。下列说法正确的是

- (x) 若 $\mathfrak g$ 的每个元素都是幂零线性变换，则 $\mathfrak g$ 是幂零李代数
- ( ) 若 $\mathfrak g$ 是幂零李代数，则 $\mathfrak g$ 的每个元素都是幂零线性变换
- ( ) 若 $x,y\in\mathfrak{gl}(V)$ 都是幂零线性变换，则它们生成的李子代数是幂零李代数
- ( ) 非零的幂零李代数的 Killing 型非退化

### 解析
“元素都幂零 $\Rightarrow$ 李代数幂零”是 Engel 定理（线性形式）的推论：存在一组基使 $\mathfrak g$ 同时严格上三角，而严格上三角矩阵的李代数幂零。反过来的说法不对，反例是对角矩阵全体：交换（幂零）但元素不幂零。两个幂零变换生成的李代数也不必幂零：$\mathfrak{sl}_2$ 中 $e,f$ 都是幂零矩阵，但它们生成整个 $\mathfrak{sl}_2$（$[e,f]=h$），是单李代数。至于 Killing 型，幂零李代数的 Killing 型恒为零，非零时一定退化。

## [tf] 难度4
若复李代数 $\mathfrak g$ 的 Killing 型恒为零，则 $\mathfrak g$ 是幂零李代数。

= 错

### 解析
由 Cartan 判别法，Killing 型恒为零只能推出 $\mathfrak g$ 可解。反例：取三维复李代数 $\mathfrak g=\operatorname{span}\{x,y,z\}$，$[x,y]=y$，$[x,z]=iz$，$[y,z]=0$（Jacobi 恒等式容易验证）。在基 $(x,y,z)$ 下 $\operatorname{ad}_x=\operatorname{diag}(0,1,i)$，所以 $\kappa(x,x)=0+1+i^2=0$；$\operatorname{ad}_y$、$\operatorname{ad}_z$ 把 $\mathfrak g$ 映进 $\operatorname{span}\{y,z\}$ 并零化 $\operatorname{span}\{y,z\}$，由此可验证其余的 $\kappa$ 值全为零。但 $\operatorname{ad}_x$ 有非零特征值，不幂零，由 Engel 定理 $\mathfrak g$ 不幂零。

## [open] 难度4
设 $k$ 是特征零的代数闭域，$\mathfrak g$ 是 $k$ 上的有限维可解李代数。用 Lie 定理和 Engel 定理证明：$[\mathfrak g,\mathfrak g]$ 是幂零李代数。

### 解析
考虑伴随表示 $\operatorname{ad}:\mathfrak g\to\mathfrak{gl}(\mathfrak g)$。它的像 $\operatorname{ad}\mathfrak g$ 是可解李代数的同态像，仍可解。由 Lie 定理的推论，存在 $\mathfrak g$ 的一组基，使所有 $\operatorname{ad}_x$（$x\in\mathfrak g$）同时是上三角矩阵。

两个上三角矩阵的换位子是严格上三角的。对 $x,y\in\mathfrak g$，$\operatorname{ad}_{[x,y]}=[\operatorname{ad}_x,\operatorname{ad}_y]$ 严格上三角；$[\mathfrak g,\mathfrak g]$ 的元素是这种 $[x,y]$ 的线性组合，所以对每个 $u\in[\mathfrak g,\mathfrak g]$，$\operatorname{ad}_u$ 在 $\mathfrak g$ 上严格上三角，从而幂零。

$[\mathfrak g,\mathfrak g]$ 是 $\operatorname{ad}_u$ 的不变子空间，幂零变换限制在不变子空间上仍幂零。所以对每个 $u\in[\mathfrak g,\mathfrak g]$，$u$ 在李代数 $[\mathfrak g,\mathfrak g]$ 上的伴随作用幂零。由 Engel 定理，$[\mathfrak g,\mathfrak g]$ 幂零。

（反过来，若 $[\mathfrak g,\mathfrak g]$ 幂零，则它可解，而 $\mathfrak g/[\mathfrak g,\mathfrak g]$ 交换，所以 $\mathfrak g$ 可解。）

## [open] 难度4
设 $\kappa$ 是李代数 $\mathfrak g$ 的 Killing 型。证明：(1) $\kappa([x,y],z)=\kappa(x,[y,z])$；(2) 若 $I$ 是理想，则 $I^\perp=\{x\in\mathfrak g:\kappa(x,I)=0\}$ 也是理想；(3) 若 $\kappa$ 非退化，则 $\mathfrak g$ 没有非零的交换理想。

### 解析
(1) 记 $A=\operatorname{ad}_x$，$B=\operatorname{ad}_y$，$C=\operatorname{ad}_z$。由 Jacobi 恒等式，$\operatorname{ad}_{[x,y]}=AB-BA$，$\operatorname{ad}_{[y,z]}=BC-CB$。于是

$$\kappa([x,y],z)=\operatorname{tr}(ABC)-\operatorname{tr}(BAC),\qquad\kappa(x,[y,z])=\operatorname{tr}(ABC)-\operatorname{tr}(ACB).$$

由迹的轮换不变性 $\operatorname{tr}(BAC)=\operatorname{tr}(ACB)$，两式相等。

(2) 设 $x\in I^\perp$，$y\in\mathfrak g$，要证 $[x,y]\in I^\perp$。对任意 $z\in I$，$\kappa([x,y],z)=\kappa(x,[y,z])$，而 $[y,z]\in I$（$I$ 是理想），所以右边为零。

(3) 设 $\mathfrak a$ 是交换理想，$a\in\mathfrak a$，$y\in\mathfrak g$，令 $T=\operatorname{ad}_a\operatorname{ad}_y$。对任意 $u\in\mathfrak g$，$T(u)=[a,[y,u]]\in\mathfrak a$（$\mathfrak a$ 是理想）；对 $u\in\mathfrak a$，$[y,u]\in\mathfrak a$，$T(u)=[a,[y,u]]=0$（$\mathfrak a$ 交换）。所以 $T^2=0$，$T$ 幂零，$\kappa(a,y)=\operatorname{tr}T=0$。$y$ 任意，故 $a\in\mathfrak g^\perp$。$\kappa$ 非退化即 $\mathfrak g^\perp=0$，所以 $a=0$，$\mathfrak a=0$。

## [open] 难度5
设 $\mathfrak g$ 是特征零的域上的半单李代数。证明 $\mathfrak g$ 的每个导子都是内导子，即 $\operatorname{Der}\mathfrak g=\operatorname{ad}\mathfrak g$。（导子指满足 $\delta[x,y]=[\delta x,y]+[x,\delta y]$ 的线性映射 $\delta:\mathfrak g\to\mathfrak g$；全体导子在换位子下构成李代数 $\operatorname{Der}\mathfrak g$。）

### 解析
记 $D=\operatorname{Der}\mathfrak g$，$M=\operatorname{ad}\mathfrak g\subseteq D$（Jacobi 恒等式说明每个 $\operatorname{ad}_x$ 是导子）。

**第一步：$M\cong\mathfrak g$，且 $M$ 是 $D$ 的理想。** $\ker\operatorname{ad}=Z(\mathfrak g)$ 是交换理想，$\mathfrak g$ 半单故 $Z(\mathfrak g)=0$，$\operatorname{ad}:\mathfrak g\to M$ 是同构。对 $\delta\in D$、$x,y\in\mathfrak g$，

$$[\delta,\operatorname{ad}_x](y)=\delta[x,y]-[x,\delta y]=[\delta x,y],$$

即 $[\delta,\operatorname{ad}_x]=\operatorname{ad}_{\delta x}\in M$。

**第二步：$M\cap M^\perp=0$。** 这里 $M^\perp$ 是 $M$ 关于 $D$ 的 Killing 型 $\kappa_D$ 的正交补，它是 $D$ 的理想。因为 $M$ 是理想，$\kappa_M=\kappa_D|_{M}$；$M\cong\mathfrak g$ 半单，由 Cartan 判别法 $\kappa_M$ 非退化。若 $m\in M\cap M^\perp$，则 $\kappa_M(m,M)=0$，故 $m=0$。

**第三步：$M^\perp=0$。** 设 $\delta\in M^\perp$。$M$ 与 $M^\perp$ 都是理想，所以 $[\delta,\operatorname{ad}_x]\in M\cap M^\perp=0$，即 $\operatorname{ad}_{\delta x}=0$ 对一切 $x$ 成立。$\operatorname{ad}$ 是单射，故 $\delta x=0$，$\delta=0$。

**第四步：维数。** $M^\perp$ 是线性映射 $D\to M^*$，$\delta\mapsto\kappa_D(\delta,\cdot)|_M$ 的核，所以 $\dim M^\perp\ge\dim D-\dim M$。由 $M^\perp=0$ 得 $\dim D\le\dim M$，结合 $M\subseteq D$ 即 $D=M$。
