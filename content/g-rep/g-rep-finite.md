---
id: g-rep-finite
summary: 有限群的复表示都是不可约表示的直和，并由特征标（迹函数）完全决定；特征标表满足正交关系。
---

# 直觉

群是抽象的对称性；矩阵是具体的、能算的。表示论的出发点是让群“动起来”：给每个群元素 $g$ 指定一个可逆矩阵 $\rho(g)$，使群的乘法变成矩阵乘法。比如 $S_3$ 是正三角形的对称群，每个置换对应平面上的一个旋转或反射，这就是 $S_3$ 的一个二维表示。一旦变成矩阵，线性代数的全部武器（特征值、迹、不变子空间）都可以用来研究群。

同一个群有无穷多种表示，但它们都由少数几个“原子”拼成：**不可约表示**。有限群的复表示论有三个近乎奇迹的事实。第一，每个表示都能分解成不可约表示的直和（Maschke 定理），不存在“粘在一起拆不开”的情形。第二，不可约表示只有有限个，个数恰好等于共轭类的个数。第三，一个表示本来是 $|G|$ 个矩阵，却被一个数值函数 $\chi(g)=\operatorname{tr}\rho(g)$ 完全决定；不可约表示的特征标彼此正交，就像 $\sin nx$、$\cos nx$ 在傅里叶分析中那样。

于是整个表示论被压缩进一张方形的数表（特征标表）。要分解任何表示，只需算几个内积。这是非交换群上的傅里叶分析。

# 讲解

## 表示与基本构造

设 $G$ 是有限群。$G$ 的一个（复）**表示**是同态 $\rho:G\to\mathrm{GL}(V)$，$V$ 是有限维复向量空间；$\dim V$ 称为表示的**次数**。等价地，$V$ 是群代数 $\C[G]$ 上的模。常把 $\rho(g)v$ 写成 $gv$。

- **态射**：线性映射 $\varphi:V\to W$ 满足 $\varphi(gv)=g\varphi(v)$。全体记作 $\operatorname{Hom}_G(V,W)$。
- **子表示**：$G$-不变子空间。除 $0$ 和自身外没有子表示的非零表示称为**不可约**的。
- **例子**：平凡表示；$S_n$ 的符号表示 $\operatorname{sgn}$；$G$ 作用在有限集 $X$ 上给出**置换表示** $\C^X$；$X=G$（左乘）时是**正则表示** $\C[G]$；$S_n$ 在 $\{x\in\C^n:\sum x_i=0\}$ 上的 $n-1$ 维**标准表示**。
- **构造**：直和 $V\oplus W$；张量积 $V\otimes W$（$g(v\otimes w)=gv\otimes gw$）；对偶 $V^*$；$\operatorname{Hom}(V,W)\cong V^*\otimes W$；对称方 $\operatorname{Sym}^2V$ 与外方 $\Lambda^2V$。

## Maschke 定理

**定理** 设 $W\subseteq V$ 是子表示。则存在子表示 $W'$ 使 $V=W\oplus W'$。因此每个表示都是不可约表示的直和（**完全可约**）。

*证明*：任取到 $W$ 上的线性投影 $\pi_0:V\to W$，对群取平均
$$\pi=\frac{1}{|G|}\sum_{g\in G}g\,\pi_0\,g^{-1}.$$
$\pi$ 的像含于 $W$，在 $W$ 上是恒等，并且与每个 $h\in G$ 交换。所以 $\pi$ 是 $G$-等变的投影，$W'=\ker\pi$ 是不变的补空间。

同样的“取平均”可以造出 $G$-不变的 Hermite 内积，所以每个表示都可取为酉表示。证明中除以了 $|G|$：在特征整除 $|G|$ 的域上定理不成立。

## Schur 引理

**定理** 设 $V,W$ 是不可约表示，$\varphi\in\operatorname{Hom}_G(V,W)$。

1. $\varphi=0$ 或 $\varphi$ 是同构；
2. 若 $V=W$，则 $\varphi=\lambda\cdot\mathrm{id}$（$\lambda\in\C$）。

*证明*：$\ker\varphi$ 与 $\operatorname{im}\varphi$ 都是子表示，由不可约性得 1。对 2，取 $\varphi$ 的一个特征值 $\lambda$（$\C$ 代数闭），$\varphi-\lambda$ 仍是态射且核非零，由 1 它是零映射。

推论：$\dim\operatorname{Hom}_G(V_i,V_j)=\delta_{ij}$（对互不同构的不可约表示 $V_i$）；群的中心在不可约表示上按数量矩阵作用；交换群的不可约表示都是一维的。

## 特征标

表示 $V$ 的**特征标**是函数 $\chi_V(g)=\operatorname{tr}\rho(g)$。基本性质：

- $\chi_V(1)=\dim V$；$\chi_V(hgh^{-1})=\chi_V(g)$，即 $\chi_V$ 是**类函数**；
- $\rho(g)$ 是有限阶的，可对角化，特征值是单位根。所以 $\chi_V(g^{-1})=\overline{\chi_V(g)}$，$|\chi_V(g)|\le\chi_V(1)$；
- $\chi_{V\oplus W}=\chi_V+\chi_W$，$\chi_{V\otimes W}=\chi_V\chi_W$，$\chi_{V^*}=\overline{\chi_V}$；
- $\chi_{\operatorname{Sym}^2V}(g)=\frac12\left(\chi_V(g)^2+\chi_V(g^2)\right)$，$\chi_{\Lambda^2V}(g)=\frac12\left(\chi_V(g)^2-\chi_V(g^2)\right)$；
- 置换表示的特征标是不动点个数：$\chi_{\C^X}(g)=|X^g|$。

在类函数空间上定义内积
$$\langle\varphi,\psi\rangle=\frac{1}{|G|}\sum_{g\in G}\varphi(g)\overline{\psi(g)}.$$

**定理（第一正交关系）** 设 $\chi_1,\dots,\chi_r$ 是全部互不同构的不可约表示的特征标。则 $\langle\chi_i,\chi_j\rangle=\delta_{ij}$。

*证明思路*：对任意表示 $U$，算子 $\frac1{|G|}\sum_gg$ 是到不变子空间 $U^G$ 的投影，其迹等于 $\dim U^G$。取 $U=\operatorname{Hom}(V,W)=V^*\otimes W$，$U^G=\operatorname{Hom}_G(V,W)$，得到 $\langle\chi_W,\chi_V\rangle=\dim\operatorname{Hom}_G(V,W)$，再用 Schur 引理。

正交关系的推论构成了整个理论：

1. **重数公式**：若 $V\cong\bigoplus V_i^{\oplus m_i}$，则 $m_i=\langle\chi_V,\chi_i\rangle$。所以特征标相同的表示同构。
2. **不可约判别**：$\langle\chi_V,\chi_V\rangle=\sum m_i^2$；$V$ 不可约当且仅当 $\langle\chi_V,\chi_V\rangle=1$。
3. **正则表示**：$\chi_{\mathrm{reg}}(1)=|G|$，其余为 $0$，所以 $m_i=\dim V_i=d_i$，即 $\C[G]\cong\bigoplus V_i^{\oplus d_i}$，于是
$$\sum_{i=1}^rd_i^2=|G|.$$
4. **个数定理**：不可约特征标构成类函数空间的标准正交基。特别地，不可约表示的个数等于共轭类的个数。
5. **第二正交关系**（列正交）：$\displaystyle\sum_{i=1}^r\chi_i(g)\overline{\chi_i(h)}=\begin{cases}|C_G(g)|,&g\text{ 与 }h\text{ 共轭},\\0,&\text{否则},\end{cases}$ 其中 $C_G(g)$ 是中心化子。
6. 每个 $d_i$ 整除 $|G|$（证明需要代数整数）。

## 特征标表

把不可约特征标在各共轭类上的值排成方阵。$S_3$（括号内是共轭类的大小）：

| | $e$ (1) | $(12)$ (3) | $(123)$ (2) |
| --- | --- | --- | --- |
| 平凡 $\mathbf 1$ | $1$ | $1$ | $1$ |
| 符号 $\operatorname{sgn}$ | $1$ | $-1$ | $1$ |
| 标准 $V$ | $2$ | $0$ | $-1$ |

$S_4$：

| | $e$ (1) | $(12)$ (6) | $(12)(34)$ (3) | $(123)$ (8) | $(1234)$ (6) |
| --- | --- | --- | --- | --- | --- |
| $\mathbf 1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $\operatorname{sgn}$ | $1$ | $-1$ | $1$ | $1$ | $-1$ |
| $W$ | $2$ | $0$ | $2$ | $-1$ | $0$ |
| $V$（标准） | $3$ | $1$ | $-1$ | $0$ | $-1$ |
| $V'=V\otimes\operatorname{sgn}$ | $3$ | $-1$ | $-1$ | $0$ | $1$ |

# 例题

## 例 1：构造 $S_3$ 的特征标表

从头推出 $S_3$ 的全部不可约特征标。

### 解

**个数与维数。** $S_3$ 有 $3$ 个共轭类（恒等、$3$ 个对换、$2$ 个三轮换），所以有 $3$ 个不可约表示。平凡表示和符号表示是一维的；由 $1^2+1^2+d^2=6$ 得第三个的维数 $d=2$。

**第三个特征标。** $S_3$ 在 $\C^3$ 上的置换表示的特征标是不动点个数 $\pi=(3,1,0)$。它包含平凡表示（常向量张成的直线），补空间是标准表示 $V$，$\chi_V=\pi-\mathbf 1=(2,0,-1)$。

**验证不可约。** $\langle\chi_V,\chi_V\rangle=\frac16\left(1\cdot2^2+3\cdot0^2+2\cdot(-1)^2\right)=\frac{4+2}{6}=1$。

**验证正交。** $\langle\chi_V,\mathbf 1\rangle=\frac16(2+0-2)=0$，$\langle\chi_V,\operatorname{sgn}\rangle=\frac16(2-0-2)=0$。列正交也成立，例如第一列与第三列：$1\cdot1+1\cdot1+2\cdot(-1)=0$。

## 例 2：构造 $S_4$ 的特征标表

推出 $S_4$ 的特征标表。

### 解

**个数与维数。** $S_4$ 的共轭类对应 $4$ 的分拆，共 $5$ 个，大小为 $1,6,3,8,6$。有 $\mathbf 1$ 和 $\operatorname{sgn}$ 两个一维表示，其余三个的维数满足 $a^2+b^2+c^2=22$，只能是 $2,3,3$。

**标准表示。** 置换特征标 $\pi=(4,2,0,1,0)$，$\chi_V=\pi-\mathbf 1=(3,1,-1,0,-1)$。检验：$\langle\chi_V,\chi_V\rangle=\frac1{24}(9+6\cdot1+3\cdot1+0+6\cdot1)=1$，不可约。

**与符号表示相乘。** $\chi_{V'}=\chi_V\cdot\operatorname{sgn}=(3,-1,-1,0,1)$，同样不可约，且与 $\chi_V$ 不同。

**最后一个。** 用列正交：对 $g\ne e$，$\sum_id_i\chi_i(g)=0$（第一列与 $g$ 所在列正交）。所以
$$\chi_W(g)=-\tfrac12\big(1+\operatorname{sgn}(g)+3\chi_V(g)+3\chi_{V'}(g)\big).$$
代入四个非平凡类：$(12)$：$-\frac12(1-1+3-3)=0$；$(12)(34)$：$-\frac12(1+1-3-3)=2$；$(123)$：$-\frac12(1+1+0+0)=-1$；$(1234)$：$-\frac12(1-1-3+3)=0$。故 $\chi_W=(2,0,2,-1,0)$。

**解释。** $\chi_W$ 在 Klein 四元群 $V_4=\{e,(12)(34),(13)(24),(14)(23)\}$ 上等于 $2=\dim W$，说明 $V_4$ 平凡地作用。$W$ 其实是 $S_3$ 的标准表示经商映射 $S_4\to S_4/V_4\cong S_3$ 拉回得到的。

## 例 3：分解张量积

设 $V$ 是 $S_4$ 的标准表示。把 $V\otimes V$、$\operatorname{Sym}^2V$、$\Lambda^2V$ 分解为不可约表示。

### 解

**$V\otimes V$。** $\chi_V^2=(9,1,1,0,1)$。与各不可约特征标作内积（权重 $1,6,3,8,6$）：

- $\langle\chi_V^2,\mathbf 1\rangle=\frac1{24}(9+6+3+0+6)=1$；
- $\langle\chi_V^2,\operatorname{sgn}\rangle=\frac1{24}(9-6+3+0-6)=0$；
- $\langle\chi_V^2,\chi_W\rangle=\frac1{24}(18+0+6+0+0)=1$；
- $\langle\chi_V^2,\chi_V\rangle=\frac1{24}(27+6-3+0-6)=1$；
- $\langle\chi_V^2,\chi_{V'}\rangle=\frac1{24}(27-6-3+0+6)=1$。

所以 $V\otimes V\cong\mathbf 1\oplus W\oplus V\oplus V'$，维数 $1+2+3+3=9$。

**对称与反对称部分。** 需要 $\chi_V(g^2)$：$e,(12),(12)(34)$ 的平方是 $e$；$(123)^2$ 仍是三轮换；$(1234)^2=(13)(24)$。所以 $\chi_V(g^2)=(3,3,3,0,-1)$，
$$\chi_{\Lambda^2V}=\tfrac12\big((9,1,1,0,1)-(3,3,3,0,-1)\big)=(3,-1,-1,0,1)=\chi_{V'},$$
$$\chi_{\operatorname{Sym}^2V}=\tfrac12\big((9,1,1,0,1)+(3,3,3,0,-1)\big)=(6,2,2,0,0)=\mathbf 1+\chi_W+\chi_V.$$
即 $\Lambda^2V\cong V'$，$\operatorname{Sym}^2V\cong\mathbf 1\oplus W\oplus V$。

# 易错点

- 计算内积时忘记乘共轭类的大小。$\langle\varphi,\psi\rangle$ 是对**群元素**求和，按类计算时每个类要乘上它的元素个数。
- 以为特征标表决定群。二面体群 $D_4$ 与四元数群 $Q_8$ 不同构，却有完全相同的特征标表。
- 把“不可约”与“不可分解”在一般的域上等同。复数域上由 Maschke 定理两者一致；在特征 $p\mid|G|$ 的域上，存在不可分解但可约的表示。
- 认为特征标值总是整数或实数。$\Z/3$ 的非平凡特征标取值 $e^{\pm2\pi i/3}$。对称群的特征标恰好都是整数，这是特殊性质。
- 混淆张量积与直和的特征标：$\chi_{V\otimes W}=\chi_V\chi_W$（逐点相乘），$\chi_{V\oplus W}=\chi_V+\chi_W$。不可约表示的张量积一般不再不可约。

# 题库

## [choice] 难度2
设 $G$ 是 $8$ 阶非交换群。$G$ 的全部不可约复表示的维数是

- (x) $1,1,1,1,2$
- ( ) $1,1,1,1,1,1,1,1$
- ( ) $2,2$
- ( ) $1,1,2,2$

### 解析
维数的平方和必须是 $8$，且至少有一个一维表示（平凡表示）。全是 $1$ 意味着 $8$ 个不可约表示都是一维的，这等价于 $G$ 交换。$2,2$ 没有一维表示。$1,1,2,2$ 的平方和是 $10$。剩下 $1+1+1+1+4=8$。这对 $D_4$ 和 $Q_8$ 都成立，它们各有 $5$ 个共轭类。

## [fill] 难度2
$S_4$ 的三维标准表示 $V$ 在 $(12)(34)$ 上的特征标值是 ____

= -1

### 解析
$\chi_V(g)=(\text{不动点个数})-1$。$(12)(34)$ 在 $\{1,2,3,4\}$ 上没有不动点，所以 $\chi_V=0-1=-1$。

## [tf] 难度2
有限群 $G$ 的两个复表示同构，当且仅当它们的特征标相同。

= 对

### 解析
同构的表示显然迹相同。反过来，设 $V\cong\bigoplus V_i^{m_i}$，由正交关系 $m_i=\langle\chi_V,\chi_i\rangle$ 完全由 $\chi_V$ 决定，所以特征标相同则各不可约成分的重数相同，表示同构。这里用到了完全可约性（Maschke 定理）。

## [tf] 难度3
设 $p$ 是素数，$G=\Z/p$。在域 $\F_p$ 上，$G$ 的每个有限维表示仍然是不可约表示的直和。

= 错

### 解析
让生成元按 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 作用在 $\F_p^2$ 上（该矩阵的 $p$ 次幂是单位阵）。$e_1$ 张成不变直线，但它没有不变的补：若有，矩阵可对角化，而它是非平凡的幂幺矩阵。Maschke 定理的证明要除以 $|G|=p$，在特征 $p$ 下行不通。

## [multi] 难度3
设 $\chi$ 是有限群 $G$ 的复表示 $V$ 的特征标。下列说法正确的有

- (x) $\chi(1)=\dim V$
- (x) $\chi(g^{-1})=\overline{\chi(g)}$
- (x) $|\chi(g)|\le\chi(1)$
- ( ) $\chi(g)$ 总是整数

### 解析
$\rho(g)$ 可对角化，对角元是单位根 $\lambda_1,\dots,\lambda_d$。$\chi(g)=\sum\lambda_i$，$\chi(g^{-1})=\sum\lambda_i^{-1}=\sum\overline{\lambda_i}$，且 $|\sum\lambda_i|\le d$。但单位根之和不一定是整数：$\Z/3$ 的一维表示 $1\mapsto e^{2\pi i/3}$ 就是反例。（特征标值总是代数整数。）

## [choice] 难度4
$S_4$ 作用在 $\{1,2,3,4\}$ 的 $6$ 个二元子集上，得到的置换表示在共轭类 $e,(12),(12)(34),(123),(1234)$ 上的特征标值为 $6,2,2,0,0$。利用讲解中的 $S_4$ 特征标表，这个表示同构于

- (x) $\mathbf 1\oplus W\oplus V$
- ( ) $\mathbf 1\oplus W\oplus V'$
- ( ) $V\oplus V'$
- ( ) $\mathbf 1\oplus\operatorname{sgn}\oplus W\oplus W$

### 解析
记 $\pi=(6,2,2,0,0)$，类大小 $1,6,3,8,6$。$\langle\pi,\mathbf 1\rangle=\frac{6+12+6}{24}=1$；$\langle\pi,\operatorname{sgn}\rangle=\frac{6-12+6}{24}=0$；$\langle\pi,\chi_W\rangle=\frac{12+0+12}{24}=1$；$\langle\pi,\chi_V\rangle=\frac{18+12-6}{24}=1$；$\langle\pi,\chi_{V'}\rangle=\frac{18-12-6}{24}=0$。所以 $\pi=\mathbf 1+\chi_W+\chi_V$。直接相加也可核对：$(1+2+3,\,1+0+1,\,1+2-1,\,1-1+0,\,1+0-1)=(6,2,2,0,0)$。

## [open] 难度4
证明：有限群 $G$ 是交换群，当且仅当它的每个不可约复表示都是一维的。

### 解析
**必要性。** 设 $G$ 交换，$(\rho,V)$ 不可约。对任意 $g\in G$，$\rho(g)$ 与所有 $\rho(h)$ 交换，即 $\rho(g)\in\operatorname{Hom}_G(V,V)$。由 Schur 引理 $\rho(g)=\lambda_g\cdot\mathrm{id}$。于是 $V$ 的每个子空间都是 $G$-不变的；$V$ 不可约迫使 $V$ 没有非平凡子空间，即 $\dim V=1$。

**充分性。** 设不可约表示 $V_1,\dots,V_r$ 都是一维的。由 $\sum d_i^2=|G|$ 得 $r=|G|$。而 $r$ 等于共轭类的个数，所以 $G$ 有 $|G|$ 个共轭类，每个共轭类只含一个元素，即对任意 $g,h$ 有 $hgh^{-1}=g$，$G$ 交换。

（另一种证法：正则表示是忠实的，且由 Maschke 定理是一维表示的直和，所以 $G$ 同构于对角矩阵群的子群，交换。）

## [open] 难度5
设有限群 $G$ 作用在有限集 $X$ 上（$|X|\ge2$），$\pi$ 是置换表示 $\C^X$ 的特征标。证明：（1）$\langle\pi,\mathbf 1\rangle$ 等于 $G$ 在 $X$ 上的轨道数；（2）$\langle\pi,\pi\rangle$ 等于 $G$ 在 $X\times X$ 上（对角作用）的轨道数；（3）若作用是 $2$-传递的，则 $\pi-\mathbf 1$ 是不可约特征标。由此说明 $S_n$ 的标准表示不可约。

### 解析
**（1）** $\pi(g)=|X^g|$，所以 $\langle\pi,\mathbf 1\rangle=\frac1{|G|}\sum_g|X^g|$。由 Burnside 引理，这正是轨道数。（或者：$\langle\pi,\mathbf 1\rangle=\dim(\C^X)^G$，不变向量恰是在每个轨道上取常值的函数。）

**（2）** $\pi$ 取实数值，$\langle\pi,\pi\rangle=\frac1{|G|}\sum_g|X^g|^2$。而 $(x,y)\in X\times X$ 被 $g$ 固定当且仅当 $x,y$ 都被固定，所以 $|X^g|^2=|(X\times X)^g|$。对 $G$ 在 $X\times X$ 上的作用用（1），得 $\langle\pi,\pi\rangle$ 等于 $X\times X$ 上的轨道数。

**（3）** $2$-传递意味着 $G$ 在有序对 $\{(x,y):x\ne y\}$ 上传递；对角线 $\{(x,x)\}$ 是另一个轨道（$G$ 在 $X$ 上传递）。所以 $X\times X$ 恰有 $2$ 个轨道，$\langle\pi,\pi\rangle=2$，同时 $\langle\pi,\mathbf 1\rangle=1$。

$\C^X$ 含有平凡子表示（常值函数），由 Maschke 定理有补表示，其特征标为 $\chi=\pi-\mathbf 1$。计算
$$\langle\chi,\chi\rangle=\langle\pi,\pi\rangle-2\langle\pi,\mathbf 1\rangle+\langle\mathbf 1,\mathbf 1\rangle=2-2+1=1,$$
所以 $\chi$ 不可约。

**应用。** $S_n$（$n\ge2$）在 $\{1,\dots,n\}$ 上 $2$-传递：任意两个不同的数可以被一个置换送到任意两个不同的数。$\pi-\mathbf 1$ 正是标准表示 $\{x:\sum x_i=0\}$ 的特征标，所以它是 $n-1$ 维不可约表示。
