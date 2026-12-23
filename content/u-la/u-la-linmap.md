---
id: u-la-linmap
summary: 线性映射是保持加法与数乘的映射；学习核与像、秩-零化度定理，以及它在取定的基下的矩阵和换基公式。
---

# 直觉

把平面上每个点绕原点转 $30^\circ$，把空间中的点垂直投影到地面上，把多项式 $f$ 变成它的导数 $f'$。这三件事看上去毫不相干，却有一个共同点：先加再做，和先做再加，结果一样；先放大再做，和先做再放大，结果也一样。例如 $(f+g)'=f'+g'$，$(kf)'=kf'$。保持加法和数乘的映射就是**线性映射**。

这个条件看似平淡，约束力却非常强。平面上每个向量都是 $x_1e_1+x_2e_2$，所以 $T(x_1e_1+x_2e_2)=x_1T(e_1)+x_2T(e_2)$。只要知道 $e_1$、$e_2$ 被送到哪里，其余无穷多个向量的去处就全定了。下图中 $T(e_1)=(2,1)^{\mathrm T}$，$T(e_2)=(-1,1)^{\mathrm T}$，于是 $T(e_1+e_2)$ 只能是 $(1,2)^{\mathrm T}$，正方形变成平行四边形。把 $T(e_1)$、$T(e_2)$ 作为两列排在一起，就是矩阵 $\begin{pmatrix}2&-1\\1&1\end{pmatrix}$。**矩阵是线性映射在一组基下的记录**，这才是矩阵乘法那条古怪规则的真正来历。

```geo
点: o(0,0) a(1,0) c(1,1) b(0,1) q(6,1) r(5,2) s(3,1) t(4,0) m(1.6,0.6) n(2.8,0.6)
线段: a-c-b q-r-s
箭头: o-a o-b t-q t-s m-n
填充: o-a-c-b t-q-r-s
文字: (1,-0.3) e₁
文字: (-0.3,1) e₂
文字: (2.2,0.9) T
文字: (6.4,0.8) T(e₁)
文字: (2.8,1.35) T(e₂)
```

再看投影。空间是三维的，影子只有二维，少掉的一维到哪儿去了？竖直方向的向量全被压成了零。“被压成零的部分”的维数，加上“留下来的影子”的维数，正好等于原来的维数：$1+2=3$。这个朴素的守恒关系对所有有限维空间上的线性映射都成立，它就是这一节的中心定理。

# 讲解

本篇中 $V$、$W$ 是数域 $\F$（$\R$ 或 $\C$）上的向量空间。

## 定义与例子

**定义。** 映射 $T:V\to W$ 如果对任意 $u,v\in V$ 和 $k\in\F$ 都满足

$$T(u+v)=T(u)+T(v),\qquad T(kv)=kT(v),$$

就称 $T$ 是从 $V$ 到 $W$ 的**线性映射**。$W=V$ 时也称 $T$ 为 $V$ 上的**线性变换**。$T(v)$ 常简写作 $Tv$。

两个条件可以合成一个：$T(ku+lv)=kT(u)+lT(v)$。反复使用，得 $T\bigl(\sum k_iv_i\bigr)=\sum k_iT(v_i)$。在第二个条件中取 $k=0$，得 $T(0)=0$：**线性映射一定把零向量送到零向量**。

| 映射 | 是否线性 | 理由 |
| --- | --- | --- |
| $\F^n\to\F^m$，$x\mapsto Ax$（$A$ 是 $m\times n$ 矩阵） | 是 | $A(kx+ly)=kAx+lAy$ |
| $\F^{m\times n}\to\F^{n\times m}$，$X\mapsto X^{\mathrm T}$ | 是 | 转置的运算律 |
| $P_n\to P_{n-1}$（$n\ge1$），$f\mapsto f'$ | 是 | 求导法则 |
| $\F^n\to\F^n$，$x\mapsto x+b$（$b\ne0$） | 否 | 零向量被送到 $b\ne0$ |
| $\R\to\R$，$x\mapsto x^2$ | 否 | $(2x)^2\ne2x^2$（$x\ne0$） |

注意中学说的“一次函数” $y=kx+b$ 在 $b\neq0$ 时**不是**这里的线性映射。

从 $V$ 到 $W$ 的两个线性映射可以相加、可以数乘，结果仍是线性映射。若 $T:U\to V$、$S:V\to W$ 都线性，则复合 $S\circ T:U\to W$（记作 $ST$）也线性。

## 线性映射由基上的取值决定

**定理。** 设 $e_1,\dots,e_n$ 是 $V$ 的一组基，$w_1,\dots,w_n$ 是 $W$ 中**任意** $n$ 个向量（可以重复，可以是零），则存在唯一的线性映射 $T:V\to W$，使 $T(e_j)=w_j$，$j=1,\dots,n$。

证明：每个 $v\in V$ 唯一地写成 $v=x_1e_1+\cdots+x_ne_n$。若 $T$ 存在，线性性迫使 $T(v)=x_1w_1+\cdots+x_nw_n$，所以至多有一个。反过来就用这个式子定义 $T$：坐标唯一，定义没有歧义；和的坐标等于坐标的和，数乘同理，所以 $T$ 是线性的，且 $T(e_j)=w_j$。

这里“基”的两个条件各有用处：“生成”保证 $T$ 唯一，“线性无关”保证 $w_j$ 可以任意指定而不互相矛盾。

## 核与像

**定义。** 设 $T:V\to W$ 是线性映射。

$$\ker T=\{v\in V\mid T(v)=0\},\qquad\operatorname{im}T=\{T(v)\mid v\in V\}$$

分别叫 $T$ 的**核**与**像**。$\ker T$ 是 $V$ 的子空间，$\operatorname{im}T$ 是 $W$ 的子空间，它们一般住在不同的空间里。

验证很直接。若 $T(u)=T(v)=0$，则 $T(ku+lv)=kT(u)+lT(v)=0$，所以 $\ker T$ 对线性运算封闭；$kT(u)+lT(v)=T(ku+lv)$，所以 $\operatorname{im}T$ 也封闭。两者都含零向量。

- 对 $T(x)=Ax$，$\ker T$ 就是齐次方程组 $Ax=0$ 的解空间；$\operatorname{im}T$ 是 $A$ 的各列生成的子空间，因为 $Ax$ 就是各列以 $x$ 的分量为系数的线性组合。方程组 $Ax=b$ 有解 $\iff b\in\operatorname{im}T$。
- 对 $f\mapsto f'$，核是常数多项式。
- 一般地，若 $e_1,\dots,e_n$ 是 $V$ 的基，则 $\operatorname{im}T=\operatorname{span}(T(e_1),\dots,T(e_n))$。

核描述了 $T$ 丢掉多少信息。若 $T(u)=T(v)$，则 $T(u-v)=0$，即两个向量的像相同，当且仅当它们相差核中的一个向量。由此得到：

**命题。** 线性映射 $T$ 是单射 $\iff\ker T=\{0\}$。

一般的映射要判断单射，得检查每一个像；线性映射只要检查零向量的原像。

## 秩-零化度定理

**定理。** 设 $V$ 是有限维空间，$T:V\to W$ 是线性映射，则 $\operatorname{im}T$ 是有限维的，并且

$$\dim V=\dim\ker T+\dim\operatorname{im}T.$$

$\dim\operatorname{im}T$ 叫 $T$ 的**秩**，记作 $\operatorname{rank}T$；$\dim\ker T$ 叫 $T$ 的**零化度**。注意等式左边是**定义域**的维数，$W$ 的维数不出现（$W$ 甚至可以是无限维的）。

证明：取 $\ker T$ 的一组基 $u_1,\dots,u_k$，把它扩充成 $V$ 的一组基 $u_1,\dots,u_k,v_1,\dots,v_r$，则 $\dim V=k+r$。只需证明 $T(v_1),\dots,T(v_r)$ 是 $\operatorname{im}T$ 的一组基。

*生成。* 任取 $v=\sum a_iu_i+\sum b_jv_j$，因为 $T(u_i)=0$，所以 $T(v)=\sum b_jT(v_j)$。

*线性无关。* 设 $\sum b_jT(v_j)=0$，则 $T\bigl(\sum b_jv_j\bigr)=0$，即 $\sum b_jv_j\in\ker T$，于是可以写成 $\sum b_jv_j=\sum a_iu_i$。移项得到 $u_1,\dots,u_k,v_1,\dots,v_r$ 的一个线性关系，它们线性无关，所以全部系数为零，特别地 $b_1=\cdots=b_r=0$。

所以 $\dim\operatorname{im}T=r=\dim V-k$。

**推论 1。** 设 $V$、$W$ 都是有限维的。

- 若 $\dim V>\dim W$，则 $T$ 不可能是单射：$\dim\ker T=\dim V-\dim\operatorname{im}T\ge\dim V-\dim W>0$。
- 若 $\dim V<\dim W$，则 $T$ 不可能是满射：$\dim\operatorname{im}T\le\dim V<\dim W$。

第一条用到方程组上，就是“未知数比方程多的齐次线性方程组必有非零解”。

**推论 2。** 若 $\dim V=\dim W=n$（**有限**），则

$$T\text{ 是单射}\iff T\text{ 是满射}\iff T\text{ 是双射}.$$

因为单射等价于 $\dim\ker T=0$，等价于 $\dim\operatorname{im}T=n$，而 $\operatorname{im}T$ 是 $W$ 的子空间，维数等于 $n$ 等价于 $\operatorname{im}T=W$。

有限维的条件不能去掉。在无限维空间 $\F[x]$ 上，$f\mapsto f'$ 是满射但不是单射（常数都被送到 $0$）；$f\mapsto xf$ 是单射但不是满射（$1$ 不在像中）。

**一个常见的误解。** 对线性变换 $T:V\to V$，定理只说两个维数相加等于 $\dim V$，并**没有**说 $V=\ker T\oplus\operatorname{im}T$。取 $T(x)=Nx$，$N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，则 $\ker T=\operatorname{im}T=\operatorname{span}\bigl((1,0)^{\mathrm T}\bigr)$，维数 $1+1=2$ 没错，但两个子空间重合，加起来不是整个 $\F^2$。

## 同构

既是单射又是满射的线性映射叫**同构**。若存在同构 $V\to W$，就说 $V$ 与 $W$ 同构，记作 $V\cong W$。同构 $T$ 的逆映射 $T^{-1}$ 自动是线性的：设 $w_i=T(v_i)$，则 $T(kv_1+lv_2)=kw_1+lw_2$，两边取 $T^{-1}$ 即得。

取定 $V$ 的一组基 $e_1,\dots,e_n$，把每个向量对应到它的坐标列，$V\to\F^n$，这就是一个同构。所以

**定理。** 域 $\F$ 上两个有限维向量空间同构，当且仅当它们的维数相等。

一个方向：同构的核为 $\{0\}$、像为整个 $W$，由秩-零化度定理，$\dim V=0+\dim W$。另一个方向：维数都是 $n$ 时，$V$、$W$ 都与 $\F^n$ 同构，把 $V\to\F^n$ 与 $\F^n\to W$ 两个同构复合起来即可。

$n$ 维空间在同构的意义下只有 $\F^n$ 这一个。这解释了为什么 $P_2$ 用起来和 $\F^3$ 没有两样。

## 矩阵表示

设 $e_1,\dots,e_n$ 是 $V$ 的基，$f_1,\dots,f_m$ 是 $W$ 的基，$T:V\to W$ 线性。把每个 $T(e_j)$ 用 $W$ 的基表出：

$$T(e_j)=a_{1j}f_1+a_{2j}f_2+\cdots+a_{mj}f_m,\qquad j=1,\dots,n.$$

$m\times n$ 矩阵 $A=(a_{ij})$ 叫 $T$ 在这两组基下的**矩阵**。一句话记住：**$A$ 的第 $j$ 列是 $T(e_j)$ 的坐标列**。对线性变换 $T:V\to V$，通常两边取同一组基，说“$T$ 在基 $e_1,\dots,e_n$ 下的矩阵”。

设 $v$ 的坐标列是 $x$，$T(v)$ 的坐标列是 $y$，则

$$T(v)=\sum_jx_jT(e_j)=\sum_jx_j\sum_ia_{ij}f_i=\sum_i\Bigl(\sum_ja_{ij}x_j\Bigr)f_i,$$

也就是

$$y=Ax.$$

抽象的映射变成了矩阵乘坐标列。于是映射的问题全部可以在坐标里算：

- $\ker T$ 对应 $Ax=0$ 的解空间，$\operatorname{im}T$ 对应 $A$ 的列生成的子空间，$\operatorname{rank}T$ 等于 $A$ 化成阶梯形后主元的个数；
- 若 $T:U\to V$ 的矩阵是 $A$，$S:V\to W$ 的矩阵是 $B$（$V$ 中取的是同一组基），则 $ST$ 的矩阵是 $BA$。因为 $z=By=B(Ax)=(BA)x$。矩阵乘法就是为了使这件事成立而定义的，先作用的写在右边；
- 恒等映射在同一组基下的矩阵是 $I$。

若 $n$ 阶方阵 $A$ 有 $n$ 阶方阵 $C$ 满足 $AC=CA=I$，就称 $A$ **可逆**，$C$ 由 $A$ 唯一确定，记作 $A^{-1}$。由上面两条，$T$ 是同构当且仅当它的矩阵可逆，而且 $T^{-1}$ 的矩阵就是 $A^{-1}$。

## 基变换

同一个向量在不同的基下坐标不同，同一个映射在不同的基下矩阵也不同。它们怎样换算？

设 $e_1,\dots,e_n$（旧基）与 $e'_1,\dots,e'_n$（新基）是 $V$ 的两组基。把**新基用旧基表出**：

$$e'_j=\sum_{i=1}^np_{ij}e_i,\qquad j=1,\dots,n.$$

矩阵 $P=(p_{ij})$ 叫从旧基到新基的**过渡矩阵**（基变换矩阵），它的第 $j$ 列是 $e'_j$ 在旧基下的坐标。

**坐标的变换。** 设 $v$ 在旧基、新基下的坐标列分别是 $x$、$x'$，则 $v=\sum_jx'_je'_j=\sum_i\bigl(\sum_jp_{ij}x'_j\bigr)e_i$，所以

$$x=Px',\qquad x'=P^{-1}x.$$

$P$ 把**新**坐标换成**旧**坐标，方向与“从旧基到新基”这个名称正好相反，这是最容易弄错的地方。检验的办法是取 $v=e'_1$：它的新坐标是 $(1,0,\dots,0)^{\mathrm T}$，乘 $P$ 得到 $P$ 的第一列，正是 $e'_1$ 的旧坐标，没错。$P$ 一定可逆：把两组基的角色对调得到的过渡矩阵就是它的逆。

**映射的矩阵的变换。** 设 $W$ 也从旧基换到新基，过渡矩阵是 $Q$，$y=Qy'$。$T$ 在旧基下的矩阵是 $A$，即 $y=Ax$。代入得 $Qy'=APx'$，即 $y'=(Q^{-1}AP)x'$。所以 $T$ 在新基下的矩阵是

$$B=Q^{-1}AP.$$

对线性变换 $T:V\to V$，两边用同一组基，$Q=P$，

$$B=P^{-1}AP.$$

从右往左读这个式子：$P$ 把新坐标翻译成旧坐标，$A$ 在旧坐标里做变换，$P^{-1}$ 再把结果翻译回新坐标。满足 $B=P^{-1}AP$（$P$ 可逆）的两个方阵称为**相似**，相似的矩阵就是同一个线性变换在不同基下的样子。

**选一组好基。** 秩-零化度定理的证明其实给出了更多。把那里的基排成 $v_1,\dots,v_r,u_1,\dots,u_k$，再把 $T(v_1),\dots,T(v_r)$ 扩充成 $W$ 的基，$T$ 的矩阵就是

$$\begin{pmatrix}I_r&O\\O&O\end{pmatrix}.$$

允许在 $V$ 和 $W$ 中各自选基时，线性映射只剩下“秩”这一个特征。但对线性变换 $T:V\to V$，两边必须用**同一组**基，一般就化不成这么简单了。最好能化成什么样子，正是后面特征值与对角化要回答的问题。

# 例题

## 例 1：求核与像

设 $T:\R^4\to\R^3$，$T(x)=Ax$，其中 $A=\begin{pmatrix}1&2&0&1\\0&1&1&1\\1&3&1&2\end{pmatrix}$。求 $\ker T$ 与 $\operatorname{im}T$ 的维数和各一组基，并判断 $T$ 是否为单射、满射。

### 解

**化成行最简形。** $r_3-r_1-r_2$ 得零行，再 $r_1-2r_2$：

$$A\longrightarrow\begin{pmatrix}1&0&-2&-1\\0&1&1&1\\0&0&0&0\end{pmatrix}.$$

**核。** $\ker T$ 是 $Ax=0$ 的解空间。主元在第 1、2 列，$x_3,x_4$ 自由，$x_1=2x_3+x_4$，$x_2=-x_3-x_4$。分别令 $(x_3,x_4)$ 为 $(1,0)$、$(0,1)$，得到一组基

$$u_1=(2,-1,1,0)^{\mathrm T},\qquad u_2=(1,-1,0,1)^{\mathrm T},$$

$\dim\ker T=2$。

**像。** $\operatorname{im}T$ 由 $A$ 的各列生成，主元列对应的**原矩阵**的第 1、2 列是一组基：

$$(1,0,1)^{\mathrm T},\qquad(2,1,3)^{\mathrm T},$$

$\dim\operatorname{im}T=2$。

**检验。** $2+2=4=\dim\R^4$，与秩-零化度定理相符。

$\ker T\ne\{0\}$，$T$ 不是单射；$\dim\operatorname{im}T=2<3$，$T$ 不是满射。事实上 $A$ 的第 3 行等于前两行之和，所以像中的向量都满足 $y_3=y_1+y_2$；而满足这个条件的向量构成二维子空间，因此 $\operatorname{im}T$ 恰好就是平面 $y_3=y_1+y_2$。

## 例 2：多项式空间之间的映射

定义 $T:P_3\to P_2$，$T(f)=f'+f''$。

（1）验证 $T$ 是线性映射，并求它在基 $1,x,x^2,x^3$ 与基 $1,x,x^2$ 下的矩阵；

（2）证明：对任意 $g\in P_2$，都存在 $f\in P_3$ 使 $f'+f''=g$，并且任意两个这样的 $f$ 相差一个常数。

### 解

（1）$T(kf+lg)=(kf+lg)'+(kf+lg)''=k(f'+f'')+l(g'+g'')=kT(f)+lT(g)$，所以 $T$ 是线性的。

逐个计算基向量的像，并写出它们在 $1,x,x^2$ 下的坐标：

$$T(1)=0,\qquad T(x)=1,\qquad T(x^2)=2x+2,\qquad T(x^3)=3x^2+6x.$$

坐标依次为 $(0,0,0)^{\mathrm T}$，$(1,0,0)^{\mathrm T}$，$(2,2,0)^{\mathrm T}$，$(0,6,3)^{\mathrm T}$，按**列**排好：

$$A=\begin{pmatrix}0&1&2&0\\0&0&2&6\\0&0&0&3\end{pmatrix}.$$

（2）$A$ 已经是阶梯形，有 $3$ 个主元，所以 $\dim\operatorname{im}T=3=\dim P_2$，$\operatorname{im}T=P_2$，$T$ 是满射。这就是说对任意 $g\in P_2$，方程 $f'+f''=g$ 都有解 $f\in P_3$。

由秩-零化度定理，$\dim\ker T=4-3=1$。常数多项式显然在核中，所以 $\ker T$ 恰好由全体常数组成。若 $T(f_1)=T(f_2)=g$，则 $f_1-f_2\in\ker T$ 是常数。

整个证明没有真正去解微分方程，只数了维数。

## 例 3：选一组好基，再换回来

设 $T:\R^2\to\R^2$ 是关于直线 $\ell$ 的对称（反射），$\ell$ 过原点，方向向量为 $(2,1)^{\mathrm T}$。求 $T$ 在标准基 $e_1,e_2$ 下的矩阵 $A$。

```geo
点: o(0,0) p(-1.5,-0.75) q(4,2) a(2,1) b(-1,2) c(1,-2)
线段: p-q
箭头: o-a o-b
虚线: b-c
文字: (2.3,0.75) e₁′
文字: (-1.35,2.1) e₂′
文字: (1.7,-2) T(e₂′)
文字: (4.3,2.2) ℓ
```

### 解

直接求 $T(e_1)$ 要解一点几何题。换一组贴合问题的基就容易了：沿着 $\ell$ 的方向和垂直于 $\ell$ 的方向，

$$e'_1=(2,1)^{\mathrm T},\qquad e'_2=(-1,2)^{\mathrm T}.$$

反射使 $\ell$ 上的向量不动，使垂直于 $\ell$ 的向量反向，所以 $T(e'_1)=e'_1$，$T(e'_2)=-e'_2$，$T$ 在新基下的矩阵是

$$B=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

从标准基到新基的过渡矩阵，各列是新基向量在标准基下的坐标：

$$P=\begin{pmatrix}2&-1\\1&2\end{pmatrix},\qquad P^{-1}=\frac15\begin{pmatrix}2&1\\-1&2\end{pmatrix}.$$

（把两个矩阵相乘得 $I$，可以验证 $P^{-1}$ 是对的。）由 $B=P^{-1}AP$ 反解出 $A=PBP^{-1}$：

$$A=\begin{pmatrix}2&-1\\1&2\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\cdot\frac15\begin{pmatrix}2&1\\-1&2\end{pmatrix}=\frac15\begin{pmatrix}2&1\\1&-2\end{pmatrix}\begin{pmatrix}2&1\\-1&2\end{pmatrix}=\frac15\begin{pmatrix}3&4\\4&-3\end{pmatrix}.$$

**检验。** $A(2,1)^{\mathrm T}=\frac15(10,5)^{\mathrm T}=(2,1)^{\mathrm T}$，$A(-1,2)^{\mathrm T}=\frac15(5,-10)^{\mathrm T}=(1,-2)^{\mathrm T}$，都符合反射的要求。另外反射两次应当还原，直接计算也确有 $A^2=I$。

# 易错点

- **把 $x\mapsto Ax+b$ 当成线性映射。** $b\ne0$ 时它不把零向量送到零向量，不是线性映射。先查 $T(0)=0$ 是排除非线性映射的最快办法，但满足 $T(0)=0$ 还不足以说明 $T$ 是线性的，如 $x\mapsto x^2$。
- **写矩阵时按行排。** $T(e_j)$ 的坐标是矩阵的第 $j$ **列**。按行排得到的是转置。
- **过渡矩阵的方向弄反。** $P$ 的列是新基在旧基下的坐标，坐标关系是 $x=Px'$，不是 $x'=Px$；线性变换的矩阵是 $P^{-1}AP$，不是 $PAP^{-1}$。记不准时取 $v=e'_1$ 检验。
- **秩-零化度定理里用错空间。** 两个维数之和等于**定义域** $V$ 的维数，不是 $W$ 的维数。
- **以为 $V=\ker T\oplus\operatorname{im}T$。** 只有维数相加成立。$\ker T$ 与 $\operatorname{im}T$ 可以相交，甚至可以相等；$V\neq W$ 时它们根本不在同一个空间里。
- **不看条件就用“单射等价于满射”。** 它要求定义域和目标空间是维数相等的**有限维**空间。

# 题库

## [choice] 难度1
下列从 $\R^2$ 到 $\R^2$ 的映射中，是线性映射的是

- ( ) $T(x,y)=(x+1,\ y)$
- (x) $T(x,y)=(x+2y,\ 3x)$
- ( ) $T(x,y)=(xy,\ x)$
- ( ) $T(x,y)=(|x|,\ y)$

### 解析
$(x+2y,3x)$ 的每个分量都是 $x,y$ 的齐次一次式，对应矩阵 $\begin{pmatrix}1&2\\3&0\end{pmatrix}$，是线性映射。$(x+1,y)$ 把零向量送到 $(1,0)$；$(xy,x)$ 满足 $T(2,2)=(4,2)$，而 $2T(1,1)=(2,2)$；$(|x|,y)$ 满足 $T(-1,0)=(1,0)$，而 $-T(1,0)=(-1,0)$。这三个都不保持数乘或零向量。

## [tf] 难度1
若 $T:V\to W$ 是线性映射，则 $T(0)=0$。

= 对

### 解析
在 $T(kv)=kT(v)$ 中取 $k=0$，得 $T(0)=0\cdot T(v)=0$。这是线性映射的必要条件，但不是充分条件。

## [fill] 难度1
设 $T:\R^7\to\R^5$ 是线性映射，$\dim\ker T=4$，则 $\dim\operatorname{im}T=$ ____

= 3

### 解析
由秩-零化度定理，$\dim\operatorname{im}T=\dim\R^7-\dim\ker T=7-4=3$。用目标空间的维数去减（$5-4=1$）是错的，定理里出现的是定义域的维数。

## [choice] 难度2
设线性变换 $T:\R^2\to\R^2$ 满足 $T(e_1)=e_1+3e_2$，$T(e_2)=2e_1-e_2$，其中 $e_1,e_2$ 是标准基。则 $T$ 在基 $e_1,e_2$ 下的矩阵是

- ( ) $\begin{pmatrix}1&3\\2&-1\end{pmatrix}$
- ( ) $\begin{pmatrix}3&1\\-1&2\end{pmatrix}$
- (x) $\begin{pmatrix}1&2\\3&-1\end{pmatrix}$
- ( ) $\begin{pmatrix}2&1\\-1&3\end{pmatrix}$

### 解析
矩阵的第 $j$ 列是 $T(e_j)$ 的坐标：$T(e_1)$ 的坐标是 $(1,3)^{\mathrm T}$，$T(e_2)$ 的坐标是 $(2,-1)^{\mathrm T}$，按列排成 $\begin{pmatrix}1&2\\3&-1\end{pmatrix}$。$\begin{pmatrix}1&3\\2&-1\end{pmatrix}$ 是把坐标按行排了，得到的是转置；另外两个分别打乱了行或列的次序。

## [tf] 难度2
存在从 $\R^5$ 到 $\R^3$ 的单射线性映射。

= 错

### 解析
$\dim\operatorname{im}T\le3$，所以 $\dim\ker T=5-\dim\operatorname{im}T\ge2>0$，核中有非零向量，$T$ 不是单射。如果去掉“线性”，单射倒是存在的（这两个集合的元素“一样多”），可见线性的约束有多强。

## [fill] 难度2
设 $T:\R^2\to\R$ 是线性映射，$T(1,1)=3$，$T(1,-1)=1$，则 $T(3,1)=$ ____

= 7

### 解析
$(1,1)$、$(1,-1)$ 是 $\R^2$ 的一组基。设 $(3,1)=a(1,1)+b(1,-1)$，则 $a+b=3$，$a-b=1$，解得 $a=2$，$b=1$。由线性性，$T(3,1)=2T(1,1)+T(1,-1)=6+1=7$。

## [tf] 难度2
同一个数域上的两个有限维向量空间，只要维数相等就一定同构。

= 对

### 解析
设两个空间都是 $n$ 维的，分别取基 $e_1,\dots,e_n$ 与 $f_1,\dots,f_n$。令 $T(e_j)=f_j$，由“线性映射由基上的取值决定”，它确定一个线性映射。它的像包含全部 $f_j$，所以是满射；两边维数相等且有限，所以也是单射，是同构。例如 $\R^{2\times3}$、$P_5$（实系数）都与 $\R^6$ 同构。

## [choice] 难度2
设线性映射 $T:U\to V$ 在取定的基下的矩阵是 $A$，$S:V\to W$ 在取定的基下的矩阵是 $B$（$V$ 中取同一组基），$\dim U=3$，$\dim V=4$，$\dim W=2$。则 $S\circ T$ 的矩阵是

- (x) $BA$，它是 $2\times3$ 矩阵
- ( ) $AB$，它是 $3\times2$ 矩阵
- ( ) $BA$，它是 $3\times2$ 矩阵
- ( ) $AB$，它是 $4\times4$ 矩阵

### 解析
$A$ 是 $4\times3$ 矩阵（列数是定义域的维数），$B$ 是 $2\times4$ 矩阵。$T$ 先作用：$y=Ax$，$z=By=(BA)x$，所以矩阵是 $BA$，形状为 $(2\times4)(4\times3)=2\times3$，列数 $3$ 等于 $\dim U$，行数 $2$ 等于 $\dim W$。而 $AB$ 在这里没有意义，因为 $A$ 有 $3$ 列，$B$ 有 $2$ 行。

## [choice] 难度3
设 $e_1,\dots,e_n$ 与 $e'_1,\dots,e'_n$ 是 $V$ 的两组基，$e'_j=\sum_{i=1}^np_{ij}e_i$，$P=(p_{ij})$。向量 $v$ 在这两组基下的坐标列分别是 $x$ 与 $x'$。则

- ( ) $x'=Px$
- ( ) $x=P^{\mathrm T}x'$
- ( ) $x'=P^{\mathrm T}x$
- (x) $x=Px'$

### 解析
$v=\sum_jx'_je'_j=\sum_jx'_j\sum_ip_{ij}e_i=\sum_i\bigl(\sum_jp_{ij}x'_j\bigr)e_i$，比较 $e_i$ 的系数得 $x_i=\sum_jp_{ij}x'_j$，即 $x=Px'$。也可以取 $v=e'_1$ 检验：$x'=(1,0,\dots,0)^{\mathrm T}$，$Px'$ 是 $P$ 的第一列，正是 $e'_1$ 在旧基下的坐标。$x'=Px$ 是最常见的方向错误，正确的是 $x'=P^{-1}x$。

## [choice] 难度3
线性变换 $T:\R^2\to\R^2$ 在标准基下的矩阵是 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$。取新基 $e'_1=(1,1)^{\mathrm T}$，$e'_2=(0,1)^{\mathrm T}$，则 $T$ 在新基下的矩阵是

- ( ) $\begin{pmatrix}1&1\\0&3\end{pmatrix}$
- (x) $\begin{pmatrix}3&1\\0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}3&1\\3&2\end{pmatrix}$
- ( ) $\begin{pmatrix}6&3\\3&2\end{pmatrix}$

### 解析
直接算新基向量的像，再用新基表出：$Ae'_1=(3,3)^{\mathrm T}=3e'_1$，坐标 $(3,0)^{\mathrm T}$；$Ae'_2=(1,2)^{\mathrm T}=e'_1+e'_2$，坐标 $(1,1)^{\mathrm T}$。按列排得 $\begin{pmatrix}3&1\\0&1\end{pmatrix}$，与 $P^{-1}AP$（$P=\begin{pmatrix}1&0\\1&1\end{pmatrix}$，$P^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}$）的结果一致。

$\begin{pmatrix}1&1\\0&3\end{pmatrix}$ 是方向弄反的 $PAP^{-1}$；$\begin{pmatrix}3&1\\3&2\end{pmatrix}$ 是 $AP$，它的列是像在标准基下的坐标，忘了换回新基；$\begin{pmatrix}6&3\\3&2\end{pmatrix}$ 是 $P^{\mathrm T}AP$。

## [fill] 难度3
定义线性变换 $T:\R^{3\times3}\to\R^{3\times3}$，$T(X)=X-X^{\mathrm T}$，则 $\dim\operatorname{im}T=$ ____

= 3

### 解析
$\ker T=\{X\mid X=X^{\mathrm T}\}$ 是全体 $3$ 阶对称矩阵，由对角线和上方共 $6$ 个数自由决定，维数是 $6$。$\dim\R^{3\times3}=9$，所以 $\dim\operatorname{im}T=9-6=3$。$\operatorname{im}T$ 就是全体 $3$ 阶反对称矩阵，对角线为零，由上方的 $3$ 个数决定，维数也正好是 $3$。

## [tf] 难度3
对有限维空间 $V$ 上的任意线性变换 $T$，都有 $V=\ker T\oplus\operatorname{im}T$。

= 错

### 解析
秩-零化度定理只给出维数之和，不保证 $\ker T\cap\operatorname{im}T=\{0\}$。反例：$P_1$ 上的求导 $T(a+bx)=b$，$\ker T$ 与 $\operatorname{im}T$ 都是全体常数，两者相等，$\ker T+\operatorname{im}T$ 只有一维，不等于二维的 $P_1$。

## [multi] 难度3
设 $V$ 是 $n$ 维向量空间（$n\ge1$），$T$ 是 $V$ 上的线性变换。下列条件中与“$T$ 是单射”等价的有

- (x) $\ker T=\{0\}$
- (x) $T$ 是满射
- (x) $T$ 把 $V$ 的每一组基都变成 $V$ 的一组基
- ( ) $T\ne0$，即 $T$ 不是零变换
- ( ) $\ker T\cap\operatorname{im}T=\{0\}$

### 解析
线性映射是单射等价于核为零。定义域与目标空间都是 $V$，维数有限且相等，所以单射等价于满射。若 $T$ 是单射，基的像仍线性无关（$\sum k_iT(e_i)=0$ 推出 $\sum k_ie_i\in\ker T=\{0\}$，从而 $k_i=0$），恰好 $n$ 个，仍是基；反过来，若基的像还是基，则 $\operatorname{im}T=V$，$T$ 是满射，也就是单射。

$T\ne0$ 远远不够，例如平面上向 $x$ 轴的投影不是零变换，但不是单射。这个投影的核是 $y$ 轴、像是 $x$ 轴，交为 $\{0\}$，所以“$\ker T\cap\operatorname{im}T=\{0\}$”也推不出单射。

## [fill] 难度4
设 $T$ 是 $5$ 维向量空间 $V$ 上的线性变换，且 $T^2=T\circ T=0$。则 $\dim\operatorname{im}T$ 的最大可能值是 ____

= 2

### 解析
对任意 $v$，$T(T(v))=0$，所以 $\operatorname{im}T\subseteq\ker T$，$\dim\operatorname{im}T\le\dim\ker T=5-\dim\operatorname{im}T$，即 $2\dim\operatorname{im}T\le5$，$\dim\operatorname{im}T\le2$。

$2$ 可以取到：取基 $e_1,\dots,e_5$，令 $T(e_1)=e_3$，$T(e_2)=e_4$，$T(e_3)=T(e_4)=T(e_5)=0$，则 $T^2=0$，$\operatorname{im}T=\operatorname{span}(e_3,e_4)$ 是二维的。

## [open] 难度3
设 $T:V\to W$ 是线性映射。

（1）证明：$T$ 是单射，当且仅当 $\ker T=\{0\}$；

（2）设 $T$ 是单射，$v_1,\dots,v_s$ 是 $V$ 中线性无关的向量。证明 $T(v_1),\dots,T(v_s)$ 线性无关，并举例说明去掉“单射”后结论不成立。

### 解析
（1）设 $T$ 是单射，$v\in\ker T$。因为 $T(v)=0=T(0)$，由单射得 $v=0$，所以 $\ker T=\{0\}$。

反之设 $\ker T=\{0\}$。若 $T(u)=T(v)$，由线性性 $T(u-v)=T(u)-T(v)=0$，所以 $u-v\in\ker T=\{0\}$，$u=v$，$T$ 是单射。

（2）设 $k_1T(v_1)+\cdots+k_sT(v_s)=0$。由线性性，$T(k_1v_1+\cdots+k_sv_s)=0$，所以 $k_1v_1+\cdots+k_sv_s\in\ker T=\{0\}$，即 $k_1v_1+\cdots+k_sv_s=0$。$v_1,\dots,v_s$ 线性无关，所以 $k_1=\cdots=k_s=0$。因此 $T(v_1),\dots,T(v_s)$ 线性无关。

反例：零映射把任何向量都送到 $0$，线性无关的 $e_1$ 被送到零向量，而单独一个零向量是线性相关的。

## [open] 难度4
定义线性变换 $T:P_2\to P_2$，$T(f)=(x+1)f'(x)$。

（1）求 $T$ 在基 $1,x,x^2$ 下的矩阵 $A$；

（2）求从基 $1,x,x^2$ 到基 $1,\ x+1,\ (x+1)^2$ 的过渡矩阵 $P$，并求 $T$ 在后一组基下的矩阵 $B$，验证 $AP=PB$；

（3）求 $\ker T$ 与 $\operatorname{im}T$。

### 解析
（1）$T(1)=0$，$T(x)=x+1$，$T(x^2)=2x(x+1)=2x+2x^2$。按列排出坐标，

$$A=\begin{pmatrix}0&1&0\\0&1&2\\0&0&2\end{pmatrix}.$$

（2）把新基用旧基表出：$1=1$，$x+1=1+x$，$(x+1)^2=1+2x+x^2$，所以

$$P=\begin{pmatrix}1&1&1\\0&1&2\\0&0&1\end{pmatrix}.$$

直接计算新基的像：$T(1)=0$，$T(x+1)=x+1$，$T\bigl((x+1)^2\bigr)=(x+1)\cdot2(x+1)=2(x+1)^2$。所以

$$B=\begin{pmatrix}0&0&0\\0&1&0\\0&0&2\end{pmatrix}.$$

验证：

$$AP=\begin{pmatrix}0&1&2\\0&1&4\\0&0&2\end{pmatrix},\qquad PB=\begin{pmatrix}0&1&2\\0&1&4\\0&0&2\end{pmatrix}.$$

两者相等，$P$ 可逆，所以 $B=P^{-1}AP$。

（3）在新基下看得最清楚。$T\bigl(a+b(x+1)+c(x+1)^2\bigr)=b(x+1)+2c(x+1)^2$，它等于零当且仅当 $b=c=0$，所以 $\ker T$ 是全体常数多项式，维数为 $1$；$\operatorname{im}T=\operatorname{span}\bigl(x+1,(x+1)^2\bigr)$，维数为 $2$，也就是 $P_2$ 中能被 $x+1$ 整除的多项式全体。$1+2=3=\dim P_2$，与秩-零化度定理相符。

## [open] 难度4
设 $T$ 是向量空间 $V$ 上的线性变换，满足 $T^2=T$（这样的 $T$ 叫**投影**）。

（1）证明 $V=\ker T\oplus\operatorname{im}T$；

（2）设 $\dim V=n$，$\operatorname{rank}T=r$。证明存在 $V$ 的一组基，使 $T$ 在这组基下的矩阵是 $\begin{pmatrix}I_r&O\\O&O\end{pmatrix}$。

### 解析
（1）**和是整个 $V$。** 任取 $v\in V$，写 $v=\bigl(v-T(v)\bigr)+T(v)$。后一项在 $\operatorname{im}T$ 中；对前一项，$T\bigl(v-T(v)\bigr)=T(v)-T^2(v)=T(v)-T(v)=0$，所以它在 $\ker T$ 中。

**交是零。** 设 $w\in\ker T\cap\operatorname{im}T$。由 $w\in\operatorname{im}T$，存在 $v$ 使 $w=T(v)$，于是 $T(w)=T^2(v)=T(v)=w$。又 $w\in\ker T$，$T(w)=0$，所以 $w=0$。

两条合起来，$V=\ker T\oplus\operatorname{im}T$。对一般的线性变换这个分解不成立，这里起作用的是 $T^2=T$。（证明没有用到有限维。）

（2）取 $\operatorname{im}T$ 的一组基 $v_1,\dots,v_r$ 和 $\ker T$ 的一组基 $u_1,\dots,u_{n-r}$（由秩-零化度定理，$\dim\ker T=n-r$）。由（1），$V$ 是这两个子空间的直和，两组基合起来是 $V$ 的一组基。

由（1）的证明，像中的向量 $w$ 满足 $T(w)=w$，所以 $T(v_i)=v_i$；而 $T(u_j)=0$。按列写出坐标，$T$ 在基 $v_1,\dots,v_r,u_1,\dots,u_{n-r}$ 下的矩阵就是 $\begin{pmatrix}I_r&O\\O&O\end{pmatrix}$。

（$r=0$ 时 $T=0$，$r=n$ 时 $T$ 是恒等变换，结论仍然成立。）

## [open] 难度5
设 $U$、$V$、$W$ 是有限维向量空间，$T:U\to V$、$S:V\to W$ 是线性映射。

（1）证明 $\dim\ker(ST)=\dim\ker T+\dim(\operatorname{im}T\cap\ker S)$；

（2）由此推出 $\dim\ker(ST)\le\dim\ker S+\dim\ker T$；

（3）设 $T$ 是 $n$ 维空间 $V$ 上的线性变换，$k$ 是正整数且 $T^k=0$。证明 $\dim\ker T\ge\dfrac nk$。

### 解析
（1）令 $K=\ker(ST)$，它是 $U$ 的子空间。考虑 $T$ 在 $K$ 上的限制 $T_0:K\to V$，$T_0(u)=T(u)$，它仍是线性映射。对 $T_0$ 用秩-零化度定理：

$$\dim K=\dim\ker T_0+\dim\operatorname{im}T_0.$$

先看核。若 $u\in\ker T$，则 $S(T(u))=S(0)=0$，所以 $\ker T\subseteq K$，从而 $\ker T_0=K\cap\ker T=\ker T$。

再看像。若 $u\in K$，则 $T(u)\in\operatorname{im}T$，且 $S(T(u))=0$，即 $T(u)\in\operatorname{im}T\cap\ker S$。反过来，任取 $v\in\operatorname{im}T\cap\ker S$，存在 $u\in U$ 使 $v=T(u)$，又 $S(T(u))=S(v)=0$，所以 $u\in K$，$v=T_0(u)$。因此 $\operatorname{im}T_0=\operatorname{im}T\cap\ker S$。

代入即得所证。

（2）$\operatorname{im}T\cap\ker S$ 是 $\ker S$ 的子空间，维数不超过 $\dim\ker S$，代入（1）的等式即可。

（3）先用归纳法证明 $\dim\ker T^k\le k\dim\ker T$。$k=1$ 时是等式。设对 $k-1$ 成立，在（2）中取 $S=T^{k-1}$，

$$\dim\ker T^k=\dim\ker(T^{k-1}T)\le\dim\ker T^{k-1}+\dim\ker T\le(k-1)\dim\ker T+\dim\ker T=k\dim\ker T.$$

若 $T^k=0$，则 $\ker T^k=V$，所以 $n\le k\dim\ker T$，即 $\dim\ker T\ge\dfrac nk$。

当 $n=5$、$k=2$ 时，$\dim\ker T\ge2.5$，所以至少是 $3$，即 $\dim\operatorname{im}T\le2$。
