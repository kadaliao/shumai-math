---
id: g-nt-fields
summary: 数域 $K$ 里的代数整数构成环 $\mathcal{O}_K$；用迹、范数、判别式与整基把它算出来。
---

# 直觉

Fermat 断言 $y^2+2=x^3$ 的正整数解只有 $(x,y)=(3,5)$。Euler 的办法是把左边在更大的数系里分解：$y^2+2=(y+\sqrt{-2})(y-\sqrt{-2})$，然后像在 $\Z$ 里一样讨论“互素的两个数乘积是立方，则各自是立方”。这类论证要成立，先得回答一个问题：在数域 $\Q(\sqrt{-2})$ 里，谁来扮演“整数”的角色？

最天真的答案是 $\Z[\sqrt d]$，但它有时候太小了。在 $\Z[\sqrt{-3}]$ 里 $4=2\cdot 2=(1+\sqrt{-3})(1-\sqrt{-3})$ 是两种本质不同的分解；可一旦把 $\omega=\frac{-1+\sqrt{-3}}{2}$ 也算作“整数”，得到的 $\Z[\omega]$ 就是欧氏环，唯一分解恢复了。$\omega$ 凭什么算整数？因为它满足 $x^2+x+1=0$，一个首一的整系数方程。回忆有理根定理：首一整系数多项式的有理根必为整数。所以“首一整系数多项式的根”正是 $\Z$ 在 $\Q$ 中的内在刻画，把它搬到任意数域，就得到代数整数环 $\mathcal{O}_K$。

本节的任务是把 $\mathcal{O}_K$ 具体算出来。工具是三个从线性代数来的不变量：迹、范数、判别式。判别式像一把尺子，量出一个候选的子环 $\Z[\alpha]$ 离真正的 $\mathcal{O}_K$ 还差多少。

# 讲解

## 代数整数与 $\mathcal{O}_K$

**数域**是 $\Q$ 的有限扩张 $K$，$n=[K:\Q]$ 称为次数。$\alpha\in K$ 称为**代数整数**，如果它是某个首一多项式 $f\in\Z[x]$ 的根。下列条件等价：

1. $\alpha$ 是代数整数；
2. $\alpha$ 在 $\Q$ 上的极小多项式的系数都在 $\Z$ 中（由 Gauss 引理）；
3. $\Z[\alpha]$ 是有限生成 $\Z$-模；
4. 存在非零的有限生成 $\Z$-子模 $M\subset K$ 使 $\alpha M\subseteq M$。

由 4 立刻得到：若 $\alpha,\beta$ 是代数整数，则 $M=\Z[\alpha,\beta]$ 有限生成且被 $\alpha\pm\beta$、$\alpha\beta$ 保持，所以和、差、积仍是代数整数。于是 $K$ 中全体代数整数构成环
$$\mathcal{O}_K=\{\alpha\in K:\alpha\text{ 是代数整数}\},$$
即 $\Z$ 在 $K$ 中的整闭包。它满足 $\mathcal{O}_K\cap\Q=\Z$；并且对任意 $\alpha\in K$ 存在非零整数 $m$ 使 $m\alpha\in\mathcal{O}_K$，所以 $K$ 是 $\mathcal{O}_K$ 的分式域。

## 嵌入、迹与范数

$K$ 恰有 $n$ 个到 $\C$ 的域嵌入 $\sigma_1,\dots,\sigma_n$，其中 $r_1$ 个像落在 $\R$ 中（实嵌入），其余成共轭对，共 $2r_2$ 个，$n=r_1+2r_2$。定义
$$\operatorname{Tr}_{K/\Q}(\alpha)=\sum_{i=1}^n\sigma_i(\alpha),\qquad N_{K/\Q}(\alpha)=\prod_{i=1}^n\sigma_i(\alpha).$$
它们也分别是 $\Q$-线性映射 $x\mapsto\alpha x$ 的迹与行列式；这个线性映射的特征多项式是 $\prod_i(x-\sigma_i(\alpha))$，等于 $\alpha$ 的极小多项式的 $n/\deg\alpha$ 次幂。因此：

- 迹是加性的，范数是乘性的；
- 若 $\alpha\in\mathcal{O}_K$，则 $\operatorname{Tr}(\alpha),N(\alpha)\in\Z$；
- $\alpha\in\mathcal{O}_K$ 是单位当且仅当 $N(\alpha)=\pm1$（若 $N(\alpha)=\pm1$，则 $\alpha^{-1}=\pm\prod_{\sigma_i\ne\mathrm{id}}\sigma_i(\alpha)$ 是代数整数且在 $K$ 中）。

## 判别式与整基

对 $\alpha_1,\dots,\alpha_n\in K$，定义
$$\operatorname{disc}(\alpha_1,\dots,\alpha_n)=\det\big(\sigma_i(\alpha_j)\big)^2=\det\big(\operatorname{Tr}(\alpha_i\alpha_j)\big).$$
它非零当且仅当 $\alpha_1,\dots,\alpha_n$ 是 $K$ 的 $\Q$-基（迹型 $(x,y)\mapsto\operatorname{Tr}(xy)$ 非退化）。

**定理（整基存在）** $\mathcal{O}_K$ 是秩为 $n$ 的自由 $\Z$-模。它的一组 $\Z$-基称为**整基**。

*证明梗概*：取 $K$ 的一组全由代数整数组成的 $\Q$-基 $\omega_1,\dots,\omega_n$，设 $\omega_1^*,\dots,\omega_n^*$ 是它关于迹型的对偶基。对 $\alpha\in\mathcal{O}_K$，写 $\alpha=\sum c_i\omega_i^*$，则 $c_i=\operatorname{Tr}(\alpha\omega_i)\in\Z$。于是
$$\bigoplus\Z\omega_i\subseteq\mathcal{O}_K\subseteq\bigoplus\Z\omega_i^*,$$
$\mathcal{O}_K$ 夹在两个秩 $n$ 的自由阿贝尔群之间，所以自己也是秩 $n$ 的自由阿贝尔群。

两组整基相差一个 $\mathrm{GL}_n(\Z)$ 中的矩阵，行列式为 $\pm1$，平方后不影响判别式。所以整基的判别式是 $K$ 的不变量，记作 $d_K$，称为**域判别式**。几条常用事实：

- **指数公式**：若 $M\subseteq\mathcal{O}_K$ 是秩 $n$ 的子模，则 $\operatorname{disc}(M)=[\mathcal{O}_K:M]^2\,d_K$。特别地，$\operatorname{disc}(M)$ 无平方因子时必有 $M=\mathcal{O}_K$。
- 若 $K=\Q(\alpha)$，$\alpha\in\mathcal{O}_K$ 的极小多项式为 $f$，则 $\operatorname{disc}(1,\alpha,\dots,\alpha^{n-1})=\operatorname{disc}(f)=(-1)^{n(n-1)/2}N_{K/\Q}(f'(\alpha))$。例如 $x^3+ax+b$ 的判别式是 $-4a^3-27b^2$。
- **Eisenstein 判别**：若 $f$ 关于素数 $p$ 是 Eisenstein 多项式，则 $p\nmid[\mathcal{O}_K:\Z[\alpha]]$。
- **Stickelberger 定理**：$d_K\equiv 0$ 或 $1\pmod 4$。此外 $d_K$ 的符号是 $(-1)^{r_2}$。

## 二次域

设 $d\ne 1$ 是无平方因子整数，$K=\Q(\sqrt d)$。则

$$\mathcal{O}_K=\begin{cases}\Z[\sqrt d], & d\equiv 2,3\pmod 4,\\ \Z\left[\dfrac{1+\sqrt d}{2}\right], & d\equiv 1\pmod 4,\end{cases}\qquad d_K=\begin{cases}4d,\\ d.\end{cases}$$

对 $\alpha=a+b\sqrt d$（$a,b\in\Q$）有 $\operatorname{Tr}(\alpha)=2a$，$N(\alpha)=a^2-db^2$；$\alpha$ 是代数整数当且仅当这两个数都是整数，对它们模 $4$ 讨论就得到上面的结论（完整证明见题库）。

## 分圆域

设 $\zeta_n=e^{2\pi i/n}$，$K=\Q(\zeta_n)$。则 $[K:\Q]=\varphi(n)$，$\operatorname{Gal}(K/\Q)\cong(\Z/n\Z)^\times$，并且
$$\mathcal{O}_K=\Z[\zeta_n].$$
当 $n=p$ 是奇素数时，$d_K=(-1)^{(p-1)/2}p^{\,p-2}$。关键在于 $\zeta_p-1$ 的极小多项式 $\Phi_p(x+1)$ 是关于 $p$ 的 Eisenstein 多项式，且 $N(1-\zeta_p)=\Phi_p(1)=p$，而 $\operatorname{disc}(\Phi_p)$ 的绝对值是 $p$ 的幂，所以指数 $[\mathcal{O}_K:\Z[\zeta_p]]$ 只能是 $1$。

| $K$ | $\mathcal{O}_K$ | $d_K$ | $(r_1,r_2)$ |
| --- | --- | --- | --- |
| $\Q(i)$ | $\Z[i]$ | $-4$ | $(0,1)$ |
| $\Q(\sqrt{-3})$ | $\Z\left[\frac{1+\sqrt{-3}}{2}\right]$ | $-3$ | $(0,1)$ |
| $\Q(\sqrt{2})$ | $\Z[\sqrt2]$ | $8$ | $(2,0)$ |
| $\Q(\sqrt{5})$ | $\Z\left[\frac{1+\sqrt5}{2}\right]$ | $5$ | $(2,0)$ |
| $\Q(\sqrt{-5})$ | $\Z[\sqrt{-5}]$ | $-20$ | $(0,1)$ |
| $\Q(\sqrt[3]{2})$ | $\Z[\sqrt[3]{2}]$ | $-108$ | $(1,1)$ |
| $\Q(\zeta_5)$ | $\Z[\zeta_5]$ | $125$ | $(0,2)$ |

# 例题

## 例 1：$\Q(\sqrt5)$ 的两组基

设 $K=\Q(\sqrt5)$，$\varphi=\frac{1+\sqrt5}{2}$。分别计算 $\operatorname{disc}(1,\sqrt5)$ 与 $\operatorname{disc}(1,\varphi)$，并求指数 $[\mathcal{O}_K:\Z[\sqrt5]]$。

### 解

用迹矩阵计算。对基 $\{1,\sqrt5\}$：$\operatorname{Tr}(1)=2$，$\operatorname{Tr}(\sqrt5)=0$，$\operatorname{Tr}(5)=10$，所以
$$\operatorname{disc}(1,\sqrt5)=\det\begin{pmatrix}2&0\\0&10\end{pmatrix}=20.$$

对基 $\{1,\varphi\}$：$\varphi$ 满足 $\varphi^2=\varphi+1$（所以它是代数整数），$\operatorname{Tr}(\varphi)=1$，$\operatorname{Tr}(\varphi^2)=\operatorname{Tr}(\varphi)+\operatorname{Tr}(1)=3$，所以
$$\operatorname{disc}(1,\varphi)=\det\begin{pmatrix}2&1\\1&3\end{pmatrix}=5.$$

$5$ 无平方因子，由指数公式 $\Z[\varphi]=\mathcal{O}_K$，$d_K=5$。再用一次指数公式：$20=[\mathcal{O}_K:\Z[\sqrt5]]^2\cdot5$，所以指数为 $2$。这与直接观察一致：$\mathcal{O}_K/\Z[\sqrt5]$ 由 $\varphi$ 的类生成，而 $2\varphi=1+\sqrt5\in\Z[\sqrt5]$。

## 例 2：$\Q(\sqrt[3]{2})$ 的整数环

设 $\alpha=\sqrt[3]{2}$，$K=\Q(\alpha)$。证明 $\mathcal{O}_K=\Z[\alpha]$，并求 $d_K$。

### 解

**第一步，算 $\Z[\alpha]$ 的判别式。** $f=x^3-2$，由公式 $\operatorname{disc}(x^3+ax+b)=-4a^3-27b^2$ 得 $\operatorname{disc}(f)=-27\cdot4=-108=-2^2\cdot3^3$。由指数公式，$m=[\mathcal{O}_K:\Z[\alpha]]$ 满足 $m^2\mid108$，所以 $m$ 的素因子只可能是 $2$ 和 $3$。

**第二步，排除 $2$。** $x^3-2$ 关于 $p=2$ 是 Eisenstein 多项式，所以 $2\nmid m$。

**第三步，排除 $3$。** 换一个生成元：$\beta=\alpha+1$ 的极小多项式是
$$(x-1)^3-2=x^3-3x^2+3x-3,$$
关于 $p=3$ 是 Eisenstein 多项式，所以 $3\nmid[\mathcal{O}_K:\Z[\beta]]$。而 $\Z[\beta]=\Z[\alpha]$，故 $3\nmid m$。

综上 $m=1$，即 $\mathcal{O}_K=\Z[\alpha]$，整基为 $\{1,\alpha,\alpha^2\}$，$d_K=-108$。符号为负与 $r_2=1$ 吻合：$x^3-2$ 有一个实根和一对共轭复根。

## 例 3：用范数判断单位与不可约元

在 $\Z[\sqrt{-5}]$ 中，求全部单位，并说明 $2$ 是不可约元。

### 解

$N(a+b\sqrt{-5})=a^2+5b^2$。单位满足 $a^2+5b^2=1$，只有 $a=\pm1,b=0$，所以单位群是 $\{\pm1\}$。

若 $2=\beta\gamma$ 且两者都不是单位，取范数得 $4=N(\beta)N(\gamma)$，于是 $N(\beta)=N(\gamma)=2$。但 $a^2+5b^2=2$ 没有整数解，矛盾。所以 $2$ 不可约。同理 $3$、$1\pm\sqrt{-5}$（范数为 $9$、$6$）都不可约，这就是 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 给出两种不同分解的原因。

# 易错点

- 以为 $\Q(\sqrt d)$ 的整数环总是 $\Z[\sqrt d]$。当 $d\equiv1\pmod4$ 时 $\frac{1+\sqrt d}{2}$ 也是代数整数，$\Z[\sqrt d]$ 只是指数为 $2$ 的子环，而且不是整闭的。
- 把“系数是整数的多项式的根”当作代数整数的定义。必须是**首一**多项式：$\frac12$ 是 $2x-1$ 的根，但不是代数整数。
- 认为 $\mathcal{O}_K$ 总能写成 $\Z[\alpha]$。这对二次域和分圆域成立，但一般不成立（Dedekind 的例子：$x^3-x^2-2x-8$ 的根生成的三次域）。整基总存在，幂基不一定存在。
- 混淆多项式判别式与域判别式。$\operatorname{disc}(f)=[\mathcal{O}_K:\Z[\alpha]]^2d_K$，两者只相差一个平方因子；只有指数为 $1$ 时才相等。
- 用范数判断“是不是代数整数”：范数和迹为整数只在二次域里才足以保证整性，高次域里需要整个特征多项式的系数都是整数。

# 题库

## [tf] 难度1
$\dfrac{1+\sqrt3}{2}$ 是代数整数。

= 错

### 解析
它的极小多项式是 $x^2-x-\frac12$（迹为 $1$，范数为 $\frac{1-3}{4}=-\frac12$），系数不全是整数，所以不是代数整数。这与 $3\equiv3\pmod4$ 时 $\mathcal{O}_K=\Z[\sqrt3]$ 一致。注意对比：$\frac{1+\sqrt5}{2}$ 是代数整数，因为 $5\equiv1\pmod4$。

## [fill] 难度2
二次域 $\Q(\sqrt{-5})$ 的域判别式 $d_K=$ ____

= -20

### 解析
$-5\equiv3\pmod4$，所以 $\mathcal{O}_K=\Z[\sqrt{-5}]$，$d_K=4d=-20$。直接验证：$\operatorname{disc}(1,\sqrt{-5})=\det\begin{pmatrix}2&0\\0&-10\end{pmatrix}=-20$。

## [choice] 难度2
$K=\Q(\sqrt{-7})$ 的代数整数环是

- ( ) $\Z[\sqrt{-7}]$
- (x) $\Z\left[\dfrac{1+\sqrt{-7}}{2}\right]$
- ( ) $\Z\left[\dfrac{\sqrt{-7}}{2}\right]$
- ( ) $\Z\left[\dfrac{1+\sqrt{-7}}{4}\right]$

### 解析
$-7\equiv1\pmod4$，所以 $\mathcal{O}_K=\Z\left[\frac{1+\sqrt{-7}}{2}\right]$；$\frac{1+\sqrt{-7}}{2}$ 满足 $x^2-x+2=0$。$\Z[\sqrt{-7}]$ 只是指数为 $2$ 的子环。$\frac{\sqrt{-7}}{2}$ 的范数是 $\frac74$，$\frac{1+\sqrt{-7}}{4}$ 的范数是 $\frac12$，都不是代数整数。

## [fill] 难度3
设 $\alpha=\sqrt[3]{2}$，$K=\Q(\alpha)$。则 $N_{K/\Q}(1+\alpha)=$ ____

= 3

### 解析
$1+\alpha$ 的极小多项式是 $(x-1)^3-2=x^3-3x^2+3x-3$。三次首一多项式的三个根之积等于常数项的相反数，所以 $N(1+\alpha)=3$。也可以用三个嵌入直接算：$\prod_{k=0}^{2}(1+\omega^k\alpha)=1+\alpha^3=3$，其中 $\omega$ 是三次本原单位根。

## [choice] 难度3
设 $\theta$ 是 $x^3-x-1$ 的一个根，$K=\Q(\theta)$。则 $d_K$ 等于

- (x) $-23$
- ( ) $23$
- ( ) $-31$
- ( ) $-27$

### 解析
$\operatorname{disc}(x^3+ax+b)=-4a^3-27b^2$，代入 $a=-1,b=-1$ 得 $4-27=-23$。$23$ 无平方因子，由指数公式 $\Z[\theta]=\mathcal{O}_K$，所以 $d_K=-23$。负号与该多项式只有一个实根（$r_2=1$）一致。$-31$ 是把 $a$ 的符号弄反（那是 $x^3+x+1$ 的判别式）。

## [multi] 难度3
下列各数中，是代数整数的有

- (x) $\dfrac{1+\sqrt5}{2}$
- ( ) $\dfrac{\sqrt2}{2}$
- (x) $2\cos\dfrac{2\pi}{7}$
- ( ) $\dfrac{1+\sqrt{-5}}{2}$

### 解析
$\frac{1+\sqrt5}{2}$ 满足 $x^2-x-1=0$。$2\cos\frac{2\pi}{7}=\zeta_7+\zeta_7^{-1}$ 是两个代数整数之和，仍是代数整数。$\frac{\sqrt2}{2}$ 的极小多项式是 $x^2-\frac12$；$\frac{1+\sqrt{-5}}{2}$ 的范数是 $\frac{1+5}{4}=\frac32$，都不是代数整数。

## [tf] 难度3
存在数域 $K$ 使得 $d_K=-5$。

= 错

### 解析
Stickelberger 定理说 $d_K\equiv0$ 或 $1\pmod4$，而 $-5\equiv3\pmod4$。事实上 $\Q(\sqrt{-5})$ 的判别式是 $-20$ 而不是 $-5$，$\Q(\sqrt5)$ 的判别式是 $5$。

## [open] 难度4
设 $d\ne1$ 是无平方因子整数，$K=\Q(\sqrt d)$。证明：当 $d\equiv2,3\pmod4$ 时 $\mathcal{O}_K=\Z[\sqrt d]$；当 $d\equiv1\pmod4$ 时 $\mathcal{O}_K=\Z\left[\frac{1+\sqrt d}{2}\right]$。

### 解析
设 $\alpha=a+b\sqrt d$，$a,b\in\Q$。若 $b=0$，则 $\alpha\in\Q$ 是代数整数当且仅当 $a\in\Z$。若 $b\ne0$，$\alpha$ 的极小多项式为 $x^2-2ax+(a^2-db^2)$，所以
$$\alpha\in\mathcal{O}_K\iff 2a\in\Z\ \text{且}\ a^2-db^2\in\Z.$$
设 $A=2a\in\Z$，则 $d(2b)^2=A^2-4(a^2-db^2)\in\Z$。记 $2b=r/s$ 为既约分数；若有素数 $p\mid s$，则 $p^2\mid dr^2$ 而 $p\nmid r$，得 $p^2\mid d$，与 $d$ 无平方因子矛盾。所以 $B=2b\in\Z$，条件化为
$$A^2\equiv dB^2\pmod 4.$$
平方数模 $4$ 只能是 $0$ 或 $1$。

- 若 $d\equiv2,3\pmod4$：当 $B$ 为奇数时 $A^2\equiv d\pmod 4$ 无解，所以 $B$ 为偶数，进而 $A^2\equiv0$，$A$ 为偶数。于是 $a,b\in\Z$。反之 $a,b\in\Z$ 时 $\alpha$ 显然是代数整数。所以 $\mathcal{O}_K=\Z[\sqrt d]$。
- 若 $d\equiv1\pmod4$：条件为 $A^2\equiv B^2\pmod4$，即 $A\equiv B\pmod2$。所以 $\mathcal{O}_K=\left\{\frac{A+B\sqrt d}{2}:A\equiv B\pmod 2\right\}$。这样的元素可写成 $\frac{A-B}{2}+B\cdot\frac{1+\sqrt d}{2}$，故 $\mathcal{O}_K=\Z+\Z\frac{1+\sqrt d}{2}=\Z\left[\frac{1+\sqrt d}{2}\right]$（后一个等号是因为 $\frac{1+\sqrt d}{2}$ 满足首一二次方程 $x^2-x+\frac{1-d}{4}=0$）。

## [open] 难度4
设 $M\subseteq\mathcal{O}_K$ 是秩为 $n=[K:\Q]$ 的子 $\Z$-模。证明 $\operatorname{disc}(M)=[\mathcal{O}_K:M]^2d_K$，并由此说明：若 $\alpha\in\mathcal{O}_K$ 的极小多项式次数为 $n$ 且判别式无平方因子，则 $\mathcal{O}_K=\Z[\alpha]$。

### 解析
取整基 $\omega_1,\dots,\omega_n$ 与 $M$ 的一组 $\Z$-基 $\mu_1,\dots,\mu_n$，写 $\mu_j=\sum_i c_{ij}\omega_i$，$C=(c_{ij})\in M_n(\Z)$。则矩阵等式 $(\sigma_k(\mu_j))=(\sigma_k(\omega_i))\,C$ 成立，取行列式再平方：
$$\operatorname{disc}(\mu_1,\dots,\mu_n)=(\det C)^2\,d_K.$$
另一方面，由有限生成阿贝尔群的理论（把 $C$ 化成 Smith 标准形 $\operatorname{diag}(e_1,\dots,e_n)$），$\mathcal{O}_K/M\cong\bigoplus\Z/e_i\Z$，其阶为 $\prod e_i=|\det C|$。所以 $[\mathcal{O}_K:M]=|\det C|$，公式得证。

应用：取 $M=\Z[\alpha]$，它以 $1,\alpha,\dots,\alpha^{n-1}$ 为基，判别式等于极小多项式 $f$ 的判别式。于是 $\operatorname{disc}(f)=[\mathcal{O}_K:\Z[\alpha]]^2d_K$。若 $\operatorname{disc}(f)$ 无平方因子，则指数的平方整除一个无平方因子的数，只能是 $1$，即 $\mathcal{O}_K=\Z[\alpha]$。
