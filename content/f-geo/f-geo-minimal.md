---
id: f-geo-minimal
summary: 面积泛函的临界点：怎样证明它们存在（几何测度论与 min-max），它们有多光滑，一个空间里有多少个。
---

# 直觉

把一个铁丝圈浸入肥皂水再提起来，肥皂膜会张在铁丝圈上，形状恰好使面积尽可能小。十九世纪的物理学家 Plateau 做了大量这样的实验，于是有了 **Plateau 问题**：给定空间中的一条闭曲线，是否总存在以它为边界、面积最小的曲面？

看起来应该很简单：取一串面积趋于下确界的曲面，取极限就行。困难在于极限可能不是曲面。可以在圆盘上长出许多又长又细的“触须”，它们的面积几乎为零，却能伸到任何地方，于是极限集合可以很怪。要让“取极限”合法，必须先扩大“曲面”的概念，使得极限总存在；然后再证明求出来的极小者其实很光滑。这两步合起来，就是**几何测度论**。

面积的临界点不一定是极小点。球面 $S^3$ 的赤道 $S^2$ 就是这样：它的平均曲率为零，但只要把它朝北极稍微推一下，面积就变小。这样的“鞍点”型极小曲面用取最小值的办法找不到，要用 **min-max**：考虑扫过整个空间的一族曲面，先取这族中的最大面积，再让最大面积尽可能小。就像翻越山脉时寻找最低的山口。

山口比谷底多得多。1982 年 Yau 猜测，每个闭三维流形里都有无穷多个闭极小曲面。这个猜想在 2010 年代由 min-max 理论的复兴而解决，同一套方法还证明了关于环面弯曲能量的 Willmore 猜想。

# 讲解

## 第一变分与极小曲面

设 $\Sigma^n\subset M^{n+1}$ 是超曲面，$N$ 是单位法向量，$A$ 是第二基本形式，主曲率为 $k_1,\dots,k_n$，平均曲率 $H=\frac1n(k_1+\cdots+k_n)$。沿向量场 $X$（在 $\partial\Sigma$ 上为零）移动 $\Sigma$，面积的导数是

$$\frac{\dd}{\dd t}\Big|_{t=0}\operatorname{Area}(\Sigma_t)=-\int_\Sigma nH\,\langle N,X\rangle .$$

所以 $\Sigma$ 是面积泛函的临界点，当且仅当 $H\equiv0$。这样的 $\Sigma$ 称为**极小**的。“极小”是历史名称，它只表示临界，不表示面积最小。

$\R^3$ 中的例子：平面；悬链面 $\sqrt{x^2+y^2}=a\cosh\frac za$；正螺旋面。对曲面，$H=0$ 意味着 $k_1=-k_2$，所以 $K=-k_1^2\le0$，处处呈马鞍形。

两个直接的推论：

- 在 $\R^{n+1}$ 的极小子流形上，坐标函数 $x_i$ 是调和函数。由极大值原理，$\Sigma$ 含于其边界的凸包，因此 **$\R^{n+1}$ 中没有闭的（紧、无边界的）极小超曲面**。闭极小曲面只能在弯曲的空间里找。
- **单调性公式**：设 $p\in\Sigma\subset\R^{n+1}$，则 $\frac{\operatorname{Area}(\Sigma\cap B_r(p))}{r^n}$ 关于 $r$ 单调不减。让 $r\to0$ 并把图形放大，极限是一个锥，称为**切锥**。研究奇点就归结为研究极小锥。

## 第二变分与稳定性

设 $\Sigma$ 是双侧的极小超曲面，沿 $fN$ 移动，面积的二阶导数为

$$Q(f,f)=\int_\Sigma\lvert\nabla f\rvert^2-\bigl(\lvert A\rvert^2+Ric(N,N)\bigr)f^2 .$$

若对所有紧支集的 $f$ 有 $Q(f,f)\ge0$，就称 $\Sigma$ **稳定**；使 $Q$ 负定的子空间的最大维数称为 **Morse 指标**。面积最小推出稳定，稳定推不出面积最小。

取 $f\equiv1$ 就得到：若 $Ric>0$，则闭的双侧极小超曲面都不稳定。$S^3$ 的赤道的指标为 $1$，对应朝两极推动的那个方向。

## Plateau 问题与几何测度论

**定理（Douglas、Radó，约 1930 年）.** $\R^3$ 中每条可求长的 Jordan 曲线都是某个圆盘型的面积最小映射的边界。

证明用参数化的方法：面积泛函在参数变换下不变，紧性不好，Douglas 改为极小化 Dirichlet 能量，临界点自动是共形的。Douglas 因此获得 1936 年首届 Fields 奖。后来 Osserman 等人证明解没有分歧点，是浸入。

参数化方法要预先规定拓扑型，也难以推广到高维。Federer 与 Fleming（1960）换了一条路。

**整流动形**（integral current）是推广的定向曲面。一个 $k$ 维曲面 $S$ 通过积分 $\alpha\mapsto\int_S\alpha$ 作用在 $k$-形式上；反过来，把“曲面”定义成 $k$-形式上的线性泛函 $T$，要求它由可数多片 $C^1$ 曲面（带整数重数）给出。边界由 Stokes 公式定义，$\partial T(\alpha)=T(\dd\alpha)$；面积推广为**质量** $\mathbf M(T)=\sup\{T(\alpha):\lvert\alpha\rvert\le1\}$。

**定理（Federer–Fleming 紧性定理）.** 支集含于固定紧集、$\mathbf M(T_j)+\mathbf M(\partial T_j)$ 一致有界的整流动形序列，有子列弱收敛于整流动形。

质量作为上确界，在弱收敛下是下半连续的。于是变分法的直接方法（见“非线性偏微分方程的基本方法”）立即给出：**任何维数、任何余维数的 Plateau 问题都有整流动形解**。触须在弱极限中自动消失，因为它们的面积趋于零。

代价是正则性成了另一个问题：这个解是真正的曲面吗？

| 情形 | 内部奇异集 |
| --- | --- |
| 余维数 $1$，$n$ 维超曲面 | 维数 $\le n-7$；$n\le6$ 时光滑，$n=7$ 时是孤立点（De Giorgi、Fleming、Almgren、Simons、Federer） |
| 余维数 $\ge2$，$m$ 维 | 维数 $\le m-2$（Almgren 的长篇证明，De Lellis–Spadaro 重写并简化） |

两个界都是最优的。余维数 $\ge2$ 时，复代数曲线 $z^2=w^3$ 在 $\C^2$ 中面积最小，却在原点有奇点。余维数 $1$ 时，第一个例子是 **Simons 锥**

$$C=\{(x,y)\in\R^4\times\R^4:\lvert x\rvert=\lvert y\rvert\}\subset\R^8 .$$

Simons（1968）证明更低维数中没有稳定的奇异极小锥，例 2 会算出 $8$ 这个数字从哪里来；Bombieri、De Giorgi 与 Giusti（1969）证明 $C$ 确实面积最小。同一篇文章还解决了 **Bernstein 问题**：定义在整个 $\R^n$ 上的函数的图像若是极小的，则 $n\le7$ 时必为超平面，$n\ge8$ 时存在非平凡的例子。

奇点虽然存在，却可能是偶然的。Hardt–Simon 与 Smale 证明在 $8$ 维空间中，稍微扰动边界或度量就能去掉奇点；近年 Chodosh、Mantoulidis、Schulze 与 Z. Wang 把这种“一般正则性”推进到 $9$、$10$、$11$ 维。

## Min-max 理论

一族曲面 $\{\Sigma_t\}_{t\in[0,1]}$ 从一点出发，扫过整个闭流形 $M$，再收缩成一点。令

$$W=\inf_{\{\Sigma_t\}}\ \max_t\ \operatorname{Area}(\Sigma_t),$$

下确界取遍所有这样的扫掠。等周不等式保证 $W>0$：总有一刻 $\Sigma_t$ 把 $M$ 的体积平分，此时它的面积不会太小。Birkhoff 在 1917 年用一维的版本证明任意度量的 $S^2$ 上都有闭测地线。

**定理（Almgren、Pitts、Schoen–Simon，1965—1981）.** 设 $M^{n+1}$ 是闭 Riemann 流形，$2\le n\le6$。则 $M$ 中存在光滑嵌入的闭极小超曲面。（$n\ge7$ 时允许余维数 $\ge7$ 的奇异集。）

推广到多参数：模 $2$ 系数下，$M$ 中的“超曲面空间”弱同伦等价于 $\mathbb{RP}^\infty$，它在每一维都有一个非平凡的上同调类。用能探测第 $p$ 个类的 $p$ 参数族代替单参数族，得到一列数

$$0<\omega_1(M)\le\omega_2(M)\le\cdots\to\infty,$$

称为**体积谱**。它与 Laplace 算子的特征值极为相似，甚至满足 Weyl 律（Liokumovich–Marques–Neves，2018）：$\omega_p(M)\sim a(n)\operatorname{vol}(M)^{\frac n{n+1}}p^{\frac1{n+1}}$，$a(n)$ 只依赖 $n$。每个 $\omega_p$ 都由极小超曲面（带整数重数）的面积之和实现。

## Yau 猜想：谁证明了什么

**猜想（Yau，1982）.** 每个闭的三维 Riemann 流形中都有无穷多个光滑（浸入的）闭极小曲面。

从体积谱看，似乎只要 $\omega_p$ 有无穷多个就够了。问题在于重数：不同的 $\omega_p$ 可能只是同一个曲面的 $1$ 倍、$2$ 倍、$3$ 倍。各项工作的分工如下（都对 $3\le\dim M\le7$ 的嵌入极小超曲面成立）。

| 工作 | 结论 | 度量 |
| --- | --- | --- |
| Marques–Neves（2017） | 有无穷多个 | 任两个闭极小超曲面必相交的流形，例如 $Ric>0$ |
| Irie–Marques–Neves（2018） | 所有闭极小超曲面之并在 $M$ 中稠密 | 一般的度量 |
| Marques–Neves–Song（2019） | 存在一列在 $M$ 中等分布 | 一般的度量 |
| Zhou（2020）；三维另有 Chodosh–Mantoulidis | min-max 超曲面的重数为 $1$；与 Marques–Neves 的指标估计合起来，对每个 $p$ 都有指标为 $p$ 的极小超曲面 | 一般的度量 |
| **Song（2023）** | 有无穷多个 | **任意**的度量 |

“一般”指度量空间中一个稠密 $G_\delta$ 集。所以猜想的完整解决归功于 Song，他的论证建立在 Marques–Neves 的体系上：若流形中有稳定的极小曲面，就沿它们把 $M$ 切开，在得到的带边流形里接上圆柱形的无穷长的端，转到一个非紧空间中做 min-max，使得重数的问题不再出现。

## Willmore 猜想

闭曲面 $\Sigma\subset\R^3$ 的 **Willmore 能量**是 $\mathcal W(\Sigma)=\int_\Sigma H^2\,\dd A$，$H=\frac{k_1+k_2}2$。它在共形变换下不变。$\mathcal W\ge4\pi$ 总成立，等号只对圆球。Willmore 在 1965 年猜测，环面满足 $\mathcal W\ge2\pi^2$。

**定理（Marques–Neves，2014）.** $\R^3$ 中亏格 $\ge1$ 的光滑闭曲面满足 $\mathcal W(\Sigma)\ge2\pi^2$，等号当且仅当 $\Sigma$ 与旋转环面（$R=\sqrt2\,r$）共形等价。

证明的思路是把它变成 min-max 问题。

1. 用球极投影搬到 $S^3$，共形不变性给出 $\mathcal W(\Sigma)=\int_\Sigma(1+H^2)\ge\operatorname{Area}(\Sigma)$，右边的 $H$ 是在 $S^3$ 中的平均曲率。只有极小曲面才取等号，$2\pi^2$ 正是 Clifford 环面 $S^1(\frac1{\sqrt2})\times S^1(\frac1{\sqrt2})\subset S^3$ 的面积。
2. 对给定的 $\Sigma$ 构造五参数族 $\Sigma_{(v,t)}$：$v\in B^4$ 对应 $S^3$ 的共形变换，$t$ 对应平行曲面。族中每个曲面的面积都不超过 $\mathcal W(\Sigma)$。
3. 参数空间边界上的映射度等于 $\Sigma$ 的亏格。亏格 $\ge1$ 保证这一族在拓扑上非平凡，min-max 的值严格大于赤道球面的面积 $4\pi$。
4. min-max 得到的极小曲面指标 $\le5$ 且不是赤道球面。Urbano（1990）证明 $S^3$ 中这样的曲面只有 Clifford 环面，所以 $2\pi^2\le\mathcal W(\Sigma)$。

## 现状与 2026 年下半年的新声明

截至 2026 年 12 月，以上列出的都是经同行评议并被普遍接受的定理，只有 $11$ 维的一般正则性是例外，它是 2025 年的预印本。下面几个方向在 2026 年下半年有新的声明，这些声明都没有经过同行评议：

- **稳定 Bernstein 问题**：$\R^{n+1}$ 中完备双侧稳定的极小（浸入）超曲面是否必为超平面？$\R^3$ 的情形在 1980 年前后解决，$\R^4$（Chodosh–Li，2024 年发表）与 $\R^5$（Chodosh–Li–Minter–Stryker，2026 年发表）的情形也已是经同行评议的定理；$\R^6$ 的情形由 Mazet 2024 年的预印本给出，没有查到期刊发表的记录。2026 年 9 月 Hong、Li 与 Wang 的预印本宣布了 $\R^7$ 的情形，作者说明 AI 工具在其中起了重要作用。$\R^8$ 中存在光滑的面积最小的反例，所以若这两篇都成立，这个问题就有了完整的答案。
- OpenAI 在 10 月 6 日公布的稿件中有两篇：一篇声称证明 **Solomon–Yau 最小体积猜想**，即 $S^{m+1}$（$m\ge2$）中非全测地的闭极小超曲面，体积不小于各个极小 Clifford 乘积中最小的那个（此前得到完全证明的只有 $S^3$，见 Willmore 猜想一节）；另一篇声称 $m$ 维驻定整 varifold 的奇异集维数 $\le m-1$。两篇都没有附形式化证明，核对尚未完成。

仍未解决的问题包括：$S^3$ 中嵌入极小曲面的分类、亏格 $\ge2$ 曲面的 Willmore 能量最小值（猜测由 Lawson 曲面达到）、min-max 曲面的几何与分布的精细性质。

# 例题

## 例 1：两个铁丝圈之间的肥皂膜

两个半径为 $1$ 的同轴圆圈，相距 $2h$。以它们为边界的旋转极小曲面是悬链面 $\rho=a\cosh\frac za$，$a\cosh\frac ha=1$。

(1) $h$ 最大为多少时还存在这样的悬链面？

(2) $h$ 最大为多少时，悬链面的面积小于两个圆盘的面积之和 $2\pi$？

### 解

**参数化。** 令 $s=\frac ha>0$，则 $a=\frac1{\cosh s}$，$h=\frac{s}{\cosh s}$。

**(1)** $h(s)=\frac s{\cosh s}$ 的导数与 $\cosh s-s\sinh s$ 同号，最大值在 $s\tanh s=1$ 处，$s_*\approx1.1997$，

$$h_{\max}=\frac{s_*}{\cosh s_*}\approx0.6627 .$$

$h<h_{\max}$ 时有**两个** $s$ 值，即两个悬链面，一个“粗”（$s<s_*$）一个“细”（$s>s_*$）；$h>h_{\max}$ 时一个也没有。

**(2)** 面积

$$\operatorname{Area}=2\pi\int_{-h}^{h}\rho\sqrt{1+\rho'^2}\,\dd z=2\pi\int_{-h}^ha\cosh^2\frac za\,\dd z=2\pi a^2\bigl(s+\sinh s\cosh s\bigr)=2\pi\,\frac{s+\sinh s\cosh s}{\cosh^2s}.$$

它小于 $2\pi$ 当且仅当 $s<\cosh s(\cosh s-\sinh s)=\cosh s\cdot e^{-s}=\frac{1+e^{-2s}}2$，即 $2s-e^{-2s}<1$。左边单调增，临界值 $s_0\approx0.6392$，

$$h_0=\frac{s_0}{\cosh s_0}\approx0.5277 .$$

**解读。** 设两圈慢慢拉开。$h<0.5277$ 时粗悬链面面积最小。$0.5277<h<0.6627$ 时面积最小的是两个分开的圆盘，粗悬链面只是局部极小，肥皂膜仍能维持。$h>0.6627$ 时悬链面不复存在，肥皂膜突然断成两个圆盘。细悬链面始终是不稳定的临界点，实验中看不到。例如 $h=0.5$ 时，粗、细两个悬链面的面积分别约为 $0.954\times2\pi$ 与 $1.090\times2\pi$。

这个例子也说明为什么要用整流动形：面积最小者的拓扑型（一个环带还是两个圆盘）不能预先规定。

## 例 2：数字 8 从哪里来

设 $C_k=\{(x,y)\in\R^{k+1}\times\R^{k+1}:\lvert x\rvert=\lvert y\rvert\}$，它是 $\R^{2k+2}$ 中的 $n=2k+1$ 维超曲面（原点为奇点）。验证它是极小的，并判断 $k$ 取何值时稳定。

### 解

**第一步，$\lvert A\rvert^2$。** $C_k$ 是以 $L=S^k(\frac1{\sqrt2})\times S^k(\frac1{\sqrt2})\subset S^{2k+1}$ 为底的锥。在 $L$ 的点 $(x,y)$ 处取单位法向量 $N=(x,-y)$（它与 $(x,y)$ 正交，因为 $\lvert x\rvert=\lvert y\rvert$，长度为 $1$）。沿第一个球面的切方向 $v$，$D_{(v,0)}N=(v,0)$，沿第二个球面 $D_{(0,w)}N=-(0,w)$。所以主曲率是 $k$ 个 $-1$ 与 $k$ 个 $+1$，和为零，$L$ 与 $C_k$ 都是极小的。沿径向主曲率为 $0$，按齐次性，在距原点 $r$ 处

$$\lvert A\rvert^2=\frac{2k}{r^2}=\frac{n-1}{r^2}.$$

**第二步，稳定性不等式。** $\R^{2k+2}$ 是平坦的，稳定等价于对原点之外紧支集的 $f$，

$$\int_{C_k}\lvert\nabla f\rvert^2\ge(n-1)\int_{C_k}\frac{f^2}{r^2}.$$

**第三步，Hardy 不等式。** 在 $n$ 维锥上体积元是 $r^{n-1}\dd r\,\dd\theta$。对径向变量分部积分并用 Cauchy 不等式：

$$(n-2)\int f^2r^{n-3}\dd r=-2\int ff_r\,r^{n-2}\dd r\le2\Bigl(\int f_r^2r^{n-1}\dd r\Bigr)^{1/2}\Bigl(\int f^2r^{n-3}\dd r\Bigr)^{1/2},$$

所以 $\int f_r^2r^{n-1}\dd r\ge\frac{(n-2)^2}4\int f^2r^{n-3}\dd r$。常数 $\frac{(n-2)^2}4$ 是最佳的，取接近 $r^{-(n-2)/2}$ 的截断函数即可逼近；而且 $f$ 只依赖 $r$ 时 $\lvert\nabla f\rvert^2=f_r^2$。因此

$$C_k\text{ 稳定}\iff\frac{(n-2)^2}4\ge n-1\iff n^2-8n+8\ge0\iff n\ge4+2\sqrt2\approx6.83 .$$

**结论。** $n=2k+1$ 是整数，最小的是 $n=7$，$k=3$，即 $\R^8$ 中的 Simons 锥。$k=1$（$n=3$）时 $\frac14<2$，$k=2$（$n=5$）时 $\frac94<4$，都不稳定，不可能面积最小。稳定还不等于面积最小，$k=3$ 时面积最小是 Bombieri–De Giorgi–Giusti 的定理。

## 例 3：旋转环面的 Willmore 能量

求旋转环面（中心圆半径 $R$，管半径 $r$，$R>r$）的 $\mathcal W$，并求最小值。

### 解

用管上的角 $v$ 与旋转角 $u$，到轴的距离是 $R+r\cos v$，面积元 $r(R+r\cos v)\,\dd u\,\dd v$，主曲率

$$k_1=\frac1r,\qquad k_2=\frac{\cos v}{R+r\cos v},\qquad H=\frac{R+2r\cos v}{2r(R+r\cos v)}.$$

记 $c=R+r\cos v$，$R+2r\cos v=2c-R$。于是

$$\mathcal W=2\pi\int_0^{2\pi}\frac{(2c-R)^2}{4r^2c^2}\,rc\,\dd v=\frac{\pi}{2r}\int_0^{2\pi}\Bigl(4c-4R+\frac{R^2}c\Bigr)\dd v .$$

$\int_0^{2\pi}(4c-4R)\,\dd v=4r\int\cos v\,\dd v=0$，$\int_0^{2\pi}\frac{\dd v}{R+r\cos v}=\frac{2\pi}{\sqrt{R^2-r^2}}$。所以

$$\mathcal W=\frac{\pi^2R^2}{r\sqrt{R^2-r^2}}.$$

令 $x=\frac{r^2}{R^2}\in(0,1)$，$\mathcal W=\frac{\pi^2}{\sqrt{x(1-x)}}\ge2\pi^2$，等号当且仅当 $x=\frac12$，$R=\sqrt2\,r$。这就是 Willmore 当年得到猜想的计算。定理说，即使允许任意形状的环面，也不能比 $2\pi^2$ 更小。

# 易错点

- **把“极小”当作“面积最小”。** 极小只表示 $H=0$。$S^3$ 的赤道、细悬链面都是极小的，却可以被推动而减小面积。
- **以为面积最小的超曲面总是光滑的。** $n\le6$ 时对，$n=7$ 起可以有奇点；余维数 $\ge2$ 时二维就可以有奇点。
- **混淆维数的数法。** Simons 锥是 $7$ 维的，在 $\R^8$ 中；奇异集的界 $n-7$ 中的 $n$ 是超曲面的维数，不是空间的维数。
- **把 Yau 猜想的完整解决归给 Marques–Neves。** 他们建立了方法，证明了 $Ric>0$ 等情形，与 Irie 合作证明了一般度量的情形；任意度量由 Song 证明。
- **Willmore 能量的归一化。** 本文 $H=\frac{k_1+k_2}2$，球面为 $4\pi$，环面下界为 $2\pi^2$；若用 $H=k_1+k_2$，这些数都要乘以 $4$。

# 题库

## [tf] 难度1
$\R^3$ 中存在紧的、没有边界的极小曲面。

= 错

### 解析
极小曲面上坐标函数 $x,y,z$ 都是调和函数。紧无边曲面上的调和函数由极大值原理是常数，于是每个连通分支退化成一点，矛盾。在 $S^3$ 这样的弯曲空间里则有很多闭极小曲面。

## [fill] 难度2
$\R^3$ 中的极小曲面在 $p$ 点有一个主曲率等于 $3$，则 $p$ 点的 Gauss 曲率 $K=$ ____

= -9

### 解析
$H=0$ 即 $k_1+k_2=0$，另一个主曲率是 $-3$，$K=3\times(-3)=-9$。极小曲面的 Gauss 曲率处处 $\le0$。

## [choice] 难度2
“每个闭三维 Riemann 流形（任意度量）中有无穷多个闭极小曲面”这一猜想的完整证明由谁完成？

- ( ) Almgren 与 Pitts
- ( ) Marques 与 Neves，二人合作的 2014 年论文
- (x) Song，建立在 Marques 与 Neves 发展的 min-max 理论之上
- ( ) Irie、Marques 与 Neves

### 解析
Almgren 与 Pitts 的理论给出至少**一个**闭极小超曲面。Marques 与 Neves 2014 年发表的论文证明的是 Willmore 猜想；他们另有论文处理 $Ric>0$ 等情形。Irie、Marques 与 Neves 证明了一般度量下的稠密性。Song 去掉了对度量的限制。

## [fill] 难度3
$\R^{10}$ 中面积最小的 $9$ 维超曲面，内部奇异集的 Hausdorff 维数至多为 ____

= 2

### 解析
$n$ 维面积最小超曲面的内部奇异集维数 $\le n-7$，$n=9$ 时为 $2$。例如 Simons 锥与 $\R^2$ 的乘积 $C\times\R^2\subset\R^{10}$ 的奇异集恰为 $2$ 维。若把空间维数 $10$ 当作 $n$，会误得 $3$。

## [fill] 难度3
设 $S^2\subset S^3$ 是单位球面的赤道，它是全测地的（$A=0$），面积为 $4\pi$，$S^3$ 的 Ricci 曲率满足 $Ric(N,N)=2$。取 $f\equiv1$，则 $\dfrac{Q(f,f)}{\pi}=$ ____

= -8

### 解析
$Q(1,1)=\int_{S^2}\bigl(0-(0+2)\bigr)=-2\times4\pi=-8\pi$。直接验证：与赤道距离为 $t$ 的平行球面半径为 $\cos t$，面积 $4\pi\cos^2t\approx4\pi-4\pi t^2$，二阶导数为 $-8\pi$。所以赤道极小而不稳定。

## [tf] 难度3
设 $M$ 是 $Ric>0$ 的闭三维流形，$\Sigma\subset M$ 是闭的双侧极小曲面。则 $\Sigma$ 一定不是稳定的。

= 对

### 解析
取 $f\equiv1$，$Q(1,1)=-\int_\Sigma(\lvert A\rvert^2+Ric(N,N))<0$。所以在这样的流形里，极小化面积的办法找不到闭的双侧极小曲面，必须用 min-max。“双侧”不能去掉：$\mathbb{RP}^3$ 中的 $\mathbb{RP}^2$ 是单侧的，它在同调类中面积最小；这时常数 $f=1$ 不对应整体的法向量场。

## [fill] 难度3
旋转环面的中心圆半径 $R=5$，管半径 $r=3$。它的 Willmore 能量 $\mathcal W=\int H^2\,\dd A$（$H=\frac{k_1+k_2}{2}$）是 $\pi^2$ 的多少倍？ ____

= 25/12

### 解析
$\mathcal W=\frac{\pi^2R^2}{r\sqrt{R^2-r^2}}=\frac{25\pi^2}{3\times4}=\frac{25}{12}\pi^2\approx2.083\pi^2$，略大于最小值 $2\pi^2$。若把 $H$ 取成 $k_1+k_2$，会得到四倍的 $\frac{25}3$。

## [multi] 难度3
关于 Plateau 问题的几何测度论解法，下列说法正确的有

- (x) 紧性来自 Federer–Fleming 定理，下半连续性来自质量是一族连续泛函的上确界
- ( ) 解的拓扑型可以预先指定，例如要求它是圆盘
- (x) 解的存在性对任意维数和余维数成立
- ( ) 解总是光滑子流形
- (x) $\R^3$ 中的二维解在内部是光滑的

### 解析
整流动形的框架用紧性与下半连续性得到存在性，不限制维数和余维数。它不控制拓扑型：同一条边界的面积最小解可能是亏格较高的曲面；要指定圆盘，得用 Douglas–Radó 的参数化方法。光滑性对余维数 $1$ 且 $n\le6$ 成立，所以 $\R^3$ 中没有内部奇点；一般情形可以有奇点，如 $\C^2$ 中的 $z^2=w^3$。

## [choice] 难度4
例 2 中 $C_k$ 的稳定性归结为 $\frac{(n-2)^2}{4}\ge n-1$。更一般地，设 $C^n\subset\R^{n+1}$ 是锥，底 $L\subset S^n$ 是闭极小超曲面，在 $L$ 上 $\lvert A\rvert^2$ 恒等于常数 $c$。$C$ 稳定的条件是

- (x) $c\le\frac{(n-2)^2}4$
- ( ) $c\le n-1$
- ( ) $c\le\frac{(n-1)^2}4$
- ( ) $c\ge\frac{(n-2)^2}4$

### 解析
锥上 $\lvert A\rvert^2=\frac c{r^2}$，稳定不等式是 $\int\lvert\nabla f\rvert^2\ge c\int\frac{f^2}{r^2}$。取只依赖 $r$ 的 $f$，最佳常数是 Hardy 常数 $\frac{(n-2)^2}4$，$c$ 不能超过它。写成 $\frac{(n-1)^2}4$ 是把锥的维数数错了一维。Simons 证明了非全测地的极小 $L$ 不可能有 $\lvert A\rvert^2<n-1$ 处处成立，所以 $c\ge n-1$；与稳定条件合起来得到 $n\ge7$，这就是低维没有稳定奇异锥的一个特例。

## [open] 难度4
设 $\Omega\subset\R^n$ 是有界光滑区域，$u\in C^2(\overline\Omega)$ 的图像 $\Sigma\subset\overline\Omega\times\R$ 是极小超曲面。

(1) 设 $N$ 是 $\Sigma$ 的向上单位法向量，把它沿竖直方向平移，得到 $\Omega\times\R$ 上的向量场 $N(x,z)=N(x)$。证明 $\operatorname{div}N=0$。

(2) 证明 $\Sigma$ 在 $\overline\Omega\times\R$ 内所有与它有相同边界（且与它同调）的定向超曲面 $\Sigma'$ 中面积最小。

(3) 指出证明哪里用到了“图像”这个条件，并与 $S^3$ 的赤道比较。

### 解析
**(1)** $N=\frac{(-\nabla u,1)}{\sqrt{1+\lvert\nabla u\rvert^2}}$，与 $z$ 无关，所以

$$\operatorname{div}N=-\operatorname{div}_x\frac{\nabla u}{\sqrt{1+\lvert\nabla u\rvert^2}}.$$

另一方面，面积泛函 $\int_\Omega\sqrt{1+\lvert\nabla u\rvert^2}$ 的 Euler–Lagrange 方程正是 $\operatorname{div}_x\frac{\nabla u}{\sqrt{1+\lvert\nabla u\rvert^2}}=0$，它就是 $\Sigma$ 极小的条件（左边等于 $\pm nH$）。所以 $\operatorname{div}N=0$。

**(2)** 设 $\Sigma'$ 与 $\Sigma$ 有相同的边界，二者（带定向）之差是区域 $U$（可以带重数）的边界。由散度定理

$$\int_{\Sigma'}\langle N,\nu'\rangle-\int_\Sigma\langle N,\nu\rangle=\pm\int_U\operatorname{div}N=0,$$

$\nu,\nu'$ 是单位法向量。在 $\Sigma$ 上 $\nu=N$，左边第二项是 $\operatorname{Area}(\Sigma)$。在 $\Sigma'$ 上 $\langle N,\nu'\rangle\le1$，所以

$$\operatorname{Area}(\Sigma)=\int_\Sigma\langle N,\nu\rangle=\int_{\Sigma'}\langle N,\nu'\rangle\le\operatorname{Area}(\Sigma').$$

用形式的语言说，$\alpha=\iota_N\,\dd x^1\wedge\cdots\wedge\dd z$ 是闭的 $n$-形式，$\lvert\alpha\rvert\le1$，且在 $\Sigma$ 上等于面积形式。这样的 $\alpha$ 称为**校准**（calibration）。对整流动形 $T'$ 同样有 $\mathbf M(\Sigma)=\alpha(\Sigma)=\alpha(T')\le\mathbf M(T')$，这正是质量定义中的对偶性。

**(3)** 图像这个条件保证竖直平移的各个 $\Sigma+(0,z)$ 互不相交，铺满 $\Omega\times\R$，于是 $\Sigma$ 上的 $N$ 能扩张成整个区域上散度为零、长度为 $1$ 的向量场。一般地，若 $\Sigma$ 的一个邻域被极小超曲面叶状地铺满，同样的论证给出 $\Sigma$ 在这个邻域中面积最小。$S^3$ 的赤道附近不存在这样的极小叶状结构：平行球面的平均曲率不为零，赤道也确实不是局部面积最小的。
