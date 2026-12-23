---
id: g-nt-minkowski
summary: 把 $\mathcal{O}_K$ 看成欧氏空间里的格，用凸体定理证明类数有限，并得到单位群的结构。
---

# 直觉

平面上的整点格 $\Z^2$ 中，任取一个关于原点对称的凸区域。只要面积超过 $4$，它就一定罩住原点以外的某个整点：区域再怎么细长、再怎么歪，也躲不开。这条看似初等的几何事实（Minkowski 凸体定理）是“数的几何”的出发点：**足够大的对称凸体里一定有非零格点**，也就是“格里一定有小的元素”。

数域 $K$ 的 $n$ 个复嵌入把 $\mathcal{O}_K$ 铺成 $\R^n$ 中的一个格，格的基本区域体积由判别式 $\sqrt{|d_K|}$ 控制；每个理想是其中的子格。凸体定理于是说：每个理想里都有范数很小的非零元。把它翻译回去，就是每个理想类里都有范数不超过某个明确常数（Minkowski 界）的整理想。范数有界的理想只有有限个，类数自然有限，而且这给出了手算类群的实际办法。

对单位群，把乘法取对数变成加法：单位 $u$ 变成向量 $(\log|\sigma_i(u)|)_i$。因为 $|N(u)|=1$，这些向量落在一个超平面上，并在其中构成格。Pell 方程 $x^2-dy^2=1$ 的全部解由一个基本解的幂给出，正是这个格的秩等于 $1$ 的表现。

# 讲解

## Minkowski 凸体定理

$\R^n$ 中的**格** $\Lambda$ 是由 $n$ 个线性无关向量生成的子群，其**余体积** $\operatorname{covol}(\Lambda)$ 是基本平行体的体积。

**定理（Minkowski）** 设 $S\subset\R^n$ 是凸的、关于原点对称的可测集。若 $\operatorname{vol}(S)>2^n\operatorname{covol}(\Lambda)$，则 $S$ 含有非零格点。若 $S$ 还是紧的，条件可放宽为 $\ge$。

*证明梗概*：考虑 $\frac12S$ 的全体平移 $\frac12S+\lambda$（$\lambda\in\Lambda$）。如果它们两两不交，则 $\operatorname{vol}(\frac12S)\le\operatorname{covol}(\Lambda)$，与假设矛盾。所以存在 $x,y\in S$ 与 $\lambda_1\ne\lambda_2$ 使 $\frac x2+\lambda_1=\frac y2+\lambda_2$，于是 $\lambda_1-\lambda_2=\frac{y+(-x)}{2}$。由对称性 $-x\in S$，由凸性中点仍在 $S$ 中。

## 数域的几何嵌入

设 $K$ 有 $r_1$ 个实嵌入 $\sigma_1,\dots,\sigma_{r_1}$ 和 $r_2$ 对复嵌入，每对取一个代表 $\tau_1,\dots,\tau_{r_2}$。定义
$$j:K\to K_\R=\R^{r_1}\times\C^{r_2}\cong\R^n,\qquad\alpha\mapsto(\sigma_1(\alpha),\dots,\sigma_{r_1}(\alpha),\tau_1(\alpha),\dots,\tau_{r_2}(\alpha)).$$

**命题** $j(\mathcal{O}_K)$ 是 $\R^n$ 中的格，余体积为 $2^{-r_2}\sqrt{|d_K|}$；对非零理想 $\mathfrak a$，$j(\mathfrak a)$ 是余体积为 $2^{-r_2}\sqrt{|d_K|}\,N(\mathfrak a)$ 的子格。

余体积的平方本质上就是 $\det(\sigma_i(\omega_j))^2=d_K$；因子 $2^{-r_2}$ 来自把一对共轭坐标 $(z,\bar z)$ 换成 $(\operatorname{Re}z,\operatorname{Im}z)$。

## Minkowski 界与类数有限性

**定理** 每个非零理想 $\mathfrak a$ 中都存在非零元 $\alpha$ 满足
$$|N_{K/\Q}(\alpha)|\le M_K\cdot N(\mathfrak a),\qquad M_K=\frac{n!}{n^n}\left(\frac4\pi\right)^{r_2}\sqrt{|d_K|}.$$

证明是对凸体 $\{(x,z):\sum|x_i|+2\sum|z_j|\le t\}$ 用凸体定理，再用算术–几何平均不等式把“坐标绝对值之和小”转化为“范数小”。$M_K$ 称为 **Minkowski 界**。

**推论 1** 每个理想类都含有一个范数 $\le M_K$ 的整理想。因此 $\operatorname{Cl}(K)$ 由范数 $\le M_K$ 的素理想的类生成。

**推论 2（类数有限）** 范数等于给定整数 $m$ 的整理想只有有限个（它们都包含 $m$，对应有限环 $\mathcal{O}_K/m\mathcal{O}_K$ 的理想），所以 $h_K<\infty$。

**推论 3（Minkowski）** 若 $K\ne\Q$，则 $|d_K|>1$。这是因为整理想的范数至少是 $1$，所以 $M_K\ge1$，即 $\sqrt{|d_K|}\ge\frac{n^n}{n!}\left(\frac\pi4\right)^{r_2}$，右边在 $n\ge2$ 时大于 $1$。

对二次域：虚二次域 $M_K=\frac2\pi\sqrt{|d_K|}$，实二次域 $M_K=\frac12\sqrt{d_K}$。

**手算类群的步骤**：算出 $M_K$；用 Kummer–Dedekind 定理分解所有素数 $p\le M_K$，列出范数 $\le M_K$ 的素理想；再用小范数元素的主理想分解找出这些素理想类之间的关系。

## Dirichlet 单位定理

**定理** 设 $\mu_K$ 是 $K$ 中全体单位根构成的有限循环群。则
$$\mathcal{O}_K^\times\cong\mu_K\times\Z^{\,r_1+r_2-1}.$$
即存在 $r=r_1+r_2-1$ 个**基本单位** $\varepsilon_1,\dots,\varepsilon_r$，使每个单位唯一地写成 $\zeta\,\varepsilon_1^{k_1}\cdots\varepsilon_r^{k_r}$（$\zeta\in\mu_K$，$k_i\in\Z$）。

*证明梗概*：定义对数映射
$$L:\mathcal{O}_K^\times\to\R^{r_1+r_2},\qquad u\mapsto\big(\log|\sigma_1(u)|,\dots,\log|\sigma_{r_1}(u)|,\,2\log|\tau_1(u)|,\dots,2\log|\tau_{r_2}(u)|\big).$$

- $\ker L=\mu_K$：核中元素的所有共轭绝对值为 $1$，其极小多项式系数有界，所以核有限，有限群的元素都是单位根。
- 像落在超平面 $H=\{\sum x_i=0\}$ 中，因为 $|N(u)|=1$；像是离散的，所以是秩 $\le r_1+r_2-1$ 的自由阿贝尔群。
- 难点是秩恰好为 $r_1+r_2-1$：再次用凸体定理，构造出“在指定的一个嵌入下很大、在其余嵌入下都小于 $1$”的单位。

$L(\varepsilon_1),\dots,L(\varepsilon_r)$ 在 $H$ 中张成的格的大小由**调整子** $R_K$ 度量：$R_K$ 是矩阵 $(L(\varepsilon_i))$ 删去任意一列后行列式的绝对值。实二次域中 $R_K=\log\varepsilon$。

| $K$ | $(r_1,r_2)$ | 单位秩 | 单位群 |
| --- | --- | --- | --- |
| $\Q$ | $(1,0)$ | $0$ | $\{\pm1\}$ |
| 虚二次域 | $(0,1)$ | $0$ | $\{\pm1\}$；例外：$\Q(i)$ 有 $4$ 个，$\Q(\sqrt{-3})$ 有 $6$ 个 |
| 实二次域 | $(2,0)$ | $1$ | $\{\pm\varepsilon^k\}$ |
| $\Q(\sqrt[3]{2})$ | $(1,1)$ | $1$ | $\{\pm\varepsilon^k\}$，$\varepsilon=1+\sqrt[3]{2}+\sqrt[3]{4}$ |
| $\Q(\zeta_p)$，$p$ 奇素数 | $\left(0,\frac{p-1}{2}\right)$ | $\frac{p-3}{2}$ | |

实二次域 $\Q(\sqrt d)$ 的基本单位通常取为大于 $1$ 的最小单位：$\Q(\sqrt2)$ 是 $1+\sqrt2$，$\Q(\sqrt3)$ 是 $2+\sqrt3$，$\Q(\sqrt5)$ 是 $\frac{1+\sqrt5}{2}$，$\Q(\sqrt7)$ 是 $8+3\sqrt7$。

# 例题

## 例 1：$\Q(\sqrt{-5})$ 的类群

证明 $\operatorname{Cl}(\Q(\sqrt{-5}))\cong\Z/2$。

### 解

$d_K=-20$，$M_K=\frac2\pi\sqrt{20}\approx2.85$。所以每个理想类含有范数为 $1$ 或 $2$ 的整理想。

范数为 $1$ 的只有 $\mathcal{O}_K$。范数为 $2$ 的理想是 $2$ 上方的素理想：$x^2+5\equiv(x+1)^2\pmod2$，所以只有 $\mathfrak p_2=(2,1+\sqrt{-5})$，且 $\mathfrak p_2^2=(2)$。

$\mathfrak p_2$ 不是主理想（$a^2+5b^2=2$ 无解）。于是理想类恰有两个：$[\mathcal{O}_K]$ 与 $[\mathfrak p_2]$，$h_K=2$，$\operatorname{Cl}(K)\cong\Z/2$。

## 例 2：$\Q(\sqrt{-23})$ 的类群

求 $K=\Q(\sqrt{-23})$ 的类群。

### 解

$-23\equiv1\pmod4$，$\mathcal{O}_K=\Z[\omega]$，$\omega=\frac{1+\sqrt{-23}}{2}$，极小多项式 $x^2-x+6$，$d_K=-23$，$M_K=\frac2\pi\sqrt{23}\approx3.05$。只需考虑 $2$、$3$ 上方的素理想。

**分解。** 模 $2$ 和模 $3$ 都有 $x^2-x+6\equiv x(x-1)$，所以
$$(2)=\mathfrak p_2\mathfrak p_2',\quad\mathfrak p_2=(2,\omega),\ \mathfrak p_2'=(2,\omega-1);\qquad(3)=\mathfrak p_3\mathfrak p_3',\quad\mathfrak p_3=(3,\omega),\ \mathfrak p_3'=(3,\omega-1).$$

**哪些是主理想。** 范数型为 $N(a+b\omega)=a^2+ab+6b^2=\left(a+\frac b2\right)^2+\frac{23}{4}b^2$。$b\ne0$ 时它至少是 $\frac{23}{4}>3$；$b=0$ 时是平方数。所以不存在范数为 $2$ 或 $3$ 的元素，四个素理想都不是主理想。

**关系。** $N(\omega)=6$ 且 $\omega\in\mathfrak p_2\cap\mathfrak p_3$，所以 $(\omega)=\mathfrak p_2\mathfrak p_3$，$[\mathfrak p_3]=[\mathfrak p_2]^{-1}$。再看 $1+\omega$：$N(1+\omega)=1+1+6=8$，且 $1+\omega=2+(\omega-1)\in\mathfrak p_2'$，$1+\omega\notin\mathfrak p_2$（否则 $1\in\mathfrak p_2$）。所以 $(1+\omega)=\mathfrak p_2'^{\,3}$。

**结论。** $[\mathfrak p_2']$ 非平凡而立方平凡，阶为 $3$；$[\mathfrak p_2]=[\mathfrak p_2']^{-1}$，$[\mathfrak p_3]=[\mathfrak p_2]^{-1}=[\mathfrak p_2']$，$[\mathfrak p_3']=[\mathfrak p_3]^{-1}$。类群由这些类生成，所以 $\operatorname{Cl}(K)\cong\Z/3$，$h_K=3$。

## 例 3：$\Q(\sqrt2)$ 的单位与 Pell 方程

求 $\Z[\sqrt2]$ 的全部单位，并写出 $x^2-2y^2=1$ 的全部整数解。

### 解

$r_1=2,r_2=0$，单位秩为 $1$，$\mu_K=\{\pm1\}$，所以单位群是 $\{\pm\varepsilon^k\}$，$\varepsilon$ 是大于 $1$ 的最小单位。

设 $u=a+b\sqrt2>1$ 是单位，共轭 $u'=a-b\sqrt2=\pm u^{-1}$ 满足 $|u'|<1$。于是 $2a=u+u'>0$，$2\sqrt2\,b=u-u'>0$，即 $a,b\ge1$。这样的数中最小的是 $1+\sqrt2$，而 $N(1+\sqrt2)=1-2=-1$，它确实是单位。所以 $\varepsilon=1+\sqrt2$。

$x^2-2y^2=N(x+y\sqrt2)=1$ 的解对应范数为 $+1$ 的单位。$N(\pm\varepsilon^k)=(-1)^k$，所以全部解是
$$x+y\sqrt2=\pm(1+\sqrt2)^{2k}=\pm(3+2\sqrt2)^k,\qquad k\in\Z.$$
前几个正解：$(3,2),(17,12),(99,70)$。

# 易错点

- Minkowski 界里的 $r_2$ 是复嵌入的**对数**，不是复嵌入的个数；虚二次域 $r_2=1$。
- “范数 $\le M_K$ 的素理想都是主理想”才能推出 $h_K=1$。反过来，只找到一个非主理想并不能确定 $h_K$，还要弄清所有小范数素理想类之间的关系。
- 单位定理中的秩是 $r_1+r_2-1$，不是 $n-1$。例如 $\Q(\sqrt[3]{2})$ 是三次域，但单位秩只有 $1$。
- 实二次域中 $x^2-dy^2=\pm1$ 的最小解不一定是基本单位：当 $d\equiv1\pmod4$ 时 $\mathcal{O}_K$ 更大，基本单位可能带分母 $2$，如 $\Q(\sqrt5)$ 的 $\frac{1+\sqrt5}{2}$。
- 类数有限性的证明给的是一个上界和一个算法，不是公式；$h_K$ 的解析公式要等到 Dedekind $\zeta$ 函数。

# 题库

## [tf] 难度1
每个虚二次域的单位群都是 $\{\pm1\}$。

= 错

### 解析
虚二次域的单位秩为 $r_1+r_2-1=0$，单位群有限，等于域中的单位根群。一般是 $\{\pm1\}$，但 $\Q(i)$ 有 $4$ 个单位 $\pm1,\pm i$，$\Q(\sqrt{-3})$ 有 $6$ 个单位（六次单位根）。

## [fill] 难度2
分圆域 $\Q(\zeta_7)$ 的单位群的秩（自由部分的秩）是 ____

= 2

### 解析
$[\Q(\zeta_7):\Q]=6$，没有实嵌入，所以 $r_1=0$，$r_2=3$。单位秩为 $r_1+r_2-1=2$。常见错误是填 $n-1=5$。

## [choice] 难度2
$\Q(\sqrt3)$ 的基本单位（大于 $1$ 的最小单位）是

- ( ) $1+\sqrt3$
- (x) $2+\sqrt3$
- ( ) $7+4\sqrt3$
- ( ) $\dfrac{1+\sqrt3}{2}$

### 解析
$3\equiv3\pmod4$，$\mathcal{O}_K=\Z[\sqrt3]$。$N(1+\sqrt3)=-2$，不是单位；$\frac{1+\sqrt3}{2}$ 不是代数整数。大于 $1$ 的单位 $a+b\sqrt3$ 满足 $a,b\ge1$，$b=1$ 时 $a^2-3=\pm1$ 给出 $a=2$，所以最小的是 $2+\sqrt3$（范数 $1$）。$7+4\sqrt3=(2+\sqrt3)^2$ 是单位但不是基本单位。

## [choice] 难度3
$K=\Q(\sqrt{-19})$ 的类数是

- (x) $1$
- ( ) $2$
- ( ) $3$
- ( ) $4$

### 解析
$d_K=-19$，$M_K=\frac2\pi\sqrt{19}\approx2.77$，只需看范数 $\le2$ 的理想。$\mathcal{O}_K=\Z\left[\frac{1+\sqrt{-19}}{2}\right]$，极小多项式 $x^2-x+5\equiv x^2+x+1\pmod2$ 在 $\F_2$ 上不可约，所以 $(2)$ 是素理想，范数为 $4$，不存在范数为 $2$ 的理想。每个理想类都含范数为 $1$ 的理想 $\mathcal{O}_K$，故 $h_K=1$。

## [fill] 难度3
$\Q(\sqrt{-6})$ 的类数是 ____

= 2

### 解析
$d_K=-24$，$M_K=\frac2\pi\sqrt{24}\approx3.12$。$x^2+6$ 模 $2$、模 $3$ 都是 $x^2$，所以 $(2)=\mathfrak p_2^2$，$(3)=\mathfrak p_3^2$。$a^2+6b^2$ 取不到 $2$ 和 $3$，两个素理想都非主。$\sqrt{-6}\in\mathfrak p_2\cap\mathfrak p_3$ 且范数为 $6$，所以 $\mathfrak p_2\mathfrak p_3=(\sqrt{-6})$，$[\mathfrak p_3]=[\mathfrak p_2]^{-1}=[\mathfrak p_2]$。类群由一个 $2$ 阶元生成，$h_K=2$。

## [multi] 难度3
下列命题中正确的有

- (x) 每个理想类都含有一个范数不超过 Minkowski 界 $M_K$ 的整理想
- (x) 若 $K\ne\Q$ 是数域，则 $|d_K|>1$
- (x) 实二次域的单位群是无限群
- ( ) 实二次域的类数都等于 $1$

### 解析
“每个理想类含有范数不超过 $M_K$ 的整理想”和“$K\ne\Q$ 时 $|d_K|>1$”都是 Minkowski 定理的推论。实二次域的单位秩为 $2+0-1=1$，单位群 $\{\pm\varepsilon^k\}$ 无限。“实二次域的类数都等于 $1$”是错的：在 $\Q(\sqrt{10})$ 中 $(2)=\mathfrak p_2^2$，而 $a^2-10b^2=\pm2$ 无解（模 $5$ 看，$\pm2$ 不是平方剩余），所以 $\mathfrak p_2$ 非主，类数大于 $1$。

## [open] 难度4
承认定理“每个非零理想 $\mathfrak a$ 中有非零元 $\alpha$ 满足 $|N(\alpha)|\le M_KN(\mathfrak a)$”。证明：每个理想类中都有范数不超过 $M_K$ 的整理想，并由此推出类数有限。

### 解析
设 $C$ 是一个理想类。$C^{-1}$ 中可以取到整理想 $\mathfrak b$：任取 $C^{-1}$ 中的分式理想，乘上一个适当的非零整数（不改变类）即成为整理想。

由定理，存在 $0\ne\alpha\in\mathfrak b$ 使 $|N(\alpha)|\le M_KN(\mathfrak b)$。因为 $(\alpha)\subseteq\mathfrak b$，“包含即整除”给出整理想 $\mathfrak c$ 使 $(\alpha)=\mathfrak b\mathfrak c$。于是 $[\mathfrak c]=[\mathfrak b]^{-1}=C$，并且由范数的乘性
$$N(\mathfrak c)=\frac{|N(\alpha)|}{N(\mathfrak b)}\le M_K.$$

有限性：若整理想 $\mathfrak c$ 的范数为 $m$，则 $m\in\mathfrak c$，$\mathfrak c$ 由它在有限环 $\mathcal{O}_K/m\mathcal{O}_K$ 中的像决定，所以范数为 $m$ 的理想只有有限个。对 $m=1,2,\dots,\lfloor M_K\rfloor$ 求并，范数 $\le M_K$ 的整理想只有有限个，而每个理想类至少含其中一个，故理想类只有有限个。

## [open] 难度5
证明 $\operatorname{Cl}(\Q(\sqrt{-14}))\cong\Z/4$。

### 解析
$\mathcal{O}_K=\Z[\sqrt{-14}]$，$d_K=-56$，$M_K=\frac2\pi\sqrt{56}\approx4.76$。类群由范数 $\le4$ 的素理想的类生成，这些素理想在 $2$、$3$ 的上方。

**分解。** $x^2+14\equiv x^2\pmod2$，所以 $(2)=\mathfrak p_2^2$，$\mathfrak p_2=(2,\sqrt{-14})$。$x^2+14\equiv(x-1)(x+1)\pmod3$，所以 $(3)=\mathfrak p_3\mathfrak p_3'$，$\mathfrak p_3=(3,\sqrt{-14}-1)$，$\mathfrak p_3'=(3,\sqrt{-14}+1)$。范数 $\le4$ 的整理想只有 $\mathcal{O}_K,\mathfrak p_2,\mathfrak p_3,\mathfrak p_3',(2)$，所以类群由 $[\mathfrak p_2],[\mathfrak p_3],[\mathfrak p_3']$ 生成，且 $[\mathfrak p_3']=[\mathfrak p_3]^{-1}$。

**非主性。** 范数型 $a^2+14b^2$ 的值为 $1,4,9,14,15,16,18,\dots$，取不到 $2$、$3$。所以 $\mathfrak p_2$、$\mathfrak p_3$ 都不是主理想，$[\mathfrak p_2]$ 的阶恰为 $2$。

**关系。** 取 $\alpha=2+\sqrt{-14}$，$N(\alpha)=18=2\cdot3^2$。$\alpha=3+(\sqrt{-14}-1)\in\mathfrak p_3$；$\alpha$ 不被 $3$ 整除，所以 $(\alpha)$ 不能同时含 $\mathfrak p_3$ 与 $\mathfrak p_3'$。范数 $2$ 的素理想只有 $\mathfrak p_2$。因此
$$(2+\sqrt{-14})=\mathfrak p_2\,\mathfrak p_3^2,$$
即 $[\mathfrak p_3]^2=[\mathfrak p_2]^{-1}=[\mathfrak p_2]$。

**结论。** $[\mathfrak p_3]^2=[\mathfrak p_2]\ne1$，$[\mathfrak p_3]^4=[\mathfrak p_2]^2=1$，所以 $[\mathfrak p_3]$ 的阶恰为 $4$。三个生成元都是 $[\mathfrak p_3]$ 的幂，故 $\operatorname{Cl}(K)$ 是由 $[\mathfrak p_3]$ 生成的 $4$ 阶循环群。
