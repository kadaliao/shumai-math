---
id: f-geo-kahler
summary: Kähler–Einstein 度量何时存在：$c_1\le0$ 时总存在；Fano 情形等价于 K-多稳定。
---

# 直觉

每个亏格为 $g$ 的紧黎曼面上都有一个常曲率度量：$g=0$ 时曲率为正，$g=1$ 时为零，$g\ge2$ 时为负。这是单值化定理。它把一个只有复结构的对象变成了一个有典范形状的几何对象，许多关于曲线的定理都由此而来。

高维的复流形是否也有典范度量？“截面曲率为常数”的要求太强，只有极少数流形能满足；合理的推广是 **Ricci 曲率**为常数，即 Einstein 条件 $Ric=\lambda g$。如果度量还是 Kähler 的，就称为 **Kähler–Einstein 度量**。

Kähler 条件带来一个惊人的简化。Einstein 方程本来是一个关于度量全部分量的方程组，在 Kähler 流形上却变成关于**一个函数**的一个方程，而且解的可能性首先由拓扑控制：第一陈类 $c_1(X)$ 的符号决定 $\lambda$ 的符号。$c_1$ 为负或为零时，方程总有解，这是 Aubin 与 Yau 在 1970 年代的定理。

$c_1$ 为正（Fano 流形）时情形完全不同。$\mathbb{CP}^2$ 有 Kähler–Einstein 度量，在一点胀开之后就没有了。障碍不在拓扑，而在很微妙的代数结构里。Yau 猜测，方程可解应当等价于几何不变量理论意义下的某种“稳定性”。把正确的稳定性找出来并证明这个等价，用了三十多年，答案叫作 **K-稳定性**。

# 讲解

## Ricci 形式与第一陈类

设 $X$ 是 $n$ 维紧 Kähler 流形，$\omega=\frac i2\sum h_{j\bar k}\,\dd z^j\wedge\dd\bar z^k$。Ricci 曲率也可以写成一个 $(1,1)$-形式 $\operatorname{Ric}(\omega)(X,Y)=Ric(JX,Y)$，它有极简单的局部公式：

$$\operatorname{Ric}(\omega)=-i\partial\bar\partial\log\det(h_{j\bar k}).$$

$\det(h_{j\bar k})$ 不是整体的函数，换坐标时乘以 $\lvert\det(\text{Jacobi})\rvert^2$，所以它是反典范丛 $K_X^{-1}=\bigwedge^nT_X$ 上的一个 Hermite 度量，$\operatorname{Ric}(\omega)$ 是这个线丛的曲率形式（乘以 $i$）。由 Chern–Weil 理论，它是闭形式，并且

$$[\operatorname{Ric}(\omega)]=2\pi c_1(X)\in H^2(X;\R),$$

与 $\omega$ 的选取无关。直接看也很清楚：两个 Kähler 形式的体积形式之比 $\omega'^n/\omega^n$ 是整体的正函数，所以

$$\operatorname{Ric}(\omega')=\operatorname{Ric}(\omega)-i\partial\bar\partial\log\frac{\omega'^n}{\omega^n}. \tag{1}$$

若 $\operatorname{Ric}(\omega)=\lambda\omega$，取上同调类得 $2\pi c_1(X)=\lambda[\omega]$。于是 Kähler–Einstein 度量存在的**必要条件**是 $c_1(X)$ 有确定的符号：

| $\lambda$ | $c_1(X)$ | 代数几何的说法 | 存在性 |
| --- | --- | --- | --- |
| $<0$ | 负 | $K_X$ 丰沛 | 总存在，规范化后唯一 |
| $=0$ | 零 | Calabi–Yau 型 | 每个 Kähler 类中恰有一个 |
| $>0$ | 正 | $-K_X$ 丰沛（Fano 流形） | 当且仅当 $X$ 是 K-多稳定的 |

$c_1$ 没有符号的流形（例如 $\mathbb{CP}^1$ 与亏格 $2$ 曲线的乘积）没有 Kähler–Einstein 度量。

## Calabi 猜想与 Yau 定理

Calabi 在 1954 年问：$2\pi c_1(X)$ 中的**每个**闭 $(1,1)$-形式都是某个 Kähler 度量的 Ricci 形式吗？

**定理（Yau，1978）.** 设 $X$ 是紧 Kähler 流形，$\alpha$ 是一个 Kähler 类，$R\in2\pi c_1(X)$ 是闭的实 $(1,1)$-形式。则存在唯一的 Kähler 形式 $\omega'\in\alpha$，使 $\operatorname{Ric}(\omega')=R$。

$c_1(X)=0$ 时取 $R=0$，就得到 Ricci 平坦度量。

**化成一个方程。** 设 $\omega\in\alpha$。由 $\partial\bar\partial$-引理，$\alpha$ 中的 Kähler 形式都写成 $\omega_\varphi=\omega+i\partial\bar\partial\varphi$，$\operatorname{Ric}(\omega)-R=i\partial\bar\partial f$。代入 (1)，条件变成

$$(\omega+i\partial\bar\partial\varphi)^n=e^{f}\omega^n,\qquad\int_Xe^f\omega^n=\int_X\omega^n .$$

类似地，若 $[\omega]=2\pi c_1(X)/\lambda$，$\operatorname{Ric}(\omega)-\lambda\omega=i\partial\bar\partial f$，则 $\omega_\varphi$ 是 Kähler–Einstein 度量当且仅当（调整 $\varphi$ 与 $f$ 的常数后）

$$(\omega+i\partial\bar\partial\varphi)^n=e^{f-\lambda\varphi}\,\omega^n. \tag{2}$$

这是**复 Monge–Ampère 方程**：左边是 $\det(\varphi_{j\bar k}+\cdots)$，关于二阶导数完全非线性。

**连续性方法。** 用参数 $t\in[0,1]$ 把一个有显然解的方程连到目标方程，证明可解的 $t$ 构成既开又闭的集合。开性由线性化算子可逆与隐函数定理给出。闭性要求**先验估计**：不依赖 $t$ 的 $\lVert\varphi\rVert_{C^0}$ 界、$\Delta\varphi$ 的界，以及更高阶的界。

- $\lambda<0$：$C^0$ 估计只需极大值原理（题库中关于解唯一性的开放题给出完整论证）。Aubin 与 Yau 各自独立完成了这个情形。
- $\lambda=0$：右边不含 $\varphi$，极大值原理给不出 $C^0$ 界。Yau 用 Moser 迭代得到它，这是证明的核心难点。
- $\lambda>0$：$e^{-\lambda\varphi}$ 的符号不利，$C^0$ 估计可能失败，而且确实有不存在的例子。

**一个推论。** Kähler–Einstein 度量的曲率满足逐点不等式，积分后得到陈数的不等式。$n=2$ 时是

$$c_1(X)^2\le3\,c_2(X)\qquad\text{（Miyaoka–Yau 不等式）}.$$

等号成立当且仅当万有覆盖是复球、$\C^2$ 或 $\mathbb{CP}^2$。所以“$c_1<0$ 且 $c_1^2=3c_2$”这样一个纯数值条件，就决定了曲面是复球的商。

## Fano 情形的障碍

设 $X$ 是 Fano 流形，规范化为 $\operatorname{Ric}(\omega)=\omega$，$[\omega]=2\pi c_1(X)$。

- **Matsushima（1957）**：若存在 Kähler–Einstein 度量，则全纯自同构群 $\operatorname{Aut}(X)$ 是约化的。$\mathbb{CP}^2$ 在一点胀开后，自同构群是 $\mathrm{PGL}_3$ 中固定一点的子群，它含有不可约化的幂幺部分，所以没有 Kähler–Einstein 度量。
- **Futaki（1983）**：对每个全纯向量场定义一个积分不变量，它不依赖 $2\pi c_1(X)$ 中度量的选取，存在 Kähler–Einstein 度量时必为零。
- 曲面时到此为止：Tian（1990）证明，光滑 del Pezzo 曲面有 Kähler–Einstein 度量当且仅当自同构群约化，即除去 $\mathbb{CP}^2$ 在一点和两点的胀开以外全部都有。
- 三维时还有更隐蔽的障碍：Tian 在 1997 年给出自同构群有限、却没有 Kähler–Einstein 度量的 Fano 三维流形。

最后一类例子的障碍来自**退化**。设想 $X$ 在一个 $\C^*$ 作用下退化成另一个（可能带奇点的）空间 $X_0$，$X_0$ 上多出一个全纯向量场，它的 Futaki 不变量记录了沿这个退化方向“能量”最终是上升还是下降。如果有一个方向能量不断下降，极小点（即度量）就不存在。

## K-稳定性

**定义（Tian，Donaldson）.** Fano 簇 $X$ 的**测试构型**是一个 $\C^*$-等变的平坦族 $\mathcal X\to\C$，$t\ne0$ 处的纤维同构于 $X$，并带有相应的极化。它有一个数值不变量，称为 Donaldson–Futaki 不变量 $\mathrm{DF}(\mathcal X)$。$X$ 是

- **K-半稳定**的，若总有 $\mathrm{DF}\ge0$；
- **K-多稳定**的，若它 K-半稳定，且 $\mathrm{DF}(\mathcal X)=0$（$\mathcal X$ 正规）只在 $\mathcal X\cong X\times\C$ 时出现（$\C^*$ 可以通过自同构作用在 $X$ 上）；
- **K-稳定**的，若它 K-多稳定且自同构群有限。

测试构型太多，难以逐个检查。Fujita 与 Li（2015 年前后）给出了可以计算的判据。设 $f\colon W\to X$ 是双有理态射，$E\subset W$ 是素除子（称为 $X$ **上方**的除子）。令

$$A(E)=1+(E\text{ 在 }K_W-f^*K_X\text{ 中的系数}),\qquad S(E)=\frac{1}{(-K_X)^n}\int_0^\infty\operatorname{vol}(-f^*K_X-tE)\,\dd t,$$

其中体积 $\operatorname{vol}(D)=\lim_{m\to\infty}\frac{n!}{m^n}h^0(mD)$，$D$ nef 时等于 $D^n$。$A$ 量度 $E$ 处奇点的好坏，$S$ 是反典范截面沿 $E$ 的平均消没阶。

**定理（Fujita、Li；Blum–Xu 等人完善）.** 令 $\beta(E)=A(E)-S(E)$。则 $X$ 是 K-半稳定的当且仅当对 $X$ 上方的所有 $E$ 有 $\beta(E)\ge0$；是 K-稳定的当且仅当恒有 $\beta(E)>0$。

所以只要找到**一个** $E$ 使 $\beta(E)<0$，就证明了度量不存在（例 2）。

对环面 Fano 流形，判据变得极其简单。设 $P=\{u\in\R^n:\langle u,v_i\rangle\ge-1\}$ 是反典范多面体，$v_i$ 是环面不变除子 $D_i$ 对应的本原向量，$b$ 是 $P$ 的重心。$-K_X-tD_i$ 的截面对应 $P$ 中满足 $\langle u,v_i\rangle\ge t-1$ 的部分，所以 $S(D_i)$ 是函数 $\langle u,v_i\rangle+1$ 在 $P$ 上的平均值，

$$\beta(D_i)=1-\bigl(\langle b,v_i\rangle+1\bigr)=-\langle b,v_i\rangle .$$

**定理（Wang–Zhu，2004）.** 环面 Fano 流形有 Kähler–Einstein 度量当且仅当 $b=0$。

## Yau–Tian–Donaldson 对应

**定理.** Fano 流形 $X$ 有 Kähler–Einstein 度量，当且仅当 $X$ 是 K-多稳定的。

“仅当”由 Tian、Donaldson、Stoppa 等人逐步得到，最一般的形式属于 Berman。“当”是困难的方向，现在有几条互不相同的路线。

- **锥角连续性方法**（Chen–Donaldson–Sun，2015；Tian，2015）：取除子 $D\in\lvert-mK_X\rvert$，先解出沿 $D$ 有小锥角的 Kähler–Einstein 度量，再让锥角增大到 $2\pi$。若中途失败，取 Gromov–Hausdorff 极限；关键是证明极限空间是代数簇，它由此提供一个 $\mathrm{DF}\le0$ 的测试构型。经典的连续性路径（Datar–Székelyhidi）和 Kähler–Ricci 流（Chen–Sun–Wang）也给出了证明。
- **变分法**（Berman–Boucksom–Jonsson，2021）：把 (2) 看成某个泛函的临界点方程，在有限能量函数的空间里研究它在无穷远处的增长。它不需要极限空间的几何，但结论是关于较强的“一致 K-稳定”的；Li、Tian、Wang 把它推广到奇异 Fano 簇和自同构群无限的情形。
- **代数的补足**（Liu–Xu–Zhuang，2022）：用极小模型纲领证明了一个有限生成定理，推出 K-稳定等价于一致 K-稳定。它与变分法合起来，对所有 klt Fano 簇给出完整的对应。

这个对应还带来一个副产品：K-多稳定的 Fano 簇（固定维数与体积）有紧的射影模空间。没有稳定性条件时，Fano 簇的模空间连 Hausdorff 都做不到。对具体的簇判断 K-稳定性也成了活跃的课题，例如 Araujo 等九人对 $105$ 族光滑 Fano 三维流形中的每一族，确定了一般成员是否有 Kähler–Einstein 度量。

## 一般极化：常数量曲率度量与 2026 年的状态

对任意极化流形 $(X,L)$（$L$ 丰沛），在 $2\pi c_1(L)$ 中寻找的典范度量是**常数量曲率 Kähler 度量**（cscK）。$L=\pm K_X$ 时它就是 Kähler–Einstein 度量。Donaldson 把猜想推广到这里：cscK 度量存在是否等价于 $(X,L)$ 的 K-多稳定？方程是四阶的，难度更大。Chen–Cheng（2021）证明了 cscK 度量存在等价于某个能量泛函的强制性。早在 2008 年，Apostolov 等人就给出了例子，提示应当把条件加强为“一致”的版本。

截至 2026 年 12 月：

- **Fano 情形**的对应是经同行评议并被普遍接受的定理，下面的消息都不影响它。
- Trusiani 于 2026 年 5 月贴出预印本（10 月修订），宣布证明**一致版本**：$(X,L)$ 有 cscK 度量当且仅当它是（相对于自同构群的）一致 K-稳定的。尚待同行评议。
- Jihao Liu 于 2026 年 8 月贴出预印本，宣布否定**原始版本**：存在光滑的五维极化流形，它 K-多稳定却没有 cscK 度量。作者说明主要结果由生成式 AI 得到，尚待同行评议。

后两项针对的是不同的条件，彼此不矛盾，但谁也不能证实对方。如果两者都成立，合起来就说明：在 Fano 情形之外，“K-多稳定”确实弱于“一致 K-稳定”，正确的对应要用后者。OpenAI 在 2026 年 10 月 6 日公布的稿件中，也有一篇声称 $\mathbb{CP}^{10}$ 上的 Calabi 流（一个趋向 cscK 度量的四阶流）可以在有限时间内产生奇点；它没有形式化，也没有经过同行评议。

# 例题

## 例 1：验证 Fubini–Study 度量是 Kähler–Einstein 度量

在 $\mathbb{CP}^n$ 的仿射坐标下取 $\omega=i\partial\bar\partial\log(1+\lvert z\rvert^2)$。求 $\lambda$ 使 $\operatorname{Ric}(\omega)=\lambda\omega$，并由此求 $c_1(\mathbb{CP}^n)$ 与 $\int c_1^n$。

### 解

**第一步，求行列式。** 令 $s=1+\lvert z\rvert^2$。

$$\frac{\partial^2\log s}{\partial z^j\partial\bar z^k}=\frac{\delta_{jk}}{s}-\frac{\bar z^jz^k}{s^2}=\frac1s\Bigl(\delta_{jk}-\frac{\bar z^jz^k}{s}\Bigr).$$

括号中的矩阵是 $I$ 减去秩一矩阵，行列式为 $1-\frac{\lvert z\rvert^2}{s}=\frac1s$。所以整个矩阵的行列式是 $s^{-n}\cdot s^{-1}=s^{-(n+1)}$。$h_{j\bar k}$ 与它相差常数因子 $2$，不影响 $\partial\bar\partial\log$。

**第二步，求 Ricci 形式。**

$$\operatorname{Ric}(\omega)=-i\partial\bar\partial\log s^{-(n+1)}=(n+1)\,i\partial\bar\partial\log s=(n+1)\,\omega .$$

所以 $\lambda=n+1$。

**第三步，陈类。** $\omega=2\pi\omega_{FS}$，而 $[\omega_{FS}]=H$ 是超平面类（$\int_{\mathbb{CP}^1}\omega_{FS}=1$）。由 $2\pi c_1=\lambda[\omega]=(n+1)\cdot2\pi H$，

$$c_1(\mathbb{CP}^n)=(n+1)H,\qquad\int_{\mathbb{CP}^n}c_1^n=(n+1)^n .$$

$n=1$ 时 $\int c_1=2=\chi(S^2)$。$n=2$ 时 $c_1^2=9=3\times3=3c_2$，达到 Miyaoka–Yau 不等式的等号。

## 例 2：用一个除子证明度量不存在

设 $X$ 是 $\mathbb{CP}^2$ 在一点的胀开，$E$ 是例外曲线。求 $\beta(E)$，并说明 $X$ 没有 Kähler–Einstein 度量。

### 解

**第一步，数据。** $H$ 是直线的拉回，$H^2=1$，$E^2=-1$，$H\cdot E=0$，$-K_X=3H-E$，$(-K_X)^2=9-1=8$。$E$ 是 $X$ 自身上的除子，$A(E)=1$。

**第二步，体积。** $-K_X-tE=3H-(1+t)E$。它与 $E$ 的相交数是 $1+t\ge0$，与过胀开点的直线 $H-E$ 的相交数是 $3-(1+t)=2-t$。所以 $0\le t\le2$ 时它是 nef 的，体积等于自交数 $9-(1+t)^2$。$t>2$ 时，曲线族 $H-E$ 盖满 $X$ 而与它的相交数为负，它没有截面，体积为零。

**第三步，积分。**

$$S(E)=\frac18\int_0^2\bigl(9-(1+t)^2\bigr)\dd t=\frac18\Bigl(18-\frac{27-1}{3}\Bigr)=\frac18\cdot\frac{28}{3}=\frac76 .$$

**第四步，结论。** $\beta(E)=1-\frac76=-\frac16<0$。$X$ 不是 K-半稳定的，没有 Kähler–Einstein 度量。

直观地说，反典范截面沿 $E$ 平均消没得太多：$X$ 的“质量”过分集中在 $E$ 附近，度量在这个方向上无法平衡。

## 例 3：用重心判断环面 del Pezzo 曲面

$\mathbb{CP}^2$ 的反典范多边形是三角形 $T$，顶点为 $(-1,-1)$、$(2,-1)$、$(-1,2)$。在一个环面不动点处胀开，相当于在对应的顶点处切去一个面积为 $\frac12$ 的小三角形（顶点向两条边各走一个格点单位）。对胀开 $1$、$2$、$3$ 个不动点的情形求重心，并判断有没有 Kähler–Einstein 度量。

### 解

**第一步，$T$ 本身。** 面积 $\frac92$，重心是顶点的平均 $(0,0)$。所以 $\mathbb{CP}^2$ 有 Kähler–Einstein 度量，与例 1 一致。

**第二步，三个小三角形的重心。**

- 在 $(-1,-1)$ 处：顶点 $(-1,-1),(0,-1),(-1,0)$，重心 $q_1=(-\frac23,-\frac23)$；
- 在 $(2,-1)$ 处：顶点 $(2,-1),(1,-1),(1,0)$，重心 $q_2=(\frac43,-\frac23)$；
- 在 $(-1,2)$ 处：由对称性 $q_3=(-\frac23,\frac43)$。

注意 $q_1+q_2+q_3=(0,0)$。

**第三步，用矩的可加性。** 切去若干小三角形后，(面积)$\times$(重心) 等于 $\frac92\cdot0-\frac12\sum q_i$。

- 切 $1$ 个（$q_1$）：面积 $4$，$b=-\frac{1}{8}q_1=(\frac1{12},\frac1{12})\ne0$。没有度量。例外曲线对应边 $x+y\ge-1$，$v=(1,1)$，$\beta(E)=-\langle b,v\rangle=-\frac16$，与例 2 吻合。
- 切 $2$ 个（$q_2,q_3$）：$-\frac12(q_2+q_3)=\frac12q_1$，面积 $\frac72$，$b=\frac17q_1=(-\frac2{21},-\frac2{21})\ne0$。没有度量。
- 切 $3$ 个：面积 $3$，$b=0$。多边形是中心对称的六边形，有 Kähler–Einstein 度量。

**结论。** 胀开一点和两点的情形都没有，三点的情形有。这与 Tian 的曲面分类一致。胀开 $4$ 到 $8$ 个一般点的曲面不再是环面簇，需要别的方法，结论是都有。

# 易错点

- **以为 Yau 定理解决了所有情形的 Kähler–Einstein 度量。** 它解决 $c_1=0$（以及指定 Ricci 形式的问题），$c_1<0$ 由 Aubin 与 Yau 解决；$c_1>0$ 时可能不存在。
- **把 $\operatorname{Ric}(\omega)$ 的上同调类漏掉 $2\pi$。** $[\operatorname{Ric}(\omega)]=2\pi c_1(X)$。检验：$\mathbb{CP}^1$ 上 $\int\operatorname{Ric}(\omega)=4\pi$，$\int c_1=2$。
- **找到一个 $E$ 使 $\beta(E)>0$ 就说 $X$ 是 K-稳定的。** 稳定性要求对 $X$ 上方的**所有**除子成立，不稳定只需要一个反例。
- **忽视“多稳定”与“稳定”的区别。** $\mathbb{CP}^n$ 有 Kähler–Einstein 度量，但自同构群无限，它是 K-多稳定而不是 K-稳定的，对某些 $E$ 有 $\beta(E)=0$。
- **把 cscK 情形的消息当作对 Fano 情形定理的修正。** 关于原始猜想的反例声明针对一般极化，与 Fano 流形的 Yau–Tian–Donaldson 对应无关。

# 题库

## [tf] 难度1
若紧 Kähler 流形 $X$ 有 Kähler–Einstein 度量 $\operatorname{Ric}(\omega)=\lambda\omega$ 且 $\lambda>0$，则 $c_1(X)$ 可以由正的 $(1,1)$-形式代表。

= 对

### 解析
$2\pi c_1(X)=[\operatorname{Ric}(\omega)]=\lambda[\omega]$，$\frac{\lambda}{2\pi}\omega$ 就是代表 $c_1(X)$ 的正形式，所以 $X$ 是 Fano 流形。反过来不成立：$\mathbb{CP}^2$ 在一点的胀开是 Fano 流形，却没有 Kähler–Einstein 度量。

## [fill] 难度2
在 $\mathbb{CP}^3$ 上取 $\omega=2\pi\omega_{FS}$，则 $\operatorname{Ric}(\omega)=\lambda\omega$ 中的 $\lambda=$ ____

= 4

### 解析
$\det(\partial_j\partial_{\bar k}\log s)=s^{-(n+1)}$，$\operatorname{Ric}(\omega)=(n+1)\,i\partial\bar\partial\log s=(n+1)\omega$，$n=3$ 时 $\lambda=4$。若只算秩一修正之前的 $s^{-n}$，会误得 $3$。

## [choice] 难度2
Yau 定理（Calabi 猜想的证明）断言：设 $X$ 是紧 Kähler 流形，

- ( ) $X$ 上存在唯一的 Kähler–Einstein 度量
- ( ) $X$ 的每个 Kähler 类中都有 Ricci 平坦的度量
- (x) 对每个 Kähler 类 $\alpha$ 和每个闭的实 $(1,1)$-形式 $R\in2\pi c_1(X)$，$\alpha$ 中恰有一个 Kähler 形式以 $R$ 为 Ricci 形式
- ( ) 若 $c_1(X)>0$，则 $X$ 上有 Ricci 曲率为常数的 Kähler 度量

### 解析
正确的陈述是在给定的 Kähler 类中解出给定的 Ricci 形式。Ricci 平坦只在 $c_1(X)=0$ 时可能，因为 Ricci 形式的类就是 $2\pi c_1(X)$。Kähler–Einstein 度量要求 $c_1$ 有确定的符号，而 $c_1(X)>0$ 时还需要 K-多稳定性。

## [fill] 难度3
设 $X$ 是紧复曲面，$c_1(X)<0$，万有覆盖是 $\C^2$ 中的单位球，且 Euler 示性数 $\chi(X)=c_2(X)=3$。则 $c_1(X)^2=$ ____

= 9

### 解析
复球的商达到 Miyaoka–Yau 不等式的等号，$c_1^2=3c_2=9$。这样的曲面（“伪射影平面”）与 $\mathbb{CP}^2$ 有相同的 Betti 数和陈数，但 $K_X$ 丰沛。Mumford 在 1979 年构造出第一个例子。

## [choice] 难度3
下列光滑 del Pezzo 曲面中，没有 Kähler–Einstein 度量的是

- ( ) $\mathbb{CP}^1\times\mathbb{CP}^1$
- ( ) $\mathbb{CP}^2$ 在三个不共线的点处的胀开
- ( ) 光滑三次曲面
- (x) $\mathbb{CP}^2$ 在两点处的胀开

### 解析
胀开两点时反典范多边形的重心是非零的 $(-\frac2{21},-\frac2{21})$，自同构群也不是约化的。$\mathbb{CP}^1\times\mathbb{CP}^1$ 的乘积度量就是 Kähler–Einstein 度量。胀开三点的六边形重心为零。光滑三次曲面是 $\mathbb{CP}^2$ 在六个一般点的胀开，由 Tian 的定理有 Kähler–Einstein 度量。

## [fill] 难度3
设 $X$ 是 $\mathbb{CP}^2$ 在一点的胀开，$L$ 是不过该点的直线（类为 $H$）。$-K_X-tL=(3-t)H-E$ 在 $0\le t\le2$ 时是 nef 的，$t>2$ 时体积为零。则 $\beta(L)=$ ____

= 1/6

### 解析
$S(L)=\frac18\int_0^2\bigl((3-t)^2-1\bigr)\dd t=\frac18\Bigl(\frac{26}3-2\Bigr)=\frac56$，$A(L)=1$，$\beta(L)=\frac16>0$。这一个除子不能说明 $X$ 稳定，因为例外曲线 $E$ 已经给出 $\beta(E)=-\frac16<0$。

## [multi] 难度3
设 $X$ 是 Fano 流形。下列说法正确的有

- (x) 若 $\operatorname{Aut}(X)$ 不是约化的，则 $X$ 没有 Kähler–Einstein 度量
- ( ) 若 $\operatorname{Aut}(X)$ 有限，则 $X$ 一定有 Kähler–Einstein 度量
- (x) 若 $X$ 上方有一个素除子 $E$ 使 $\beta(E)<0$，则 $X$ 没有 Kähler–Einstein 度量
- (x) 若 $X$ 有 Kähler–Einstein 度量，则 $X$ 是 K-多稳定的
- ( ) 若 $X$ 有 Kähler–Einstein 度量，则 $X$ 上方的所有素除子都满足 $\beta(E)>0$

### 解析
约化性是 Matsushima 定理。自同构群有限不够，三维时 Tian 给出过没有 Kähler–Einstein 度量的例子。$\beta(E)<0$ 说明 $X$ 不是 K-半稳定的。Kähler–Einstein 度量推出 K-多稳定，但不一定 K-稳定：$\mathbb{CP}^2$ 上直线 $L$ 满足 $S(L)=\frac19\int_0^3(3-t)^2\dd t=1$，$\beta(L)=0$。

## [tf] 难度3
2026 年 8 月有预印本声称构造了 K-多稳定却没有常数量曲率 Kähler 度量的极化流形。如果它是对的，Fano 流形上“有 Kähler–Einstein 度量等价于 K-多稳定”的定理就不成立。

= 错

### 解析
该声明针对一般的极化 $(X,L)$，寻找的是 $2\pi c_1(L)$ 中的 cscK 度量。Fano 情形取 $L=-K_X$，那里 K-稳定等价于一致 K-稳定，对应已由 Chen–Donaldson–Sun 等人的工作证明并经过同行评议。例子中的流形不是以反典范丛为极化的，两者没有冲突。

## [fill] 难度4
设 $f\colon W\to X=\mathbb{CP}^1\times\mathbb{CP}^1$ 是一点的胀开，$E$ 是例外曲线。已知 $\operatorname{vol}(-f^*K_X-tE)$ 在 $0\le t\le2$ 时为 $8-t^2$，在 $2\le t\le4$ 时为 $(4-t)^2$，之后为零。则 $S(E)=$ ____

= 2

### 解析
$\int_0^2(8-t^2)\dd t=16-\frac83$，$\int_2^4(4-t)^2\dd t=\frac83$，和为 $16$，除以 $(-K_X)^2=8$ 得 $2$。光滑点胀开的 $A(E)=1+1=2$，所以 $\beta(E)=0$，与 $\mathbb{CP}^1\times\mathbb{CP}^1$ 是 K-多稳定而不是 K-稳定的相符。若把 $8-t^2$ 一直积到 $t=2\sqrt2$，就忽略了 $t>2$ 时除子不再 nef。

## [open] 难度4
设 $X$ 是 $n$ 维紧 Kähler 流形，$\omega$ 是 Kähler 形式，$[\omega]=-2\pi c_1(X)$。

(1) 证明：$\omega_\varphi=\omega+i\partial\bar\partial\varphi>0$ 满足 $\operatorname{Ric}(\omega_\varphi)=-\omega_\varphi$，当且仅当（把 $\varphi$ 加上适当常数后）$\omega_\varphi^n=e^{f+\varphi}\omega^n$，其中 $f$ 由 $\operatorname{Ric}(\omega)+\omega=i\partial\bar\partial f$ 决定。

(2) 用极大值原理证明解唯一，并给出 $\sup\lvert\varphi\rvert\le\sup\lvert f\rvert$。

(3) 说明同样的论证为什么对 $\lambda=1$ 失效。

### 解析
**(1)** $[\operatorname{Ric}(\omega)+\omega]=2\pi c_1(X)+[\omega]=0$，由 $\partial\bar\partial$-引理存在实函数 $f$ 使 $\operatorname{Ric}(\omega)+\omega=i\partial\bar\partial f$，$f$ 相差常数。由正文讲过的公式 $\operatorname{Ric}(\omega')=\operatorname{Ric}(\omega)-i\partial\bar\partial\log\frac{\omega'^n}{\omega^n}$，

$$\operatorname{Ric}(\omega_\varphi)+\omega_\varphi=\operatorname{Ric}(\omega)-i\partial\bar\partial\log\frac{\omega_\varphi^n}{\omega^n}+\omega+i\partial\bar\partial\varphi=i\partial\bar\partial\Bigl(f+\varphi-\log\frac{\omega_\varphi^n}{\omega^n}\Bigr).$$

它为零当且仅当括号中的函数满足 $i\partial\bar\partial u=0$；紧流形上这样的 $u$ 是调和的，因而是常数 $c$。用 $\varphi-c$ 代替 $\varphi$（不改变 $\omega_\varphi$），得 $\omega_\varphi^n=e^{f+\varphi}\omega^n$。反之显然。

**(2)** 设 $\varphi$、$\psi$ 是两个解，$u=\varphi-\psi$ 在 $p$ 点取最大值。在 $p$ 处 $i\partial\bar\partial u\le0$，即 $\omega_\varphi\le\omega_\psi$，两个正定 Hermite 形式的行列式满足 $\omega_\varphi^n\le\omega_\psi^n$。而

$$\frac{\omega_\varphi^n}{\omega_\psi^n}=e^{\varphi-\psi},$$

所以 $u(p)\le0$，于是 $u\le0$ 处处成立。交换 $\varphi$、$\psi$ 得 $u\ge0$，故 $\varphi=\psi$。

估计：在 $\varphi$ 的最大点 $p$ 处 $i\partial\bar\partial\varphi\le0$，$\omega_\varphi^n\le\omega^n$，所以 $e^{f(p)+\varphi(p)}\le1$，$\sup\varphi=\varphi(p)\le-f(p)\le\sup\lvert f\rvert$。在最小点处不等号反向，$\inf\varphi\ge-\sup\lvert f\rvert$。这就是连续性方法所需的 $C^0$ 估计。

**(3)** $\lambda=1$ 时方程是 $\omega_\varphi^n=e^{f-\varphi}\omega^n$。在 $\varphi$ 的最大点仍有 $\omega_\varphi^n\le\omega^n$，但这给出 $f(p)-\varphi(p)\le0$，即 $\varphi(p)\ge f(p)$，是最大值的**下界**，对估计毫无用处。唯一性的论证同样给出 $u(p)\ge0$，没有矛盾。

失效不是技术性的。$\operatorname{Aut}(X)$ 可以有正维数，它把一个解变成另一个解，例如 $\mathbb{CP}^n$ 上用 $\mathrm{PGL}_{n+1}(\C)$ 拉回 Fubini–Study 度量，得到无穷多个解，它们的 $\varphi$ 没有一致的界。（Bando–Mabuchi 证明 Fano 情形的解在自同构的作用下唯一。）而且解可以根本不存在。
