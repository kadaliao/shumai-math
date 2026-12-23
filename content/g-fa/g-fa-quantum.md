---
id: g-fa-quantum
summary: 用 Hilbert 空间与自伴算子表述量子力学：态、可观测量、不确定性关系、谐振子与 Schrödinger 算子的谱。
---

# 直觉

经典力学里，粒子的状态是相空间的一个点 $(q,p)$，每个物理量是相空间上的一个函数，状态给定，所有物理量的值就都定了。实验说微观世界不是这样：把同样制备的电子一个个送去测量位置，每次得到的数不同，只有**分布**是可重复的；而且让位置的分布变窄，动量的分布就一定变宽。我们需要一套数学，能同时给出每个物理量的概率分布，又能容纳“两个量不能同时确定”。

自伴算子正好合适。谱定理说，自伴算子 $A$ 加上一个单位向量 $\psi$，自动产生 $\R$ 上的一个概率测度 $\mu_\psi(B)=\langle E_A(B)\psi,\psi\rangle$。于是：状态是向量，物理量是自伴算子，测量结果的分布是谱测度。在同一个概率空间上，随机变量总有联合分布；两个不交换的算子却没有，“不能同时确定”就从这里来。

代价是无界算子不可避免。位置与动量满足 $QP-PQ=i$，而本篇会证明没有任何一对有界算子能满足它。因此定义域问题不是数学家的洁癖：在圆周上不加思索地套用不确定性关系，会得到 $0\ge\frac12$ 这样的荒谬结论。本篇先建立这套词典，再用两个能算到底的系统（谐振子与氢原子）看它如何给出离散的能级。

# 讲解

## 约定与基本公设

$\mathcal H$ 是可分的复 Hilbert 空间。**内积对第一个变量线性、对第二个变量共轭线性**，与前面各篇一致。物理文献的约定相反：$\langle\varphi|\psi\rangle$ 对右边的 $\psi$ 线性。换算是

$$\langle\varphi|\psi\rangle_{\text{物理}}=\langle\psi,\varphi\rangle,\qquad\langle\varphi|A|\psi\rangle_{\text{物理}}=\langle A\psi,\varphi\rangle.$$

单位取 $\hbar=1$；需要时再恢复。

| 物理概念 | 数学对象 |
| --- | --- |
| （纯）态 | 单位向量 $\psi\in\mathcal H$，$\psi$ 与 $e^{i\theta}\psi$ 是同一个态 |
| 可观测量 | $\mathcal H$ 上的自伴算子 $A$，谱测度记作 $E_A$ |
| 测量 $A$ 得到的值落在 $B$ 中的概率 | $\langle E_A(B)\psi,\psi\rangle=\lVert E_A(B)\psi\rVert^2$ |
| 测得结果在 $B$ 中之后的态 | $E_A(B)\psi/\lVert E_A(B)\psi\rVert$ |
| 时间演化 | $\psi(t)=e^{-itH}\psi(0)$，$H$ 是自伴的能量算子（Hamiltonian） |

几点说明：

- 测量的可能结果就是谱 $\sigma(A)$ 中的点。若 $\psi$ 是特征向量，$A\psi=\lambda\psi$，则以概率 $1$ 测得 $\lambda$。连续谱中的点每一个被测到的概率都是 $0$，只有区间有正的概率。
- 要求 $A$ 自伴而不仅仅对称，因为只有自伴算子才有谱测度，也只有自伴的 $H$ 才能（由 Stone 定理）生成酉群，使总概率守恒。
- $|\langle\psi,\varphi\rangle|^2$ 是处于态 $\psi$ 的系统被检测为处于态 $\varphi$ 的概率。

**混合态。** 若系统以概率 $p_j$ 处于态 $\psi_j$，它用**密度算子** $\rho=\sum_jp_j\langle\cdot,\psi_j\rangle\psi_j$ 描述。一般地，密度算子是满足 $\rho\ge0$、$\operatorname{tr}\rho=1$ 的迹类算子（对正算子，迹 $\operatorname{tr}\rho=\sum_n\langle\rho e_n,e_n\rangle$ 与标准正交基的选取无关，有限时称为迹类），测量 $A$ 落在 $B$ 中的概率是 $\operatorname{tr}(\rho E_A(B))$。$\rho$ 的特征值 $p_j\ge0$，$\sum p_j=1$，所以 $\operatorname{tr}\rho^2=\sum p_j^2\le1$，等号当且仅当 $\rho$ 是一维投影，即纯态。

## 期望、方差与相容性

设 $\lVert\psi\rVert=1$。由谱定理，$\psi\in D(A)$ 当且仅当 $\int\lambda^2\,\dd\mu_\psi<\infty$，这时期望和方差都有限：

$$\langle A\rangle_\psi=\int\lambda\,\dd\mu_\psi=\langle A\psi,\psi\rangle,\qquad(\Delta_\psi A)^2=\int(\lambda-\langle A\rangle_\psi)^2\,\dd\mu_\psi=\lVert(A-\langle A\rangle_\psi)\psi\rVert^2.$$

所以 $\Delta_\psi A=0$ 当且仅当 $\psi$ 是 $A$ 的特征向量。

两个可观测量 $A,B$ 称为**相容的**，如果谱投影两两交换：$E_A(S)E_B(T)=E_B(T)E_A(S)$ 对一切 Borel 集成立（等价于 $e^{isA}$ 与 $e^{itB}$ 总交换）。这时 $(S,T)\mapsto\langle E_A(S)E_B(T)\psi,\psi\rangle$ 给出联合分布。对无界算子，不能把相容性简单地说成“$AB\psi=BA\psi$ 在一个稠密子空间上成立”：Nelson 给出过例子，两个算子在公共的稠密不变子空间上交换、又都在其上本质自伴，谱投影却不交换。

**守恒量。** 若 $H$ 与 $A$ 相容，则 $\mu_{\psi(t)}$（$A$ 的分布）不随时间变化。特别地，能量的分布总是守恒的。若 $\psi$ 是 $H$ 的特征向量，$\psi(t)=e^{-itE}\psi$ 始终是同一个态，称为**定态**。

## 不确定性关系

**定理 1** 设 $A,B$ 是对称算子，$\psi\in D(A)\cap D(B)$，$\lVert\psi\rVert=1$。则

$$\Delta_\psi A\cdot\Delta_\psi B\ \ge\ \big|\operatorname{Im}\langle A\psi,B\psi\rangle\big|.\tag{1}$$

若进一步 $\psi\in D(AB)\cap D(BA)$（即 $B\psi\in D(A)$ 且 $A\psi\in D(B)$），则

$$\Delta_\psi A\cdot\Delta_\psi B\ \ge\ \tfrac12\big|\langle[A,B]\psi,\psi\rangle\big|,\qquad[A,B]=AB-BA.\tag{2}$$

**证明** 记 $a=\langle A\psi,\psi\rangle$，$b=\langle B\psi,\psi\rangle$，都是实数。由 Cauchy–Schwarz 不等式，

$$\Delta_\psi A\cdot\Delta_\psi B\ge\big|\langle(A-a)\psi,(B-b)\psi\rangle\big|\ge\big|\operatorname{Im}\langle(A-a)\psi,(B-b)\psi\rangle\big|.$$

展开得 $\langle(A-a)\psi,(B-b)\psi\rangle=\langle A\psi,B\psi\rangle-ab$，减去的是实数，虚部不变，(1) 得证。若 $A\psi\in D(B)$ 且 $B\psi\in D(A)$，由对称性 $\langle A\psi,B\psi\rangle=\langle BA\psi,\psi\rangle$，$\langle B\psi,A\psi\rangle=\langle AB\psi,\psi\rangle$，两式相减：$2i\operatorname{Im}\langle A\psi,B\psi\rangle=-\langle[A,B]\psi,\psi\rangle$，取绝对值即 (2)。

(2) 的定义域条件不能省，例 2 是反例。(1) 则只要 $\Delta_\psi A,\Delta_\psi B$ 有意义就成立。

**位置与动量。** 在 $L^2(\R)$ 上，$Q=M_x$，$P=-i\frac{\dd}{\dd x}$（定义域 $H^1(\R)$）。对 Schwartz 函数直接计算得 $[Q,P]\psi=i\psi$。

**定理 2（Heisenberg–Kennard–Weyl）** 对**每个**单位向量 $\psi\in D(Q)\cap D(P)$，

$$\Delta_\psi Q\cdot\Delta_\psi P\ge\frac12 .$$

（恢复单位后右边是 $\frac\hbar2$。）等号成立当且仅当 $\psi(x)=(\kappa/\pi)^{1/4}e^{i\theta}e^{ip_0x}e^{-\kappa(x-q_0)^2/2}$，$\kappa>0$。

注意这里不需要 $\psi\in D(QP)\cap D(PQ)$。证明用 (1)：$\langle Q\psi,P\psi\rangle=\int x\psi\,\overline{(-i\psi')}\,\dd x=i\int x\psi\overline{\psi'}\,\dd x$，所以

$$\operatorname{Im}\langle Q\psi,P\psi\rangle=\operatorname{Re}\int x\psi\overline{\psi'}\,\dd x=\frac12\int x\,(|\psi|^2)'\,\dd x=-\frac12\int|\psi|^2\,\dd x=-\frac12 .$$

分部积分的边界项为零：$(x|\psi|^2)'=|\psi|^2+2x\operatorname{Re}(\psi\overline{\psi'})$ 可积，所以 $x|\psi|^2$ 在 $\pm\infty$ 处有极限；极限若不为零，$|\psi|^2$ 就与 $\frac1{|x|}$ 同阶，不可积。等号成立要求 Cauchy–Schwarz 取等且内积为纯虚数，即 $(P-p_0)\psi=i\kappa(Q-q_0)\psi$，$\kappa$ 是实数，也就是 $\psi'=\big(ip_0-\kappa(x-q_0)\big)\psi$，解出 Gauss 函数，平方可积要求 $\kappa>0$。

不确定性关系说的是同一个态下两个**分布**的宽度，不是“一次测量对另一次测量的干扰”。

## 正则对易关系

**定理 3（Wintner–Wielandt）** 不存在有界算子 $A,B$ 和常数 $c\ne0$ 使 $AB-BA=c\cdot1$。

证明见题库。所以 $[Q,P]=i$ 必然涉及无界算子，等式只在适当的稠密子空间上成立。为避开定义域问题，Weyl 改用酉群表述。令 $U(s)=e^{isP}$，$V(t)=e^{itQ}$，由 $(U(s)f)(x)=f(x+s)$ 和 $(V(t)f)(x)=e^{itx}f(x)$ 得

$$U(s)V(t)=e^{ist}\,V(t)U(s)\qquad(s,t\in\R).$$

**定理 4（Stone–von Neumann）** 满足上述 Weyl 关系的一对强连续单参数酉群，若不可约（没有非平凡的公共闭不变子空间），则酉等价于 $L^2(\R)$ 上的平移群与相位群。

这说明 Heisenberg 的“矩阵力学”与 Schrödinger 的“波动力学”是同一个理论。有限个自由度时同样成立；无穷多个自由度时唯一性失效，这是量子场论的数学困难之一。

## 谐振子

质量为 $m$、频率为 $\omega$ 的谐振子的能量算子是 $\frac{P^2}{2m}+\frac12m\omega^2Q^2$。取 $\hbar=m=\omega=1$：

$$H=\frac12(P^2+Q^2)=-\frac12\frac{\dd^2}{\dd x^2}+\frac{x^2}2,$$

先定义在 Schwartz 空间 $\mathcal S(\R)$ 上。引入**降算子**与**升算子**

$$a=\frac{Q+iP}{\sqrt2}=\frac1{\sqrt2}\left(x+\frac{\dd}{\dd x}\right),\qquad a^\dagger=\frac{Q-iP}{\sqrt2}=\frac1{\sqrt2}\left(x-\frac{\dd}{\dd x}\right).$$

它们把 $\mathcal S$ 映入自身，在 $\mathcal S$ 上互为形式伴随：$\langle af,g\rangle=\langle f,a^\dagger g\rangle$。由 $[Q,P]=i$，

$$[a,a^\dagger]=1,\qquad a^\dagger a=\frac12\big(Q^2+P^2+i[Q,P]\big)=H-\frac12 .$$

令 $N=a^\dagger a$，则 $H=N+\frac12$，并且 $Na=a(N-1)$，$Na^\dagger=a^\dagger(N+1)$：若 $N\varphi=\nu\varphi$，则 $a\varphi$、$a^\dagger\varphi$（若非零）是特征值 $\nu-1$、$\nu+1$ 的特征向量。

**定理 5** 令 $h_0(x)=\pi^{-1/4}e^{-x^2/2}$，$h_n=\frac1{\sqrt{n!}}(a^\dagger)^nh_0$。则

1. $a^\dagger h_n=\sqrt{n+1}\,h_{n+1}$，$ah_n=\sqrt n\,h_{n-1}$（$ah_0=0$），$Hh_n=\left(n+\frac12\right)h_n$；
2. $\{h_n\}_{n\ge0}$ 是 $L^2(\R)$ 的标准正交基；
3. $H$ 在 $\mathcal S(\R)$ 上本质自伴，其闭包的谱是 $\left\{n+\frac12:n=0,1,2,\dots\right\}$，每个特征值都是单的。

恢复单位：能级为 $\hbar\omega\left(n+\frac12\right)$，等间隔，最低能量不是零而是 $\frac12\hbar\omega$。

**证明** (1) $ah_0=0$ 就是 $h_0'=-xh_0$。$a^\dagger h_n=\sqrt{n+1}h_{n+1}$ 是定义。由 $[a,a^\dagger]=1$ 归纳得 $a(a^\dagger)^n=(a^\dagger)^na+n(a^\dagger)^{n-1}$，作用在 $h_0$ 上得 $ah_n=\frac n{\sqrt{n!}}(a^\dagger)^{n-1}h_0=\sqrt nh_{n-1}$。于是 $Nh_n=a^\dagger(\sqrt nh_{n-1})=nh_n$。

(2) 范数：$\lVert h_{n+1}\rVert^2=\frac{\langle a^\dagger h_n,a^\dagger h_n\rangle}{n+1}=\frac{\langle aa^\dagger h_n,h_n\rangle}{n+1}=\frac{\langle(N+1)h_n,h_n\rangle}{n+1}=\lVert h_n\rVert^2$，而 $\lVert h_0\rVert=1$。正交性：$N$ 对称，不同特征值的特征向量正交。完备性：$h_n$ 是 $n$ 次多项式乘以 $e^{-x^2/2}$，所以 $h_0,\dots,h_n$ 与 $x^ke^{-x^2/2}$（$k\le n$）张成同一空间。设 $f\in L^2$ 与所有 $h_n$ 正交，令

$$\Phi(\zeta)=\int_\R\overline{f(x)}\,e^{-x^2/2}e^{-i\zeta x}\,\dd x .$$

因为有 Gauss 因子，$\Phi$ 是整函数，$\Phi^{(k)}(0)=(-i)^k\int\overline fx^ke^{-x^2/2}\,\dd x=0$ 对一切 $k$ 成立，所以 $\Phi\equiv0$。即 $\overline fe^{-x^2/2}$ 的 Fourier 变换为零，$f=0$。

(3) $(H\pm i)h_n=\left(n+\frac12\pm i\right)h_n$，所以 $\mathrm{Ran}(H\pm i)$ 含有所有 $h_n$，稠密；由自伴性的基本判别法，$H$ 本质自伴。在基 $\{h_n\}$ 下 $\overline H$ 是乘以 $n+\frac12$ 的对角算子，谱是这个集合（它没有聚点，已经是闭集）。

代数论证（升降算子）给出“如果有特征向量，特征值只能是什么”；要知道谱**恰好**如此，还需要第 (2) 步的完备性。

## Schrödinger 算子

$\R^d$ 中质量为 $1$ 的粒子在势 $V$（实值函数）中的能量算子是

$$H=-\frac12\Delta+V .$$

**自由情形 $V=0$。** Fourier 变换把 $H_0=-\frac12\Delta$ 变成乘以 $\frac{|k|^2}2$，所以它在 $H^2(\R^d)$ 上自伴，谱是 $[0,\infty)$，没有特征值。

**自伴性。** 加上 $V$ 后还自伴吗？

**定理 6（Kato–Rellich）** 设 $A$ 自伴，$B$ 对称，$D(A)\subset D(B)$，且存在 $\alpha<1$ 和 $\beta\ge0$ 使

$$\lVert B\psi\rVert\le\alpha\lVert A\psi\rVert+\beta\lVert\psi\rVert\qquad(\psi\in D(A)).$$

则 $A+B$ 在 $D(A)$ 上自伴；若 $A$ 下有界，$A+B$ 也下有界。

证明思路：$t>0$ 充分大时 $\lVert B(A\pm it)^{-1}\rVert\le\alpha+\frac\beta t<1$，于是 $A+B\pm it=\big(1+B(A\pm it)^{-1}\big)(A\pm it)$ 是满射，由基本判别法（把 $i$ 换成 $it$）自伴。

**推论（Kato）** 在 $\R^3$ 中，若 $V=V_1+V_2$，$V_1\in L^2$，$V_2\in L^\infty$，则 $-\frac12\Delta+V$ 在 $H^2(\R^3)$ 上自伴且下有界。

这是因为三维中 $H^2$ 函数有界，且对任意 $\varepsilon>0$ 有 $\lVert\psi\rVert_\infty\le\varepsilon\lVert\Delta\psi\rVert_2+C_\varepsilon\lVert\psi\rVert_2$。Coulomb 势 $-\frac Z{|x|}$ 满足条件：单位球内的部分属于 $L^2$，球外的部分有界。

**谱的两部分。** 自伴算子的**离散谱** $\sigma_{\mathrm{disc}}$ 由孤立的、有限重的特征值组成，其余部分是**本质谱** $\sigma_{\mathrm{ess}}$。物理上，离散谱对应束缚态，本质谱通常对应散射态。

- **$V$ 在无穷远消失**：若 $V\in L^2(\R^3)+L^\infty(\R^3)$ 且 $V(x)\to0$（$|x|\to\infty$），则 $\sigma_{\mathrm{ess}}(H)=\sigma_{\mathrm{ess}}(H_0)=[0,\infty)$（Weyl 定理：相对紧的扰动不改变本质谱）。负的谱只由有限重特征值组成，它们只可能聚于 $0$。
- **$V$ 在无穷远趋于 $+\infty$**（且局部有界）：$H$ 的预解式是紧算子，谱是纯离散的，$E_0\le E_1\le\cdots\to\infty$。谐振子就是例子。

**变分原理。** 设 $H$ 自伴且下有界。则 $\inf\sigma(H)=\inf\{\langle H\psi,\psi\rangle:\psi\in D(H),\lVert\psi\rVert=1\}$。所以任何一个试探函数都给出基态能量的上界；若试探值小于 $\inf\sigma_{\mathrm{ess}}$，就证明了束缚态存在。

**氢原子。** $H=-\frac12\Delta-\frac Z{|x|}$ 在 $L^2(\R^3)$ 上：本质谱是 $[0,\infty)$，离散谱是

$$E_n=-\frac{Z^2}{2n^2},\qquad\text{重数}\ n^2,\qquad n=1,2,3,\dots$$

（不计自旋。）例 4 严格求出 $E_1$。

**物质为什么不塌缩。** 经典的电子可以无限接近原子核，势能趋于 $-\infty$。量子力学中，把 $\psi$ 集中到原点附近会使动能增大，定量的说法是 **Hardy 不等式**

$$\int_{\R^3}|\nabla\psi|^2\,\dd x\ \ge\ \frac14\int_{\R^3}\frac{|\psi|^2}{|x|^2}\,\dd x .$$

所以 $\langle H\psi,\psi\rangle\ge\int\left(\frac1{8|x|^2}-\frac Z{|x|}\right)|\psi|^2\,\dd x\ge-2Z^2\lVert\psi\rVert^2$，能量下有界。它不如精确值 $-\frac{Z^2}2$ 好，但只用到一个不等式。反过来，势 $-\frac c{|x|^2}$ 在 $c>\frac18$ 时动能压不住，能量无下界。

# 例题

## 例 1：两能级系统

$\mathcal H=\C^2$，$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，$\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$，$\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$。Hamiltonian 为 $H=\sigma_x$，初态 $\psi(0)=(1,0)^{\mathsf T}$。求 $t$ 时刻测量 $\sigma_z$ 得到 $1$ 的概率，并验证 $\sigma_z,\sigma_x$ 的不确定性关系。

### 解

**演化。** $\sigma_x^2=1$，所以 $e^{-it\sigma_x}=\cos t-i\sin t\,\sigma_x$，$\psi(t)=(\cos t,\,-i\sin t)^{\mathsf T}$。

**测量。** $\sigma_z$ 的特征值 $1$ 对应第一个基向量，概率 $|\cos t|^2=\cos^2t$，测得 $-1$ 的概率是 $\sin^2t$。于是 $\langle\sigma_z\rangle=\cos2t$，$(\Delta\sigma_z)^2=\langle\sigma_z^2\rangle-\cos^22t=\sin^22t$。

**不确定性关系。** $\langle\sigma_x\rangle=2\operatorname{Re}\big(\cos t\cdot\overline{(-i\sin t)}\big)=0$（它与 $H$ 相容，守恒，初值就是 $0$），所以 $\Delta\sigma_x=1$。直接相乘得 $[\sigma_z,\sigma_x]=2i\sigma_y$，而 $\sigma_y\psi=(-\sin t,\,i\cos t)^{\mathsf T}$，

$$\langle\sigma_y\psi,\psi\rangle=-\sin t\cos t+i\cos t\cdot\overline{(-i\sin t)}=-\sin t\cos t-\sin t\cos t=-\sin2t.$$

(2) 式右边是 $\frac12|2i\cdot(-\sin2t)|=|\sin2t|$，左边是 $|\sin2t|\cdot1$，处处取等号。右边依赖于态：$t=0$ 时它是 $0$，这时 $\Delta\sigma_z=0$ 完全允许。

## 例 2：圆周上失效的“不确定性关系”

在 $L^2[0,2\pi]$ 上令 $A=-i\frac{\dd}{\dd\theta}$，$D(A)=\{f\in H^1[0,2\pi]:f(0)=f(2\pi)\}$，$B=M_\theta$（乘以 $\theta$）。两者都自伴，形式上 $[A,B]=-i$。取 $\psi=\frac1{\sqrt{2\pi}}e^{in\theta}$（$n\in\Z$），比较 $\Delta_\psi A\cdot\Delta_\psi B$ 与 $\frac12$。

### 解

**计算。** $A\psi=n\psi$，$\psi$ 是特征向量，$\Delta_\psi A=0$。$B$ 有界，$\theta$ 在态 $\psi$ 下均匀分布，$\Delta_\psi B=\frac{2\pi}{\sqrt{12}}=\frac\pi{\sqrt3}$。乘积是 $0$，小于 $\frac12$。

**错在哪里。** (2) 要求 $\psi\in D(AB)$，即 $B\psi=\theta\psi\in D(A)$。但 $\theta\psi$ 在 $\theta=0$ 处为 $0$，在 $\theta=2\pi$ 处为 $\frac{2\pi}{\sqrt{2\pi}}\ne0$，不满足周期边界条件。所以 $[A,B]\psi$ 根本没有定义，“$[A,B]=-i$”只在 $D(AB)\cap D(BA)=\{f\in H^1[0,2\pi]:f(0)=f(2\pi)=0\}$ 上成立。

**正确的不等式。** (1) 仍然成立：$\langle A\psi,B\psi\rangle=n\int_0^{2\pi}\frac{\theta}{2\pi}\,\dd\theta=n\pi$ 是实数，虚部为 $0$，(1) 给出 $0\ge0$。一般地对 $\psi\in D(A)$ 分部积分，边界项留下来：

$$\operatorname{Im}\langle A\psi,B\psi\rangle=\frac12\big(1-2\pi|\psi(2\pi)|^2\big),$$

所以圆周上正确的关系是 $\Delta A\cdot\Delta B\ge\frac12\big|1-2\pi|\psi(2\pi)|^2\big|$。对上面的 $\psi$，$|\psi(2\pi)|^2=\frac1{2\pi}$，右边恰为 $0$。

## 例 3：谐振子的低能态

(1) 写出 $h_1,h_2$。(2) 求 $h_n$ 中 $Q,P$ 的不确定度。(3) 初态为 $\psi(0)=\frac1{\sqrt2}(h_0+h_1)$，求 $\langle Q\rangle$ 随时间的变化。

### 解

**(1)** $h_1=a^\dagger h_0=\frac1{\sqrt2}(xh_0-h_0')=\frac1{\sqrt2}(xh_0+xh_0)=\sqrt2\,x\,h_0$。

$$h_2=\frac1{\sqrt2}a^\dagger h_1=\frac12\big(\sqrt2x^2h_0-\sqrt2(h_0-x^2h_0)\big)=\frac{2x^2-1}{\sqrt2}\,h_0 .$$

$h_n$ 是 $n$ 次多项式（Hermite 多项式的常数倍）乘以 $h_0$，奇偶性与 $n$ 相同，恰有 $n$ 个零点。

**(2)** $Q=\frac{a+a^\dagger}{\sqrt2}$，$P=\frac{a-a^\dagger}{i\sqrt2}$。$a,a^\dagger$ 使 $n$ 改变 $1$，所以 $\langle Q\rangle=\langle P\rangle=0$。

$$\langle Q^2\rangle=\lVert Qh_n\rVert^2=\frac12\big\lVert\sqrt n\,h_{n-1}+\sqrt{n+1}\,h_{n+1}\big\rVert^2=\frac{n+(n+1)}2=n+\frac12,$$

同理 $\langle P^2\rangle=n+\frac12$。所以 $\Delta Q\cdot\Delta P=n+\frac12\ge\frac12$，只有基态取等号，与定理 2 相符：$h_0$ 是 Gauss 函数。另外 $\langle H\rangle=\frac12(\langle P^2\rangle+\langle Q^2\rangle)=n+\frac12$，自洽。

**(3)** $\psi(t)=\frac1{\sqrt2}\big(e^{-it/2}h_0+e^{-3it/2}h_1\big)$。$\langle Qh_0,h_0\rangle=\langle Qh_1,h_1\rangle=0$，$\langle Qh_0,h_1\rangle=\frac1{\sqrt2}$，所以

$$\langle Q\rangle_{\psi(t)}=\frac12\cdot2\operatorname{Re}\Big(e^{-it/2}\,\overline{e^{-3it/2}}\cdot\frac1{\sqrt2}\Big)=\frac{\cos t}{\sqrt2}.$$

期望以经典频率 $\omega=1$ 振荡。单个能量特征态里什么都不动，运动来自不同能级之间的相位差。

## 例 4：氢原子的基态能量

设 $H=-\frac12\Delta-\frac Zr$（$r=|x|$，$Z>0$），作用在 $L^2(\R^3)$ 上。证明 $\inf\sigma(H)=-\frac{Z^2}2$，且它是特征值。

### 解

**上界：试探函数。** 取 $\psi_\kappa=\sqrt{\frac{\kappa^3}\pi}\,e^{-\kappa r}$，$\kappa>0$。用 $\int_0^\infty r^me^{-2\kappa r}\,\dd r=\frac{m!}{(2\kappa)^{m+1}}$：

$$\lVert\psi_\kappa\rVert^2=1,\qquad\int|\nabla\psi_\kappa|^2=\kappa^2,\qquad\int\frac{|\psi_\kappa|^2}r=\kappa .$$

所以 $\langle H\psi_\kappa,\psi_\kappa\rangle=\frac{\kappa^2}2-Z\kappa$，在 $\kappa=Z$ 时最小，等于 $-\frac{Z^2}2$。由变分原理 $\inf\sigma(H)\le-\frac{Z^2}2$。

**下界：配方。** 对 $\psi\in C_c^\infty(\R^3)$，$\lVert\psi\rVert=1$，

$$0\le\int\Big|\nabla\psi+Z\frac xr\psi\Big|^2=\int|\nabla\psi|^2+Z^2+Z\int\frac xr\cdot\nabla|\psi|^2 .$$

最后一项分部积分，用 $\operatorname{div}\frac xr=\frac2r$，得 $-2Z\int\frac{|\psi|^2}r$。整理后除以 $2$：

$$\frac12\int|\nabla\psi|^2-Z\int\frac{|\psi|^2}r\ \ge\ -\frac{Z^2}2 .$$

由稠密性对一切 $\psi\in D(H)=H^2(\R^3)$ 成立。

**取到。** $\Delta e^{-\kappa r}=\left(\kappa^2-\frac{2\kappa}r\right)e^{-\kappa r}$，取 $\kappa=Z$：$H\psi_Z=\left(-\frac{Z^2}2+\frac Zr-\frac Zr\right)\psi_Z=-\frac{Z^2}2\psi_Z$。所以 $-\frac{Z^2}2$ 是特征值，也是谱的最小值。

# 易错点

- 套用 (2) 式而不检查 $\psi\in D(AB)\cap D(BA)$。例 2 中结论会错成 $0\ge\frac12$。对 $Q,P$ 之所以没有问题，是因为 $\R$ 上的分部积分没有边界项，而不是因为“对易子等于 $i$”。
- 混用两种内积约定。数学约定下 $\langle\cdot,\cdot\rangle$ 对第一个变量线性，物理的 $\langle\cdot|\cdot\rangle$ 对第二个变量线性，抄公式时不换算会得到共轭的结果。
- 把不确定性关系的下界当成与态无关的常数。对 $Q,P$ 右边恰好是常数 $\frac12$；一般情形右边是 $\frac12|\langle[A,B]\psi,\psi\rangle|$，依赖于 $\psi$，可以是零。有限维空间里它总能取到零（取 $A$ 的特征向量即可）。
- 只用升降算子的代数就断言谱是 $\left\{n+\frac12\right\}$。代数只限制可能的特征值；说明没有别的谱点，需要特征函数的完备性（或本质自伴性）。
- 以为 $H$ 的谱都是能级。$V\to0$ 时 $[0,\infty)$ 是连续的本质谱，对应散射态，相应的“平面波”不在 $L^2$ 中，不是特征向量。

# 题库

## [tf] 难度1
单位向量 $\psi$ 与 $e^{i\theta}\psi$（$\theta$ 是实常数）描述同一个态：对任何可观测量，两者给出的概率分布相同。

= 对

### 解析
$\langle E_A(B)e^{i\theta}\psi,e^{i\theta}\psi\rangle=e^{i\theta}\overline{e^{i\theta}}\langle E_A(B)\psi,\psi\rangle=\langle E_A(B)\psi,\psi\rangle$。整体相位没有可观测的效应；叠加态中各分量之间的**相对**相位则有效应。

## [choice] 难度2
设 $A$ 是可观测量，$\psi$ 是单位向量，$\psi\in D(A)$。$\Delta_\psi A=0$ 当且仅当

- ( ) $\langle A\psi,\psi\rangle=0$
- ( ) $A$ 是有界算子
- ( ) $\psi$ 与 $A\psi$ 正交
- (x) $\psi$ 是 $A$ 的特征向量

### 解析
$\Delta_\psi A=\lVert(A-\langle A\rangle_\psi)\psi\rVert$，为零即 $A\psi=\langle A\rangle_\psi\psi$。期望为零（也就是 $A\psi\perp\psi$）与方差为零是两回事：谐振子的每个 $h_n$ 中 $\langle Q\rangle=0$，而 $\Delta Q=\sqrt{n+\frac12}$。有界性只保证方差有限。

## [fill] 难度2
$\C^2$ 上的密度算子 $\rho=\begin{pmatrix}\frac34&0\\0&\frac14\end{pmatrix}$，则 $\operatorname{tr}\rho^2=$ ____

= 5/8

### 解析
$\operatorname{tr}\rho^2=\frac9{16}+\frac1{16}=\frac{10}{16}=\frac58<1$，所以 $\rho$ 是混合态。纯态的密度算子是一维投影，$\rho^2=\rho$，$\operatorname{tr}\rho^2=1$。

## [choice] 难度2
本篇的内积 $\langle\cdot,\cdot\rangle$ 对第一个变量线性。物理记号 $\langle\varphi|A|\psi\rangle$（对 $\psi$ 线性，$A$ 自伴）翻译成本篇的记号是

- ( ) $\langle\varphi,A\psi\rangle$
- (x) $\langle A\psi,\varphi\rangle$
- ( ) $\langle A\varphi,\psi\rangle$
- ( ) $\overline{\langle A\psi,\varphi\rangle}$

### 解析
物理记号对 $\psi$ 线性、对 $\varphi$ 共轭线性，所以 $A\psi$ 要放在内积中线性的那个位置，即逗号左边。$\langle\varphi,A\psi\rangle$ 和 $\langle A\varphi,\psi\rangle$（$A$ 自伴时两者相等）以及 $\overline{\langle A\psi,\varphi\rangle}$ 都对 $\psi$ 共轭线性，是正确值的复共轭。

## [fill] 难度2
谐振子 $H=\frac12(P^2+Q^2)$（$\hbar=1$）处于第 $3$ 激发态 $h_3$。则 $\langle Q^2\rangle=$ ____

= 7/2

### 解析
$Qh_n=\frac1{\sqrt2}(\sqrt nh_{n-1}+\sqrt{n+1}h_{n+1})$，两项正交，$\langle Q^2\rangle=\frac{2n+1}2=n+\frac12$，$n=3$ 时为 $\frac72$。注意基态是 $h_0$，第 $3$ 激发态对应 $n=3$。

## [fill] 难度3
谐振子 $H=\frac12(P^2+Q^2)$（$\hbar=1$）处于态 $\psi=\frac35h_0+\frac45h_2$。能量的期望 $\langle H\rangle_\psi=$ ____

= 89/50

### 解析
测得能量 $\frac12$ 的概率是 $\frac9{25}$，测得 $\frac52$ 的概率是 $\frac{16}{25}$。期望 $\frac9{25}\cdot\frac12+\frac{16}{25}\cdot\frac52=\frac{4.5+40}{25}=\frac{89}{50}=1.78$。用系数 $\frac35,\frac45$ 而不是它们的平方加权，得到的数没有概率意义。

## [tf] 难度3
在 $L^2[0,2\pi]$ 上，令 $A=-i\frac{\dd}{\dd\theta}$（周期边界条件），$B$ 为乘以 $\theta$。存在单位向量 $\psi\in D(A)\cap D(B)$ 使 $\Delta_\psi A\cdot\Delta_\psi B=0$，尽管形式上 $[A,B]=-i$。

= 对

### 解析
取 $\psi=\frac1{\sqrt{2\pi}}e^{in\theta}$，它是 $A$ 的特征向量，$\Delta_\psi A=0$，而 $\Delta_\psi B=\frac\pi{\sqrt3}$ 有限。这与 (2) 式不矛盾，因为 $\theta\psi$ 不满足周期边界条件，$\psi\notin D(AB)$，(2) 的前提不成立。

## [tf] 难度2
设 $A,B$ 是有限维 Hilbert 空间上不交换的自伴算子。则对每个单位向量 $\psi$ 都有 $\Delta_\psi A\cdot\Delta_\psi B>0$。

= 错

### 解析
取 $\psi$ 为 $A$ 的特征向量，$\Delta_\psi A=0$，乘积为零。不等式的右边 $\frac12|\langle[A,B]\psi,\psi\rangle|$ 依赖于态，这时也是零。例如 $A=\sigma_z$，$B=\sigma_x$，$\psi=(1,0)^{\mathsf T}$。“对每个态都有正下界”是 $Q,P$ 这类对易子为非零常数的情形特有的，而那在有限维空间中不可能出现。

## [multi] 难度3
下列关于 $L^2(\R)$ 上位置 $Q$ 与动量 $P$ 的说法，正确的有

- (x) 对每个单位向量 $\psi\in D(Q)\cap D(P)$ 都有 $\Delta_\psi Q\,\Delta_\psi P\ge\frac12$（$\hbar=1$）
- (x) 使等号成立的 $\psi$ 恰好是（可以平移、可以带相位因子 $e^{ip_0x}$ 的）Gauss 函数
- ( ) 适当选取 $\psi$，可以使 $\Delta_\psi Q=0$
- (x) 对任意 $\varepsilon>0$，存在 $\psi$ 使 $\Delta_\psi Q<\varepsilon$
- ( ) 可以找到 $L^2(\R)$ 上的有界自伴算子 $Q',P'$，使 $Q'P'-P'Q'=i$

### 解析
$\Delta Q=0$ 要求 $\psi$ 是 $Q$ 的特征向量，而 $Q$ 没有特征值，所以做不到；但取很窄的 Gauss 函数（$\kappa$ 很大，$\Delta Q=\frac1{\sqrt{2\kappa}}$）可以任意小，代价是 $\Delta P=\sqrt{\frac\kappa2}$ 很大。有界算子的对易子不可能是非零常数（Wintner–Wielandt）。

## [choice] 难度3
在 $\R^3$ 上考虑 $H=-\frac12\Delta+V$。下列哪个势使 $H$ 在 $H^2(\R^3)$ 上自伴，本质谱为 $[0,\infty)$，并且有无穷多个负特征值？

- ( ) $V(x)=\frac12|x|^2$
- ( ) $V(x)=\frac1{|x|}$
- (x) $V(x)=-\frac1{|x|}$
- ( ) $V(x)=-\frac1{|x|^2}$

### 解析
$-\frac1{|x|}$ 属于 $L^2+L^\infty$ 且在无穷远趋于零，是氢原子（$Z=1$），负特征值 $-\frac1{2n^2}$ 有无穷多个。$\frac12|x|^2$ 趋于 $+\infty$，谱纯离散，全为正。$\frac1{|x|}\ge0$ 使 $H\ge0$，没有负特征值。$-\frac1{|x|^2}$ 的系数 $1$ 超过 Hardy 不等式允许的 $\frac18$，能量无下界；它在原点附近也不属于 $L^2$。

## [fill] 难度3
氢原子 $H=-\frac12\Delta-\frac1{|x|}$ 的第二低能级与最低能级之差是 ____

= 3/8

### 解析
$E_n=-\frac1{2n^2}$，$E_1=-\frac12$，$E_2=-\frac18$，差为 $\frac12-\frac18=\frac38$。$E_1$ 的重数是 $1$，$E_2$ 的重数是 $4$。

## [choice] 难度4
设 $H\varphi_1=E_1\varphi_1$，$H\varphi_2=E_2\varphi_2$，$E_1\ne E_2$，$\varphi_1,\varphi_2$ 是单位向量。态 $\psi(0)=\frac1{\sqrt2}(\varphi_1+\varphi_2)$ 按 $e^{-itH}$ 演化。下列说法正确的是

- ( ) $\psi(t)$ 与 $\psi(0)$ 只差一个相位，是定态
- (x) 能量的分布不随时间变化，但其他可观测量的期望可以以角频率 $|E_1-E_2|$ 振荡
- ( ) 测得能量 $E_1$ 的概率以角频率 $|E_1-E_2|$ 振荡
- ( ) $\langle H\rangle$ 随时间趋于 $\min(E_1,E_2)$

### 解析
$\psi(t)=\frac1{\sqrt2}(e^{-iE_1t}\varphi_1+e^{-iE_2t}\varphi_2)$。测得 $E_j$ 的概率始终是 $\frac12$，$\langle H\rangle=\frac{E_1+E_2}2$ 守恒；酉演化没有耗散，不会趋于基态。有界可观测量 $A$ 的期望含有交叉项 $\operatorname{Re}\big(e^{-i(E_1-E_2)t}\langle A\varphi_1,\varphi_2\rangle\big)$，以两能级之差为角频率振荡。两个分量的相位变化速率不同，所以 $\psi(t)$ 不是 $\psi(0)$ 的常数倍（除非 $t$ 是周期 $\frac{2\pi}{|E_1-E_2|}$ 的整数倍）。

## [open] 难度3
证明 Wintner–Wielandt 定理：不存在 Hilbert 空间 $\mathcal H\ne0$ 上的有界算子 $A,B$ 和常数 $c\ne0$ 使 $AB-BA=c\cdot1$。

### 解析
反设存在。对 $n$ 归纳证明 $AB^n-B^nA=ncB^{n-1}$（$n\ge1$，约定 $B^0=1$）。$n=1$ 即假设。若对 $n$ 成立，则

$$AB^{n+1}-B^{n+1}A=(AB^n-B^nA)B+B^n(AB-BA)=ncB^{n-1}B+cB^n=(n+1)cB^n .$$

**$B^n$ 都不为零。** $B^0=1\ne0$。若 $B^{n-1}\ne0$ 而 $B^n=0$，则恒等式左边为 $0$，右边 $ncB^{n-1}\ne0$，矛盾。

**取范数。**

$$n|c|\,\lVert B^{n-1}\rVert\le2\lVert A\rVert\,\lVert B^n\rVert\le2\lVert A\rVert\,\lVert B\rVert\,\lVert B^{n-1}\rVert .$$

除以 $\lVert B^{n-1}\rVert>0$，得 $n|c|\le2\lVert A\rVert\lVert B\rVert$ 对一切 $n$ 成立，不可能。

（有限维时更简单：两边取迹，左边为 $0$，右边为 $c\dim\mathcal H\ne0$。上面的证明对任意维数有效。）

## [open] 难度4
设 $\mathcal D$ 是内积空间，$a,a^\dagger:\mathcal D\to\mathcal D$ 是线性算子，满足 $\langle af,g\rangle=\langle f,a^\dagger g\rangle$（$f,g\in\mathcal D$）和 $aa^\dagger-a^\dagger a=1$。令 $N=a^\dagger a$。证明：若 $N\varphi=\nu\varphi$，$0\ne\varphi\in\mathcal D$，则 $\nu$ 是非负整数；并且存在 $\varphi_0\ne0$ 使 $a\varphi_0=0$。

### 解析
**$\nu\ge0$。** $\nu\lVert\varphi\rVert^2=\langle a^\dagger a\varphi,\varphi\rangle=\overline{\langle\varphi,a^\dagger a\varphi\rangle}=\overline{\langle a\varphi,a\varphi\rangle}=\lVert a\varphi\rVert^2\ge0$。同时得到：$a\varphi=0$ 当且仅当 $\nu=0$。

**降一级。** $Na=a^\dagger aa=(aa^\dagger-1)a=a(a^\dagger a-1)=a(N-1)$。所以 $N(a\varphi)=(\nu-1)a\varphi$：若 $a\varphi\ne0$，它是特征值 $\nu-1$ 的特征向量。

**必须终止。** 考虑 $\varphi,a\varphi,a^2\varphi,\dots$。只要 $a^k\varphi\ne0$，它就是特征值 $\nu-k$ 的特征向量，由第一步 $\nu-k\ge0$。所以不可能对所有 $k$ 都有 $a^k\varphi\ne0$。取最小的 $m\ge1$ 使 $a^m\varphi=0$，令 $\varphi_0=a^{m-1}\varphi\ne0$。则 $a\varphi_0=0$，而 $\varphi_0$ 的特征值是 $\nu-(m-1)$，由第一步的附注它等于 $0$。所以 $\nu=m-1$ 是非负整数。

证明只说明特征值**若存在**必为非负整数。对 $L^2(\R)$ 上的谐振子，$a\varphi_0=0$ 有解 $e^{-x^2/2}$，再加上特征函数的完备性，才得到整个谱。

## [open] 难度4
设 $V\in C_c(\R)$ 是实值函数，$\int_\R V(x)\,\dd x<0$。证明一维 Schrödinger 算子 $H=-\frac12\frac{\dd^2}{\dd x^2}+V$（定义域 $H^2(\R)$）至少有一个负特征值。可以使用：$H$ 自伴下有界，$\sigma_{\mathrm{ess}}(H)=[0,\infty)$；并且 $\inf\sigma(H)\le\frac12\int|\psi'|^2+\int V|\psi|^2$ 对一切单位向量 $\psi\in H^1(\R)$ 成立。

### 解析
取试探函数 $\psi_\varepsilon(x)=\sqrt\varepsilon\,e^{-\varepsilon|x|}$，$\varepsilon>0$。它属于 $H^1(\R)$，

$$\int|\psi_\varepsilon|^2=2\varepsilon\int_0^\infty e^{-2\varepsilon x}\,\dd x=1,\qquad\frac12\int|\psi_\varepsilon'|^2=\frac{\varepsilon^2}2\int|\psi_\varepsilon|^2=\frac{\varepsilon^2}2 .$$

势能项 $\int V|\psi_\varepsilon|^2=\varepsilon\int V(x)e^{-2\varepsilon|x|}\,\dd x$。$V$ 有紧支集，$\varepsilon\to0$ 时 $\int Ve^{-2\varepsilon|x|}\,\dd x\to\int V=:-\gamma<0$。所以能量为

$$\frac{\varepsilon^2}2+\varepsilon\big(-\gamma+o(1)\big)=\varepsilon\Big(\frac\varepsilon2-\gamma+o(1)\Big),$$

$\varepsilon$ 充分小时为负。由变分不等式，$\inf\sigma(H)<0$。$\sigma(H)$ 是闭集且下有界，$E_0=\inf\sigma(H)\in\sigma(H)$。又 $E_0<0$，不属于 $\sigma_{\mathrm{ess}}(H)=[0,\infty)$，所以 $E_0$ 属于离散谱，是负特征值。

这个论证说明一维的“势阱”不管多浅都有束缚态：动能按 $\varepsilon^2$ 减小，势能按 $\varepsilon$ 减小，后者总能胜出。三维中不成立：由 Hardy 不等式，若 $V\ge-\frac1{8|x|^2}$ 处处成立，则 $H\ge0$，没有负特征值。
