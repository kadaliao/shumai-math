---
id: g-lie-roots
summary: 根空间分解把复半单李代数变成根系；Weyl 群与 Dynkin 图刻画根系，给出单李代数的分类。
---

# 直觉

研究一个线性变换，第一步是找特征向量，把它对角化。研究一个李代数 $\mathfrak g$ 可以做同样的事：找尽量多的、两两交换的、可对角化的元素，让它们通过 $\operatorname{ad}$ 同时作用在 $\mathfrak g$ 自己身上，再把 $\mathfrak g$ 分解成公共特征子空间。对 $\mathfrak{sl}_n$，这样的元素就是对角矩阵 $h=\operatorname{diag}(h_1,\dots,h_n)$：

$$[h,E_{ij}]=(h_i-h_j)E_{ij}.$$

每个矩阵单位 $E_{ij}$（$i\ne j$）都是公共特征向量，“特征值”不是一个数，而是 $h$ 的线性函数 $h\mapsto h_i-h_j$。这些线性函数叫做**根**。

根是有限个向量，画出来非常对称。$\mathfrak{sl}_3$ 有六个根，构成一个正六边形的顶点：

```geo
点: o(0,0) a(2,0) b(-1,1.73) c(1,1.73) d(-2,0) e(1,-1.73) f(-1,-1.73)
箭头: o-a o-b o-c o-d o-e o-f
文字: (2.6,0) α1
文字: (-1.3,2.1) α2
文字: (1.5,2.1) α1+α2
```

李代数的括号对应根的加法：$[E_{12},E_{23}]=E_{13}$ 对应图中 $\alpha_1+\alpha_2$。整个乘法表几乎都写在这张图里。

更要紧的是，根的几何受到极强的限制：任意两个根的夹角只能是 $90^\circ$、$60^\circ$、$45^\circ$、$30^\circ$ 或它们的补角。限制强到可以把所有可能的图形列成清单——四个无限系列 $A_n,B_n,C_n,D_n$ 和五个例外 $E_6,E_7,E_8,F_4,G_2$，每一个用一张几个圆点的小图（Dynkin 图）就能记住。这张清单就是复单李代数的分类。

# 讲解

全节约定：$\mathfrak g$ 是 $\C$ 上的有限维半单李代数，$\kappa$ 是它的 Killing 型。

## Cartan 子代数

元素 $x\in\mathfrak g$ 称为**半单元**，如果 $\operatorname{ad}_x$ 可对角化。由半单元组成的子代数称为**环面子代数**；可以证明环面子代数一定交换。

**定义** 极大的环面子代数称为 $\mathfrak g$ 的 **Cartan 子代数**，记作 $\mathfrak h$。

基本事实：

- $\mathfrak h\ne0$。否则 $\mathfrak g$ 的每个元素都 $\operatorname{ad}$-幂零（这里用到：半单李代数中每个元素可以唯一分解成互相交换的半单元与 $\operatorname{ad}$-幂零元之和），由 Engel 定理 $\mathfrak g$ 幂零，与半单矛盾。
- $\mathfrak h$ 等于自己的中心化子：$\{x\in\mathfrak g:[x,\mathfrak h]=0\}=\mathfrak h$。
- 任意两个 Cartan 子代数可以用 $\mathfrak g$ 的一个内自同构互相变换。所以 $\dim\mathfrak h$ 不依赖于选取，称为 $\mathfrak g$ 的**秩**；下面构造的根系也不依赖于选取。

例：$\mathfrak{sl}_n$ 中迹零的对角矩阵全体是 Cartan 子代数，秩为 $n-1$。

## 根空间分解

$\{\operatorname{ad}_h:h\in\mathfrak h\}$ 是一族两两交换的可对角化变换，可以同时对角化。对 $\alpha\in\mathfrak h^*$ 记

$$\mathfrak g_\alpha=\{x\in\mathfrak g:\ [h,x]=\alpha(h)x,\ \forall h\in\mathfrak h\}.$$

使 $\mathfrak g_\alpha\ne0$ 的非零 $\alpha$ 称为**根**，全体根记作 $\Phi$。由 $\mathfrak g_0=\mathfrak h$ 得到**根空间分解**

$$\mathfrak g=\mathfrak h\oplus\bigoplus_{\alpha\in\Phi}\mathfrak g_\alpha.$$

**定理** 根空间分解有如下性质。

1. $[\mathfrak g_\alpha,\mathfrak g_\beta]\subseteq\mathfrak g_{\alpha+\beta}$（Jacobi 恒等式的直接推论）。
2. 若 $\alpha+\beta\ne0$，则 $\kappa(\mathfrak g_\alpha,\mathfrak g_\beta)=0$。因此 $\kappa$ 限制在 $\mathfrak h$ 上非退化，$\mathfrak g_\alpha$ 与 $\mathfrak g_{-\alpha}$ 通过 $\kappa$ 配对。
3. $\Phi$ 张成 $\mathfrak h^*$；若 $\alpha\in\Phi$ 则 $-\alpha\in\Phi$。
4. 每个根空间都是一维的：$\dim\mathfrak g_\alpha=1$；$\alpha$ 的倍数中只有 $\pm\alpha$ 是根。
5. 对每个根 $\alpha$，存在 $e_\alpha\in\mathfrak g_\alpha$、$f_\alpha\in\mathfrak g_{-\alpha}$，使 $h_\alpha=[e_\alpha,f_\alpha]\in\mathfrak h$ 满足 $\alpha(h_\alpha)=2$。于是 $e_\alpha,h_\alpha,f_\alpha$ 张成一个同构于 $\mathfrak{sl}_2$ 的子代数。$h_\alpha$ 由 $\alpha$ 唯一决定，称为**余根**。
6. 对任意根 $\alpha,\beta$，$\beta(h_\alpha)\in\Z$，且 $\beta-\beta(h_\alpha)\alpha\in\Phi$。
7. 若 $\alpha,\beta,\alpha+\beta$ 都是根，则 $[\mathfrak g_\alpha,\mathfrak g_\beta]=\mathfrak g_{\alpha+\beta}$。

由第 4 条立刻得到维数公式 $\dim\mathfrak g=\operatorname{rank}\mathfrak g+|\Phi|$。

第 2 条的证明很短：取 $h$ 使 $(\alpha+\beta)(h)\ne0$，由不变性 $\alpha(h)\kappa(x,y)=\kappa([h,x],y)=-\kappa(x,[h,y])=-\beta(h)\kappa(x,y)$，故 $\kappa(x,y)=0$。第 4 到第 6 条的证明都是把 $\mathfrak g$ 看成 $\mathfrak{sl}_2$-三元组 $\{e_\alpha,h_\alpha,f_\alpha\}$ 的表示，再利用 $\mathfrak{sl}_2$ 的有限维表示中 $h$ 的特征值都是整数且关于 $0$ 对称这一事实。这正是 $\beta(h_\alpha)$ 是整数的来源。

**内积。** $\kappa|_{\mathfrak h}$ 非退化，给出同构 $\mathfrak h^*\cong\mathfrak h$：$\lambda\mapsto t_\lambda$，其中 $\kappa(t_\lambda,h)=\lambda(h)$。在 $\mathfrak h^*$ 上定义 $(\lambda,\mu)=\kappa(t_\lambda,t_\mu)$。可以证明 $h_\alpha=\dfrac{2t_\alpha}{(\alpha,\alpha)}$，于是

$$\beta(h_\alpha)=\frac{2(\beta,\alpha)}{(\alpha,\alpha)}=:\langle\beta,\alpha^\vee\rangle.$$

进一步，根的实线性组合构成的实向量空间 $E=\R\Phi$ 满足 $\dim_\R E=\dim_\C\mathfrak h$，并且 $(\cdot,\cdot)$ 在 $E$ 上是**正定**的。所以根可以当作欧氏空间里的向量来画。

## 根系

把上面的性质抽象出来：

**定义** 欧氏空间 $E$ 中的有限子集 $\Phi$ 称为（既约）**根系**，如果

- (R1) $0\notin\Phi$，且 $\Phi$ 张成 $E$；
- (R2) 若 $\alpha\in\Phi$，则 $\alpha$ 的倍数中属于 $\Phi$ 的只有 $\pm\alpha$；
- (R3) 对每个 $\alpha\in\Phi$，关于 $\alpha$ 的垂直超平面的反射 $s_\alpha(\beta)=\beta-\langle\beta,\alpha^\vee\rangle\alpha$ 保持 $\Phi$；
- (R4) 对任意 $\alpha,\beta\in\Phi$，$\langle\beta,\alpha^\vee\rangle=\dfrac{2(\beta,\alpha)}{(\alpha,\alpha)}\in\Z$。

$\dim E$ 称为根系的秩。上一小节的定理说：半单李代数的根构成一个根系。

**夹角的限制。** 设 $\alpha,\beta$ 不成比例，夹角为 $\theta$。则

$$\langle\alpha,\beta^\vee\rangle\langle\beta,\alpha^\vee\rangle=4\cos^2\theta\in\{0,1,2,3\},$$

因为左边是整数，而右边严格小于 $4$。设 $|\beta|\ge|\alpha|$，只有四种可能：

| $4\cos^2\theta$ | 夹角 $\theta$ | $\lvert\beta\rvert^2/\lvert\alpha\rvert^2$ |
| --- | --- | --- |
| $0$ | $90^\circ$ | 不受限制 |
| $1$ | $60^\circ$ 或 $120^\circ$ | $1$ |
| $2$ | $45^\circ$ 或 $135^\circ$ | $2$ |
| $3$ | $30^\circ$ 或 $150^\circ$ | $3$ |

由此秩 $2$ 的根系只有四个：$A_1\times A_1$（$4$ 个根）、$A_2$（$6$ 个）、$B_2$（$8$ 个）、$G_2$（$12$ 个）。

**根链。** 对不成比例的根 $\alpha,\beta$，形如 $\beta+k\alpha$（$k\in\Z$）的根构成一条不间断的链 $\beta-r\alpha,\dots,\beta+q\alpha$，并且 $r-q=\langle\beta,\alpha^\vee\rangle$。链长不超过 $4$。

## 单根与 Weyl 群

**定义** 子集 $\Delta=\{\alpha_1,\dots,\alpha_l\}\subseteq\Phi$ 称为一组**单根**（基），如果 $\Delta$ 是 $E$ 的基，并且每个根写成 $\sum k_i\alpha_i$ 时，系数 $k_i$ 是全部 $\ge0$ 或全部 $\le0$ 的整数。系数全非负的根称为**正根**，全体记作 $\Phi^+$；$\Phi=\Phi^+\sqcup(-\Phi^+)$。

单根总是存在：取一个不与任何根垂直的向量 $\gamma$，令 $\Phi^+=\{\alpha:(\gamma,\alpha)>0\}$，其中不能写成两个正根之和的那些就构成一组单根。不同的单根之间夹角都是钝角或直角：$(\alpha_i,\alpha_j)\le0$（$i\ne j$，见题库）。

**定义** 由全体反射 $s_\alpha$（$\alpha\in\Phi$）生成的群 $W\subseteq O(E)$ 称为 **Weyl 群**。

$W$ 把 $\Phi$ 映到自身，且 $\Phi$ 张成 $E$，所以 $W$ 嵌入 $\Phi$ 的置换群，是有限群。

**定理** 取定单根 $\Delta$。

1. $W$ 由单反射 $s_i=s_{\alpha_i}$ 生成。
2. 每个根都能被 $W$ 的某个元素变成单根。
3. $W$ 在全体单根组上的作用单可迁：任给两组单根，恰有一个 $w\in W$ 把一组变成另一组。
4. $w$ 写成单反射乘积的最短长度 $\ell(w)$ 等于被 $w$ 变成负根的正根的个数。特别地存在唯一的最长元 $w_0$，$\ell(w_0)=|\Phi^+|$，$w_0(\Phi^+)=-\Phi^+$。

例：$\mathfrak{sl}_n$ 的根是 $\epsilon_i-\epsilon_j$（$\epsilon_i$ 取对角矩阵的第 $i$ 个对角元），$s_{\epsilon_i-\epsilon_j}$ 交换 $\epsilon_i$ 与 $\epsilon_j$，所以 $W\cong S_n$。取单根 $\alpha_i=\epsilon_i-\epsilon_{i+1}$，单反射就是相邻对换，$\ell(w)$ 是置换的逆序数。

## Cartan 矩阵与 Dynkin 图

取定单根 $\alpha_1,\dots,\alpha_l$，**Cartan 矩阵** $A=(a_{ij})$ 定义为

$$a_{ij}=\alpha_j(h_{\alpha_i})=\langle\alpha_j,\alpha_i^\vee\rangle=\frac{2(\alpha_i,\alpha_j)}{(\alpha_i,\alpha_i)}.$$

对角元 $a_{ii}=2$，非对角元 $a_{ij}\in\{0,-1,-2,-3\}$，且 $a_{ij}=0\Leftrightarrow a_{ji}=0$。Cartan 矩阵一般**不对称**。（有的文献把这里的 $a_{ji}$ 记作 $a_{ij}$，两种约定相差一个转置，查表时要先看清定义。）

**Dynkin 图**把 Cartan 矩阵画成图：每个单根画一个点；点 $i$ 与点 $j$ 之间连 $a_{ij}a_{ji}\in\{0,1,2,3\}$ 条边；多重边上画一个箭头，指向**较短**的那个根。按本节的约定，若 $\alpha_i$ 长、$\alpha_j$ 短，则 $a_{ij}=-1$，$a_{ji}=-2$ 或 $-3$。

根系称为**不可约**的，如果它不能分成两个互相垂直的非空子集；这等价于 Dynkin 图连通，也等价于对应的李代数是单的。

**定理（分类）** 不可约根系的 Dynkin 图恰为下表中的图；不同的图给出不同构的根系。

| 型 | Dynkin 图 | 李代数 | 维数 | 根的个数 | $\lvert W\rvert$ |
| --- | --- | --- | --- | --- | --- |
| $A_n$（$n\ge1$） | ○—○—⋯—○ | $\mathfrak{sl}_{n+1}$ | $n(n+2)$ | $n(n+1)$ | $(n+1)!$ |
| $B_n$（$n\ge2$） | ○—○—⋯—○⇒○ | $\mathfrak{so}_{2n+1}$ | $n(2n+1)$ | $2n^2$ | $2^n\,n!$ |
| $C_n$（$n\ge3$） | ○—○—⋯—○⇐○ | $\mathfrak{sp}_{2n}$ | $n(2n+1)$ | $2n^2$ | $2^n\,n!$ |
| $D_n$（$n\ge4$） | 链的末端分叉成两个点 | $\mathfrak{so}_{2n}$ | $n(2n-1)$ | $2n(n-1)$ | $2^{n-1}n!$ |
| $E_6$ | $5$ 个点的链，中间的点上再挂一个点 | 例外 | $78$ | $72$ | $51840$ |
| $E_7$ | $6$ 个点的链，从一端数第 $3$ 个点上再挂一个点 | 例外 | $133$ | $126$ | $2903040$ |
| $E_8$ | $7$ 个点的链，从一端数第 $3$ 个点上再挂一个点 | 例外 | $248$ | $240$ | $696729600$ |
| $F_4$ | ○—○⇒○—○ | 例外 | $52$ | $48$ | $1152$ |
| $G_2$ | ○⇛○（三重边） | 例外 | $14$ | $12$ | $12$ |

下标是秩（点的个数），维数 $=$ 秩 $+$ 根的个数。四个经典系列的根可以用 $\R^n$ 的标准正交基 $e_i$ 写出：

- $A_n$：$e_i-e_j$（$i\ne j$，$1\le i,j\le n+1$），落在超平面 $\sum x_i=0$ 上；
- $B_n$：$\pm e_i\pm e_j$（$i<j$）与 $\pm e_i$；
- $C_n$：$\pm e_i\pm e_j$（$i<j$）与 $\pm2e_i$；
- $D_n$：$\pm e_i\pm e_j$（$i<j$）。

对 $n$ 的限制是为了避免重复：$B_2=C_2$，$D_3=A_3$，而 $D_2=A_1\times A_1$ 不连通。这些重合对应低维的“意外同构” $\mathfrak{so}_5\cong\mathfrak{sp}_4$、$\mathfrak{so}_6\cong\mathfrak{sl}_4$、$\mathfrak{so}_4\cong\mathfrak{sl}_2\oplus\mathfrak{sl}_2$。

**证明思路。** 令 $\varepsilon_i=\alpha_i/|\alpha_i|$，则 $(\varepsilon_i,\varepsilon_j)\le0$，且 $4(\varepsilon_i,\varepsilon_j)^2$ 等于 $i,j$ 之间的边数。全部限制来自内积的正定性：

1. $0<\big|\sum_i\varepsilon_i\big|^2=l+\sum_{i<j}2(\varepsilon_i,\varepsilon_j)$，而每对相连的点贡献 $2(\varepsilon_i,\varepsilon_j)\le-1$，所以相连的点对少于 $l$ 对。对任意子图同样成立，故图中**没有圈**。
2. 与同一个点 $\varepsilon$ 相连的点 $\eta_1,\dots,\eta_k$ 两两垂直（无圈），$\varepsilon$ 又不在它们张成的空间里，所以 $\sum_i(\varepsilon,\eta_i)^2<1$：**每个点发出的边数（计重数）至多为 $3$**。
3. 把一段单边的链缩成一个点，得到的图仍满足同样的条件。结合第 2 步：三重边只能单独出现（$G_2$）；二重边与分叉点至多有一个，且不能并存。
4. 对剩下的“一条链带一个二重边”和“三条链交于一点”两种形状，直接用正定性估计各段链的长度，就得到表中的图。

**定理（存在与唯一）** 根系同构的复半单李代数同构；每个根系都是某个复半单李代数的根系。所以复单李代数与连通 Dynkin 图一一对应。

存在性可以由 Cartan 矩阵直接写出（Serre）：$\mathfrak g$ 由 $e_i,f_i,h_i$（$1\le i\le l$）生成，关系为

$$[h_i,h_j]=0,\quad[e_i,f_j]=\delta_{ij}h_i,\quad[h_i,e_j]=a_{ij}e_j,\quad[h_i,f_j]=-a_{ij}f_j,$$

$$(\operatorname{ad}e_i)^{1-a_{ij}}e_j=0,\qquad(\operatorname{ad}f_i)^{1-a_{ij}}f_j=0\qquad(i\ne j).$$

最后两个关系就是根链的长度：从 $\alpha_j$ 出发沿 $\alpha_i$ 方向恰好能走 $-a_{ij}$ 步。

# 例题

## 例 1：$\mathfrak{sl}_3$ 的根系

求 $\mathfrak{sl}_3(\C)$ 关于对角 Cartan 子代数的根空间分解、单根、Cartan 矩阵和 Weyl 群。

### 解

**根空间分解。** $\mathfrak h=\{\operatorname{diag}(h_1,h_2,h_3):h_1+h_2+h_3=0\}$，$\dim\mathfrak h=2$。记 $\epsilon_i(h)=h_i$。由 $[h,E_{ij}]=(h_i-h_j)E_{ij}$，根是

$$\Phi=\{\epsilon_i-\epsilon_j:\ i\ne j\},\qquad\mathfrak g_{\epsilon_i-\epsilon_j}=\C E_{ij}.$$

共 $6$ 个根，$\dim\mathfrak{sl}_3=8=2+6$。

**单根。** 取 $\alpha_1=\epsilon_1-\epsilon_2$，$\alpha_2=\epsilon_2-\epsilon_3$。则 $\epsilon_1-\epsilon_3=\alpha_1+\alpha_2$，正根为 $\alpha_1,\alpha_2,\alpha_1+\alpha_2$，其余三个是它们的负元，符合单根的定义。

**余根与 Cartan 矩阵。** $[E_{12},E_{21}]=E_{11}-E_{22}$，且 $\alpha_1(E_{11}-E_{22})=2$，所以 $h_{\alpha_1}=\operatorname{diag}(1,-1,0)$；同理 $h_{\alpha_2}=\operatorname{diag}(0,1,-1)$。于是 $a_{12}=\alpha_2(h_{\alpha_1})=-1-0=-1$，$a_{21}=\alpha_1(h_{\alpha_2})=0-1=-1$：

$$A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}.$$

$a_{12}a_{21}=1=4\cos^2\theta$，且 $(\alpha_1,\alpha_2)<0$，所以夹角 $120^\circ$，两根等长。Dynkin 图是一条单边连接的两个点，即 $A_2$ 型。

**Weyl 群。** $s_{\alpha_1}(\alpha_2)=\alpha_2-\langle\alpha_2,\alpha_1^\vee\rangle\alpha_1=\alpha_1+\alpha_2$。在 $\epsilon_i$ 上，$s_{\alpha_1}$ 交换 $\epsilon_1,\epsilon_2$，$s_{\alpha_2}$ 交换 $\epsilon_2,\epsilon_3$，它们生成 $S_3$，$|W|=6$。（正六边形本身有 $12$ 个对称，$W$ 是其中由三个反射 $s_\alpha$ 生成的那一半。）最长元 $w_0$ 把 $\epsilon_1,\epsilon_2,\epsilon_3$ 倒序，把三个正根都变成负根，$\ell(w_0)=3=|\Phi^+|$。

**括号与根的加法。** $[E_{12},E_{23}]=E_{13}$ 说明 $[\mathfrak g_{\alpha_1},\mathfrak g_{\alpha_2}]=\mathfrak g_{\alpha_1+\alpha_2}$；而 $[E_{12},E_{13}]=0$，因为 $2\alpha_1+\alpha_2$ 不是根。

## 例 2：$B_2$ 型根系

在 $\R^2$ 中取 $\Phi=\{\pm e_1,\ \pm e_2,\ \pm e_1\pm e_2\}$（共 $8$ 个向量）。求一组单根、Cartan 矩阵、Dynkin 图、Weyl 群，并写出一条长为 $3$ 的根链。

### 解

```geo
点: o(0,0) a(2,0) b(0,2) c(-2,0) d(0,-2) e(2,2) f(-2,2) g(-2,-2) h(2,-2)
箭头: o-a o-b o-c o-d o-e o-f o-g o-h
文字: (2.7,-2.2) α1
文字: (0,2.5) α2
```

**单根。** 取 $\gamma=(2,1)$，它不与任何根垂直。与 $\gamma$ 内积为正的根是 $e_1,\ e_2,\ e_1+e_2,\ e_1-e_2$，这就是 $\Phi^+$。其中 $e_1=(e_1-e_2)+e_2$ 是两个正根之和，$e_1+e_2$ 是正根 $e_1$ 与 $e_2$ 之和，都可以分解；剩下不可分解的两个是单根：

$$\alpha_1=e_1-e_2\ (\text{长根}),\qquad\alpha_2=e_2\ (\text{短根}).$$

四个正根是 $\alpha_1,\ \alpha_2,\ \alpha_1+\alpha_2=e_1,\ \alpha_1+2\alpha_2=e_1+e_2$。

**Cartan 矩阵。** $(\alpha_1,\alpha_1)=2$，$(\alpha_2,\alpha_2)=1$，$(\alpha_1,\alpha_2)=-1$，所以

$$a_{12}=\frac{2(\alpha_1,\alpha_2)}{(\alpha_1,\alpha_1)}=-1,\qquad a_{21}=\frac{2(\alpha_1,\alpha_2)}{(\alpha_2,\alpha_2)}=-2,\qquad A=\begin{pmatrix}2&-1\\-2&2\end{pmatrix}.$$

$a_{12}a_{21}=2$：夹角满足 $4\cos^2\theta=2$ 且为钝角，$\theta=135^\circ$，长度平方之比为 $2$。Dynkin 图是两个点之间连二重边，箭头从 $\alpha_1$ 指向较短的 $\alpha_2$。

**Weyl 群。** $s_{\alpha_1}$ 是关于直线 $x_1=x_2$ 的反射（交换 $e_1,e_2$），$s_{\alpha_2}$ 把 $e_2$ 变号。它们生成正方形的对称群，即 $8$ 阶二面体群，与表中 $2^2\cdot2!=8$ 一致。

**根链。** 过 $\alpha_1$ 的 $\alpha_2$-链是 $\alpha_1,\ \alpha_1+\alpha_2,\ \alpha_1+2\alpha_2$（$\alpha_1-\alpha_2$ 与 $\alpha_1+3\alpha_2$ 都不是根），即 $r=0$，$q=2$，确有 $r-q=-2=\langle\alpha_1,\alpha_2^\vee\rangle=a_{21}$。

对应的单李代数维数是 $2+8=10$，它是 $\mathfrak{so}_5\cong\mathfrak{sp}_4$。

## 例 3：从 Cartan 矩阵读出类型

按本节的约定 $a_{ij}=\dfrac{2(\alpha_i,\alpha_j)}{(\alpha_i,\alpha_i)}$，某个单李代数的 Cartan 矩阵是

$$A=\begin{pmatrix}2&-1&0\\-1&2&-2\\0&-1&2\end{pmatrix}.$$

判断它的类型，并求李代数的维数。

### 解

**画图。** $a_{12}a_{21}=1$：点 $1$、$2$ 之间一条边。$a_{23}a_{32}=2$：点 $2$、$3$ 之间二重边。$a_{13}=0$：点 $1$、$3$ 不相连。所以图是一条三个点的链，末端是二重边，只可能是 $B_3$ 或 $C_3$，区别在箭头方向。

**比较长度。** 由定义 $\dfrac{a_{23}}{a_{32}}=\dfrac{(\alpha_3,\alpha_3)}{(\alpha_2,\alpha_2)}=\dfrac{-2}{-1}=2$，所以 $\alpha_3$ 是长根，$\alpha_2$ 是短根；又 $a_{12}=a_{21}$，$\alpha_1$ 与 $\alpha_2$ 等长。即两个短根、末端一个长根，箭头由末端指向链内：○—○⇐○。

**结论。** 这是 $C_3$ 型（单根可取 $e_1-e_2,\ e_2-e_3,\ 2e_3$），对应 $\mathfrak{sp}_6$，维数 $n(2n+1)=21$，有 $18$ 个根。若把矩阵转置，同样的推理给出 $B_3$ 型，即 $\mathfrak{so}_7$。两者维数相同、Weyl 群相同，但根系不同构：$B_3$ 有 $6$ 个短根，$C_3$ 有 $12$ 个短根。

# 易错点

- 把根和根向量混为一谈。根 $\alpha$ 是 $\mathfrak h$ 上的线性函数，属于 $\mathfrak h^*$；根向量 $e_\alpha$ 是 $\mathfrak g$ 的元素，属于 $\mathfrak g_\alpha$。$0$ 不算根，$\mathfrak g_0=\mathfrak h$ 的维数是秩而不是 $1$。
- 以为两个根的和还是根。$\alpha+\beta$ 可以不是根，此时（若 $\alpha+\beta\ne0$）$[\mathfrak g_\alpha,\mathfrak g_\beta]=0$。特别地 $2\alpha$ 永远不是根。
- 把 Cartan 子代数理解成“极大交换子代数”。$\mathfrak{sl}_2$ 中 $\C e$ 是极大交换子代数，但 $e$ 是幂零元，$\C e$ 不是 Cartan 子代数；要求的是由**半单元**组成。
- 认为 Cartan 矩阵对称，或记错箭头方向。$a_{ij}$ 与 $a_{ji}$ 之比等于两个根长度平方之比；箭头指向短根；不同文献的 $a_{ij}$ 可能差一个转置。
- 把 $B_n$ 与 $C_n$ 当成同一个。它们的 Weyl 群同构、维数相同，但长短根互换，$n\ge3$ 时根系不同构，$\mathfrak{so}_{2n+1}\not\cong\mathfrak{sp}_{2n}$。

# 题库

## [fill] 难度1
$\mathfrak{sl}_4(\C)$ 的根的个数是 ____。

= 12

### 解析
根是 $\epsilon_i-\epsilon_j$（$i\ne j$，$1\le i,j\le4$），共 $4\times3=12$ 个。也可以用维数公式：$\dim\mathfrak{sl}_4=15$，秩为 $3$，$15-3=12$。

## [choice] 难度2
$G_2$ 型复单李代数的维数是

- ( ) $8$
- ( ) $10$
- ( ) $12$
- (x) $14$

### 解析
$G_2$ 的秩为 $2$，根系有 $12$ 个根（$6$ 个长根、$6$ 个短根），维数 $=$ 秩 $+$ 根数 $=2+12=14$。选 $12$ 是忘了加上 Cartan 子代数的维数；$8$ 和 $10$ 分别是 $A_2$（$\mathfrak{sl}_3$）和 $B_2$（$\mathfrak{so}_5$）的维数。

## [tf] 难度2
设 $\alpha,\beta$ 是复半单李代数的两个根，且 $\alpha+\beta\ne0$，则 $\alpha+\beta$ 也是根。

= 错

### 解析
反例：取 $\beta=\alpha$，$2\alpha$ 不是根。又如 $\mathfrak{sl}_3$ 中 $\alpha_1$ 与 $\alpha_1+\alpha_2$ 都是根，但它们的和 $2\alpha_1+\alpha_2$ 不是根，相应地 $[E_{12},E_{13}]=0$。

## [choice] 难度2
根系中两个不成比例的根的夹角**不可能**是

- ( ) $30^\circ$
- ( ) $45^\circ$
- (x) $72^\circ$
- ( ) $120^\circ$

### 解析
$4\cos^2\theta=\langle\alpha,\beta^\vee\rangle\langle\beta,\alpha^\vee\rangle$ 必须是整数 $0,1,2,3$ 之一，对应 $\theta\in\{90^\circ,60^\circ,120^\circ,45^\circ,135^\circ,30^\circ,150^\circ\}$。$4\cos^272^\circ\approx0.38$ 不是整数。这就是根系里不会出现五重对称的原因。

## [fill] 难度3
$B_3$ 型根系的 Weyl 群的阶是 ____。

= 48

### 解析
$B_n$ 的根是 $\pm e_i\pm e_j$ 与 $\pm e_i$。Weyl 群由坐标的置换（$s_{e_i-e_j}$）和单个坐标的变号（$s_{e_i}$）生成，是全体“带符号的置换”，阶为 $2^n\,n!$。$n=3$ 时为 $8\times6=48$。

## [choice] 难度3
下列矩阵中，是 $G_2$ 型根系（关于某组单根的某个排序）的 Cartan 矩阵的是

- ( ) $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$
- ( ) $\begin{pmatrix}2&-1\\-2&2\end{pmatrix}$
- (x) $\begin{pmatrix}2&-1\\-3&2\end{pmatrix}$
- ( ) $\begin{pmatrix}2&-2\\-2&2\end{pmatrix}$

### 解析
$G_2$ 的两个单根夹角 $150^\circ$，$a_{12}a_{21}=4\cos^2150^\circ=3$，只有非对角元为 $-1,-3$ 的矩阵满足。非对角元为 $-1,-1$ 和 $-1,-2$ 的矩阵乘积是 $1$、$2$，分别是 $A_2$、$B_2$ 的 Cartan 矩阵。非对角元为 $-2,-2$ 的矩阵乘积是 $4$，意味着两个单根成比例（夹角 $180^\circ$），而且行列式为零，不是任何有限根系的 Cartan 矩阵。

## [multi] 难度3
设 $\mathfrak g$ 是复半单李代数，$\mathfrak h$ 是 Cartan 子代数，$\Phi$ 是根系。下列结论正确的有

- (x) 每个根空间 $\mathfrak g_\alpha$（$\alpha\in\Phi$）都是一维的
- (x) Killing 型限制在 $\mathfrak h$ 上非退化
- ( ) 若 $\alpha\in\Phi$，则 $2\alpha\in\Phi$
- (x) 若 $\alpha\in\Phi$，则 $-\alpha\in\Phi$

### 解析
三个正确的结论都是根空间分解定理的内容：$\kappa$ 把 $\mathfrak g_\alpha$ 与 $\mathfrak g_{-\alpha}$ 配对，所以 $-\alpha$ 必须是根，$\kappa|_{\mathfrak h}$ 非退化；根空间一维由 $\mathfrak{sl}_2$ 的表示论推出。同一论证还说明 $\alpha$ 的倍数中只有 $\pm\alpha$ 是根，所以 $2\alpha$ 不是根。

## [fill] 难度3
设 $\alpha,\beta$ 是根系中不成比例的两个根，$\langle\beta,\alpha^\vee\rangle=-2$，并且 $\beta-\alpha$ 不是根。则使 $\beta+q\alpha$ 是根的最大整数 $q=$ ____。

= 2

### 解析
过 $\beta$ 的 $\alpha$-链是 $\beta-r\alpha,\dots,\beta+q\alpha$，满足 $r-q=\langle\beta,\alpha^\vee\rangle$。$\beta-\alpha$ 不是根且链不间断，故 $r=0$，于是 $q=-\langle\beta,\alpha^\vee\rangle=2$。例 2 中 $\beta=\alpha_1$，$\alpha=\alpha_2$ 就是这种情形。

## [choice] 难度3
$B_2$ 型根系取单根 $\alpha_1$（长根）、$\alpha_2$（短根）。它的最高根（系数之和最大的正根）是

- ( ) $\alpha_1+\alpha_2$
- (x) $\alpha_1+2\alpha_2$
- ( ) $2\alpha_1+\alpha_2$
- ( ) $2\alpha_1+2\alpha_2$

### 解析
取 $\alpha_1=e_1-e_2$，$\alpha_2=e_2$，四个正根是 $\alpha_1$、$\alpha_2$、$\alpha_1+\alpha_2=e_1$、$\alpha_1+2\alpha_2=e_1+e_2$，最高的是 $\alpha_1+2\alpha_2$。$2\alpha_1+\alpha_2=2e_1-e_2$ 不是根：过短根 $\alpha_2$ 沿长根 $\alpha_1$ 方向只能走 $-a_{12}=1$ 步。$2\alpha_1+2\alpha_2=2e_1$ 是根 $e_1$ 的 $2$ 倍，也不是根。

## [tf] 难度3
$\mathfrak{sl}_2(\C)$ 中 $\C e$（$e=E_{12}$）是极大的交换子代数，因此它是 $\mathfrak{sl}_2(\C)$ 的一个 Cartan 子代数。

= 错

### 解析
$\C e$ 确实是极大交换子代数（与 $e$ 交换的元素只有 $e$ 的倍数），但 Cartan 子代数要求由半单元组成，而 $\operatorname{ad}_e$ 是幂零的、不可对角化。$\mathfrak{sl}_2$ 的 Cartan 子代数是 $\C h$ 及其共轭。“极大交换”既不是 Cartan 子代数的定义，也推不出它。

## [tf] 难度3
$\mathfrak{so}_6(\C)$ 与 $\mathfrak{sl}_4(\C)$ 同构。

= 对

### 解析
$\mathfrak{so}_6$ 的根系是 $D_3$：$\pm e_i\pm e_j$（$1\le i<j\le3$），共 $12$ 个根。它的 Dynkin 图是三个点的链，与 $A_3$ 相同（$D_n$ 的“分叉”在 $n=3$ 时退化成一条链）。根系同构的复半单李代数同构，所以 $\mathfrak{so}_6\cong\mathfrak{sl}_4$，两者维数都是 $15$。

## [choice] 难度4
下列各数中，**不可能**是秩为 $4$ 的复单李代数的维数的是

- ( ) $24$
- ( ) $28$
- ( ) $36$
- (x) $45$

### 解析
秩 $4$ 的连通 Dynkin 图有 $A_4,B_4,C_4,D_4,F_4$，维数依次为 $4\times6=24$、$4\times9=36$、$36$、$4\times7=28$、$52$。$45$ 不在其中；它是 $D_5$（$\mathfrak{so}_{10}$）的维数，但 $D_5$ 的秩是 $5$。

## [open] 难度4
设 $\alpha,\beta$ 是根系 $\Phi$ 中不成比例的两个根，$|\beta|\ge|\alpha|$，夹角为 $\theta$。证明 $4\cos^2\theta\in\{0,1,2,3\}$；并证明当 $4\cos^2\theta=p\ne0$ 时 $|\beta|^2/|\alpha|^2=p$。

### 解析
由定义

$$\langle\alpha,\beta^\vee\rangle\langle\beta,\alpha^\vee\rangle=\frac{2(\alpha,\beta)}{(\beta,\beta)}\cdot\frac{2(\alpha,\beta)}{(\alpha,\alpha)}=\frac{4(\alpha,\beta)^2}{|\alpha|^2|\beta|^2}=4\cos^2\theta.$$

左边是两个整数的乘积（公理 R4），所以 $4\cos^2\theta$ 是非负整数。由 Cauchy–Schwarz 不等式 $\cos^2\theta\le1$，等号仅当 $\alpha,\beta$ 成比例；现在它们不成比例，故 $4\cos^2\theta<4$，只能取 $0,1,2,3$。

设 $4\cos^2\theta=p\in\{1,2,3\}$。此时 $(\alpha,\beta)\ne0$，两个整数 $m=\langle\alpha,\beta^\vee\rangle$、$n=\langle\beta,\alpha^\vee\rangle$ 同号、非零，且 $mn=p$。它们的比值是

$$\frac nm=\frac{(\beta,\beta)}{(\alpha,\alpha)}=\frac{|\beta|^2}{|\alpha|^2}\ge1,$$

所以 $|n|\ge|m|$。$p\in\{1,2,3\}$ 分解成两个整数的乘积只有 $|m|=1$，$|n|=p$ 这一种（$p=1$ 时 $|m|=|n|=1$）。因此 $|\beta|^2/|\alpha|^2=|n|/|m|=p$。对应的夹角为 $\cos\theta=\pm\frac{\sqrt p}2$：$p=1,2,3$ 分别给出 $60^\circ/120^\circ$、$45^\circ/135^\circ$、$30^\circ/150^\circ$。

## [open] 难度5
设 $\Phi$ 是根系。(1) 证明：若 $\alpha,\beta\in\Phi$，$\alpha\ne\beta$ 且 $(\alpha,\beta)>0$，则 $\alpha-\beta\in\Phi$。(2) 设 $\Delta$ 是一组单根，证明不同的单根 $\alpha_i,\alpha_j$ 满足 $(\alpha_i,\alpha_j)\le0$。(3) 设 $\Phi$ 是复半单李代数 $\mathfrak g$ 的根系，$e_i\in\mathfrak g_{\alpha_i}$，$f_j\in\mathfrak g_{-\alpha_j}$，证明 $i\ne j$ 时 $[e_i,f_j]=0$。

### 解析
(1) $(\alpha,\beta)>0$ 排除了 $\beta=-\alpha$，又 $\alpha\ne\beta$，所以由 R2，$\alpha,\beta$ 不成比例。于是 $\langle\alpha,\beta^\vee\rangle\langle\beta,\alpha^\vee\rangle\in\{1,2,3\}$（不为 $0$ 是因为 $(\alpha,\beta)\ne0$），且两个因子都是正整数，其中必有一个等于 $1$。若 $\langle\alpha,\beta^\vee\rangle=1$，则 $s_\beta(\alpha)=\alpha-\beta\in\Phi$（R3）。若 $\langle\beta,\alpha^\vee\rangle=1$，则 $s_\alpha(\beta)=\beta-\alpha\in\Phi$，从而 $\alpha-\beta=-(\beta-\alpha)\in\Phi$。

(2) 反设 $(\alpha_i,\alpha_j)>0$，$i\ne j$。由 (1)，$\alpha_i-\alpha_j$ 是根。但它用单根表示时系数为 $+1$ 和 $-1$，既不是全非负也不是全非正；而 $\Delta$ 是基，表示唯一，这与单根的定义矛盾。

(3) 由 $[\mathfrak g_\alpha,\mathfrak g_\beta]\subseteq\mathfrak g_{\alpha+\beta}$，$[e_i,f_j]\in\mathfrak g_{\alpha_i-\alpha_j}$。$i\ne j$ 时 $\alpha_i-\alpha_j\ne0$，并且由 (2) 的论证它不是根（系数一正一负）。所以 $\mathfrak g_{\alpha_i-\alpha_j}=0$，$[e_i,f_j]=0$。这就是 Serre 关系 $[e_i,f_j]=\delta_{ij}h_i$ 中 $i\ne j$ 的部分。
