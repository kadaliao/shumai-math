---
id: f-nt-weil
summary: 有限域上代数簇的 ζ 函数、Weil 的四条猜想、étale 上同调与 Deligne 的证明。
---

# 直觉

在有限域上解方程，最朴素的问题就是数解的个数。射影直线 $\mathbb{P}^1$ 在 $\F_q$ 上有 $q+1$ 个点。椭圆曲线的点数是 $q+1-a$，其中的“误差” $a$ 随曲线变化，但总满足 $|a|\le2\sqrt q$。1949 年 Weil 注意到一个更深的规律：把同一组方程放到所有扩域 $\F_{q^m}$ 上去数，得到的一串数 $N_1,N_2,N_3,\dots$ 并不杂乱，它们被少数几个复数完全控制，而这些复数的个数，竟然等于“同一组方程”定义的复流形的 Betti 数。

两个例子就能看出端倪。$\mathbb{P}^1$：$N_m=q^m+1$，两项；复射影直线是球面，Betti 数为 $1,0,1$。椭圆曲线：$N_m=q^m+1-\alpha^m-\bar\alpha^m$，其中 $|\alpha|=\sqrt q$，四项；复椭圆曲线是环面，Betti 数为 $1,2,1$。一个数数问题为什么会知道拓扑？

Weil 的解释是：$\F_{q^m}$ 上的点恰好是 Frobenius 映射 $F:(x_i)\mapsto(x_i^q)$ 的 $m$ 次幂的不动点。拓扑学里，一个映射的不动点个数可以用它在上同调群上的迹算出来（Lefschetz 不动点公式）。如果有限域上的代数簇也有一套“上同调”，上面的现象就都有了解释。于是 Weil 猜想变成了一个建造任务：把这套上同调造出来。Grothendieck 学派用十多年建成了 étale 上同调，Deligne 在 1974 年完成了最后、也是最难的一步。

# 讲解

## ζ 函数

设 $X$ 是有限域 $\F_q$ 上的代数簇，$N_m=\#X(\F_{q^m})$。定义

$$Z(X,T)=\exp\left(\sum_{m\ge1}\frac{N_m}{m}T^m\right).$$

把 $T$ 换成 $q^{-s}$，它可以写成对 $X$ 的闭点 $x$ 的 Euler 乘积：

$$\zeta_X(s)=Z(X,q^{-s})=\prod_{x}\frac{1}{1-N(x)^{-s}},$$

其中 $N(x)$ 是 $x$ 的剩余域的元素个数。这与 $\zeta(s)=\prod_p(1-p^{-s})^{-1}$ 是同一个定义，只不过后者的“空间”是 $\operatorname{Spec}\Z$，闭点是素数。

最简单的例子是射影空间。$\mathbb{P}^n$ 可以拆成仿射空间 $\mathbb{A}^0\sqcup\mathbb{A}^1\sqcup\dots\sqcup\mathbb{A}^n$，所以 $N_m=1+q^m+\dots+q^{nm}$。利用 $\exp\left(\sum_m\frac{(aT)^m}{m}\right)=\frac{1}{1-aT}$ 得

$$Z(\mathbb{P}^n,T)=\frac{1}{(1-T)(1-qT)\cdots(1-q^nT)}.$$

## Weil 猜想

设 $X$ 是 $\F_q$ 上的 $n$ 维光滑射影簇（几何不可约）。

1. **有理性**：$Z(X,T)$ 是 $T$ 的有理函数，并且可以写成
   $$Z(X,T)=\frac{P_1(T)P_3(T)\cdots P_{2n-1}(T)}{P_0(T)P_2(T)\cdots P_{2n}(T)},$$
   其中 $P_i$ 是整系数多项式，$P_0=1-T$，$P_{2n}=1-q^nT$。
2. **函数方程**：$Z\left(X,\frac{1}{q^nT}\right)=\pm q^{n\chi/2}T^{\chi}Z(X,T)$，其中 $\chi=\sum_i(-1)^i\deg P_i$。
3. **“黎曼猜想”**：把 $P_i(T)$ 分解为 $\prod_j(1-\alpha_{ij}T)$，则每个 $\alpha_{ij}$ 是代数整数，并且在**每一个**复嵌入下都有 $|\alpha_{ij}|=q^{i/2}$。
4. **Betti 数**：如果 $X$ 是某个定义在数域上的光滑射影簇模一个素理想的好约化，那么 $\deg P_i$ 等于相应复流形的第 $i$ 个 Betti 数。

第 3 条的名字来自这样的换算：$P_i(q^{-s})=0$ 当且仅当 $q^s=\alpha_{ij}$，而 $|q^s|=q^{\operatorname{Re}s}$，所以 $|\alpha_{ij}|=q^{i/2}$ 等价于零点落在直线 $\operatorname{Re}s=\frac i2$ 上。对曲线，这就是“$\zeta_C(s)$ 的零点都在 $\operatorname{Re}s=\frac12$ 上”。

| 内容 | 证明者 | 方法 |
| --- | --- | --- |
| 曲线的情形 | Hasse（椭圆曲线，1930 年代）、Weil（一般曲线，1940 年代） | 曲线上的对应与 Jacobi 簇 |
| 有理性 | Dwork（1960） | $p$ 进分析 |
| 有理性、函数方程、Betti 数 | Grothendieck 与 M. Artin、Verdier 等（1960 年代前半） | $\ell$ 进 étale 上同调 |
| “黎曼猜想” | Deligne（1974） | Lefschetz 束、单值群、Rankin 技巧 |

## 为什么需要一种新的上同调

假设对 $\F_q$ 上的簇有一套上同调 $H^i(X)$：它们是某个特征零的域上的有限维向量空间，Frobenius 作用在上面，并且有 Lefschetz 迹公式

$$N_m=\sum_i(-1)^i\operatorname{Tr}\left(F^m\mid H^i(X)\right).$$

那么有理性只是线性代数。设 $F$ 在 $V$ 上的特征值为 $\alpha_1,\dots,\alpha_r$，则 $\operatorname{Tr}(F^m)=\sum_j\alpha_j^m$，于是

$$\exp\left(\sum_{m\ge1}\frac{\operatorname{Tr}(F^m\mid V)}{m}T^m\right)=\prod_j\frac{1}{1-\alpha_jT}=\frac{1}{\det(1-FT\mid V)}.$$

代入迹公式就得到 $Z(X,T)=\prod_i\det\left(1-FT\mid H^i(X)\right)^{(-1)^{i+1}}$，也就是 $P_i(T)=\det(1-FT\mid H^i(X))$。

困难在于当时已有的上同调都不合用：

- **Zariski 拓扑加常值系数**：不可约空间上的常值层是松弛层，高阶上同调全是零。Zariski 开集太大，看不见“洞”。
- **凝聚层上同调** $H^i(X,\mathcal{O}_X)$：它是 $\F_q$ 上的向量空间，迹落在特征 $p$ 的域里，最多只能确定 $N_m$ 模 $p$ 的值。
- **有理系数**：Serre 指出不可能有取值于 $\Q$ 向量空间的好理论。超奇异椭圆曲线 $E$ 的自同态代数是一个四元数可除代数 $D$，它必须作用在二维的 $H^1(E)$ 上；可是 $D\otimes\R$ 与 $D\otimes\Q_p$ 仍是可除代数，装不进 $2\times2$ 矩阵代数。所以系数域不能是 $\Q$、$\R$ 或 $\Q_p$，但可以是 $\Q_\ell$（$\ell\ne p$）。

## étale 上同调

Grothendieck 的想法是：定义层和上同调时真正用到的不是“开集”，而是“覆盖”。他把 Zariski 开集 $U\subset X$ 换成 **étale 态射** $U\to X$，这是代数几何里的“局部同胚”（平坦且非分歧）。例如当 $n$ 与特征互素时，$x\mapsto x^n$ 给出 $\mathbb{G}_m\to\mathbb{G}_m$ 的 étale 覆盖，它在 Zariski 拓扑下并不局部平凡，却正是拓扑学里圆周的 $n$ 重覆盖的代数版本。全体 étale 态射连同它们的覆盖族构成 **étale 景**，在它上面照样可以谈层和导出函子上同调 $H^i(X_{\text{ét}},\mathcal{F})$。

- 这套理论对挠系数 $\Z/\ell^k$（$\ell\ne p$）给出正确的答案，对常值层 $\Q$ 则不行。所以 $\ell$ 进上同调要绕一步来定义：记 $\overline X=X\times_{\F_q}\overline{\F}_q$，
  $$H^i(\overline X,\Q_\ell)=\left(\varprojlim_kH^i(\overline X_{\text{ét}},\Z/\ell^k)\right)\otimes_{\Z_\ell}\Q_\ell.$$
- 一个点 $\operatorname{Spec}k$ 的 étale 覆盖就是 $k$ 的有限可分扩张，所以它的 étale 上同调就是 Galois 上同调。étale 拓扑把空间的拓扑和域的算术放进了同一个框架。
- 对亏格 $g$ 的曲线 $C$，$H^1(\overline C,\Q_\ell)$ 是 Jacobi 簇的 Tate 模的对偶，维数是 $2g$，与复曲线的 $H^1$ 一样大。

对 $\F_q$ 上的 $n$ 维光滑射影簇，Grothendieck 学派证明了下面的基本定理：

| 性质 | 内容 | 给出 Weil 猜想的哪一部分 |
| --- | --- | --- |
| 有限性 | $H^i(\overline X,\Q_\ell)$ 有限维，$i>2n$ 时为零 | $P_i$ 是多项式 |
| Lefschetz 迹公式 | $N_m=\sum_{i=0}^{2n}(-1)^i\operatorname{Tr}(F^m\mid H^i)$ | 有理性 |
| Poincaré 对偶 | $H^i$ 与 $H^{2n-i}$ 完美配对，$F$ 的特征值按 $\alpha\leftrightarrow q^n/\alpha$ 配对 | 函数方程 |
| 比较与基变换 | 复簇的 étale 上同调与奇异上同调（挠系数）一致；光滑真态射的纤维有相同的上同调 | Betti 数 |

如果 $X$ 定义在数域 $K$ 上，$\operatorname{Gal}(\overline K/K)$ 也作用在 $H^i(X_{\overline K},\Q_\ell)$ 上，这是 Galois 表示最重要的来源。

## Deligne 的证明

“黎曼猜想”不是上面这套形式理论的推论。Grothendieck 设想的路线是先证明关于代数闭链的**标准猜想**（Lefschetz 型与 Hodge 型），再仿照 Serre 对 Kähler 流形上类比命题的证明。标准猜想至今没有被证明。Deligne 绕开了它，证明的梗概如下。

1. **Lefschetz 束，对维数归纳。** 用一族超平面去截 $X$，适当爆破后得到映射 $f:\widetilde X\to\mathbb{P}^1$，纤维是低一维的超平面截面，除有限个纤维带一个最简单的奇点外都光滑。关键的中间维上同调被归结为 $\mathbb{P}^1$ 上一个局部系统 $E$（由“消失闭链”生成）的 $H^1$。
2. **单值群很大。** 基本群在 $E$ 的纤维上的作用，像在相应的辛群里是开的（Kazhdan–Margulis 定理）。于是 $E$ 的各次张量幂里的不变量可以用经典不变量理论全部写出来。
3. **Rankin 技巧。** 对偶次张量幂 $E^{\otimes2k}$，相应的 $L$ 函数是正系数的幂级数，它的极点位置由第 2 步控制。正系数级数的每个局部因子的收敛半径不小于整体的收敛半径，由此得到 Frobenius 特征值的上界，再让 $k\to\infty$。这一招来自 Rankin 研究 Ramanujan 猜想时的想法。
4. **张量幂收尾。** 前三步给出的是差半个指数的粗估计 $|\alpha|\le q^{(d+1)/2}$（$d=\dim X$，$\alpha$ 是 $H^d$ 上的特征值）。把它用到 $X^k$ 上：$\alpha^k$ 是 $H^{dk}(X^k)$ 上的特征值，所以 $|\alpha|^k\le q^{(dk+1)/2}$，即 $|\alpha|\le q^{d/2+1/(2k)}$。令 $k\to\infty$ 得 $|\alpha|\le q^{d/2}$，Poincaré 对偶给出反向的不等式。

1980 年 Deligne 把定理推广到层（常称 Weil II）：他引进**权**的概念，证明对态射 $f$，权不超过 $w$ 的混合层的 $R^if_!$ 的权不超过 $w+i$。由此得到正特征的困难 Lefschetz 定理，并为反常层理论和分解定理打下基础。后来 Laumon（1987）用 $\ell$ 进 Fourier 变换简化了证明，Kedlaya（2006）给出纯 $p$ 进的证明。对曲线，Stepanov（1969）和 Bombieri（1973）找到了只用 Riemann–Roch 定理的初等证明。

## 应用

- **Ramanujan 猜想。** 设 $q\prod_{n\ge1}(1-q^n)^{24}=\sum\tau(n)q^n$。Deligne 先证明了 $\tau(p)$ 是 Frobenius 在某个 $11$ 维簇的 $H^{11}$ 的一部分上的迹，于是 Weil 猜想给出 $|\tau(p)|\le2p^{11/2}$。
- **指数和。** 当 $p\nmid ab$ 时，Kloosterman 和满足 $\left|\sum_{x\in\F_p^\times}e^{2\pi i(ax+bx^{-1})/p}\right|\le2\sqrt p$（Weil，曲线情形）；Deligne 的定理把这类“平方根抵消”推广到多变量的指数和，成为解析数论的标准工具。
- **点数估计。** 亏格 $g$ 的曲线满足 $|N_1-(q+1)|\le2g\sqrt q$。

## 仍未解决的问题与 2026 年下半年的声明

Weil 猜想本身自 1974 年起就是经同行评议、被普遍接受的定理，下面的事情都不改变这一点。与它相邻的问题，截至 2026 年 12 月的状态如下。

- **标准猜想**：未解决。Hodge 型标准猜想在正特征只对曲面、阿贝尔四维簇等少数情形已知。它之所以重要，是因为它能把“黎曼猜想”解释成一种正定性，并且是 motive 理论的基石。
- **Tate 猜想**（被 Galois 作用固定的上同调类是否都来自代数闭链）：对阿贝尔簇上的除子（Tate、Zarhin、Faltings）和 K3 曲面等情形是定理，一般情形在经同行评议的文献中未解决。2026 年下半年有两项声明：其一，OpenAI 在 10 月 6 日公布的一大批 AI 生成手稿中，有一篇声称证明了 CM 阿贝尔簇的有理 Hodge 猜想，并推出有限域上阿贝尔簇的 Tate 猜想；10 月 26 日补上的 Lean 形式化只覆盖前半句，不包括对 Tate 猜想的推论。它没有经过同行评议（核对情况详见“Hodge 猜想”一篇），同一批里另有三篇相邻主题的手稿因一处符号错误在 10 月被撤回。其二，12 月 19 日 OpenAI 公布了正特征簇上除子的 Tate 猜想的证明；附带的 Lean 形式化只覆盖有限域上不超过二维的光滑射影簇，MIT 的 Sutherland 独立重新编译，全部检查通过。这一形式化部分的状态是：推导已由第三方机器检验，形式化的陈述与文献中的猜想是否完全一致、证明的思想是什么，还有待核对和同行评议。
- **数域上的黎曼猜想**：有限域上的定理一直是它最强的旁证。2026 年 11 月 20 日，Alpöge 公布了借助 AI 模型 Claude 得到的黎曼猜想（含 Dirichlet $L$ 函数情形）的 Lean 形式化证明，Lean FRO 与 Mathlib Initiative 次日声明确认其通过检验；12 月，Alpöge 等人与 OpenAI 又各自公布了 Dedekind ζ 函数情形的 Lean 形式化证明，也都经第三方独立编译。据公开的初步解读，这些论证都借用了有限域情形中 Stepanov 方法的思路。截至 2026 年 12 月，还没有经同行评议的、人能读懂的完整证明；Clay 数学研究所的认定要求正式发表并经过至少两年检验。详见“黎曼猜想”一篇。

形式化验证保证的是：从公理到所写下的那个形式命题，每一步推导无误。它不保证这个形式命题就是人们心里想的那个问题，也不提供对证明思想的理解。

# 例题

## 例 1：从点数读出 Betti 数

设 $X=\mathbb{P}^1\times\mathbb{P}^1$（定义在 $\F_q$ 上）。求 $Z(X,T)$，读出各个 $P_i$ 的次数，并验证函数方程。

### 解

**第一步，数点。** $X(\F_{q^m})=\mathbb{P}^1(\F_{q^m})\times\mathbb{P}^1(\F_{q^m})$，所以

$$N_m=(q^m+1)^2=q^{2m}+2q^m+1.$$

**第二步，求 $Z$。** 每一项 $a^m$ 贡献一个因子 $\frac{1}{1-aT}$：

$$Z(X,T)=\frac{1}{(1-T)(1-qT)^2(1-q^2T)}.$$

**第三步，读出 Betti 数。** $P_0=1-T$，$P_2=(1-qT)^2$，$P_4=1-q^2T$，$P_1=P_3=1$。次数依次为 $1,0,2,0,1$，正是复流形 $S^2\times S^2$ 的 Betti 数。$P_2$ 的两个根的倒数都是 $q=q^{2/2}$，符合“黎曼猜想”。

**第四步，验证函数方程。** 这里 $n=2$，$\chi=1+2+1=4$。把 $T$ 换成 $\frac{1}{q^2T}$：

$$Z\left(X,\frac{1}{q^2T}\right)=\frac{1}{\left(1-\frac{1}{q^2T}\right)\left(1-\frac{1}{qT}\right)^2\left(1-\frac1T\right)}=\frac{q^2T\cdot(qT)^2\cdot T}{(q^2T-1)(qT-1)^2(T-1)}.$$

分母里共有四个因子变号，$(-1)^4=1$，所以右边等于 $q^4T^4Z(X,T)$，与 $q^{n\chi/2}T^\chi=q^4T^4$ 一致。

## 例 2：两个数决定一条亏格 2 曲线的 ζ 函数

设 $C$ 是 $\F_3$ 上由 $y^2=x^5-x+1$ 给出的亏格 $2$ 的光滑射影曲线（在无穷远处有一个点）。已知 $N_1=7$，$N_2=15$。求 $P_1(T)$，验证“黎曼猜想”，并预言 $N_3$。

### 解

**第一步，核对 $N_1$。** 对 $x\in\F_3$ 有 $x^3=x$，所以 $x^5=x^3\cdot x^2=x^3=x$，右边恒等于 $1$。$y^2=1$ 有两个解，三个 $x$ 共给出 $6$ 个仿射点，加上无穷远点，$N_1=7$。

**第二步，利用函数方程减少未知数。** $P_1(T)=\prod_{j=1}^4(1-\alpha_jT)$，且 $N_m=q^m+1-\sum_j\alpha_j^m$。记 $e_1,e_2,e_3,e_4$ 为 $\alpha_j$ 的初等对称多项式。特征值按 $\alpha\leftrightarrow q/\alpha$ 配对，所以 $e_4=q^2=9$，$e_3=qe_1=3e_1$。只剩 $e_1,e_2$ 两个未知数。

**第三步，由 $N_1,N_2$ 求 $e_1,e_2$。**

$$e_1=\sum\alpha_j=q+1-N_1=-3,\qquad\sum\alpha_j^2=q^2+1-N_2=-5,$$

$$e_2=\frac{e_1^2-\sum\alpha_j^2}{2}=\frac{9+5}{2}=7.$$

于是 $P_1(T)=1-e_1T+e_2T^2-e_3T^3+e_4T^4=1+3T+7T^2+9T^3+9T^4$。

**第四步，验证“黎曼猜想”。** $\alpha_j$ 是 $x^4+3x^3+7x^2+9x+9=0$ 的根。除以 $x^2$ 并令 $u=x+\frac3x$（注意 $x^2+\frac{9}{x^2}=u^2-6$）：

$$u^2-6+3u+7=u^2+3u+1=0,\qquad u=\frac{-3\pm\sqrt5}{2}\approx-0.38,\ -2.62.$$

两个 $u$ 都是实数，且 $|u|<2\sqrt3\approx3.46$。对每个 $u$，$x^2-ux+3=0$ 的判别式 $u^2-12<0$，两根互为共轭复数，乘积为 $3$，所以 $|\alpha_j|=\sqrt3$。

**第五步，预言 $N_3$。** 由 Newton 恒等式，$\sum\alpha_j^3=e_1^3-3e_1e_2+3e_3=-27+63-27=9$，所以

$$N_3=27+1-9=19.$$

直接在 $\F_{27}$ 上数点，结果也是 $19$。一般地，亏格 $g$ 的曲线只要知道 $N_1,\dots,N_g$，就知道了所有的 $N_m$。

# 易错点

- **以为 Weil 猜想还是猜想。** 名字是历史留下的。四条全部是定理，最后一条由 Deligne 在 1974 年证明。至今未解决的是 Grothendieck 的标准猜想，Deligne 的证明没有用到它。
- **忽略“光滑、射影”的条件。** 对奇异或非紧的簇，$Z$ 仍是有理函数，但 Frobenius 特征值的绝对值不再是整齐的 $q^{i/2}$：$H^i$ 上可以出现权小于 $i$ 的特征值。
- **以为 $\ell=p$ 也行，或者可以直接用 $\Q$ 系数。** $\ell$ 进 étale 上同调要求 $\ell\ne p$，并且必须先取挠系数再取极限。$\ell=p$ 时需要另一套理论（晶体上同调）。
- **只在一个复嵌入下理解 $|\alpha|=q^{i/2}$。** $\alpha$ 是代数整数，定理说的是它的每一个共轭的绝对值都是 $q^{i/2}$，这比“某个绝对值”强得多。
- **把有限域上的“黎曼猜想”和 $\zeta(s)$ 的黎曼猜想混为一谈。** 前者是关于代数簇的定理，有 Frobenius 和上同调可用；后者是关于整数的命题，两者只是类比，不能互相推出。

# 题库

## [choice] 难度1
$\F_q$ 上射影平面 $\mathbb{P}^2$ 的 ζ 函数 $Z(\mathbb{P}^2,T)$ 等于

- (x) $\frac{1}{(1-T)(1-qT)(1-q^2T)}$
- ( ) $\frac{1}{(1-T)(1-qT)^2}$
- ( ) $\frac{1-qT}{(1-T)(1-q^2T)}$
- ( ) $\frac{1}{1-(1+q+q^2)T}$

### 解析
$\mathbb{P}^2=\mathbb{A}^0\sqcup\mathbb{A}^1\sqcup\mathbb{A}^2$，所以 $N_m=1+q^m+q^{2m}$，三项分别给出因子 $\frac{1}{1-T}$、$\frac{1}{1-qT}$、$\frac{1}{1-q^2T}$。选项 $\frac{1}{1-(1+q+q^2)T}$ 把 $N_m$ 错当成了 $N_1^m=(1+q+q^2)^m$。

## [fill] 难度1
$\F_3$ 上的射影平面 $\mathbb{P}^2$ 共有 ____ 个 $\F_3$ 有理点。

= 13

### 解析
$\#\mathbb{P}^2(\F_q)=1+q+q^2$，取 $q=3$ 得 $1+3+9=13$。也可以这样数：$\F_3^3$ 中非零向量有 $26$ 个，每个点对应 $2$ 个成比例的向量，$26\div2=13$。

## [tf] 难度2
设 $C$ 是 $\F_q$ 上的光滑射影曲线。Weil 猜想的“黎曼猜想”部分等价于：$\zeta_C(s)=Z(C,q^{-s})$ 的零点全部满足 $\operatorname{Re}s=\frac12$。

= 对

### 解析
$Z(C,T)=\frac{P_1(T)}{(1-T)(1-qT)}$，零点来自 $P_1(q^{-s})=0$，即 $q^s=\alpha_j$。因为 $|q^s|=q^{\operatorname{Re}s}$，所以 $|\alpha_j|=\sqrt q$ 当且仅当 $\operatorname{Re}s=\frac12$。

## [tf] 难度2
Weil 猜想中的“黎曼猜想”部分，是 étale 上同调的一般性质（有限性、Lefschetz 迹公式、Poincaré 对偶）的直接推论，不需要额外的论证。

= 错

### 解析
这些一般性质给出有理性、函数方程和 Betti 数的解释，但对特征值的绝对值只能给出 $\alpha\leftrightarrow q^n/\alpha$ 的配对，给不出 $|\alpha|=q^{i/2}$。这一部分需要 Deligne 在 1974 年的全新论证（Lefschetz 束、单值群、Rankin 技巧）。

## [fill] 难度2
$\F_q$ 上的某个光滑射影曲面 $X$ 对所有 $m\ge1$ 满足 $N_m=q^{2m}+7q^m+1$。那么 $\deg P_2=$ ____

= 7

### 解析
由点数公式，$Z(X,T)=\frac{1}{(1-T)(1-qT)^7(1-q^2T)}$，所以 $P_2(T)=(1-qT)^7$，次数是 $7$，这就是第二个 Betti 数。$27$ 条直线都定义在 $\F_q$ 上的光滑三次曲面就是这样的例子：它是 $\mathbb{P}^2$ 在 $6$ 个有理点处的爆破，每次爆破把一个点换成一条 $\mathbb{P}^1$，点数增加 $q$。

## [choice] 难度2
数有限域上的点时，为什么不能用凝聚层上同调 $H^i(X,\mathcal{O}_X)$ 代替 $\ell$ 进上同调？

- (x) 它是特征 $p$ 的域上的向量空间，Frobenius 的迹落在特征 $p$ 的域里，最多只能确定点数模 $p$ 的值
- ( ) 对射影簇，它不是有限维的
- ( ) Frobenius 不作用在它上面
- ( ) 它只对曲线有定义

### 解析
$H^i(X,\mathcal{O}_X)$ 是 $\F_q$ 上的有限维向量空间，Frobenius 也确实作用在上面，但迹是 $\F_q$ 的元素，只携带点数模 $p$ 的信息。要得到整数 $N_m$，系数域的特征必须是零，这正是 $\Q_\ell$ 的作用。

## [fill] 难度3
设 $C$ 是 $\F_9$ 上亏格 $2$ 的光滑射影曲线。Weil 界 $|N_1-(q+1)|\le2g\sqrt q$ 允许的 $N_1$ 的最大值是 ____

= 22

### 解析
$q=9$，$\sqrt q=3$，$g=2$，所以 $N_1\le9+1+2\times2\times3=22$。

## [fill] 难度3
对亏格 $3$ 的光滑射影曲线，$P_1(T)$ 的次数是 $6$。利用函数方程带来的对称性，一般只需知道 $N_1,N_2,\dots,N_k$ 就能确定整个 ζ 函数，其中 $k=$ ____

= 3

### 解析
$P_1(T)=\prod_{j=1}^{2g}(1-\alpha_jT)$ 的系数是 $\alpha_j$ 的初等对称多项式 $e_1,\dots,e_{2g}$。配对 $\alpha\leftrightarrow q/\alpha$ 给出 $e_{2g-i}=q^{g-i}e_i$，所以只有 $e_1,\dots,e_g$ 是独立的，它们由幂和 $\sum\alpha_j^m$（$m\le g$）即 $N_1,\dots,N_g$ 通过 Newton 恒等式确定。$g=3$ 时 $k=3$。

## [multi] 难度3
设 $X$ 是 $\F_q$ 上的 $n$ 维光滑射影簇。下列结论中，哪些在 Deligne 的工作之前，就已经由 étale 上同调的有限性、Lefschetz 迹公式和 Poincaré 对偶得到？

- (x) $Z(X,T)$ 是有理函数
- (x) $Z(X,T)=\prod_i\det\left(1-FT\mid H^i(\overline X,\Q_\ell)\right)^{(-1)^{i+1}}$
- (x) $Z(X,T)$ 满足把 $T$ 换成 $\frac{1}{q^nT}$ 的函数方程
- ( ) $F$ 在 $H^i$ 上的特征值的绝对值都是 $q^{i/2}$

### 解析
迹公式加上恒等式 $\exp\left(\sum\frac{\operatorname{Tr}(F^m)}{m}T^m\right)=\det(1-FT)^{-1}$ 给出有理性和行列式公式；Poincaré 对偶把 $H^i$ 上的特征值 $\alpha$ 与 $H^{2n-i}$ 上的 $q^n/\alpha$ 配对，给出函数方程。特征值的绝对值是 Deligne 定理的内容。

## [tf] 难度3
设 $C$ 是 $\F_q$ 上带一个结点的射影三次曲线，结点处的两条切线都定义在 $\F_q$ 上，此时对所有 $m$ 有 $N_m=q^m$，从而 $Z(C,T)=\frac{1}{1-qT}$。这个函数不具有 $\frac{P_1(T)}{(1-T)(1-qT)}$（$P_1$ 的根的倒数的绝对值为 $\sqrt q$）的形状，所以它是 Weil 猜想的反例。

= 错

### 解析
Weil 猜想只对光滑射影簇成立，带结点的曲线不光滑，谈不上反例。它的正规化是 $\mathbb{P}^1$，有 $q^m+1$ 个点，其中两个点被粘成结点，所以 $N_m=q^m$。把 $Z$ 写成 $\frac{1-T}{(1-T)(1-qT)}$ 可以看到：$H^1$ 上出现了一个绝对值为 $1$ 的特征值，它的权是 $0$ 而不是 $1$。奇点会让权下降，这正是 Deligne 的权理论描述的现象。

## [choice] 难度3
截至 2026 年，下列哪一项对现状的描述是准确的？

- (x) Weil 猜想的四个部分都是定理，其中“黎曼猜想”部分由 Deligne 在 1974 年证明
- ( ) “黎曼猜想”部分只对曲线是已知的，高维情形仍未解决
- ( ) Grothendieck 的标准猜想已被证明，Deligne 的证明正是通过它完成的
- ( ) 有理性至今只有依赖 étale 上同调的证明

### 解析
Deligne 的证明适用于任意维数，并且绕开了标准猜想；标准猜想至今未解决。有理性最早由 Dwork 在 1960 年用 $p$ 进分析证明，不依赖 étale 上同调。

## [choice] 难度4
假设已经对 $\F_q$ 上所有光滑射影簇 $Y$ 和所有 $i$ 证明了较弱的估计：$F$ 在 $H^i(Y)$ 上的特征值 $\beta$ 满足 $|\beta|\le q^{(i+1)/2}$。设 $\alpha$ 是 $F$ 在 $H^i(X)$ 上的特征值。由 Künneth 公式，$\alpha^k$ 是 $F$ 在 $H^{ik}(X^k)$ 上的特征值。把较弱的估计用到 $X^k$ 上，能得到什么？

- (x) 对每个 $k$ 有 $|\alpha|\le q^{i/2+1/(2k)}$，令 $k\to\infty$ 得 $|\alpha|\le q^{i/2}$
- ( ) 只能再次得到 $|\alpha|\le q^{(i+1)/2}$，没有新的信息
- ( ) 对每个 $k$ 有 $|\alpha|\le q^{(i+1)/(2k)}$，令 $k\to\infty$ 得 $|\alpha|\le1$
- ( ) 立即得到 $|\alpha|=q^{i/2}$，不必再用 Poincaré 对偶

### 解析
$\alpha^k$ 是 $ik$ 次上同调上的特征值，所以 $|\alpha|^k\le q^{(ik+1)/2}$，开 $k$ 次方得 $|\alpha|\le q^{i/2+1/(2k)}$。多出来的半个指数被 $k$ “稀释”掉了。写成 $|\alpha|\le q^{(i+1)/(2k)}$ 是忘了次数从 $i$ 变成了 $ik$。这一步只给出上界；下界要靠 Poincaré 对偶：$q^n/\alpha$ 是 $H^{2n-i}$ 上的特征值，对它用上界就得到 $|\alpha|\ge q^{i/2}$。

## [open] 难度4
设 $F$ 是有限维向量空间 $V$（特征零的域上）的线性变换。证明

$$\exp\left(\sum_{m\ge1}\frac{\operatorname{Tr}(F^m\mid V)}{m}T^m\right)=\frac{1}{\det(1-FT\mid V)},$$

并说明它如何从 Lefschetz 迹公式推出 $Z(X,T)$ 的有理性。

### 解析
把系数域扩大到代数闭域，$F$ 可以上三角化，设对角元（特征值）为 $\alpha_1,\dots,\alpha_r$。$F^m$ 的对角元是 $\alpha_j^m$，所以 $\operatorname{Tr}(F^m)=\sum_j\alpha_j^m$。于是

$$\sum_{m\ge1}\frac{\operatorname{Tr}(F^m)}{m}T^m=\sum_j\sum_{m\ge1}\frac{(\alpha_jT)^m}{m}=-\sum_j\ln(1-\alpha_jT),$$

取指数得 $\prod_j(1-\alpha_jT)^{-1}$。另一方面，$1-FT$ 也是上三角的，对角元为 $1-\alpha_jT$，所以 $\det(1-FT)=\prod_j(1-\alpha_jT)$。两边相等。

迹公式说 $N_m=\sum_i(-1)^i\operatorname{Tr}(F^m\mid H^i)$。代入 $Z$ 的定义，指数里的和按 $i$ 分开，每个 $i$ 贡献 $\det(1-FT\mid H^i)^{-1}$ 的 $(-1)^i$ 次幂：

$$Z(X,T)=\prod_{i=0}^{2n}\det\left(1-FT\mid H^i\right)^{(-1)^{i+1}}.$$

每个 $H^i$ 有限维，所以每个因子都是多项式或多项式的倒数，$Z$ 是有理函数。这样得到的是 $\Q_\ell$ 系数的有理函数；再结合 $Z$ 的幂级数展开是整系数的，就得到它是 $\Q$ 上的有理函数。
