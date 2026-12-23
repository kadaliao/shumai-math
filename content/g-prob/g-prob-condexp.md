---
id: g-prob-condexp
summary: 以 Radon–Nikodym 定理为基础，把条件期望定义为关于子 σ-代数可测的随机变量。
---

# 直觉

本科阶段的条件期望 $E[X\mid Y=y]$ 靠公式 $P(A\mid B)=P(A\cap B)/P(B)$ 起家。可是当 $Y$ 是连续型随机变量时 $P(Y=y)=0$，除以零没有意义；用条件密度 $f(x,y)/f_Y(y)$ 能救一部分场，但遇到既没有联合密度、条件又是一整段历史 $(X_1,\dots,X_n)$ 甚至一整条轨道的情形，就无从下手了。

Kolmogorov 的办法是换一个角度：不去定义“给定某个零概率事件”的期望，而是直接定义一个**随机变量** $E[X\mid\mathcal G]$，其中子 σ-代数 $\mathcal G$ 代表“已知的信息”。这个随机变量应当满足两点：它只依赖已知信息（关于 $\mathcal G$ 可测）；在任何一个可由已知信息判定的事件 $A\in\mathcal G$ 上，它的平均值与 $X$ 的平均值相同。直观上，就是把 $X$ 在 $\mathcal G$ 分辨不了的那些细节上“抹平”。

当 $X$ 平方可积时，还有一个几何图像：$E[X\mid\mathcal G]$ 是 $X$ 在“所有 $\mathcal G$ 可测的平方可积随机变量”这个闭子空间上的正交投影，也就是用已知信息对 $X$ 的最优均方预测。存在性的一般证明则依靠测度论里的 Radon–Nikodym 定理。

# 讲解

## Radon–Nikodym 定理

设 $\mu,\nu$ 是可测空间 $(\Omega,\mathcal F)$ 上的测度。若 $\mu(A)=0\Rightarrow\nu(A)=0$，称 $\nu$ 关于 $\mu$ **绝对连续**，记作 $\nu\ll\mu$。

**定理（Radon–Nikodym）** 设 $\mu,\nu$ 都是 σ-有限测度且 $\nu\ll\mu$。则存在非负可测函数 $f$，使得对一切 $A\in\mathcal F$，

$$\nu(A)=\int_A f\,\dd\mu,$$

并且 $f$ 在 $\mu$-几乎处处意义下唯一。记 $f=\dfrac{\dd\nu}{\dd\mu}$。

证明梗概（von Neumann）：先设两者有限。在 Hilbert 空间 $L^2(\mu+\nu)$ 上，$g\mapsto\int g\,\dd\nu$ 是有界线性泛函，由 Riesz 表示定理存在 $h$ 使 $\int g\,\dd\nu=\int gh\,\dd(\mu+\nu)$。取 $g$ 为示性函数可得 $0\le h\le1$，且 $\mu(h=1)=0$，再由 $\nu\ll\mu$ 知 $\nu(h=1)=0$。整理成 $\int g(1-h)\,\dd\nu=\int gh\,\dd\mu$，令 $f=h/(1-h)$ 即可。σ-有限情形分片拼接。

σ-有限性不能去掉：$[0,1]$ 上取 $\mu$ 为计数测度、$\nu$ 为 Lebesgue 测度，则 $\nu\ll\mu$，但不存在密度。

## 条件期望的定义

设 $X$ 是 $(\Omega,\mathcal F,P)$ 上的可积随机变量，$\mathcal G\subset\mathcal F$ 是子 σ-代数。随机变量 $Y$ 称为 $X$ 关于 $\mathcal G$ 的**条件期望**，如果

1. $Y$ 关于 $\mathcal G$ 可测且可积；
2. 对一切 $A\in\mathcal G$，$\int_A Y\,\dd P=\int_A X\,\dd P$，即 $E[Y\mathbf 1_A]=E[X\mathbf 1_A]$。

记 $Y=E[X\mid\mathcal G]$。当 $\mathcal G=\sigma(Z)$ 时写作 $E[X\mid Z]$；由 Doob–Dynkin 引理它形如 $h(Z)$，本科的 $E[X\mid Z=z]$ 就是这个 $h(z)$。

**存在性**：先设 $X\ge0$。$\nu(A)=E[X\mathbf 1_A]$（$A\in\mathcal G$）是 $(\Omega,\mathcal G)$ 上的有限测度，且 $\nu\ll P|_{\mathcal G}$，取 $Y=\dd\nu/\dd P|_{\mathcal G}$。一般情形分解 $X=X^+-X^-$。

**唯一性**：若 $Y,Y'$ 都满足定义，则 $A=\{Y>Y'\}\in\mathcal G$，$E[(Y-Y')\mathbf 1_A]=0$ 迫使 $P(A)=0$；对称地 $P(Y<Y')=0$。所以条件期望只在几乎必然意义下确定，所有关于它的等式都应理解为 a.s. 成立。

**有限分割的情形**：若 $\mathcal G=\sigma(A_1,\dots,A_m)$，$\{A_i\}$ 是 $\Omega$ 的分割且 $P(A_i)>0$，则

$$E[X\mid\mathcal G]=\sum_{i=1}^m\frac{E[X\mathbf 1_{A_i}]}{P(A_i)}\mathbf 1_{A_i},$$

即在每一块上取平均。这与初等定义一致。

## 基本性质

设所涉及的随机变量都可积，$\mathcal H\subset\mathcal G\subset\mathcal F$。

| 性质 | 陈述 |
| --- | --- |
| 线性与单调 | $E[aX+bY\mid\mathcal G]=aE[X\mid\mathcal G]+bE[Y\mid\mathcal G]$；$X\le Y\Rightarrow E[X\mid\mathcal G]\le E[Y\mid\mathcal G]$ |
| 全期望 | $E\big[E[X\mid\mathcal G]\big]=EX$ |
| 塔性质 | $E\big[E[X\mid\mathcal G]\mid\mathcal H\big]=E[X\mid\mathcal H]=E\big[E[X\mid\mathcal H]\mid\mathcal G\big]$ |
| 提出已知量 | 若 $Z$ 关于 $\mathcal G$ 可测且 $ZX$ 可积，则 $E[ZX\mid\mathcal G]=Z\,E[X\mid\mathcal G]$ |
| 独立 | 若 $X$ 与 $\mathcal G$ 独立，则 $E[X\mid\mathcal G]=EX$ |
| 条件 Jensen | $\varphi$ 凸且 $\varphi(X)$ 可积时，$\varphi\big(E[X\mid\mathcal G]\big)\le E[\varphi(X)\mid\mathcal G]$ |
| 收敛定理 | 单调收敛、Fatou、控制收敛定理都有条件版本 |

由条件 Jensen 不等式，$\|E[X\mid\mathcal G]\|_p\le\|X\|_p$（$p\ge1$）：条件期望是 $L^p$ 上的压缩。

“提出已知量”的证明示范了标准的**四步法**：先对 $Z=\mathbf 1_B$（$B\in\mathcal G$）验证，此时 $E[\mathbf 1_BX\mathbf 1_A]=E[X\mathbf 1_{A\cap B}]=E\big[E[X\mid\mathcal G]\mathbf 1_{A\cap B}\big]$；再由线性推广到简单函数，由单调收敛推广到非负函数，最后分正负部。

## $L^2$ 中的几何刻画

若 $E X^2<\infty$，则 $E[X\mid\mathcal G]$ 是 $X$ 在闭子空间 $L^2(\Omega,\mathcal G,P)$ 上的正交投影：对任意 $\mathcal G$ 可测的平方可积 $Z$，

$$E\big[(X-Z)^2\big]=E\big[(X-E[X\mid\mathcal G])^2\big]+E\big[(E[X\mid\mathcal G]-Z)^2\big].$$

由此得到方差分解 $\operatorname{Var}(X)=E\big[\operatorname{Var}(X\mid\mathcal G)\big]+\operatorname{Var}\big(E[X\mid\mathcal G]\big)$。

## 正则条件概率

对每个事件 $A$ 可定义 $P(A\mid\mathcal G)=E[\mathbf 1_A\mid\mathcal G]$，但它只确定到一个零测集，而事件有不可数多个，无法保证对固定的 $\omega$，$A\mapsto P(A\mid\mathcal G)(\omega)$ 是一个概率测度。

**定义** 映射 $\kappa:\Omega\times\mathcal F\to[0,1]$ 称为给定 $\mathcal G$ 的**正则条件概率**，如果对每个 $\omega$，$\kappa(\omega,\cdot)$ 是概率测度；对每个 $A$，$\kappa(\cdot,A)$ 是 $P(A\mid\mathcal G)$ 的一个版本。

**定理** 若 $X$ 取值于 Polish 空间（完备可分度量空间）$S$，则 $X$ 关于 $\mathcal G$ 的正则条件分布 $\kappa(\omega,B)$（$B\in\mathcal B(S)$）存在，并且当 $g(X)$ 可积时，$E[g(X)\mid\mathcal G](\omega)=\int_S g(x)\,\kappa(\omega,\dd x)$ a.s.。

当 $(X,Y)$ 有联合密度 $f(x,y)$ 时，$\kappa(y,\dd x)=\dfrac{f(x,y)}{f_Y(y)}\dd x$ 就是本科的条件密度，于是 $E[g(X)\mid Y]=h(Y)$，其中 $h(y)=\int g(x)f(x,y)\,\dd x\big/f_Y(y)$。

# 例题

## 例 1：有限分割上的条件期望

取 $\Omega=[0,1)$，$P$ 为 Lebesgue 测度，$X(\omega)=\omega^2$，$\mathcal G=\sigma\big([0,\tfrac12),[\tfrac12,1)\big)$。求 $E[X\mid\mathcal G]$，并验证全期望公式。

### 解

$\mathcal G$ 可测的函数在两块上分别是常数，所以只需在每块上求平均。

在 $[0,\frac12)$ 上：$\dfrac{1}{1/2}\displaystyle\int_0^{1/2}\omega^2\,\dd\omega=2\cdot\frac1{24}=\frac1{12}$。

在 $[\frac12,1)$ 上：$2\displaystyle\int_{1/2}^1\omega^2\,\dd\omega=2\left(\frac13-\frac1{24}\right)=\frac7{12}$。

所以 $E[X\mid\mathcal G]=\frac1{12}\mathbf 1_{[0,1/2)}+\frac7{12}\mathbf 1_{[1/2,1)}$。

验证：$E\big[E[X\mid\mathcal G]\big]=\frac12\cdot\frac1{12}+\frac12\cdot\frac7{12}=\frac13=\int_0^1\omega^2\,\dd\omega=EX$。

## 例 2：利用对称性

设 $X,Y$ 独立同分布且可积，$S=X+Y$。求 $E[X\mid S]$。

### 解

**第一步，对称性。** $(X,Y)$ 与 $(Y,X)$ 同分布，所以对任意 Borel 集 $B$，

$$E\big[X\mathbf 1_{\{X+Y\in B\}}\big]=E\big[Y\mathbf 1_{\{Y+X\in B\}}\big].$$

$\sigma(S)$ 中的事件恰好形如 $\{S\in B\}$，上式说明 $E[X\mid S]$ 与 $E[Y\mid S]$ 满足同一个定义，由唯一性 $E[X\mid S]=E[Y\mid S]$ a.s.。

**第二步，线性。** $E[X\mid S]+E[Y\mid S]=E[S\mid S]=S$。

所以 $E[X\mid S]=\dfrac{S}{2}$。这里完全没有用到密度，也没有用到独立性以外的结构（事实上只需要 $(X,Y)$ 可交换）。同理，$n$ 个独立同分布可积随机变量满足 $E[X_1\mid S_n]=S_n/n$。

## 例 3：条件密度与塔性质

设 $(X,Y)$ 在三角形 $\{0<x<y<1\}$ 上均匀分布。求 $E[X\mid Y]$ 并计算 $E[XY]$。

### 解

联合密度 $f(x,y)=2$（$0<x<y<1$）。$f_Y(y)=\int_0^y2\,\dd x=2y$，条件密度 $f(x\mid y)=\frac1y$（$0<x<y$），即给定 $Y=y$ 时 $X$ 在 $(0,y)$ 上均匀，所以 $E[X\mid Y]=\dfrac Y2$。

用塔性质和“提出已知量”：

$$E[XY]=E\big[E[XY\mid Y]\big]=E\big[Y\,E[X\mid Y]\big]=\frac12E[Y^2]=\frac12\int_0^1y^2\cdot2y\,\dd y=\frac14.$$

直接验算：$\int_0^1\int_0^y2xy\,\dd x\,\dd y=\int_0^1y^3\,\dd y=\frac14$，一致。

# 易错点

- **$E[X\mid\mathcal G]$ 是随机变量，不是数**。它只在 a.s. 意义下唯一，写“$E[X\mid\mathcal G](\omega_0)$ 等于多少”对单个 $\omega_0$ 没有意义。
- **塔性质的方向**：无论先对大的还是先对小的 σ-代数取条件，结果都是对**较小**的那个取条件。$E\big[E[X\mid\mathcal H]\mid\mathcal G\big]=E[X\mid\mathcal H]$ 是因为它已经 $\mathcal G$ 可测。
- **$E[X\mid\mathcal G]=EX$ 不蕴含 $X$ 与 $\mathcal G$ 独立**。它只说“均值不依赖已知信息”，方差等其他特征仍可依赖（见题库）。
- **条件 Jensen 的方向**与普通 Jensen 相同：凸函数在外面的那一边更小，$\varphi(E[X\mid\mathcal G])\le E[\varphi(X)\mid\mathcal G]$。
- **“给定零概率事件”的条件概率依赖于 σ-代数的取法**（Borel 悖论）：对球面上均匀分布的点，同一个大圆既可以看成“纬度为 $0$”（赤道），也可以看成“经度为 $0$ 或 $\pi$”（一条子午圈）。按 $\sigma(\text{纬度})$ 取条件得到圆上的均匀分布，按 $\sigma(\text{经度})$ 取条件得到的却是密度正比于 $|\cos(\text{纬度})|$ 的分布。条件分布属于 σ-代数，而不属于单个零测集。

# 题库

## [fill] 难度2
取 $\Omega=[0,1)$，$P$ 为 Lebesgue 测度，$X(\omega)=\omega$，$\mathcal G=\sigma\big([0,\tfrac14),[\tfrac14,1)\big)$。则 $E[X\mid\mathcal G]$ 在 $[\tfrac14,1)$ 上的取值是 ____

= 5/8

### 解析
在 $[\frac14,1)$ 上取平均：$\dfrac{1}{3/4}\displaystyle\int_{1/4}^{1}\omega\,\dd\omega=\frac43\cdot\frac12\left(1-\frac1{16}\right)=\frac43\cdot\frac{15}{32}=\frac58$。它就是区间 $[\frac14,1)$ 的中点。若忘记除以 $P(A)=\frac34$ 会得到 $\frac{15}{32}$。

## [tf] 难度2
设 $X$ 可积。若 $E[X\mid\mathcal G]=EX$ 几乎必然成立，则 $X$ 与 $\mathcal G$ 独立。

= 错

### 解析
反过来是对的，这个方向不对。反例：设 $\xi$ 以概率各 $\frac12$ 取 $1,2$，$\eta$ 以概率各 $\frac12$ 取 $\pm1$，二者独立；令 $X=\xi\eta$，$\mathcal G=\sigma(\xi)$。则 $E[X\mid\mathcal G]=\xi\,E\eta=0=EX$，但 $|X|=\xi$，例如 $P(X=2,\xi=1)=0\ne P(X=2)P(\xi=1)=\frac14\cdot\frac12$，$X$ 与 $\mathcal G$ 不独立。

## [multi] 难度3
设 $X$ 可积，$\mathcal H\subset\mathcal G$ 是两个子 σ-代数。下列等式或不等式中，几乎必然成立的有

- (x) $E\big[E[X\mid\mathcal G]\mid\mathcal H\big]=E[X\mid\mathcal H]$
- (x) $E\big[E[X\mid\mathcal H]\mid\mathcal G\big]=E[X\mid\mathcal H]$
- ( ) 对凸函数 $\varphi$（$\varphi(X)$ 可积），$\varphi\big(E[X\mid\mathcal G]\big)\ge E[\varphi(X)\mid\mathcal G]$
- ( ) 若 $X$ 与 $\mathcal G$ 独立，则 $E[X\mid\mathcal G]=X$

### 解析
两个嵌套条件期望的等式是塔性质的两个方向：结果总是对较小的 $\mathcal H$ 取条件；“先对 $\mathcal H$ 再对 $\mathcal G$”成立是因为 $E[X\mid\mathcal H]$ 关于 $\mathcal H$ 从而关于 $\mathcal G$ 可测。含凸函数的那一项把条件 Jensen 不等式写反了，正确的是 $\le$（取 $\varphi(x)=x^2$、$\mathcal G$ 平凡，就是 $(EX)^2\le E X^2$）。关于独立的那一项混淆了两种极端情形：$X$ 与 $\mathcal G$ 独立时 $E[X\mid\mathcal G]=EX$；$X$ 关于 $\mathcal G$ 可测时才有 $E[X\mid\mathcal G]=X$。

## [choice] 难度3
设 $X,Y$ 独立，都服从 $N(0,1)$，$S=X+Y$。则 $E[X^2\mid S]$ 等于

- ( ) $\dfrac{S^2}{4}$
- (x) $\dfrac{S^2}{4}+\dfrac12$
- ( ) $\dfrac{S^2}{2}$
- ( ) $\dfrac{S^2+1}{2}$

### 解析
令 $D=X-Y$。$(S,D)$ 是联合正态且 $\operatorname{Cov}(S,D)=\operatorname{Var}X-\operatorname{Var}Y=0$，所以 $S$ 与 $D$ 独立，$D\sim N(0,2)$。由 $X=\frac{S+D}{2}$，

$$E[X^2\mid S]=\frac14\big(S^2+2S\,E[D]+E[D^2]\big)=\frac{S^2}{4}+\frac12.$$

检验：取期望得 $\frac24+\frac12=1=EX^2$。选 $\frac{S^2}{4}$ 是把 $E[X^2\mid S]$ 错当成 $(E[X\mid S])^2$，漏掉了条件方差 $\frac12$。

## [fill] 难度3
设 $(X,Y)$ 在三角形 $\{(x,y):0<y<x<1\}$ 上均匀分布。则 $E[Y\mid X]=cX$，其中常数 $c=$ ____

= 1/2

### 解析
联合密度为 $2$，$f_X(x)=\int_0^x2\,\dd y=2x$，条件密度 $f(y\mid x)=\frac{2}{2x}=\frac1x$（$0<y<x$）。给定 $X=x$ 时 $Y$ 在 $(0,x)$ 上均匀，所以 $E[Y\mid X]=\frac X2$，$c=\frac12$。

## [tf] 难度4
在 $[0,1]$ 的 Borel σ-代数上，设 $\mu$ 是计数测度，$\nu$ 是 Lebesgue 测度。则 $\nu\ll\mu$，并且存在非负可测函数 $f$ 使 $\nu(A)=\int_Af\,\dd\mu$ 对所有 Borel 集 $A$ 成立。

= 错

### 解析
前半句对：$\mu(A)=0$ 只有 $A=\emptyset$，当然 $\nu(A)=0$。后半句错：若这样的 $f$ 存在，取 $A=\{x\}$ 得 $0=\nu(\{x\})=f(x)\mu(\{x\})=f(x)$，于是 $f\equiv0$，$\nu\equiv0$，矛盾。原因是 $[0,1]$ 上的计数测度不是 σ-有限的，Radon–Nikodym 定理的条件不满足。

## [choice] 难度4
设 $N$ 服从参数为 $\lambda$ 的 Poisson 分布；给定 $N$ 时，$X$ 服从二项分布 $B(N,p)$（$0<p<1$）。则 $E[N\mid X]$ 等于

- ( ) $\dfrac{X}{p}$
- (x) $X+\lambda(1-p)$
- ( ) $X+\lambda$
- ( ) $\lambda$

### 解析
把 $N$ 个“点”各自独立地以概率 $p$ 染红，$X$ 是红点数，$N-X$ 是其余点数。Poisson 分布的稀疏性质说明 $X\sim\mathrm{Poisson}(\lambda p)$ 与 $N-X\sim\mathrm{Poisson}(\lambda(1-p))$ **独立**。所以

$$E[N\mid X]=X+E[N-X\mid X]=X+\lambda(1-p).$$

选 $X/p$ 是把 $E[X\mid N]=Np$ “反解”出来，这是典型错误：$E[X\mid N]$ 与 $E[N\mid X]$ 是两个不同 σ-代数上的投影，不能互相反解。检验：$E\big[X+\lambda(1-p)\big]=\lambda p+\lambda(1-p)=\lambda=EN$。

## [open] 难度4
设 $E X^2<\infty$，$\mathcal G$ 是子 σ-代数，$Y=E[X\mid\mathcal G]$。证明：(1) $E Y^2\le E X^2$；(2) 对任意 $\mathcal G$ 可测且平方可积的 $Z$，$E[(X-Y)Z]=0$；(3) $E[(X-Z)^2]=E[(X-Y)^2]+E[(Y-Z)^2]$，从而 $Y$ 是 $\mathcal G$ 可测随机变量中对 $X$ 的最优均方逼近。

### 解析
(1) 对凸函数 $\varphi(x)=x^2$ 用条件 Jensen 不等式：$Y^2=(E[X\mid\mathcal G])^2\le E[X^2\mid\mathcal G]$，两边取期望得 $EY^2\le EX^2<\infty$。

(2) $Z$ 关于 $\mathcal G$ 可测，且由 Cauchy–Schwarz 不等式 $ZX$ 可积，所以可以“提出已知量”：

$$E[XZ]=E\big[E[XZ\mid\mathcal G]\big]=E\big[Z\,E[X\mid\mathcal G]\big]=E[YZ],$$

即 $E[(X-Y)Z]=0$。

(3) 写 $X-Z=(X-Y)+(Y-Z)$，展开平方：

$$E[(X-Z)^2]=E[(X-Y)^2]+2E[(X-Y)(Y-Z)]+E[(Y-Z)^2].$$

$Y-Z$ 关于 $\mathcal G$ 可测且平方可积，由 (2) 交叉项为 $0$，得到所要的恒等式。因此 $E[(X-Z)^2]\ge E[(X-Y)^2]$，等号成立当且仅当 $Z=Y$ a.s.。这正是 Hilbert 空间 $L^2(\mathcal F)$ 中向闭子空间 $L^2(\mathcal G)$ 作正交投影的刻画。

## [open] 难度5
设 $X,Y$ 都平方可积，且 $E[X\mid Y]=Y$，$E[Y\mid X]=X$ 几乎必然成立。证明 $X=Y$ 几乎必然成立。

### 解析
由 $E[X\mid Y]=Y$ 和“提出已知量”（$Y$ 关于 $\sigma(Y)$ 可测，$XY$ 可积）：

$$E[XY]=E\big[E[XY\mid Y]\big]=E\big[Y\,E[X\mid Y]\big]=E[Y^2].$$

对称地，由 $E[Y\mid X]=X$ 得 $E[XY]=E[X^2]$。于是

$$E\big[(X-Y)^2\big]=E[X^2]-2E[XY]+E[Y^2]=E[XY]-2E[XY]+E[XY]=0,$$

所以 $X=Y$ a.s.。

注：结论对仅仅可积的 $X,Y$ 仍然成立，但证明需要截断技巧，不能直接展开平方；平方可积的假设让我们可以利用 $L^2$ 的几何结构。
