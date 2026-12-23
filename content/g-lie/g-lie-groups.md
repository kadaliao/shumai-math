---
id: g-lie-groups
summary: 李群是带光滑群运算的流形；单位元处的切空间配上括号成为李代数，指数映射与伴随表示把两者联系起来。
---

# 直觉

三维空间的旋转可以连续地变：绕某根轴转 $1^\circ$、转 $0.1^\circ$、转任意小的角度。全体旋转 $SO(3)$ 既是一个群（旋转可以复合、可以求逆），又是一个三维光滑流形（一个旋转由三个参数决定）。这种“能做微积分的群”就是李群。它是弯的、非交换的，直接研究并不容易。

微积分的老办法是线性化。取一条过单位元的旋转曲线 $R(t)$，$R(0)=I$，对 $R(t)^{\mathsf T}R(t)=I$ 在 $t=0$ 处求导，得到 $\dot R(0)^{\mathsf T}+\dot R(0)=0$：“无穷小旋转”恰好是反对称矩阵。它们构成一个三维向量空间，比 $SO(3)$ 本身简单得多。群的乘法在一阶近似下只剩下向量加法，看起来信息全丢了；但非交换性会在二阶项上留下痕迹：

$$e^{sA}e^{tB}e^{-sA}e^{-tB}=I+st\,(AB-BA)+(\text{三阶及以上的项}).$$

把换位子 $[A,B]=AB-BA$ 这个运算一并记下来，切空间就成了**李代数**。

反过来，从李代数回到群靠的是常微分方程：解 $\dot\gamma=\gamma A$，$\gamma(0)=I$，得到矩阵指数 $\gamma(t)=e^{tA}$。本节要建立的就是这本字典——群（非线性、整体）与李代数（线性代数）之间的互译。李代数记住的东西多得出人意料：它决定了群在单位元附近的全部结构，丢掉的只有“有几个连通分支”“绕一圈能不能缩回来”这类拓扑信息。

# 讲解

## 李群与矩阵李群

**定义** **李群**是一个光滑流形 $G$，同时是一个群，并且乘法 $G\times G\to G$ 与取逆 $G\to G$ 都是光滑映射。李群之间的光滑群同态称为**李群同态**。

最简单的例子是 $(\R^n,+)$ 和圆周 $S^1=\{z\in\C:|z|=1\}$。$GL_n(\R)=\{g\in M_n(\R):\det g\ne0\}$ 是 $M_n(\R)\cong\R^{n^2}$ 的开子集，乘法是坐标的多项式，取逆由伴随矩阵公式给出、是坐标的有理函数，所以它是 $n^2$ 维李群。同理 $GL_n(\C)$ 是实 $2n^2$ 维李群。

对每个 $g\in G$，左平移 $L_g(h)=gh$ 是 $G$ 到自身的微分同胚（逆是 $L_{g^{-1}}$）。所以李群“处处长得一样”：单位元 $e$ 附近的局部性质可以平移到任何一点。

**定理（闭子群定理，Cartan）** 李群 $G$ 的闭子群 $H$ 一定是 $G$ 的嵌入子流形，从而本身是李群。

$GL_n(\R)$ 或 $GL_n(\C)$ 的闭子群称为**矩阵李群**。下表列出最常用的几个，其中 $g^*=\bar g^{\mathsf T}$，$J=\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix}$，维数都指实维数。

| 群 | 定义 | 李代数 | 维数 | 紧 | 连通 |
| --- | --- | --- | --- | --- | --- |
| $GL_n(\R)$ | $\det g\ne0$ | $\mathfrak{gl}_n(\R)=M_n(\R)$ | $n^2$ | 否 | 否，两个分支 |
| $SL_n(\R)$ | $\det g=1$ | $\operatorname{tr}X=0$ | $n^2-1$ | 否（$n\ge2$） | 是 |
| $O(n)$ | $g^{\mathsf T}g=I$ | $X^{\mathsf T}=-X$ | $\frac{n(n-1)}2$ | 是 | 否，两个分支 |
| $SO(n)$ | $g^{\mathsf T}g=I,\ \det g=1$ | $X^{\mathsf T}=-X$ | $\frac{n(n-1)}2$ | 是 | 是 |
| $U(n)$ | $g^*g=I$ | $X^*=-X$ | $n^2$ | 是 | 是 |
| $SU(n)$ | $g^*g=I,\ \det g=1$ | $X^*=-X,\ \operatorname{tr}X=0$ | $n^2-1$ | 是 | 是 |
| $Sp_{2n}(\R)$ | $g^{\mathsf T}Jg=J$ | $X^{\mathsf T}J+JX=0$ | $n(2n+1)$ | 否 | 是 |

表中“李代数”一列的含义和算法见下一小节。紧性的判断很直接：$O(n)$、$U(n)$ 由闭条件定义，且矩阵的每一列都是单位向量，所以是有界闭集。$O(n)$ 被 $\det=\pm1$ 分成两支，含单位元的那一支就是 $SO(n)$。低维时还有一个值得记住的同胚：

$$SU(2)=\left\{\begin{pmatrix}a&-\bar b\\ b&\bar a\end{pmatrix}:\ |a|^2+|b|^2=1\right\}\cong S^3.$$

## 李代数

**定义** 域 $k$（本节取 $\R$ 或 $\C$）上的**李代数**是一个向量空间 $\mathfrak g$，带有双线性运算 $[\cdot,\cdot]:\mathfrak g\times\mathfrak g\to\mathfrak g$，满足

- 反对称：$[X,Y]=-[Y,X]$；
- Jacobi 恒等式：$[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$。

保持括号的线性映射称为李代数同态。例子：$\mathfrak{gl}_n(k)=M_n(k)$ 配上换位子 $[X,Y]=XY-YX$；$\R^3$ 配上叉乘；流形上全体向量场 $\mathfrak X(M)$。

**李群的李代数。** $G$ 上的向量场 $X$ 称为**左不变**的，如果对一切 $g,h\in G$ 有 $\dd(L_g)_h(X_h)=X_{gh}$。左不变向量场由它在 $e$ 处的值完全决定：$X_g=\dd(L_g)_e(X_e)$；反过来任取 $v\in T_eG$，这个公式给出一个光滑的左不变向量场。微分同胚保持向量场的 Lie 括号，所以两个左不变向量场的括号仍然左不变。于是

$$\mathfrak g=\operatorname{Lie}(G):=\{G\ \text{上的左不变向量场}\}\ \cong\ T_eG$$

是一个 $\dim G$ 维的实李代数，称为 $G$ 的李代数。习惯上用对应的哥特体小写字母记：$\mathfrak{gl}_n$、$\mathfrak{sl}_n$、$\mathfrak{so}(n)$、$\mathfrak{su}(n)$……

**矩阵情形。** 对 $G=GL_n(\R)$，$T_IG=M_n(\R)$，矩阵 $A$ 对应的左不变向量场是 $X^A_g=gA$。用坐标函数 $x_{ij}$（取矩阵的 $(i,j)$ 元）来算：$X^A(x_{ij})(g)=(gA)_{ij}$，再作用一次得 $X^B\big(X^A x_{ij}\big)(g)=(gBA)_{ij}$，所以

$$[X^A,X^B]\,x_{ij}(g)=(gAB)_{ij}-(gBA)_{ij}=\big(g(AB-BA)\big)_{ij},$$

即 $[X^A,X^B]=X^{AB-BA}$：$\mathfrak{gl}_n(\R)$ 的括号就是矩阵换位子。对一般的矩阵李群 $G\subseteq GL_n$，李代数是 $\mathfrak{gl}_n$ 的子代数，并且有一个好用的刻画：

$$\mathfrak g=T_IG=\{X\in M_n:\ e^{tX}\in G\ \text{对一切}\ t\in\R\},\qquad [X,Y]=XY-YX.$$

用它可以逐个算出上表的李代数。例如由 $\det e^{tX}=e^{t\operatorname{tr}X}$ 得 $\mathfrak{sl}_n=\{X:\operatorname{tr}X=0\}$；$\mathfrak{so}(n)$ 的计算见例 1。注意 $O(n)$ 与 $SO(n)$ 的李代数相同：李代数只看单位元附近。

## 指数映射

李群同态 $\gamma:\R\to G$ 称为**单参数子群**。

**定理** 对每个 $X\in\mathfrak g$，存在唯一的单参数子群 $\gamma_X$ 满足 $\gamma_X'(0)=X$，它就是左不变向量场 $X$ 过 $e$ 的积分曲线。特别地，左不变向量场都是完备的。

理由：设 $\gamma$ 是 $X$ 过 $e$ 的积分曲线，定义在 $(-\varepsilon,\varepsilon)$ 上。由左不变性，$t\mapsto g\gamma(t)$ 是过 $g$ 的积分曲线，所以每条积分曲线都能再往前走至少 $\varepsilon$，从而对所有 $t\in\R$ 有定义。又 $t\mapsto\gamma(s)\gamma(t)$ 与 $t\mapsto\gamma(s+t)$ 都是过 $\gamma(s)$ 的积分曲线，由唯一性得 $\gamma(s+t)=\gamma(s)\gamma(t)$。

**定义** **指数映射** $\exp:\mathfrak g\to G$ 定义为 $\exp(X)=\gamma_X(1)$，于是 $\gamma_X(t)=\exp(tX)$。

对矩阵李群，积分曲线方程是线性常微分方程组 $\gamma'(t)=\gamma(t)X$，解就是矩阵指数，所以 $\exp(X)=e^X=\sum_{k\ge0}X^k/k!$。

基本性质：

1. $\exp((s+t)X)=\exp(sX)\exp(tX)$，$\exp(X)^{-1}=\exp(-X)$。
2. $\exp$ 光滑，且 $\dd\exp_0=\mathrm{id}_{\mathfrak g}$。由反函数定理，$\exp$ 把 $0\in\mathfrak g$ 的某个邻域微分同胚地映到 $e\in G$ 的一个邻域。
3. 若 $G$ 连通，则 $G$ 由 $\exp(\mathfrak g)$ 生成：$e$ 的任一邻域生成的子群是开子群，开子群的陪集都是开集，所以它也是闭的，只能是整个 $G$。
4. 对矩阵：$\det e^X=e^{\operatorname{tr}X}$，$e^{PXP^{-1}}=Pe^XP^{-1}$，$(e^X)^{\mathsf T}=e^{X^{\mathsf T}}$。
5. 若 $[X,Y]=0$，则 $\exp(X+Y)=\exp(X)\exp(Y)$。一般情形由 **Baker–Campbell–Hausdorff 公式**修正：当 $X,Y$ 充分小时，

$$\exp(X)\exp(Y)=\exp\Big(X+Y+\tfrac12[X,Y]+\tfrac1{12}[X,[X,Y]]+\tfrac1{12}[Y,[Y,X]]+\cdots\Big),$$

后面各项全是 $X,Y$ 的多重括号。这句话的分量很重：单位元附近的群乘法完全由李代数的括号决定。

**$\exp$ 不一定是满射，也不一定是单射。** $S^1$ 上 $\exp(i\theta)=e^{i\theta}$ 不单。连通群上 $\exp$ 也可以不满：例 3 说明 $SL_2(\R)$ 中有元素不在 $\exp$ 的像里。（对紧连通李群 $\exp$ 是满射，这是后面极大环面理论的推论。）

## 同态与李对应

**定理** 设 $\phi:G\to H$ 是李群同态，则 $\phi_*:=\dd\phi_e:\mathfrak g\to\mathfrak h$ 是李代数同态，并且

$$\phi(\exp X)=\exp(\phi_*X),\qquad X\in\mathfrak g.$$

（$t\mapsto\phi(\exp tX)$ 是 $H$ 的单参数子群，初速度为 $\phi_*X$，由唯一性即得。）若 $G$ 连通，$\phi$ 在生成元 $\exp(\mathfrak g)$ 上的值已被 $\phi_*$ 决定，所以 **$\phi$ 由 $\phi_*$ 唯一决定**。

反方向的结论需要拓扑条件，这里只陈述：

- 若 $G$ **单连通**，则每个李代数同态 $\mathfrak g\to\mathfrak h$ 都是唯一一个李群同态 $G\to H$ 的微分。
- $\mathfrak g$ 的李子代数与 $G$ 的连通李子群（浸入子流形意义下）一一对应。证明用 Frobenius 定理：子代数 $\mathfrak h$ 的左平移给出一个对合分布，过 $e$ 的极大积分流形就是所求的子群。这样的子群不一定闭，例如环面 $S^1\times S^1$ 上斜率为无理数的“螺线” $\{(e^{it},e^{i\sqrt2t})\}$。
- 每个有限维实李代数都是某个李群的李代数（Lie 第三定理）。

所以连通且单连通的李群与有限维实李代数一一对应；李代数为 $\mathfrak g$ 的连通李群，都是对应的那个单连通群模去中心里某个离散子群的商。典型例子是 $\R\to S^1$，以及二重覆叠 $SU(2)\to SO(3)$：两者李代数同构，群却不同构。

## 伴随表示

群 $G$ 通过共轭 $c_g(h)=ghg^{-1}$ 作用在自己身上，$c_g$ 是固定 $e$ 的李群自同构。对它求微分：

$$\operatorname{Ad}_g:=\dd(c_g)_e:\ \mathfrak g\to\mathfrak g.$$

每个 $\operatorname{Ad}_g$ 是李代数自同构，且 $\operatorname{Ad}_{gh}=\operatorname{Ad}_g\operatorname{Ad}_h$。于是得到李群同态 $\operatorname{Ad}:G\to GL(\mathfrak g)$，称为 $G$ 的**伴随表示**。对矩阵李群，$\operatorname{Ad}_gX=gXg^{-1}$；一般地 $g\exp(X)g^{-1}=\exp(\operatorname{Ad}_gX)$。

再对 $\operatorname{Ad}$ 在 $e$ 处求微分，得到李代数的伴随表示 $\operatorname{ad}:=\operatorname{Ad}_*:\mathfrak g\to\mathfrak{gl}(\mathfrak g)$。

**定理** $\operatorname{ad}_X(Y)=[X,Y]$。

矩阵情形的验证只需一行：$\frac{\dd}{\dd t}\big|_{t=0}e^{tX}Ye^{-tX}=XY-YX$。由此得到几个常用结论：

- $\operatorname{ad}$ 是李代数同态，即 $\operatorname{ad}_{[X,Y]}=\operatorname{ad}_X\operatorname{ad}_Y-\operatorname{ad}_Y\operatorname{ad}_X$；把它作用在 $Z$ 上展开，正是 Jacobi 恒等式。
- 把上一小节的 $\phi(\exp X)=\exp(\phi_*X)$ 用于 $\phi=\operatorname{Ad}$：$\operatorname{Ad}_{\exp X}=e^{\operatorname{ad}_X}$，即 $e^XYe^{-X}=Y+[X,Y]+\frac1{2!}[X,[X,Y]]+\cdots$。
- $\ker\operatorname{ad}$ 是 $\mathfrak g$ 的中心 $Z(\mathfrak g)=\{X:[X,Y]=0\ \text{对一切}\ Y\}$。若 $G$ 连通，$\ker\operatorname{Ad}$ 是 $G$ 的中心 $Z(G)$：$\operatorname{Ad}_g=\mathrm{id}$ 当且仅当 $g$ 与所有 $\exp X$ 交换，而后者生成 $G$。

例如把 $\mathfrak{so}(3)$ 按例 1 的方式与 $\R^3$ 等同后，$SO(3)$ 的伴随表示就是它在 $\R^3$ 上的自然作用。伴随表示是研究李代数结构的基本工具：下一节的 Killing 型 $\operatorname{tr}(\operatorname{ad}_X\operatorname{ad}_Y)$ 就由它定义。

# 例题

## 例 1：$SO(3)$ 的李代数

求 $\mathfrak{so}(n)$ 及其维数；对 $n=3$ 写出一组基和括号关系，并计算绕 $z$ 轴方向的单参数子群。

### 解

**求李代数。** 用刻画 $\mathfrak g=\{X:e^{tX}\in G\ \text{对一切}\ t\}$。若 $e^{tX}\in SO(n)$ 对一切 $t$ 成立，对 $(e^{tX})^{\mathsf T}e^{tX}=I$ 在 $t=0$ 求导得 $X^{\mathsf T}+X=0$。反之若 $X^{\mathsf T}=-X$，则 $(e^{tX})^{\mathsf T}=e^{tX^{\mathsf T}}=e^{-tX}=(e^{tX})^{-1}$，且 $\det e^{tX}=e^{t\operatorname{tr}X}=e^0=1$，所以 $e^{tX}\in SO(n)$。因此

$$\mathfrak{so}(n)=\{X\in M_n(\R):X^{\mathsf T}=-X\},\qquad\dim\mathfrak{so}(n)=\frac{n(n-1)}2.$$

反对称矩阵由严格上三角部分决定，故维数是 $\frac{n(n-1)}2$，与 $\dim SO(n)$ 一致。

**$n=3$ 的基。** 取

$$L_1=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix},\quad L_2=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix},\quad L_3=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}.$$

它们的选法是让 $L_iv=e_i\times v$。直接计算矩阵换位子得

$$[L_1,L_2]=L_3,\qquad[L_2,L_3]=L_1,\qquad[L_3,L_1]=L_2.$$

所以线性映射 $v\mapsto L_v:=v_1L_1+v_2L_2+v_3L_3$ 是李代数同构 $(\R^3,\times)\cong\mathfrak{so}(3)$，$L_v$ 就是“与 $v$ 做叉乘”。

**单参数子群。** $L_3^2=\operatorname{diag}(-1,-1,0)$，$L_3^3=-L_3$，于是幂级数按奇偶次分组：

$$e^{\theta L_3}=I+\sin\theta\,L_3+(1-\cos\theta)\,L_3^2=\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix},$$

正是绕 $z$ 轴转角 $\theta$ 的旋转。一般地 $\exp(\theta L_v)$（$|v|=1$）是绕轴 $v$ 转角 $\theta$ 的旋转；每个旋转都有转轴，所以 $\exp:\mathfrak{so}(3)\to SO(3)$ 是满射。

## 例 2：Heisenberg 群与 BCH 公式

设 $X=E_{12}$，$Y=E_{23}$，$Z=E_{13}$ 是 $3\times3$ 矩阵单位（$E_{ij}$ 只在 $(i,j)$ 处为 $1$）。求它们的括号关系，计算 $\exp(aX+bY+cZ)$，并把 $e^{aX}e^{bY}$ 写成一个指数。

### 解

**括号。** 由 $E_{ij}E_{kl}=\delta_{jk}E_{il}$，$[X,Y]=E_{12}E_{23}-E_{23}E_{12}=E_{13}=Z$，而 $[X,Z]=[Y,Z]=0$。所以 $\mathfrak n=\operatorname{span}\{X,Y,Z\}$（严格上三角矩阵）是一个三维李代数，$Z$ 在中心里。

**指数。** 令 $N=aX+bY+cZ$。则 $N^2=ab\,E_{13}$，$N^3=0$，幂级数只有三项：

$$\exp(N)=I+N+\tfrac12N^2=\begin{pmatrix}1&a&c+\frac{ab}2\\0&1&b\\0&0&1\end{pmatrix}.$$

右上角可以取到任意值，所以 $\exp$ 是从 $\mathfrak n$ 到 Heisenberg 群（对角线全为 $1$ 的上三角矩阵群）的双射。

**乘积。** $e^{aX}e^{bY}=(I+aE_{12})(I+bE_{23})=I+aE_{12}+bE_{23}+ab\,E_{13}$。与上式比较，需要 $c+\frac{ab}2=ab$，即 $c=\frac{ab}2$：

$$e^{aX}e^{bY}=\exp\Big(aX+bY+\tfrac{ab}2Z\Big)=\exp\Big(aX+bY+\tfrac12[aX,bY]\Big).$$

这与 BCH 公式吻合：因为 $[X,Y]$ 与 $X,Y$ 都交换，三重以上的括号全为零，公式在第三项处截断。

## 例 3：$\exp$ 不是满射的连通群

证明 $g=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}\in SL_2(\R)$ 不在 $\exp:\mathfrak{sl}_2(\R)\to SL_2(\R)$ 的像中。

### 解

设 $X\in\mathfrak{sl}_2(\R)$，即 $\operatorname{tr}X=0$。由 Cayley–Hamilton 定理 $X^2=-(\det X)I$，按 $\det X$ 的符号分三种情形计算 $e^X$：

- $\det X<0$：记 $\det X=-\lambda^2$（$\lambda>0$），则 $X^2=\lambda^2I$，$e^X=\cosh\lambda\,I+\frac{\sinh\lambda}{\lambda}X$，$\operatorname{tr}e^X=2\cosh\lambda>2$。
- $\det X=0$：$X^2=0$，$e^X=I+X$，$\operatorname{tr}e^X=2$。
- $\det X>0$：记 $\det X=\omega^2$（$\omega>0$），则 $X^2=-\omega^2I$，$e^X=\cos\omega\,I+\frac{\sin\omega}{\omega}X$，$\operatorname{tr}e^X=2\cos\omega\in[-2,2]$。

所以总有 $\operatorname{tr}e^X\ge-2$，并且等号只在第三种情形 $\cos\omega=-1$ 时取到；此时 $\sin\omega=0$，$e^X=-I$。而 $g$ 的迹是 $-2$ 但 $g\ne-I$，所以 $g$ 不是任何 $e^X$。

$SL_2(\R)$ 是连通的，可见连通性不能保证 $\exp$ 满。不过 $g=(-I)\cdot\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\exp\begin{pmatrix}0&-\pi\\\pi&0\end{pmatrix}\exp\begin{pmatrix}0&-1\\0&0\end{pmatrix}$，它是两个指数的乘积，这与“连通群由 $\exp(\mathfrak g)$ 生成”一致。

# 易错点

- 把 $e^{X+Y}=e^Xe^Y$ 当成恒等式。它只在 $[X,Y]=0$ 时成立；一般情形要用 BCH 公式修正，修正的首项是 $\frac12[X,Y]$。
- 以为李代数决定李群。李代数只看单位元附近：$O(n)$ 与 $SO(n)$、$SU(2)$ 与 $SO(3)$、$\R$ 与 $S^1$ 的李代数分别同构，群却不同构。要再加上“连通且单连通”才有一一对应。
- 以为李代数对矩阵乘法封闭。$X,Y\in\mathfrak g$ 时 $XY$ 一般不在 $\mathfrak g$ 里（两个反对称矩阵的乘积不一定反对称），只有换位子 $XY-YX$ 一定在。
- 把 $\mathfrak u(n)$、$\mathfrak{su}(n)$ 当成复李代数。反 Hermite 矩阵乘以 $i$ 变成 Hermite 矩阵，所以它们只是**实**向量空间，尽管矩阵元是复数。
- 默认 $\exp$ 是满射或单射。$SL_2(\R)$ 连通但 $\exp$ 不满；$S^1$ 上 $\exp$ 不单。能保证的只有“在 $0$ 附近是局部微分同胚”。

# 题库

## [choice] 难度1
$SL_n(\R)$ 的李代数 $\mathfrak{sl}_n(\R)$ 是

- (x) 迹为零的 $n\times n$ 实矩阵全体
- ( ) 行列式为零的 $n\times n$ 实矩阵全体
- ( ) 反对称的 $n\times n$ 实矩阵全体
- ( ) 行列式为 $1$ 的 $n\times n$ 实矩阵全体

### 解析
$X\in\mathfrak{sl}_n(\R)$ 当且仅当对一切 $t$ 有 $\det e^{tX}=e^{t\operatorname{tr}X}=1$，即 $\operatorname{tr}X=0$。“行列式为零”“行列式为 $1$”的矩阵都不构成向量空间，不可能是李代数；反对称矩阵是 $\mathfrak{so}(n)$，它只是 $\mathfrak{sl}_n(\R)$ 的一个子代数。

## [fill] 难度1
$SO(4)$ 作为流形的维数是 ____。

= 6

### 解析
$\dim SO(n)=\dim\mathfrak{so}(n)$，后者是 $n\times n$ 反对称矩阵空间，由严格上三角部分决定，维数为 $\frac{n(n-1)}2$。$n=4$ 时为 $6$。

## [tf] 难度2
$\mathfrak u(n)=\{X\in M_n(\C):X^*=-X\}$ 是 $M_n(\C)$ 的复线性子空间。

= 错

### 解析
若 $X^*=-X$，则 $(iX)^*=-iX^*=iX$，$iX$ 是 Hermite 矩阵而不是反 Hermite 矩阵（除非 $X=0$）。所以 $\mathfrak u(n)$ 对乘以 $i$ 不封闭，它只是实 $n^2$ 维的实向量空间。

## [choice] 难度2
$\exp\begin{pmatrix}0&-\theta\\\theta&0\end{pmatrix}$ 等于

- ( ) $\begin{pmatrix}1&-\theta\\\theta&1\end{pmatrix}$
- ( ) $\begin{pmatrix}\cosh\theta&\sinh\theta\\\sinh\theta&\cosh\theta\end{pmatrix}$
- (x) $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$
- ( ) $\begin{pmatrix}1&e^{-\theta}\\e^{\theta}&1\end{pmatrix}$

### 解析
记 $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$，则 $J^2=-I$，$e^{\theta J}=\cos\theta\,I+\sin\theta\,J$，是转角为 $\theta$ 的旋转矩阵。$\begin{pmatrix}1&-\theta\\\theta&1\end{pmatrix}$ 只是把幂级数截断成 $I+\theta J$；含双曲函数的矩阵是 $\exp\begin{pmatrix}0&\theta\\\theta&0\end{pmatrix}$；含 $e^{\pm\theta}$ 的矩阵是对矩阵元逐个取指数，矩阵指数不是这样算的。

## [tf] 难度2
$O(n)$ 与 $SO(n)$ 的李代数相同。

= 对

### 解析
李代数是单位元处的切空间，只依赖于单位元的任意小邻域。$SO(n)$ 是 $O(n)$ 中含单位元的连通分支，是 $O(n)$ 的开子集，所以两者在 $I$ 处的切空间相同，都是反对称矩阵全体 $\mathfrak{so}(n)$。

## [multi] 难度3
设 $X,Y\in M_n(\C)$。下列结论中恒成立的有

- (x) $\det e^X=e^{\operatorname{tr}X}$
- ( ) $e^{X+Y}=e^Xe^Y$
- (x) $e^XYe^{-X}=Y+[X,Y]+\frac1{2!}[X,[X,Y]]+\frac1{3!}[X,[X,[X,Y]]]+\cdots$
- (x) $e^X$ 可逆，且 $(e^X)^{-1}=e^{-X}$

### 解析
行列式公式：把 $X$ 上三角化，$e^X$ 的特征值是 $X$ 的特征值的指数，乘起来即 $e^{\operatorname{tr}X}$。$e^XYe^{-X}$ 的展开式就是 $\operatorname{Ad}_{\exp X}=e^{\operatorname{ad}_X}$。$X$ 与 $-X$ 交换，故 $e^Xe^{-X}=e^0=I$，$e^X$ 可逆。而 $e^{X+Y}=e^Xe^Y$ 只在 $X,Y$ 交换时成立；反例：$X=E_{12}$，$Y=E_{21}$（$2\times2$），$e^Xe^Y=\begin{pmatrix}2&1\\1&1\end{pmatrix}$，而 $e^{X+Y}=\begin{pmatrix}\cosh1&\sinh1\\\sinh1&\cosh1\end{pmatrix}$。

## [fill] 难度3
设矩阵 $X,Y$ 满足：$[X,Y]$ 与 $X$、$Y$ 都交换。则 $e^Xe^Y=e^{X+Y+c[X,Y]}$，其中常数 $c=$ ____。

= 1/2

### 解析
BCH 公式中 $[X,Y]$ 之后的各项都是三重以上的括号，形如 $[X,[X,Y]]$、$[Y,[Y,X]]$ 等；当 $[X,Y]$ 与 $X,Y$ 交换时它们全为零，公式精确地截断为 $X+Y+\frac12[X,Y]$。例 2 中 $e^{aX}e^{bY}=\exp(aX+bY+\frac{ab}2Z)$ 就是一个具体验证。

## [choice] 难度3
在 $\mathfrak{so}(3)$ 中取基 $L_1,L_2,L_3$，满足 $[L_1,L_2]=L_3$，$[L_2,L_3]=L_1$，$[L_3,L_1]=L_2$。线性变换 $\operatorname{ad}_{L_3}:\mathfrak{so}(3)\to\mathfrak{so}(3)$ 的（复）特征值是

- (x) $0,\ i,\ -i$
- ( ) $0,\ 1,\ -1$
- ( ) $0,\ 0,\ 0$
- ( ) $1,\ i,\ -i$

### 解析
$\operatorname{ad}_{L_3}L_1=[L_3,L_1]=L_2$，$\operatorname{ad}_{L_3}L_2=[L_3,L_2]=-L_1$，$\operatorname{ad}_{L_3}L_3=0$。在基 $L_1,L_2,L_3$ 下矩阵为 $\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}$，特征多项式 $\lambda(\lambda^2+1)$，特征值 $0,\pm i$。$\operatorname{ad}_X$ 总以 $X$ 自己为特征值 $0$ 的特征向量，所以不可能没有零特征值；特征值纯虚也与 $\operatorname{Ad}_{\exp(\theta L_3)}=e^{\theta\operatorname{ad}_{L_3}}$ 是旋转相符。

## [tf] 难度3
若两个连通李群的李代数同构，则这两个李群同构。

= 错

### 解析
$\R$ 与 $S^1$ 的李代数都是一维交换李代数，但 $\R$ 非紧、$S^1$ 紧，不同构。又如 $SU(2)$ 与 $SO(3)$ 的李代数同构，但 $SU(2)$ 的中心是 $\{\pm I\}$，$SO(3)$ 的中心平凡。李代数同构只能保证两个群在单位元附近同构；再加上两者都单连通，才能推出群同构。

## [choice] 难度4
下列 $SL_2(\R)$ 中的矩阵，**不在**指数映射 $\exp:\mathfrak{sl}_2(\R)\to SL_2(\R)$ 的像中的是

- ( ) $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1\\0&1\end{pmatrix}$
- ( ) $\begin{pmatrix}2&0\\0&\frac12\end{pmatrix}$
- (x) $\begin{pmatrix}-2&0\\0&-\frac12\end{pmatrix}$

### 解析
由例 3，对任何 $X\in\mathfrak{sl}_2(\R)$ 都有 $\operatorname{tr}e^X\ge-2$。$\operatorname{diag}(-2,-\frac12)$ 的迹是 $-\frac52<-2$，不可能是指数。其余三个都能写出原像：$-I=\exp\begin{pmatrix}0&-\pi\\\pi&0\end{pmatrix}$，$\begin{pmatrix}1&1\\0&1\end{pmatrix}=\exp\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$\operatorname{diag}(2,\frac12)=\exp\operatorname{diag}(\ln2,-\ln2)$。注意 $-I$ 在像中，所以不能简单地说“特征值为负就不在像中”。

## [open] 难度3
设 $G\subseteq GL_n(\R)$ 是矩阵李群，李代数为 $\mathfrak g=\{X:e^{tX}\in G\ \text{对一切}\ t\in\R\}$。证明：(1) 对 $g\in G$、$X\in\mathfrak g$ 有 $gXg^{-1}\in\mathfrak g$；(2) $\operatorname{Ad}_g[X,Y]=[\operatorname{Ad}_gX,\operatorname{Ad}_gY]$；(3) $\frac{\dd}{\dd t}\big|_{t=0}\operatorname{Ad}_{e^{tX}}Y=[X,Y]$。

### 解析
(1) $e^{t\,gXg^{-1}}=g\,e^{tX}g^{-1}$（幂级数逐项共轭）。右边是 $G$ 中三个元素的乘积，属于 $G$，且对一切 $t$ 成立，所以 $gXg^{-1}\in\mathfrak g$。因此 $\operatorname{Ad}_gX=gXg^{-1}$ 确实把 $\mathfrak g$ 映到 $\mathfrak g$。

(2) $[\operatorname{Ad}_gX,\operatorname{Ad}_gY]=gXg^{-1}gYg^{-1}-gYg^{-1}gXg^{-1}=g(XY-YX)g^{-1}=\operatorname{Ad}_g[X,Y]$。

(3) 由乘积求导法则，$\frac{\dd}{\dd t}\big(e^{tX}Ye^{-tX}\big)=Xe^{tX}Ye^{-tX}-e^{tX}Ye^{-tX}X$，在 $t=0$ 处等于 $XY-YX=[X,Y]$。这正是 $\operatorname{ad}=\operatorname{Ad}_*$ 且 $\operatorname{ad}_XY=[X,Y]$ 在矩阵情形的证明。

## [open] 难度4
设 $G$ 是连通的矩阵李群，$\mathfrak g$ 是它的李代数。证明：$G$ 是交换群当且仅当 $\mathfrak g$ 是交换李代数（即括号恒为零）。

### 解析
**必要性。** 设 $G$ 交换。对 $X,Y\in\mathfrak g$ 和实数 $s,t$，$e^{tX}e^{sY}e^{-tX}=e^{sY}$。对 $s$ 在 $s=0$ 处求导得 $e^{tX}Ye^{-tX}=Y$，再对 $t$ 在 $t=0$ 处求导得 $XY-YX=0$。

**充分性。** 设 $[X,Y]=0$ 对一切 $X,Y\in\mathfrak g$ 成立。交换的矩阵满足 $e^Xe^Y=e^{X+Y}=e^Ye^X$，所以 $\exp(\mathfrak g)$ 中的元素两两交换。$G$ 连通，故 $G$ 由 $\exp(\mathfrak g)$ 生成：每个元素是有限个 $e^{X_i}$ 的乘积。两两交换的元素生成的群是交换群，所以 $G$ 交换。

连通性不能去掉：$O(2)$ 的李代数 $\mathfrak{so}(2)$ 是一维的，当然交换，但 $O(2)$ 不交换（反射与旋转不交换）。

## [open] 难度5
利用伴随表示构造满同态 $SU(2)\to SO(3)$，并证明它的核是 $\{\pm I\}$。

### 解析
**不变内积。** $\mathfrak{su}(2)$ 是迹零的 $2\times2$ 反 Hermite 矩阵，实维数为 $3$。在其上定义 $\langle X,Y\rangle=-\operatorname{tr}(XY)$。因为 $X^*=-X$，$\langle X,X\rangle=\operatorname{tr}(X^*X)=\sum_{i,j}|x_{ij}|^2\ge0$，等号仅当 $X=0$，所以这是实内积（$\operatorname{tr}(XY)$ 取实值，因为 $\overline{\operatorname{tr}(XY)}=\operatorname{tr}(Y^*X^*)=\operatorname{tr}(YX)=\operatorname{tr}(XY)$）。对 $g\in SU(2)$，$\langle gXg^{-1},gYg^{-1}\rangle=-\operatorname{tr}(gXYg^{-1})=\langle X,Y\rangle$，所以 $\operatorname{Ad}_g$ 是三维欧氏空间 $\mathfrak{su}(2)$ 上的正交变换。取一组标准正交基，就得到李群同态 $\operatorname{Ad}:SU(2)\to O(3)$。

**像在 $SO(3)$ 中。** $SU(2)\cong S^3$ 连通，$\det\circ\operatorname{Ad}$ 连续且只取 $\pm1$，在单位元处为 $1$，所以恒为 $1$。

**核。** $\operatorname{Ad}_g=\mathrm{id}$ 表示 $g$ 与 $\mathfrak{su}(2)$ 中每个元素交换。每个 $2\times2$ 复矩阵都可以写成 $\lambda I+X_1+iX_2$（$X_1,X_2\in\mathfrak{su}(2)$）：先减去迹的部分，再把迹零矩阵分解成反 Hermite 部分与 Hermite 部分，后者是 $i$ 乘以一个反 Hermite 矩阵。于是 $g$ 与一切 $2\times2$ 矩阵交换，只能是数量矩阵 $\lambda I$；由 $\det g=\lambda^2=1$ 得 $g=\pm I$。反之 $\pm I$ 显然在核中。

**满射。** $\operatorname{Ad}$ 的微分是 $\operatorname{ad}:\mathfrak{su}(2)\to\mathfrak{so}(3)$。它的核是 $\mathfrak{su}(2)$ 的中心；由上一步同样的论证，与整个 $\mathfrak{su}(2)$ 交换的迹零矩阵只有 $0$，所以 $\operatorname{ad}$ 是单射。两边都是三维，故 $\operatorname{ad}$ 是同构。于是由反函数定理，$\operatorname{Ad}$ 的像包含 $SO(3)$ 中单位元的一个邻域；像是子群，包含单位元的一个邻域的子群是开子群，从而也是闭子群，而 $SO(3)$ 连通，所以像是整个 $SO(3)$。

综上 $SO(3)\cong SU(2)/\{\pm I\}$：$SU(2)\to SO(3)$ 是二对一的覆叠，两个群的李代数同构而群不同构。
