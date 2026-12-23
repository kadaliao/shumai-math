---
id: f-comb-sphere
summary: 等大的球最多占多大比例的空间？Kepler 猜想、线性规划界、Viazovska 的魔函数与高维之谜。
---

# 直觉

水果摊上的橙子堆成金字塔：底层排成三角形网格，上一层放在下一层的凹窝里。Kepler 在 1611 年断言，这样堆积已是最密：球占据空间的 $\frac{\pi}{\sqrt{18}}\approx74.05\%$。这个看似显然的论断，直到 1998 年才由 Hales 借助大量计算机计算证明，证明又过了十六年才被计算机完全验证。

在别的维数，问题同样可以提：$\R^n$ 中半径相同、内部互不相交的球，最多能占多大比例？一维是平凡的（$100\%$），二维是正六边形排列（约 $90.69\%$），三维是 Kepler 猜想。然后就是一大片空白，唯独两个维数例外：$8$ 维与 $24$ 维。2016 年 3 月，Viazovska 证明 $8$ 维中最密的堆积由 $E_8$ 格给出；一周后，她与 Cohn、Kumar、Miller、Radchenko 合作，把方法推广到 $24$ 维的 Leech 格。她因此获得 2022 年 Fields 奖。

这个证明短得惊人，核心是找到一个具有特殊性质的函数，配合 Fourier 分析里的 Poisson 求和公式。Cohn 与 Elkies 早在 2003 年就指出：只要有这样一个“魔函数”，就能证明上界；数值实验显示在 $8$ 维、$24$ 维中上界几乎与 $E_8$、Leech 格的密度一致，可没人能写出那个函数。Viazovska 的突破是用模形式把它造了出来。

至于一般的高维，我们连最优密度的指数增长率都不知道：已知最好的下界约为 $2^{-n}$，经过同行评议的上界约为 $2^{-0.599n}$（2026 年 8 月有一项尚未经过同行评议的声明把指数 $0.599$ 改进为 $0.604$），中间是指数级的鸿沟。

# 讲解

## 密度与已知结果

**球堆积**是 $\R^n$ 中一族半径相同、内部互不相交的球。它的**密度**是大球 $B(0,R)$ 中被覆盖部分的比例在 $R\to\infty$ 时的上极限；记 $\Delta_n$ 为一切堆积密度的上确界。最重要的一类是**格堆积**：以格 $\Lambda$（g-nt-minkowski）的点为球心，半径取最短非零向量长度 $\lambda_1(\Lambda)$ 的一半，密度为

$$\Delta(\Lambda)=\frac{\operatorname{vol}B^n\big(\lambda_1/2\big)}{\operatorname{covol}(\Lambda)},\qquad\operatorname{vol}B^n(r)=\frac{\pi^{n/2}}{\Gamma(\frac n2+1)}r^n.$$

| 维数 | 最优密度 $\Delta_n$ | 最优堆积 | 证明 |
| --- | --- | --- | --- |
| $1$ | $1$ | $\Z$ | 平凡 |
| $2$ | $\frac{\pi}{\sqrt{12}}\approx0.9069$ | 正六边形格 $A_2$ | Thue；严格证明 Fejes Tóth（1940） |
| $3$ | $\frac{\pi}{\sqrt{18}}\approx0.7405$ | 面心立方 $D_3$ 等 | Hales（1998 年公布，2005 年发表） |
| $8$ | $\frac{\pi^4}{384}\approx0.2537$ | $E_8$ | Viazovska（2016 年公布，2017 年发表） |
| $24$ | $\frac{\pi^{12}}{12!}\approx0.00193$ | Leech 格 $\Lambda_{24}$ | Cohn–Kumar–Miller–Radchenko–Viazovska（2016 年公布，2017 年发表） |

其他维数的 $\Delta_n$ 都未知。若只在格堆积中求最优，答案在 $n\le8$ 与 $n=24$ 时已知（$n\le8$ 是 Lagrange、Gauss、Korkine–Zolotarev、Blichfeldt 等人从 18 到 20 世纪逐步完成的，$24$ 维是 Cohn–Kumar 2009 年的定理）。注意三维的最优堆积**不唯一**：面心立方与六方密堆积（以及无穷多种层叠方式）密度相同，后者不是格堆积。

二维的正六边形排列如下，每个圆与六个圆相切：

```geo
点: A(0,0) B(2,0) C(1,1.732) D(-1,1.732) E(-2,0) F(-1,-1.732) G(1,-1.732)
圆: A 1
圆: B 1
圆: C 1
圆: D 1
圆: E 1
圆: F 1
圆: G 1
```

## Kepler 猜想与 Flyspeck

Hales 的证明（部分与学生 Ferguson 合作）把问题化为有限多个局部构型上的优化：先用 Voronoi 型的分解给每个球分配一块区域，定义一个“得分”函数，证明得分不超过面心立方的值；剩下的是大量局部构型的枚举与非线性不等式，靠区间算术与线性规划在计算机上逐一验证。审稿历时四年，审稿人表示“百分之九十九确信”却无法核实每一处计算。论文 2005 年在 Annals of Mathematics 发表。

为了消除疑虑，Hales 发起 **Flyspeck** 项目，在证明助手 HOL Light 与 Isabelle 中把整个证明（包括计算部分）形式化，2014 年 8 月完成（见 f-cs-formal）。这是“形式化验证用于消除对大型计算机证明的疑问”的里程碑。

## $E_8$ 与 Leech 格

$$E_8=\Big\{x\in\Z^8\cup\big(\Z+\tfrac12\big)^8:\ \sum_ix_i\in2\Z\Big\}.$$

它是**偶幺模格**：所有 $\lvert x\rvert^2$ 都是偶数，covolume 为 $1$，并且对偶格就是自己。最短向量的长度是 $\sqrt2$，共 $240$ 个（例 1）。以它们为球心、半径 $\frac{\sqrt2}{2}$ 放球，每个球恰好与 $240$ 个球相切，这也是 $8$ 维中**接吻数**的最大值（Levenshtein；Odlyzko–Sloane，1979）。

**Leech 格** $\Lambda_{24}$ 是 $24$ 维中唯一没有长度 $\sqrt2$ 向量的偶幺模格（Conway），最短向量长度为 $2$，共 $196560$ 个，同样是 $24$ 维接吻数的最大值。它与 Golay 码、Conway 群、魔群月光（f-mp-moonshine）紧密相连。

**theta 级数**把格的向量长度信息装进一个模形式。令 $q=e^{2\pi i\tau}$，

$$\Theta_\Lambda(\tau)=\sum_{x\in\Lambda}e^{\pi i\tau\lvert x\rvert^2}=\sum_{m\ge0}N_{2m}\,q^m,$$

$N_{2m}$ 是 $\lvert x\rvert^2=2m$ 的向量个数。对偶幺模格，Poisson 求和公式推出 $\Theta_\Lambda$ 是权为 $\frac n2$ 的模形式（例 3）。由 g-nt-modular 的维数公式，$M_4=\C E_4$，$M_{12}$ 由 $E_4^3$ 与 $\Delta$ 张成，于是

$$\Theta_{E_8}=E_4=1+240q+2160q^2+6720q^3+\cdots,\qquad\Theta_{\Lambda_{24}}=E_4^3-720\Delta=1+196560q^2+16773120q^3+\cdots.$$

（这里 $E_4$ 是权 $4$ 的 Eisenstein 级数，与格 $E_8$ 只是记号巧合。）

## 线性规划界

本节的 Fourier 变换与 g-pde-fourier 一致：$\hat f(\xi)=\int_{\R^n}f(x)e^{-2\pi i\langle x,\xi\rangle}\dd x$。在这个约定下，对格 $\Lambda$ 与它的对偶格 $\Lambda^*=\{y:\langle x,y\rangle\in\Z\ \forall x\in\Lambda\}$，**Poisson 求和公式**是

$$\sum_{x\in\Lambda}f(x+v)=\frac{1}{\operatorname{covol}(\Lambda)}\sum_{y\in\Lambda^*}\hat f(y)\,e^{2\pi i\langle y,v\rangle}.$$

**定理（Cohn–Elkies，2003）**：设 $f:\R^n\to\R$ 连续，$f$ 与 $\hat f$ 都按 $\lvert x\rvert^{-n-\delta}$ 衰减（例如 Schwartz 函数），且

1. $f(x)\le0$ 对一切 $\lvert x\rvert\ge r$；
2. $\hat f(\xi)\ge0$ 对一切 $\xi$；
3. $\hat f(0)>0$。

则 $\R^n$ 中任何球堆积的密度都不超过

$$\frac{f(0)}{\hat f(0)}\cdot\operatorname{vol}B^n\big(\tfrac r2\big).$$

**格堆积情形的证明**（一般堆积用周期堆积逼近，论证类似）：伸缩使 $\lambda_1(\Lambda)=r$。Poisson 求和取 $v=0$：

$$f(0)\ \ge\ \sum_{x\in\Lambda}f(x)=\frac{1}{\operatorname{covol}\Lambda}\sum_{y\in\Lambda^*}\hat f(y)\ \ge\ \frac{\hat f(0)}{\operatorname{covol}\Lambda}.$$

左边的不等号用条件 1（非零格点都满足 $\lvert x\rvert\ge r$），右边用条件 2。于是 $\operatorname{covol}\Lambda\ge\frac{\hat f(0)}{f(0)}$，而 $\Delta(\Lambda)=\frac{\operatorname{vol}B^n(r/2)}{\operatorname{covol}\Lambda}$，得证。

**取等的条件。** 要让 $E_8$ 达到这个界（$r=\sqrt2$，covolume $1$，$\Lambda^*=\Lambda$），两个不等号都必须取等：$f$ 在所有非零格点处为 $0$，$\hat f$ 在所有非零对偶格点处为 $0$；而 $E_8$ 的非零向量正好铺满半径为 $\sqrt{2k}$（$k\ge1$）的所有球面，所以 $f$ 与 $\hat f$ 都要在每个 $\lvert x\rvert=\sqrt{2k}$ 上为零，并且 $f(0)=\hat f(0)$。符号条件进一步决定零点的阶（见题库最后一题）。Cohn 与 Elkies 的数值计算显示，在 $2,8,24$ 维中最优的 $f$ 给出的界与已知最好的堆积密度在许多位小数上一致，于是他们猜想这三个维数中界是精确的。

## Viazovska 的魔函数

可以只找径向函数。关键的观察是 $8$ 维中高斯函数的 Fourier 变换（例 3）：

$$\widehat{e^{\pi i\tau\lvert x\rvert^2}}(\xi)=\tau^{-4}\,e^{\pi i(-1/\tau)\lvert\xi\rvert^2}\qquad(\operatorname{Im}\tau>0).$$

Fourier 变换把参数 $\tau$ 变成 $-\frac1\tau$，正是模变换。于是若令 $f(x)=\int\varphi(\tau)e^{\pi i\tau\lvert x\rvert^2}\dd\tau$（沿上半平面中适当的路径），作变量替换 $\sigma=-\frac1\tau$ 后

$$\hat f(\xi)=\int\varphi\Big(-\frac1\sigma\Big)\sigma^{2}\,e^{\pi i\sigma\lvert\xi\rvert^2}\dd\sigma.$$

只要 $\varphi(-\frac1\sigma)\sigma^2=\pm\varphi(\sigma)$，$f$ 就是 Fourier 变换的本征函数（本征值 $\pm1$）。Viazovska 用由 $E_2,E_4,E_6$ 组成的弱全纯**拟模形式**，以及 $\Gamma(2)$ 上的 theta 函数构造了两个这样的 $\varphi$，再乘上 $\sin^2\frac{\pi\lvert x\rvert^2}{2}$ 这样的因子，在 $\lvert x\rvert^2=2k$ 处制造出所需的二阶零点。把 $+1$ 与 $-1$ 本征函数按合适的系数相加，得到满足全部条件的魔函数，证明 $\Delta_8=\frac{\pi^4}{384}$。$24$ 维中高斯的变换因子是 $\tau^{-12}$，用相应的模形式即得 $\Delta_{24}=\frac{\pi^{12}}{12!}$；并且在周期堆积中，$E_8$ 与 Leech 格是唯一的最优者。

**普适最优性。** Cohn、Kumar、Miller、Radchenko、Viazovska 后来证明了更强的结论（2022 年发表于 Annals of Mathematics）：在给定密度的周期点集中，$E_8$ 与 Leech 格对每一个“作为距离平方的函数完全单调”的势能（例如高斯势 $e^{-\alpha r^2}$）都使能量最小。这是 Cohn–Kumar 猜想在 $8$ 维与 $24$ 维的情形；二维正六边形格的普适最优性此前未被证明。

## 高维：指数级的鸿沟

把密度的以 $2$ 为底的对数除以 $n$，下界和上界的差距一目了然：

| 年份 | 作者 | 结论 |
| --- | --- | --- |
| 1905/1943 | Minkowski、Hlawka | 存在格堆积，密度 $\ge2^{-n}$ 量级 |
| 1947 | Rogers | 格堆积 $\ge c\,n\,2^{-n}$ |
| 2013 | Venkatesh | 对无穷多个 $n$，格堆积 $\ge c\,n\log\log n\,2^{-n}$ |
| 2023 | Campos–Jenssen–Michelen–Sahasrabudhe | 一切 $n$，（非格）堆积 $\ge(\frac12-o(1))\,n\log n\,2^{-n}$ |
| 2025 | Klartag | 一切 $n$，格堆积 $\ge c\,n^2\,2^{-n}$ |
| 1978 | Kabatiansky–Levenshtein（上界） | $\Delta_n\le2^{-(0.599\ldots+o(1))n}$ |

**下界的思路**：随机取一个 covolume 为 $1$ 的格，用 Siegel 平均值公式算出半径为 $\rho$ 的球中非零格点的期望个数约为 $\operatorname{vol}B^n(\rho)$；当它小于 $1$ 时就存在没有短向量的格，这给出 $2^{-n}$ 量级。后来的改进都在“多出的多项式因子”上做文章。Klartag 的新想法是让一个椭球在“内部不含非零格点”的约束下随机演化，使体积长到 $n^2$ 量级，在 2026 年 6 月的 Bourbaki 讨论班上有专题报告。

**上界的思路**：Kabatiansky–Levenshtein 用的是球面上的线性规划界（Delsarte 方法）。Cohn 与 Zhao（2014）证明 Cohn–Elkies 的界在高维至少和它一样好，但它在指数上是否更好，一直不知道。在经过同行评议的结果里，此后的改进都只在次指数的因子上，指数 $0.599$ 四十多年未变。2026 年 8 月 1 日 OpenAI 公布的稿件声称确定了 Cohn–Elkies 线性规划界在高维的确切指数：$\mathrm{LP}_n^{1/n}\to\sqrt{e/(2\pi)}$，由此 $\Delta_n\le2^{-(0.6044\ldots+o(1))n}$，并且说明这种辅助函数不可能再改进这个指数；附 Lean 形式化，未经同行评议，属于下文所说的“已公布、核对尚未完成”。

```plot
y = -x
y = 2*log2(x) - x
y = -0.599x
x: 30, 400
y: -400, 0
```

图中三条曲线依次是 $\log_2$ 密度的 Minkowski 型下界 $-n$、Klartag 下界 $2\log_2n-n$（略去常数）、Kabatiansky–Levenshtein 上界 $-0.599n$。前两条在这个尺度下几乎重合，而上下界之间的距离随 $n$ 线性增长。（$n$ 较小时略去的常数不可忽略，所以图从 $n=30$ 画起。）

## 已知、未知与 2026 年的新声明

**经同行评议并被普遍接受的定理**：$n=1,2,3,8,24$ 的最优密度；$E_8$ 与 Leech 格的普适最优性；$8$、$24$ 维接吻数；Minkowski–Hlawka、Rogers、Venkatesh 等经典下界与 Kabatiansky–Levenshtein 上界；Klartag 的 $c\,n^2 2^{-n}$ 下界（2025 年 4 月以预印本公布，2026 年 2 月被 *Inventiones Mathematicae* 接收，2026 年 6 月成为 Bourbaki 讨论班的专题报告内容）。

**形式化验证。** Kepler 猜想：Flyspeck，2014 年（HOL Light、Isabelle）。$8$ 维：Hariharan 与 Viazovska 在 2024 年初（首次会面是 2024 年 2 月）发起的 Lean 项目，于 2026 年 2 月宣布完成，据项目组说明，最后阶段的剩余目标由 Math, Inc. 的自动形式化系统 Gauss 完成。$24$ 维：据 Math, Inc. 与洛桑联邦理工学院 2026 年 3 月的说明，Gauss 只以原论文为输入，在约两周内完成了形式化，整个项目的代码随之增至约二十万行。这两项的原始证明早已通过同行评议，形式化是在此之上的独立机器检查；它保证 Lean 中写下的陈述被正确推出，陈述是否忠实于原定理仍需人核对。

**2026 年下半年的新声明。**

- 2026 年 8 月 1 日 OpenAI 公布的十项结果中，第一项是上文所说的上界指数 $0.6044$（Cohn–Elkies 线性规划界的确切渐近），附 Lean 形式化；未经同行评议，未见第三方对形式陈述的系统核对。
- 2026 年 10 月 6 日 OpenAI 公开的模型生成稿件中，第 090 族（稿件署期 9 月下旬）声称证明了二维的 Cohn–Elkies 猜想：存在径向 Schwartz 函数使线性规划界恰好等于 $\frac{\pi}{\sqrt{12}}$，以及正六边形格的普适最优性。发布方附有覆盖这两条主结论的 Lean 形式化（唯一性的部分除外）。截至 2026 年 12 月，未经同行评议，也未见第三方核对的报告，属于“已公布、核对尚未完成”。注意二维的最优密度本身早已知道，新声明关心的是线性规划方法能否精确地证明它，以及能量最优这一更强的性质。
- 2026 年 6 月，Abuya、Gargava、Zhao 的预印本声称对无穷多个维数 $n$ 存在密度 $\ge c\,n^2\log\log n\,2^{-n}$ 的格堆积，把 Klartag 的界改进了一个 $\log\log n$ 因子（结合 Klartag 的椭球演化与 Venkatesh 的分圆对称）。预印本附有使用 AI 的声明与对话记录，未经同行评议。

**截至 2026 年的公开问题**：其他任何维数（例如 $4$ 维）的最优密度；$\Delta_n$ 的指数增长率 $\lim\frac1n\log_2\Delta_n$ 是否存在、等于多少；最优堆积在高维中是否可以取为格堆积（多数人相信不能）。

# 例题

## 例 1：$E_8$ 的最短向量与密度

（1）数出 $E_8$ 中长度为 $\sqrt2$ 的向量个数；（2）计算 $E_8$ 的堆积密度，并与 $\Z^8$、$D_8=\{x\in\Z^8:\sum x_i\text{ 为偶数}\}$ 比较。

### 解

（1）设 $\lvert x\rvert^2=2$。

- 若 $x\in\Z^8$：坐标平方和为 $2$，只能是两个 $\pm1$ 其余为 $0$，坐标和自动为偶数。共 $\binom82\cdot2^2=112$ 个。
- 若 $x\in(\Z+\frac12)^8$：每个坐标的平方至少 $\frac14$，八个坐标已达 $2$，所以全是 $\pm\frac12$。坐标和为偶数，要求负号个数为偶数，共 $2^7=128$ 个。

总计 $112+128=240$。没有更短的非零向量：整数坐标的非零向量平方和至少为 $1$，而 $\lvert x\rvert^2=1$ 时 $x=\pm e_i$，坐标和为奇数，不在 $E_8$ 中；半整数坐标的向量平方和至少为 $2$。

（2）$D_8$ 是 $\Z^8$ 中指数为 $2$ 的子格，covolume 为 $2$，最短向量长 $\sqrt2$（形如 $\pm e_i\pm e_j$）。$E_8=D_8\cup\big(D_8+(\frac12,\dots,\frac12)\big)$，所以 covolume 是 $1$。$\operatorname{vol}B^8(r)=\frac{\pi^4}{24}r^8$。

$$\Delta(E_8)=\frac{\pi^4}{24}\Big(\frac{\sqrt2}{2}\Big)^8\Big/1=\frac{\pi^4}{24}\cdot\frac{1}{16}=\frac{\pi^4}{384}\approx0.2537.$$

$$\Delta(D_8)=\frac{\pi^4}{384\cdot2}=\frac{\pi^4}{768},\qquad\Delta(\Z^8)=\frac{\pi^4}{24}\Big(\frac12\Big)^8=\frac{\pi^4}{6144}\approx0.0159.$$

$D_8$ 在 $\Z^8$ 的基础上去掉一半点，最短距离从 $1$ 变成 $\sqrt2$，密度变为 $\Z^8$ 的 $\frac{(\sqrt2)^8}{2}=8$ 倍；再把“深洞” $(\frac12,\dots,\frac12)+D_8$ 填上，因为深洞到 $D_8$ 的距离恰好也是 $\sqrt2$，不缩小球就能把球数翻倍，密度再乘 $2$。$E_8$ 的密度是立方格的 $16$ 倍。

## 例 2：一维的线性规划界

取 $n=1$，$f(x)=\max(1-\lvert x\rvert,0)$。验证 Cohn–Elkies 定理的条件（取 $r=1$），求出界，并说明它为什么是精确的。

### 解

$\hat f(\xi)=\int_{-1}^1(1-\lvert x\rvert)e^{-2\pi ix\xi}\dd x=\Big(\frac{\sin\pi\xi}{\pi\xi}\Big)^2$（$\xi=0$ 时为 $1$），这是两个区间 $[-\frac12,\frac12]$ 的指示函数卷积的 Fourier 变换，即 $\frac{\sin\pi\xi}{\pi\xi}$ 的平方。

- $\lvert x\rvert\ge1$ 时 $f(x)=0\le0$；
- $\hat f\ge0$ 处处成立；
- $\hat f(0)=1>0$；$f$ 有紧支集，$\hat f$ 按 $\xi^{-2}$ 衰减，满足衰减条件。

界为 $\frac{f(0)}{\hat f(0)}\operatorname{vol}B^1(\frac12)=1\cdot1=1$。它是精确的：$\Z$ 上半径 $\frac12$ 的区间铺满直线，密度为 $1$。取等的机制与 $E_8$ 完全相同：$f$ 在非零整数处为零，$\hat f$ 在非零整数（$\Z^*=\Z$）处为零，并且是二阶零点，与 $\hat f\ge0$ 相容。在 $8$ 维中要找的就是这个三角函数的“高维类比”，难点在于高维中没有这样简单的显式函数。

## 例 3：Poisson 求和推出 $\Theta_{E_8}=E_4$

（1）在 $\R^8$ 中计算 $e^{\pi i\tau\lvert x\rvert^2}$ 的 Fourier 变换；（2）推出 $\Theta_{E_8}(-\frac1\tau)=\tau^4\Theta_{E_8}(\tau)$；（3）由此得出 $\Theta_{E_8}=E_4$，并读出 $\lvert x\rvert^2=4$ 的向量个数。

### 解

（1）g-pde-fourier 给出 $e^{-\pi a\lvert x\rvert^2}\mapsto a^{-n/2}e^{-\pi\lvert\xi\rvert^2/a}$（$\operatorname{Re}a>0$，按解析延拓对复数 $a$ 成立）。取 $a=-i\tau$（$\operatorname{Im}\tau>0$ 时 $\operatorname{Re}a>0$），$n=8$：

$$\widehat{e^{\pi i\tau\lvert x\rvert^2}}(\xi)=(-i\tau)^{-4}e^{-\pi\lvert\xi\rvert^2/(-i\tau)}=\tau^{-4}e^{\pi i(-1/\tau)\lvert\xi\rvert^2},$$

因为 $(-i)^{-4}=1$，$\frac{-\pi}{-i\tau}=\frac{\pi}{i\tau}=-\frac{\pi i}{\tau}$。

（2）$E_8$ 的 covolume 为 $1$ 且 $E_8^*=E_8$。对 $f(x)=e^{\pi i\tau\lvert x\rvert^2}$ 用 Poisson 求和：

$$\Theta_{E_8}(\tau)=\sum_{x\in E_8}f(x)=\sum_{y\in E_8}\hat f(y)=\tau^{-4}\Theta_{E_8}\Big(-\frac1\tau\Big).$$

（3）所有 $\lvert x\rvert^2$ 为偶数，所以 $e^{\pi i(\tau+1)\lvert x\rvert^2}=e^{\pi i\tau\lvert x\rvert^2}$，$\Theta_{E_8}(\tau+1)=\Theta_{E_8}(\tau)$。连同（2）与 $\tau\to i\infty$ 时 $\Theta_{E_8}\to1$（有界），$\Theta_{E_8}$ 是 $\mathrm{SL}_2(\Z)$ 的权 $4$ 模形式。$M_4$ 是一维的，由 $E_4$ 张成，常数项都是 $1$，所以 $\Theta_{E_8}=E_4=1+240\sum_{m\ge1}\sigma_3(m)q^m$。$\lvert x\rvert^2=4$ 对应 $q^2$，个数是 $240\,\sigma_3(2)=240\cdot(1+8)=2160$。$q^1$ 的系数 $240$ 与例 1 的直接计数一致，这是一个很好的验算。

# 易错点

- 把“密度”与“中心密度”混淆，或者半径取成最短向量的长度而不是它的一半。$E_8$ 的最短向量长 $\sqrt2$，球的半径是 $\frac{\sqrt2}{2}$。
- 以为三维的最密堆积唯一。面心立方与六方密堆积以及各种层叠方式密度相同，Kepler 猜想说的是最优密度，不是唯一性。
- 写错 Cohn–Elkies 定理的符号条件：是 $f$ 在 $\lvert x\rvert\ge r$ 处非正、$\hat f$ 处处非负，不是反过来；界中的体积是半径 $\frac r2$ 的球。
- 以为线性规划界在所有维数都精确。只有 $1,8,24$ 维被证明精确（二维是猜想，2026 年有未经核对的声明）；三维的线性规划界明显大于 $\frac{\pi}{\sqrt{18}}$，Hales 必须用完全不同的方法。
- 以为高维中“格堆积最好”或者“上下界只差多项式因子”。上下界之比是指数级的，格是否最优在高维中毫无根据。

# 题库

## [fill] 难度1
$E_8$ 格中长度为 $\sqrt2$ 的向量里，所有坐标都是整数的有 ____ 个。

= 112

### 解析
平方和为 $2$ 的整数向量恰有两个坐标为 $\pm1$，其余为 $0$：位置有 $\binom82=28$ 种，符号有 $4$ 种，共 $112$ 个；它们的坐标和是 $0$ 或 $\pm2$，都是偶数，全部在 $E_8$ 中。另外 $128$ 个最短向量的坐标全是 $\pm\frac12$。

## [choice] 难度1
截至 2026 年，下列哪一组维数的最优球堆积密度已被证明（不含 $1$ 维）？

- ( ) $2,3,4,8$
- (x) $2,3,8,24$
- ( ) $2,3,8,16,24$
- ( ) $2,8,24$

### 解析
二维（Fejes Tóth）、三维（Hales）、八维（Viazovska）、二十四维（Cohn–Kumar–Miller–Radchenko–Viazovska）。四维与十六维的最优密度未知，虽然 $D_4$ 与 Barnes–Wall 格是候选者；去掉三维则漏掉了 Kepler 猜想。

## [choice] 难度2
$E_8$ 格堆积的密度是

- ( ) $\frac{\pi^4}{6144}$
- ( ) $\frac{\pi^4}{768}$
- (x) $\frac{\pi^4}{384}$
- ( ) $\frac{\pi^4}{24}$

### 解析
covolume 为 $1$，半径 $\frac{\sqrt2}{2}$，$\frac{\pi^4}{24}\cdot\frac{1}{16}=\frac{\pi^4}{384}$。$\frac{\pi^4}{6144}$ 是 $\Z^8$ 的密度；$\frac{\pi^4}{768}$ 是 $D_8$（covolume 为 $2$）；$\frac{\pi^4}{24}$ 是 $8$ 维单位球的体积，忘了把半径取成最短距离的一半。

## [tf] 难度2
三维空间中达到最优密度 $\frac{\pi}{\sqrt{18}}$ 的球堆积只有面心立方一种。

= 错

### 解析
六方密堆积以及层与层之间按任意方式叠放的“Barlow 堆积”都有相同的密度，有无穷多种，大多数不是格堆积。面心立方是其中唯一的格堆积。

## [choice] 难度2
Cohn–Elkies 线性规划界要求辅助函数 $f$ 满足的条件是

- ( ) $f\ge0$ 处处成立，$\hat f(\xi)\le0$ 对 $\lvert\xi\rvert\ge r$
- (x) $f(x)\le0$ 对 $\lvert x\rvert\ge r$，$\hat f\ge0$ 处处成立，$\hat f(0)>0$
- ( ) $f$ 与 $\hat f$ 都处处非负
- ( ) $f(x)\le0$ 对 $\lvert x\rvert\ge r$，$\hat f\le0$ 处处成立

### 解析
证明中 $\sum_{x\in\Lambda}f(x)\le f(0)$ 需要 $f$ 在非零格点（长度 $\ge r$）处非正；$\sum_y\hat f(y)\ge\hat f(0)$ 需要 $\hat f$ 处处非负。把两个条件对调后，Poisson 求和两侧的不等号方向就对不上了；$f$ 与 $\hat f$ 都非负时得不到任何上界。

## [fill] 难度3
已知 $\Theta_{E_8}=E_4=1+240\sum_{m\ge1}\sigma_3(m)q^m$，$q^m$ 的系数是 $\lvert x\rvert^2=2m$ 的向量个数。$E_8$ 中 $\lvert x\rvert^2=6$ 的向量个数是 ____

= 6720

### 解析
$\lvert x\rvert^2=6$ 对应 $m=3$，$\sigma_3(3)=1+27=28$，$240\cdot28=6720$。

## [fill] 难度3
已知 $E_4=1+240q+2160q^2+\cdots$，$\Delta=q-24q^2+\cdots$。Leech 格的 theta 级数是 $E_4^3-720\Delta$，它的 $q^2$ 系数（即长度为 $2$ 的向量个数）是 ____

= 196560

### 解析
$E_4^3$ 的 $q^2$ 系数：从三个因子中选一个贡献 $2160q^2$，有 $3\cdot2160=6480$；选两个各贡献 $240q$，有 $3\cdot240^2=172800$；合计 $179280$。再减去 $720\cdot(-24)=-17280$，得 $179280+17280=196560$。$q^1$ 的系数是 $720-720=0$，说明 Leech 格没有长度 $\sqrt2$ 的向量。

## [multi] 难度3
截至 2026 年 12 月，下列哪些是经过同行评议并被普遍接受的定理？

- (x) $8$ 维中最优球堆积密度为 $\frac{\pi^4}{384}$
- (x) Leech 格在 $24$ 维中给出最优球堆积密度
- (x) $E_8$ 在给定密度的周期点集中对一切关于距离平方完全单调的势能使能量最小
- ( ) 二维中 Cohn–Elkies 线性规划界恰好等于 $\frac{\pi}{\sqrt{12}}$

### 解析
$8$ 维、$24$ 维的最优性 2017 年发表，普适最优性 2022 年发表，并且 $8$ 维与 $24$ 维的堆积定理在 2026 年还完成了 Lean 形式化。二维线性规划界的精确性是 Cohn–Elkies 的猜想，2026 年 OpenAI 的稿件声称证明了它并附有形式化，但截至 2026 年 12 月未经同行评议。二维的最优**密度**本身早已证明，不要与这条猜想混淆。

## [tf] 难度3
在高维中，已知最好的球堆积密度下界与上界之比只差一个关于 $n$ 的多项式因子。

= 错

### 解析
下界约为 $n^2 2^{-n}$（Klartag），上界约为 $2^{-0.599n}$（Kabatiansky–Levenshtein），比值约为 $2^{-0.401n}$ 乘多项式因子，是指数级的差距。在经过同行评议的结果里，两边四十多年来都只有次指数因子的改进；2026 年 8 月声称的上界指数 $0.6044$ 即使成立，差距仍是指数级的，本题的答案不变。

## [choice] 难度4
在 $\R^8$ 中，按 $\hat f(\xi)=\int f(x)e^{-2\pi i\langle x,\xi\rangle}\dd x$ 的约定，$f(x)=e^{\pi i\tau\lvert x\rvert^2}$（$\operatorname{Im}\tau>0$）的 Fourier 变换是

- ( ) $\tau^{4}e^{\pi i(-1/\tau)\lvert\xi\rvert^2}$
- (x) $\tau^{-4}e^{\pi i(-1/\tau)\lvert\xi\rvert^2}$
- ( ) $(i/\tau)^{8}e^{\pi i\tau\lvert\xi\rvert^2}$
- ( ) $\tau^{-4}e^{\pi i\tau\lvert\xi\rvert^2}$

### 解析
由 $e^{-\pi a\lvert x\rvert^2}\mapsto a^{-n/2}e^{-\pi\lvert\xi\rvert^2/a}$，取 $a=-i\tau$，$n=8$，得 $(-i\tau)^{-4}e^{\pi i(-1/\tau)\lvert\xi\rvert^2}=\tau^{-4}e^{\pi i(-1/\tau)\lvert\xi\rvert^2}$。指数中的参数必须变成 $-\frac1\tau$（宽的高斯变成窄的），这正是模变换出现的原因；因子的指数是 $-\frac n2=-4$，不是 $+4$ 或 $-8$。

## [open] 难度4
设 $f$ 是径向函数，满足 Cohn–Elkies 定理的条件（$r=\sqrt2$），并且使 $E_8$ 达到界 $\frac{\pi^4}{384}$。证明：（1）$f(0)=\hat f(0)$；（2）对每个 $k\ge1$，$f$ 与 $\hat f$ 在球面 $\lvert x\rvert=\sqrt{2k}$ 上为零；（3）把 $f,\hat f$ 看成半径 $\rho=\lvert x\rvert$ 的函数（假设它们关于 $\rho$ 解析，零点阶有限），$\hat f$ 在每个 $\rho=\sqrt{2k}$（$k\ge1$）处的零点阶数为偶数，$f$ 在每个 $\rho=\sqrt{2k}$（$k\ge2$）处的零点阶数为偶数。

### 解析
（1）$E_8$ 的 covolume 为 $1$，$\lambda_1=\sqrt2$，界为 $\frac{f(0)}{\hat f(0)}\operatorname{vol}B^8(\frac{\sqrt2}{2})=\frac{f(0)}{\hat f(0)}\cdot\frac{\pi^4}{384}$。取等即 $f(0)=\hat f(0)$。

（2）证明中的链条是 $f(0)\ge\sum_{x\in E_8}f(x)=\sum_{y\in E_8}\hat f(y)\ge\hat f(0)$（用了 $E_8^*=E_8$ 与 covolume $1$）。两端相等，所以两个不等号都取等：$\sum_{x\ne0}f(x)=0$ 而每项 $\le0$，故每个非零格点处 $f(x)=0$；$\sum_{y\ne0}\hat f(y)=0$ 而每项 $\ge0$，故每个非零格点处 $\hat f(y)=0$。由 $\Theta_{E_8}=E_4$，长度 $\sqrt{2k}$ 的向量有 $240\sigma_3(k)>0$ 个，每个这样的球面上都有格点；$f,\hat f$ 是径向的，于是在整个球面上为零。

（3）$\hat f\ge0$ 处处成立，作为 $\rho$ 的函数在零点两侧都非负，所以每个零点都是局部极小，阶数为偶数。$f$ 在 $\rho\ge\sqrt2$ 时非正：对 $k\ge2$，$\rho=\sqrt{2k}$ 是区间 $(\sqrt2,\infty)$ 的内点，$f$ 在两侧都非正，零点是局部极大，阶数为偶数。在 $\rho=\sqrt2$ 处这个论证不起作用：$\rho<\sqrt2$ 一侧没有符号约束。由 $f(0)>0$ 只能知道 $f$ 在 $[0,\sqrt2)$ 上某处为正。Viazovska 的魔函数在 $\rho<\sqrt2$ 上为正、在 $\rho=\sqrt2$ 处变号。这道题说明魔函数的形状被约束得多么严：$\hat f$ 在所有 $\sqrt{2k}$ 处至少有二阶零点，$f$ 在 $\sqrt{2k}$（$k\ge2$）处也至少有二阶零点；Viazovska 的构造中，$\sin^2\frac{\pi\rho^2}{2}$ 这样的因子正是为了制造这些二阶零点。
