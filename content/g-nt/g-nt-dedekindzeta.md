---
id: g-nt-dedekindzeta
summary: 数域的 $\zeta_K(s)$ 用 Euler 乘积记录素数的分解型，在 $s=1$ 的留数给出类数公式。
---

# 直觉

$\zeta(s)=\sum n^{-s}$ 是“对全体正整数求和”。在数域 $K$ 中，正整数的替身是非零理想，$n$ 的替身是范数 $N(\mathfrak a)$。于是自然地定义 $\zeta_K(s)=\sum_{\mathfrak a}N(\mathfrak a)^{-s}$。理想的唯一分解给出 Euler 乘积，其中每个素数 $p$ 处的因子长什么样，取决于 $p$ 在 $K$ 中怎样分解。所以 $\zeta_K$ 是一本账簿，逐个素数记录着分解律。

更惊人的是它在 $s=1$ 处的行为。$\zeta$ 在 $s=1$ 的留数是 $1$，反映“不超过 $t$ 的正整数约有 $t$ 个”。同理，$\zeta_K$ 的留数等于“范数不超过 $t$ 的理想个数除以 $t$”的极限。数理想可以分类来数：每个理想类里的理想个数渐近相同（各自对应某个格在一个锥形区域里的格点数，由体积决定），所以总数是 $h_K$ 乘以单个类的密度。这个密度是一个由判别式、调整子、单位根个数组成的明确常数。

结果就是**解析类数公式**：纯代数的不变量 $h_K$ 可以从一个解析函数的留数里读出来。对二次域它变成 $h=c\cdot L(1,\chi)$，一举两得：既给出计算类数的公式，又因为 $h\ge1$ 而证明了 $L(1,\chi)>0$，补上了 Dirichlet 定理证明中最难的一环。

# 讲解

## 定义与 Euler 乘积

设 $K$ 是 $n$ 次数域。**Dedekind $\zeta$ 函数**定义为
$$\zeta_K(s)=\sum_{\mathfrak a\ne0}\frac{1}{N(\mathfrak a)^s}=\sum_{m\ge1}\frac{a_m}{m^s},\qquad\operatorname{Re}s>1,$$
其中 $\mathfrak a$ 遍历 $\mathcal{O}_K$ 的非零理想，$a_m$ 是范数为 $m$ 的理想个数。由理想的唯一分解与范数的乘性，
$$\zeta_K(s)=\prod_{\mathfrak p}\left(1-N(\mathfrak p)^{-s}\right)^{-1}=\prod_p\prod_{\mathfrak P\mid p}\left(1-p^{-f_{\mathfrak P}s}\right)^{-1}.$$
素数 $p$ 处的 Euler 因子由 $p$ 上方各素理想的剩余次数决定，与分歧指数无关。

## 二次域：$\zeta_K=\zeta\cdot L$

设 $K$ 是判别式为 $d$ 的二次域，$\chi_d=\left(\frac{d}{\cdot}\right)$（Kronecker 符号）是相应的实本原特征，模为 $|d|$：$p$ 分裂、惯性、分歧时 $\chi_d(p)=1,-1,0$。

| $p$ 的分解 | $\zeta_K$ 的 Euler 因子 | $\chi_d(p)$ |
| --- | --- | --- |
| 分裂 $\mathfrak p\mathfrak p'$ | $(1-p^{-s})^{-2}$ | $1$ |
| 惯性 | $(1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}$ | $-1$ |
| 分歧 $\mathfrak p^2$ | $(1-p^{-s})^{-1}$ | $0$ |

三种情形都等于 $(1-p^{-s})^{-1}(1-\chi_d(p)p^{-s})^{-1}$，所以
$$\zeta_K(s)=\zeta(s)\,L(s,\chi_d),\qquad a_m=\sum_{e\mid m}\chi_d(e).$$
这是“二次域的分解律由一个 Dirichlet 特征给出”的解析表述。一般地，对阿贝尔扩张 $K/\Q$，$\zeta_K$ 分解为若干 Dirichlet $L$ 函数的乘积；例如 $\zeta_{\Q(\zeta_p)}(s)=\zeta(s)\prod_{\chi\ne\chi_0}L(s,\chi)$（$\chi$ 遍历模 $p$ 的非主特征）。

## 解析延拓与函数方程

**定理（Hecke）** $\zeta_K(s)$ 可延拓为 $\C$ 上的亚纯函数，唯一的极点是 $s=1$ 处的单极点。令
$$\Lambda_K(s)=|d_K|^{s/2}\,\Gamma_\R(s)^{r_1}\,\Gamma_\C(s)^{r_2}\,\zeta_K(s),\qquad\Gamma_\R(s)=\pi^{-s/2}\Gamma\left(\frac s2\right),\ \Gamma_\C(s)=2(2\pi)^{-s}\Gamma(s),$$
则 $\Lambda_K(s)=\Lambda_K(1-s)$。

每个实位贡献一个 $\Gamma_\R$，每个复位贡献一个 $\Gamma_\C$，判别式扮演“导子”的角色。由函数方程，$\zeta_K$ 在 $s=0$ 处有 $r_1+r_2-1$ 阶零点（恰是单位群的秩），首项系数为 $-\dfrac{h_KR_K}{w_K}$。

## 解析类数公式

**定理** 设 $h_K$ 为类数，$R_K$ 为调整子，$w_K$ 为 $K$ 中单位根的个数。则
$$\lim_{s\to1}(s-1)\zeta_K(s)=\frac{2^{r_1}(2\pi)^{r_2}\,h_K\,R_K}{w_K\sqrt{|d_K|}}.$$

*证明梗概*：按理想类拆分 $\zeta_K=\sum_{C\in\operatorname{Cl}(K)}\zeta_C$，$\zeta_C(s)=\sum_{\mathfrak a\in C}N(\mathfrak a)^{-s}$。关键是计数引理：对每个类 $C$，
$$\#\{\mathfrak a\in C:N(\mathfrak a)\le t\}=\kappa\,t+O\left(t^{1-1/n}\right),\qquad\kappa=\frac{2^{r_1}(2\pi)^{r_2}R_K}{w_K\sqrt{|d_K|}},$$
且 $\kappa$ 与 $C$ 无关。证明：固定 $\mathfrak b\in C^{-1}$，$\mathfrak a\mapsto\mathfrak a\mathfrak b=(\alpha)$ 把 $C$ 中的整理想对应到 $\mathfrak b$ 中非零元 $\alpha$ 的相伴类。在 Minkowski 空间 $K_\R$ 中，取单位群作用的一个基本区域（一个锥），问题化为数格 $j(\mathfrak b)$ 在“锥 $\cap\{|N|\le tN(\mathfrak b)\}$”中的点数，主项是体积除以余体积。体积计算中，$2^{r_1}(2\pi)^{r_2}$ 来自坐标的符号与辐角，$R_K$ 来自对数空间中单位格的基本区域，$w_K$ 来自单位根，$\sqrt{|d_K|}$ 来自格的余体积。最后，系数的部分和 $\sim h_K\kappa t$ 的 Dirichlet 级数在 $s=1$ 的留数就是 $h_K\kappa$。

## 二次域的类数公式

由 $\zeta_K=\zeta\cdot L(s,\chi_d)$，留数等于 $L(1,\chi_d)$。

- **虚二次域**（$r_1=0,r_2=1,R=1$）：
$$h=\frac{w\sqrt{|d|}}{2\pi}L(1,\chi_d),\qquad w=\begin{cases}4,&d=-4\\6,&d=-3\\2,&\text{其他}\end{cases}$$
- **实二次域**（$r_1=2,r_2=0,w=2,R=\log\varepsilon$，$\varepsilon>1$ 为基本单位）：
$$h=\frac{\sqrt d}{2\log\varepsilon}L(1,\chi_d).$$

把 $L(1,\chi_d)$ 用 Gauss 和算成有限和，得到 Dirichlet 的**有限类数公式**。对 $d<0$：
$$h=-\frac{w}{2|d|}\sum_{a=1}^{|d|-1}\chi_d(a)\,a.$$
对 $d>0$：$h\log\varepsilon=-\dfrac12\displaystyle\sum_{a=1}^{d-1}\chi_d(a)\log\sin\frac{\pi a}{d}$。

**推论** 对每个实本原特征 $\chi$，$L(1,\chi)>0$，因为右边的 $h\ge1$ 而其余因子为正。这正是 Dirichlet 当年证明 $L(1,\chi)\ne0$ 的办法。

类数公式也是研究类数增长的出发点。例如，类数为 $1$ 的虚二次域恰有 $9$ 个：$d=-3,-4,-7,-8,-11,-19,-43,-67,-163$（Heegner、Baker、Stark）。

# 例题

## 例 1：$\Q(i)$ 的 $\zeta$ 函数

对 $K=\Q(i)$：写出 $\zeta_K$ 的分解，求范数为 $25$ 的理想个数，并用类数公式验证 $h=1$。

### 解

**分解。** $d=-4$，$\chi_{-4}$ 是模 $4$ 的非主特征，$\zeta_K(s)=\zeta(s)L(s,\chi_{-4})$。逐个素数验证：$p\equiv1\pmod4$ 分裂，因子 $(1-p^{-s})^{-2}$；$p\equiv3\pmod4$ 惯性，因子 $(1-p^{-2s})^{-1}$；$p=2$ 分歧，因子 $(1-2^{-s})^{-1}$。

**数理想。** $a_{25}=\chi_{-4}(1)+\chi_{-4}(5)+\chi_{-4}(25)=3$。确实，范数 $25$ 的理想是 $(2+i)^2,\ (2-i)^2,\ (5)=(2+i)(2-i)$。$\Z[i]$ 是主理想整环且有 $4$ 个单位，所以这也说明 $a^2+b^2=25$ 有 $4\times3=12$ 组整数解。

**类数。** 留数为 $L(1,\chi_{-4})=\frac\pi4$。类数公式右边是 $\dfrac{2\pi\cdot h\cdot1}{w\sqrt{|d|}}=\dfrac{2\pi h}{4\cdot2}=\dfrac{\pi h}{4}$。比较得 $h=1$。

## 例 2：用有限公式算 $\Q(\sqrt{-5})$ 的类数

$K=\Q(\sqrt{-5})$，$d=-20$。已知 $\chi_{-20}(a)=1$ 当 $a\equiv1,3,7,9\pmod{20}$，$\chi_{-20}(a)=-1$ 当 $a\equiv11,13,17,19\pmod{20}$，其余为 $0$。求 $h$。

### 解

$w=2$，
$$\sum_{a=1}^{19}\chi_{-20}(a)\,a=(1+3+7+9)-(11+13+17+19)=20-60=-40.$$
代入有限公式：
$$h=-\frac{2}{2\cdot20}\cdot(-40)=2.$$
与用 Minkowski 界手算的结果一致。这里特征的取值正是分解律：$p\equiv1,3,7,9\pmod{20}$ 的素数在 $\Q(\sqrt{-5})$ 中分裂。

## 例 3：实二次域 $\Q(\sqrt2)$

已知 $L(1,\chi_8)=\dfrac{\log(1+\sqrt2)}{\sqrt2}$。求 $\Q(\sqrt2)$ 的类数。

### 解

$d=8$，基本单位 $\varepsilon=1+\sqrt2$。
$$h=\frac{\sqrt d}{2\log\varepsilon}L(1,\chi_8)=\frac{2\sqrt2}{2\log(1+\sqrt2)}\cdot\frac{\log(1+\sqrt2)}{\sqrt2}=1.$$
注意类数公式给出的只是乘积 $h\log\varepsilon=\frac{\sqrt d}{2}L(1,\chi_d)$。实二次域中要分离出 $h$，必须先知道基本单位；这个纠缠是实二次域类数问题比虚二次域难的原因（Gauss 猜想有无穷多个类数为 $1$ 的实二次域，至今未解决）。

# 易错点

- 以为 Euler 因子记录分歧指数。因子只依赖剩余次数 $f$：分歧素数 $(p)=\mathfrak p^2$ 的因子是 $(1-p^{-s})^{-1}$，不是平方。
- 把 $\zeta_K=\zeta\cdot L(s,\chi)$ 中的 $\chi$ 取成模 $d$ 的任意特征。必须是与分解律对应的那个实本原特征（Kronecker 符号），它的模是 $|d_K|$，例如 $\Q(\sqrt{-5})$ 对应模 $20$ 而不是模 $5$。
- 虚二次域公式中漏掉 $w$。$d=-3,-4$ 时 $w=6,4$，否则算出的“类数”不是整数。
- 认为类数公式能直接算出实二次域的类数。它给的是 $h\cdot R$，调整子（基本单位的对数）需要另行计算。
- 把 $a_m$（范数为 $m$ 的理想数）与“范数为 $m$ 的元素个数”混淆。对虚二次域，类数为 $1$ 时元素个数恰是 $a_m$ 的 $w$ 倍；类数大于 $1$ 时非主理想不对应任何元素，这个关系不再成立。单位群无限时（如实二次域），范数的绝对值为 $m$ 的元素要么没有，要么有无穷多个。

# 题库

## [choice] 难度2
设 $K$ 是二次域，素数 $p$ 在 $K$ 中惯性。则 $\zeta_K(s)$ 在 $p$ 处的 Euler 因子是

- (x) $\left(1-p^{-2s}\right)^{-1}$
- ( ) $\left(1-p^{-s}\right)^{-2}$
- ( ) $\left(1-p^{-s}\right)^{-1}$
- ( ) $\left(1+p^{-s}\right)^{-1}$

### 解析
惯性时 $p$ 上方只有一个素理想 $\mathfrak P=(p)$，$N(\mathfrak P)=p^2$，因子是 $(1-N(\mathfrak P)^{-s})^{-1}=(1-p^{-2s})^{-1}$。$(1-p^{-s})^{-2}$ 是分裂的情形，$(1-p^{-s})^{-1}$ 是分歧的情形；$(1+p^{-s})^{-1}$ 只是 $L(s,\chi_d)$ 那一半的因子。

## [fill] 难度2
$\Z[i]$ 中范数等于 $25$ 的理想共有 ____ 个。

= 3

### 解析
$a_{25}=\sum_{e\mid25}\chi_{-4}(e)=\chi_{-4}(1)+\chi_{-4}(5)+\chi_{-4}(25)=1+1+1=3$。具体是 $(2+i)^2$、$(2-i)^2$ 与 $(5)$。

## [tf] 难度2
对任意数域 $K$，$\zeta_K(s)$ 在 $s=1$ 处都有一个单极点。

= 对

### 解析
这是 Hecke 定理的一部分，留数由类数公式给出：$\frac{2^{r_1}(2\pi)^{r_2}h_KR_K}{w_K\sqrt{|d_K|}}$，是正数，所以确实是极点而且恰为一阶。直观上它反映“范数 $\le t$ 的理想个数与 $t$ 成正比”。

## [fill] 难度3
在 $\Z[\sqrt{-5}]$ 中，范数等于 $21$ 的理想共有 ____ 个。（$\chi_{-20}(a)=1$ 当 $a\equiv1,3,7,9\pmod{20}$。）

= 4

### 解析
$a_{21}=\chi(1)+\chi(3)+\chi(7)+\chi(21)=1+1+1+1=4$（$21\equiv1\pmod{20}$）。从理想看：$3$ 和 $7$ 都分裂，$(3)=\mathfrak p_3\mathfrak p_3'$，$(7)=\mathfrak q\mathfrak q'$，范数 $21$ 的理想是一个范数 $3$ 的素理想乘一个范数 $7$ 的素理想，共 $2\times2=4$ 个。

## [fill] 难度3
设 $K$ 是全实三次域（$r_1=3$，$r_2=0$）。$\zeta_K(s)$ 在 $s=0$ 处零点的阶是 ____

= 2

### 解析
$\zeta_K$ 在 $s=0$ 的零点阶等于单位群的秩 $r_1+r_2-1=3+0-1=2$。这来自函数方程：$s=1$ 处的单极点对应到 $s=0$，而 $\Gamma_\R(s)^{r_1}\Gamma_\C(s)^{r_2}$ 在 $s=0$ 有 $r_1+r_2$ 阶极点，需要 $\zeta_K$ 的 $r_1+r_2-1$ 阶零点来平衡。

## [choice] 难度3
$K=\Q(\sqrt{-15})$，$d=-15$，$w=2$。已知 $\chi_{-15}$ 在 $a=1,2,4,8$ 处取 $1$，在 $a=7,11,13,14$ 处取 $-1$，在其余 $1\le a\le14$ 处取 $0$。由 $h=-\dfrac{w}{2|d|}\sum_{a=1}^{14}\chi_{-15}(a)\,a$ 得 $h$ 等于

- ( ) $1$
- (x) $2$
- ( ) $3$
- ( ) $4$

### 解析
$\sum\chi(a)a=(1+2+4+8)-(7+11+13+14)=15-45=-30$，$h=-\frac{2}{30}\cdot(-30)=2$。事实上 $\operatorname{Cl}(\Q(\sqrt{-15}))\cong\Z/2$，由 $2$ 上方的素理想的类生成。

## [open] 难度4
设 $K$ 是判别式为 $d$ 的二次域，$\chi=\chi_d$ 满足：$p$ 在 $K$ 中分裂、惯性、分歧时分别有 $\chi(p)=1,-1,0$。证明 $\zeta_K(s)=\zeta(s)L(s,\chi)$（$\operatorname{Re}s>1$），并推出范数为 $m$ 的理想个数是 $a_m=\sum_{e\mid m}\chi(e)$。

### 解析
在 $\operatorname{Re}s>1$ 三个函数都有绝对收敛的 Euler 乘积，只需逐个素数比较因子。$\zeta(s)L(s,\chi)$ 在 $p$ 处的因子是 $(1-p^{-s})^{-1}(1-\chi(p)p^{-s})^{-1}$。

- **分裂**：$(p)=\mathfrak p\mathfrak p'$，$N(\mathfrak p)=N(\mathfrak p')=p$，$\zeta_K$ 的因子是 $(1-p^{-s})^{-2}$；另一边 $\chi(p)=1$，也是 $(1-p^{-s})^{-2}$。
- **惯性**：$(p)$ 是素理想，范数 $p^2$，因子 $(1-p^{-2s})^{-1}$；另一边 $\chi(p)=-1$，$(1-p^{-s})^{-1}(1+p^{-s})^{-1}=(1-p^{-2s})^{-1}$。
- **分歧**：$(p)=\mathfrak p^2$，$N(\mathfrak p)=p$，因子 $(1-p^{-s})^{-1}$；另一边 $\chi(p)=0$，第二个因子为 $1$。

三种情形都相等，所以 $\zeta_K(s)=\zeta(s)L(s,\chi)$。

两个 Dirichlet 级数的乘积对应系数的 Dirichlet 卷积：$\zeta(s)=\sum1\cdot m^{-s}$，$L(s,\chi)=\sum\chi(m)m^{-s}$，所以
$$\sum_m\frac{a_m}{m^s}=\zeta_K(s)=\sum_m\frac{(1*\chi)(m)}{m^s},\qquad(1*\chi)(m)=\sum_{e\mid m}\chi(e).$$
由 Dirichlet 级数系数的唯一性，$a_m=\sum_{e\mid m}\chi(e)$。

## [open] 难度4
不用类数公式，直接证明 $\lim_{s\to1^+}(s-1)\zeta_{\Q(i)}(s)=\dfrac\pi4$。（提示：数圆内的格点。）

### 解析
**第一步：理想与格点。** $\Z[i]$ 是主理想整环，单位有 $4$ 个。每个非零理想恰有 $4$ 个生成元，$N((a+bi))=a^2+b^2$。所以
$$A(t):=\#\{\mathfrak a:N(\mathfrak a)\le t\}=\frac14\#\{(a,b)\in\Z^2\setminus\{0\}:a^2+b^2\le t\}.$$

**第二步：数格点。** 以每个格点为中心放一个单位正方形。半径 $\sqrt t$ 的圆盘内的格点对应的正方形的并，包含半径 $\sqrt t-\frac{\sqrt2}{2}$ 的圆盘，含于半径 $\sqrt t+\frac{\sqrt2}{2}$ 的圆盘。比较面积，格点数为 $\pi t+O(\sqrt t)$。故
$$A(t)=\frac\pi4t+E(t),\qquad E(t)=O(\sqrt t).$$

**第三步：分部求和。** 对 $s>1$，$\zeta_K(s)=\sum_ma_mm^{-s}=s\int_1^\infty A(t)t^{-s-1}\dd t$（因为 $A(t)=O(t)$，边界项消失）。代入第二步：
$$\zeta_K(s)=\frac\pi4\cdot s\int_1^\infty t^{-s}\dd t+s\int_1^\infty E(t)t^{-s-1}\dd t=\frac\pi4\cdot\frac{s}{s-1}+s\int_1^\infty E(t)t^{-s-1}\dd t.$$
由 $E(t)=O(\sqrt t)$，后一个积分对 $s>\frac12$ 收敛，在 $s\to1^+$ 时有界。所以
$$(s-1)\zeta_K(s)\to\frac\pi4.$$

这就是解析类数公式在 $\Q(i)$ 上的证明：$\frac\pi4=\frac{2\pi\cdot h\cdot1}{4\cdot\sqrt4}$，其中 $h=1$。一般情形的证明结构完全相同，圆盘换成 Minkowski 空间里的区域，$\frac14$ 换成 $\frac1w$ 并加入单位的基本区域。
