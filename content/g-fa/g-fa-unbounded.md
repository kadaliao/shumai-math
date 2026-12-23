---
id: g-fa-unbounded
summary: 无界算子要连同定义域一起研究：闭算子、对称与自伴的区别、谱测度形式的谱定理，以及 Stone 定理。
---

# 直觉

求导 $\frac{\dd}{\dd x}$ 和乘以 $x$ 是分析和量子力学里最重要的两个算子，可它们在 $L^2(\R)$ 上都不是有界的：$x\cdot f(x)$ 不一定平方可积，$L^2$ 函数不一定可导。能不能把它们硬定义到整个空间上？Hellinger–Toeplitz 定理说不行：在整个 Hilbert 空间上有定义、并且满足 $\langle T\xi,\eta\rangle=\langle\xi,T\eta\rangle$ 的线性算子一定有界。所以无界的“对称”算子只能定义在一个稠密子空间上，**定义域是算子的一部分**。同一个公式配上不同的定义域，是不同的算子，谱可以完全不一样。

真正微妙的是“对称”与“自伴”的差别。验证 $\langle T\xi,\eta\rangle=\langle\xi,T\eta\rangle$ 只说明 $T$ 对称；自伴要求 $T$ 与 $T^*$ 连定义域都相等。在 $[0,1]$ 上考虑 $-i\frac{\dd}{\dd x}$：分部积分留下边界项 $-i\left[f\bar g\right]_0^1$。要求 $f(0)=f(1)=0$，边界项消失，算子对称，但条件给得太多，伴随算子的定义域反而更大；什么边界条件都不给，又不对称。恰到好处的是 $f(1)=e^{i\theta}f(0)$，每个 $\theta$ 给出一个自伴算子，谱各不相同。

为什么非要自伴不可？因为只有自伴算子才有谱定理（可以“对角化”成乘法算子，谱是实的），也只有自伴算子才能生成酉群 $e^{itA}$。后者是 Stone 定理的内容：量子力学要求时间演化保持概率，演化算子必须是酉的，于是 Hamiltonian 必须自伴，仅仅对称是不够的。

# 讲解

本篇中 $H$ 是可分的复 Hilbert 空间，内积对第一个变量线性。

## 定义域、图与闭算子

$H$ 上的**算子**是指线性映射 $T:D(T)\to H$，其中定义域 $D(T)\subset H$ 是线性子空间；若 $D(T)$ 稠密，称 $T$ **稠定**。$T$ 的**图**是 $\Gamma(T)=\{(\xi,T\xi):\xi\in D(T)\}\subset H\oplus H$。记 $S\subset T$（$T$ 是 $S$ 的**扩张**），如果 $\Gamma(S)\subset\Gamma(T)$。

- $T$ 称为**闭算子**，如果 $\Gamma(T)$ 是闭集：$\xi_n\in D(T)$，$\xi_n\to\xi$，$T\xi_n\to\eta$ 蕴含 $\xi\in D(T)$ 且 $T\xi=\eta$。
- $T$ 称为**可闭**的，如果 $\overline{\Gamma(T)}$ 仍是某个算子的图；这个算子记作 $\overline T$，叫 $T$ 的**闭包**。

闭图像定理说：定义在整个 $H$ 上的闭算子有界。所以无界闭算子的定义域一定不是全空间，这与闭图像定理并不矛盾。等价地，$T$ 闭当且仅当 $D(T)$ 在**图范数** $\|\xi\|_T^2=\|\xi\|^2+\|T\xi\|^2$ 下完备。

例子：

- **乘法算子。** 设 $h$ 是 $(X,\mu)$ 上的可测函数，$M_h\xi=h\xi$，$D(M_h)=\{\xi\in L^2:h\xi\in L^2\}$。它稠定且闭。
- **微分算子。** $-i\frac{\dd}{\dd x}$ 定义在 $C_c^\infty(\R)$ 上不闭但可闭，闭包的定义域是 Sobolev 空间 $H^1(\R)$。
- **不可闭的算子。** 在 $L^2[0,1]$ 中取 $D(T)=C[0,1]$，$Tf=f(0)\cdot1$。取连续函数 $f_n$ 使 $f_n(0)=1$ 而 $\|f_n\|_2\to0$，则 $(f_n,Tf_n)\to(0,1)$，图的闭包含有 $(0,1)$，不是图。

## 伴随、对称与自伴

设 $T$ 稠定。令

$$D(T^*)=\{\eta\in H:\ \xi\mapsto\langle T\xi,\eta\rangle\ \text{在}\ D(T)\ \text{上有界}\},$$

对 $\eta\in D(T^*)$，由 Riesz 表示定理存在唯一的 $T^*\eta$ 使 $\langle T\xi,\eta\rangle=\langle\xi,T^*\eta\rangle$ 对一切 $\xi\in D(T)$ 成立（唯一性用到 $D(T)$ 稠密）。基本性质：

- $T^*$ 总是闭算子；
- $S\subset T$ 蕴含 $T^*\subset S^*$（定义域越大，伴随的定义域越小）；
- $T$ 可闭当且仅当 $T^*$ 稠定，此时 $\overline T=T^{**}$；
- $\ker(T^*-\bar\lambda)=\mathrm{Ran}(T-\lambda)^\perp$。

| 名称 | 定义 | 等价说法 |
| --- | --- | --- |
| 对称 | $\langle T\xi,\eta\rangle=\langle\xi,T\eta\rangle$，$\xi,\eta\in D(T)$ | $T\subset T^*$ |
| 自伴 | $T=T^*$ | 对称且 $D(T^*)=D(T)$ |
| 本质自伴 | $\overline T$ 自伴 | $T$ 恰有一个自伴扩张 |

对称算子总可闭，并且 $T\subset\overline T=T^{**}\subset T^*$。自伴算子是**极大**对称的：若 $T$ 自伴，$S\supset T$ 对称，则 $T\subset S\subset S^*\subset T^*=T$，所以 $S=T$。

**定理 1（Hellinger–Toeplitz）** 若 $D(T)=H$ 且 $T$ 对称，则 $T$ 有界。

**定理 2（自伴性的基本判别法）** 设 $T$ 是稠定对称算子。下列等价：

1. $T$ 自伴；
2. $T$ 闭，且 $\ker(T^*-i)=\ker(T^*+i)=\{0\}$；
3. $\mathrm{Ran}(T+i)=\mathrm{Ran}(T-i)=H$。

类似地，$T$ 本质自伴当且仅当 $\mathrm{Ran}(T\pm i)$ 都稠密。

证明的核心是一个恒等式：$T$ 对称时，交叉项相消，

$$\|(T\pm i)\xi\|^2=\|T\xi\|^2+\|\xi\|^2\qquad(\xi\in D(T)).$$

所以 $T\pm i$ 是单射，逆有界，并且 $T$ 闭时 $\mathrm{Ran}(T\pm i)$ 是闭子空间；再结合 $\ker(T^*\mp i)=\mathrm{Ran}(T\pm i)^\perp$ 就得到 (2)$\Leftrightarrow$(3)。(3)$\Rightarrow$(1) 的证明见题库。

**亏指标。** 对闭对称算子 $T$，令 $n_\pm=\dim\ker(T^*\mp i)$。von Neumann 的扩张理论说：

- $T$ 自伴当且仅当 $n_+=n_-=0$；
- $T$ 有自伴扩张当且仅当 $n_+=n_-$，此时自伴扩张与 $\ker(T^*-i)$ 到 $\ker(T^*+i)$ 的酉算子一一对应。

| $-i\frac{\dd}{\dd x}$ 所在的区间与定义域 | $(n_+,n_-)$ | 自伴扩张 |
| --- | --- | --- |
| $[0,1]$，$f(0)=f(1)=0$ | $(1,1)$ | 一族：$f(1)=e^{i\theta}f(0)$ |
| $[0,\infty)$，$f(0)=0$ | $(1,0)$ | 没有 |
| $\R$，从 $C_c^\infty(\R)$ 出发取闭包 | $(0,0)$ | 唯一：定义域 $H^1(\R)$ |

## 谱与谱测度

闭算子 $T$ 的**预解集** $\rho(T)$ 由使 $T-\lambda:D(T)\to H$ 为双射的 $\lambda\in\C$ 组成（由闭图像定理，逆自动有界），**谱** $\sigma(T)=\C\setminus\rho(T)$ 是闭集，但可以无界，也可以是空集或整个 $\C$。

对自伴算子 $T$：$\sigma(T)$ 是 $\R$ 的非空闭子集，且 $\|(T-\lambda)^{-1}\|\le\frac{1}{|\mathrm{Im}\,\lambda|}$。反过来，闭对称算子的谱只有四种可能：闭上半平面、闭下半平面、整个 $\C$，或 $\R$ 的子集；最后一种情形恰好对应自伴。

**谱测度**（投影值测度）是映射 $E:\mathcal B(\R)\to\{H\ \text{上的正交投影}\}$，满足 $E(\R)=1$，并且对两两不交的 Borel 集 $B_1,B_2,\dots$ 有 $E\left(\bigcup_nB_n\right)=\sum_nE(B_n)$（按强算子拓扑收敛）。由此可推出 $E(A\cap B)=E(A)E(B)$。对每个 $\xi\in H$，

$$\mu_\xi(B)=\langle E(B)\xi,\xi\rangle$$

是 $\R$ 上总质量为 $\|\xi\|^2$ 的有限 Borel 测度。对 Borel 函数 $f$ 可以定义算子 $\int f\,\dd E$：定义域是 $\{\xi:\int|f|^2\,\dd\mu_\xi<\infty\}$，并且

$$\left\langle\left(\int f\,\dd E\right)\xi,\xi\right\rangle=\int f\,\dd\mu_\xi,\qquad\left\|\left(\int f\,\dd E\right)\xi\right\|^2=\int|f|^2\,\dd\mu_\xi.$$

**定理 3（谱定理）** 设 $T$ 是 $H$ 上的自伴算子。

1. （谱测度形式）存在唯一的谱测度 $E$ 使 $T=\int_\R\lambda\,\dd E(\lambda)$。特别地 $D(T)=\{\xi:\int\lambda^2\,\dd\mu_\xi(\lambda)<\infty\}$。$E$ 的支撑恰为 $\sigma(T)$。
2. （乘法算子形式）存在有限测度空间 $(X,\mu)$、酉算子 $U:H\to L^2(X,\mu)$ 和实值可测函数 $h$，使 $UTU^{-1}=M_h$（包括定义域：$U\,D(T)=D(M_h)$）。

两种形式的关系是 $E(B)=U^{-1}M_{\chi_{h^{-1}(B)}}U$。证明思路：先处理有界自伴算子 $A$。对向量 $\xi$，$f\mapsto\langle f(A)\xi,\xi\rangle$ 是 $C(\sigma(A))$ 上的正泛函，由 Riesz 表示定理得到测度 $\mu_\xi$，而 $f\mapsto f(A)\xi$ 延拓成 $L^2(\sigma(A),\mu_\xi)$ 到循环子空间 $\overline{\{f(A)\xi\}}$ 的酉算子，把“乘以 $\lambda$”变成 $A$；再把 $H$ 分解成可数个循环子空间的直和。无界情形通过有界正规算子 $(T+i)^{-1}$（或 Cayley 变换 $(T-i)(T+i)^{-1}$）化归到有界情形。

**Borel 函数演算。** 令 $f(T)=\int f\,\dd E=U^{-1}M_{f\circ h}U$。对有界 Borel 函数，$f\mapsto f(T)$ 是 \*-同态，$\|f(T)\|\le\sup_{\lambda\in\sigma(T)}|f(\lambda)|$；若 $f_n$ 一致有界且逐点收敛到 $f$，则 $f_n(T)\to f(T)$（强收敛）。

**读出谱的信息。**

- $\lambda\in\sigma(T)$ 当且仅当对任意 $\varepsilon>0$，$E((\lambda-\varepsilon,\lambda+\varepsilon))\ne0$；
- $\lambda$ 是特征值当且仅当 $E(\{\lambda\})\ne0$，这时 $E(\{\lambda\})$ 就是到特征子空间的投影；
- 在乘法算子模型中，$\sigma(M_h)$ 是 $h$ 的本性值域。

**与概率论的对应。** 若 $\|\xi\|=1$，$\mu_\xi$ 是 $\R$ 上的概率测度。在乘法算子模型里，$h$ 就是概率空间 $(X,|U\xi|^2\,\dd\mu)$ 上的随机变量，$\mu_\xi$ 是它的分布，$\langle T\xi,\xi\rangle$ 是期望，$f(T)$ 对应 $f(h)$。自伴算子可以理解为“非交换的随机变量”。

## Stone 定理

**强连续单参数酉群**是一族酉算子 $\{U(t)\}_{t\in\R}$，满足 $U(0)=1$，$U(t+s)=U(t)U(s)$，并且对每个 $\xi$，$t\mapsto U(t)\xi$ 连续。

**定理 4（Stone）**

1. 若 $A$ 自伴，则 $U(t)=e^{itA}$（由 Borel 函数演算定义）是强连续单参数酉群。对 $\xi\in D(A)$，$U(t)\xi\in D(A)$ 且 $\frac{\dd}{\dd t}U(t)\xi=iAU(t)\xi$。
2. 在第 1 条的情形下，$D(A)$ 恰由使极限 $\lim_{t\to0}\frac{U(t)\xi-\xi}{t}$ 存在的 $\xi$ 组成，且这个极限等于 $iA\xi$。
3. 反过来，每个强连续单参数酉群都形如 $e^{itA}$，其中自伴算子 $A$ 唯一，称为这个群的**无穷小生成元**。

前两条在乘法算子模型里一目了然：$U(t)=M_{e^{ith}}$，因为 $|e^{ith}|=1$ 所以是酉的；强连续性和可导性来自控制收敛定理，后者用到 $\left|\frac{e^{ith}-1}{t}\right|\le|h|$ 和 $h\,U\xi\in L^2$。第 3 条的证明梗概：在形如 $\int\varphi(t)U(t)\xi\,\dd t$（$\varphi\in C_c^\infty(\R)$）的向量构成的稠密子空间上定义 $A=-i\frac{\dd}{\dd t}U(t)\big|_{t=0}$，验证它对称，再用定理 2 证明它本质自伴：若 $A^*\eta=i\eta$，则 $g(t)=\langle U(t)\xi,\eta\rangle$ 满足 $g'=g$，而 $|g|\le\|\xi\|\|\eta\|$ 有界，只能 $g\equiv0$，于是 $\eta=0$；$-i$ 的情形同理。

两个基本例子（记 $Q=M_x$，$P=-i\frac{\dd}{\dd x}$，都作用在 $L^2(\R)$ 上）：

$$(e^{itQ}f)(x)=e^{itx}f(x),\qquad(e^{itP}f)(x)=f(x+t).$$

即位置算子生成“相位调制”，动量算子生成平移。Fourier 变换把 $P$ 变成乘以 $k$ 的乘法算子，它正是谱定理中对角化 $P$ 的那个酉算子。

Stone 定理是量子力学的数学基石之一：Schrödinger 方程 $i\frac{\dd\psi}{\dd t}=H\psi$ 的解是 $\psi(t)=e^{-itH}\psi(0)$，演化保持范数（概率守恒）且对所有 $t\in\R$ 有定义，当且仅当 $H$ 自伴。还要注意这里只有强连续：$t\mapsto e^{itA}$ 按算子范数连续当且仅当 $A$ 有界。

# 例题

## 例 1：区间上的 $-i\frac{\dd}{\dd x}$ 及其自伴扩张

记 $H^1[0,1]$ 为 $[0,1]$ 上绝对连续且导数属于 $L^2$ 的函数全体。在 $L^2[0,1]$ 上令 $T_0f=-if'$，$D(T_0)=\{f\in H^1[0,1]:f(0)=f(1)=0\}$。已知 $T_0$ 是闭算子，且 $T_0^*f=-if'$，$D(T_0^*)=H^1[0,1]$。求亏指标，并找出一族自伴扩张及其谱。

### 解

**第一步，边界项。** 对 $f,g\in H^1[0,1]$ 分部积分：

$$\langle-if',g\rangle-\langle f,-ig'\rangle=-i\int_0^1(f'\bar g+f\bar g')\,\dd x=-i\left(f(1)\overline{g(1)}-f(0)\overline{g(0)}\right).$$

在 $D(T_0)$ 上边界项为零，所以 $T_0$ 对称。但 $D(T_0^*)=H^1[0,1]$ 严格大于 $D(T_0)$，$T_0$ 不自伴。

**第二步，亏指标。** 解 $T_0^*f=if$：$-if'=if$，$f=ce^{-x}$。解 $T_0^*f=-if$：$f=ce^{x}$。两者都属于 $H^1[0,1]$，所以 $n_+=n_-=1$，$T_0$ 有一族由单位圆周参数化的自伴扩张。

**第三步，写出扩张。** 对 $\theta\in[0,2\pi)$ 令

$$D(T_\theta)=\{f\in H^1[0,1]:f(1)=e^{i\theta}f(0)\},\qquad T_\theta f=-if'.$$

由第一步，$T_\theta$ 对称：$f(1)\overline{g(1)}=e^{i\theta}f(0)\,e^{-i\theta}\overline{g(0)}=f(0)\overline{g(0)}$。它自伴：由 $T_0\subset T_\theta$ 得 $T_\theta^*\subset T_0^*$，所以 $D(T_\theta^*)\subset H^1[0,1]$。设 $g\in D(T_\theta^*)$，则对一切 $f\in D(T_\theta)$ 边界项为零，即 $f(0)\left(e^{i\theta}\overline{g(1)}-\overline{g(0)}\right)=0$；取 $f(0)\ne0$ 得 $g(1)=e^{i\theta}g(0)$，所以 $g\in D(T_\theta)$。

**第四步，谱。** 解 $-if'=\lambda f$ 得 $f=e^{i\lambda x}$，边界条件要求 $e^{i\lambda}=e^{i\theta}$，即

$$\lambda_k=\theta+2\pi k,\qquad k\in\Z.$$

特征函数 $e^{i(\theta+2\pi k)x}$ 构成 $L^2[0,1]$ 的标准正交基，所以 $\sigma(T_\theta)=\{\theta+2\pi k:k\in\Z\}$。不同的 $\theta$ 给出不同的谱：同一个微分表达式，配上不同的边界条件，是不同的自伴算子。相对照，$T_0$ 的谱是整个 $\C$（它对称而不自伴），$T_0^*$ 的谱也是整个 $\C$（每个 $\lambda$ 都是特征值）。

## 例 2：位置算子

证明 $L^2(\R)$ 上的 $Q=M_x$（定义域 $D(Q)=\{f:xf\in L^2\}$）自伴，求它的谱、特征值和谱测度。

### 解

**自伴。** $x$ 是实函数，$Q$ 显然对称；$D(Q)\supset C_c(\R)$ 稠密。用定理 2 的第 3 条：任给 $g\in L^2$，令 $f=\frac{g}{x\pm i}$。则 $|f|\le|g|$，$|xf|=\left|\frac{x}{x\pm i}\right||g|\le|g|$，所以 $f\in D(Q)$ 且 $(Q\pm i)f=g$。于是 $\mathrm{Ran}(Q\pm i)=L^2$，$Q$ 自伴。

**谱。** 自伴算子的谱是实的。对任意 $\lambda\in\R$，取 $f_n=\sqrt n\,\chi_{[\lambda,\lambda+1/n]}$，则 $\|f_n\|=1$，而

$$\|(Q-\lambda)f_n\|^2=n\int_0^{1/n}s^2\,\dd s=\frac{1}{3n^2}\to0.$$

所以 $Q-\lambda$ 没有有界逆，$\lambda\in\sigma(Q)$。故 $\sigma(Q)=\R$。

**特征值。** 若 $(x-\lambda)f(x)=0$ 几乎处处成立，则 $f=0$ 几乎处处。$Q$ 没有特征值，谱全是连续谱。形式上的“特征函数” $\delta(x-\lambda)$ 不在 $L^2$ 里。

**谱测度。** $E(B)=M_{\chi_B}$，即把函数限制到 $B$ 上。验证：$\int\lambda\,\dd\mu_f(\lambda)=\int x|f(x)|^2\,\dd x=\langle Qf,f\rangle$，其中

$$\mu_f(B)=\langle E(B)f,f\rangle=\int_B|f(x)|^2\,\dd x.$$

当 $\|f\|=1$ 时，这正是量子力学里“粒子位置落在 $B$ 中的概率”。

## 例 3：平移群的生成元

在 $L^2(\R)$ 上令 $(U(t)f)(x)=f(x+t)$。验证它是强连续酉群并求生成元。再说明为什么 $L^2[0,\infty)$ 上的 $-i\frac{\dd}{\dd x}$（$f(0)=0$）不可能有自伴扩张。

### 解

**酉群。** 平移保持 $L^2$ 范数且可逆，$U(t)U(s)=U(t+s)$。强连续性：对 $f\in C_c(\R)$，$\|U(t)f-f\|_2\to0$（一致连续加紧支集）；一般的 $f$ 用 $C_c(\R)$ 逼近并利用 $\|U(t)\|=1$。

**生成元。** 用 Fourier 变换 $\hat f(k)=\frac{1}{\sqrt{2\pi}}\int f(x)e^{-ikx}\,\dd x$。平移变成乘以相位：$\widehat{U(t)f}(k)=e^{ikt}\hat f(k)$。所以在 Fourier 一侧 $U(t)=M_{e^{itk}}=e^{itM_k}$，生成元是 $M_k$，定义域 $\{\hat f:k\hat f\in L^2\}$。变回 $x$ 一侧，$M_k$ 对应 $-i\frac{\dd}{\dd x}$，定义域是 $H^1(\R)$。即

$$U(t)=e^{itP},\qquad P=-i\frac{\dd}{\dd x},\quad D(P)=H^1(\R).$$

也可以直接看：$\frac{\dd}{\dd t}f(x+t)\big|_{t=0}=f'(x)=i\cdot(-if')(x)$。

**半直线。** 记这个算子为 $T$，它闭且对称，伴随 $T^*$ 是定义在 $H^1[0,\infty)$ 上（不加边界条件）的 $-i\frac{\dd}{\dd x}$。严格的理由是亏指标：$T^*f=if$ 的解 $e^{-x}$ 属于 $L^2[0,\infty)$，$T^*f=-if$ 的解 $e^{x}$ 不属于，亏指标是 $(1,0)$，两者不等，所以没有自伴扩张。直观的理由来自 Stone 定理：自伴扩张会生成一个酉群，而 $-i\frac{\dd}{\dd x}$ 生成的只能是平移。在半直线上，向右平移是等距但不是满射，向左平移会把 $[0,t]$ 上的质量推出半直线、不保持范数，两个方向都做不成酉算子。半直线上只剩下等距**半群**，这是下一个知识点的主题。

# 易错点

- 只写公式不写定义域。$-i\frac{\dd}{\dd x}$ 在 $[0,1]$ 上配不同的边界条件，谱可以是 $\{2\pi k\}$、$\{\pi+2\pi k\}$，也可以是整个 $\C$。
- 把对称当成自伴。分部积分验证 $\langle T\xi,\eta\rangle=\langle\xi,T\eta\rangle$ 只证明了 $T\subset T^*$。谱定理和 Stone 定理都要求 $T=T^*$；对称而不自伴的闭算子，谱里一定有非实数。
- 随意做加法和乘法。$D(A+B)=D(A)\cap D(B)$ 可能很小，两个自伴算子的和不一定自伴，甚至不一定稠定。
- 把谱等同于特征值。位置算子和 $\R$ 上的动量算子没有任何特征值，谱却是整个 $\R$。
- 以为闭算子就有界。闭图像定理要求定义域是全空间；无界闭算子的定义域只是稠密子空间。

# 题库

## [tf] 难度1
稠定的对称算子一定是自伴算子。

= 错

### 解析
对称只是 $T\subset T^*$，自伴要求 $D(T^*)=D(T)$。$[0,1]$ 上带边界条件 $f(0)=f(1)=0$ 的 $-i\frac{\dd}{\dd x}$ 对称，但它的伴随定义在整个 $H^1[0,1]$ 上，不自伴。

## [tf] 难度1
自伴算子（无论有界与否）的谱都包含在实轴里。

= 对

### 解析
对自伴的 $T$ 和 $\lambda=a+ib$（$b\ne0$），$\|(T-\lambda)\xi\|^2=\|(T-a)\xi\|^2+b^2\|\xi\|^2$，并且 $\mathrm{Ran}(T-\lambda)=H$，所以 $T-\lambda$ 有有界逆，$\lambda\notin\sigma(T)$。

## [choice] 难度2
设线性算子 $T$ 定义在整个 Hilbert 空间 $H$ 上，且对一切 $\xi,\eta\in H$ 有 $\langle T\xi,\eta\rangle=\langle\xi,T\eta\rangle$。则

- (x) $T$ 一定有界
- ( ) $T$ 一定是紧算子
- ( ) $T$ 可以无界，只要它是闭算子
- ( ) $T$ 可以无界，只要 $H$ 不可分

### 解析
这是 Hellinger–Toeplitz 定理：全空间上有定义的对称算子是闭的，由闭图像定理有界。恒等算子有界对称但在无穷维空间上不紧。“全空间上有定义的无界闭算子”与闭图像定理矛盾，与 $H$ 是否可分无关。

## [fill] 难度2
设 $Q$ 是 $L^2(\R)$ 上的位置算子，$E$ 是它的谱测度，$\xi=\frac{1}{\sqrt2}\chi_{[0,2]}$。则 $\langle E([1,5])\xi,\xi\rangle=$ ____

= 1/2

### 解析
$E(B)$ 是乘以 $\chi_B$，所以 $\langle E([1,5])\xi,\xi\rangle=\int_1^5|\xi(x)|^2\,\dd x=\int_1^2\frac12\,\dd x=\frac12$。这是处于状态 $\xi$ 的粒子位置落在 $[1,5]$ 中的概率。

## [fill] 难度3
设 $A$ 是自伴算子，$\sigma(A)=[0,\infty)$。则 $\|(A+4)^{-1}\|=$ ____

= 1/4

### 解析
由函数演算，$(A+4)^{-1}=f(A)$，$f(\lambda)=\frac{1}{\lambda+4}$。对自伴算子，$\|f(A)\|$ 等于 $|f|$ 在谱上的上确界（$f$ 连续时），即 $\sup_{\lambda\ge0}\frac{1}{\lambda+4}=\frac14$。一般地，预解式的范数等于到谱的距离的倒数。

## [choice] 难度3
在 $L^2[0,1]$ 上考虑 $Tf=-if'$。下列哪个定义域使 $T$ 成为自伴算子？（$H^1[0,1]$ 表示绝对连续且导数平方可积的函数。）

- ( ) $\{f\in H^1[0,1]:f(0)=f(1)=0\}$
- ( ) $H^1[0,1]$（不加边界条件）
- (x) $\{f\in H^1[0,1]:f(1)=-f(0)\}$
- ( ) $\{f\in H^1[0,1]:f(1)=2f(0)\}$

### 解析
边界项是 $-i\left(f(1)\overline{g(1)}-f(0)\overline{g(0)}\right)$。条件 $f(1)=-f(0)$ 是 $f(1)=e^{i\theta}f(0)$ 中 $\theta=\pi$ 的情形，给出自伴算子。两端都为零时算子对称但伴随的定义域更大；不加边界条件时边界项不为零，不对称；$f(1)=2f(0)$ 时边界项是 $-3i\,f(0)\overline{g(0)}$，也不对称，因为 $|2|\ne1$。

## [multi] 难度3
设 $T$ 是 Hilbert 空间上的稠定算子。下列结论中总成立的有

- (x) $T^*$ 是闭算子
- (x) 若 $T$ 对称，则 $T$ 可闭
- ( ) 若 $T$ 对称且闭，则 $T$ 自伴
- (x) 若 $T$ 自伴，$S$ 是 $T$ 的对称扩张，则 $S=T$

### 解析
伴随算子的图是一个正交补的像，总是闭的。对称算子满足 $T\subset T^*$，而 $T^*$ 闭，所以 $T$ 可闭。自伴算子极大对称：$T\subset S\subset S^*\subset T^*=T$。“对称且闭就自伴”不对：$[0,1]$ 上带边界条件 $f(0)=f(1)=0$ 的 $-i\frac{\dd}{\dd x}$ 闭且对称，亏指标是 $(1,1)$，不自伴。

## [choice] 难度3
在 $L^2(\R)$ 上令 $(U(t)f)(x)=f(x-t)$。按 $U(t)=e^{itA}$ 的约定，它的生成元 $A$ 是

- ( ) $-i\frac{\dd}{\dd x}$
- (x) $i\frac{\dd}{\dd x}$
- ( ) $\frac{\dd}{\dd x}$
- ( ) $-\frac{\dd^2}{\dd x^2}$

### 解析
$iAf=\frac{\dd}{\dd t}f(x-t)\big|_{t=0}=-f'$，所以 $Af=if'$。$-i\frac{\dd}{\dd x}$ 生成的是反方向的平移 $f(x+t)$。$\frac{\dd}{\dd x}$ 是反对称的（$\langle f',g\rangle=-\langle f,g'\rangle$），不是自伴算子，不能充当 Stone 定理意义下的生成元。

## [tf] 难度3
若 $A$ 是无界的自伴算子，则 $t\mapsto e^{itA}$ 按算子范数连续。

= 错

### 解析
$\sigma(A)$ 无界，取 $\lambda_n\in\sigma(A)$，$|\lambda_n|\to\infty$，令 $t_n=\pi/\lambda_n\to0$。由函数演算，$\|e^{it_nA}-1\|\ge|e^{it_n\lambda_n}-1|=2$。所以 $e^{itA}$ 在 $t=0$ 处不按范数连续。Stone 定理里的连续性只能是强连续。

## [choice] 难度4
在 $L^2[0,\infty)$ 上令 $Tf=-if'$，$D(T)=\{f\in H^1[0,\infty):f(0)=0\}$，这是闭对称算子，$T^*f=-if'$，$D(T^*)=H^1[0,\infty)$。关于 $T$ 的自伴扩张，正确的是

- (x) $T$ 没有自伴扩张
- ( ) $T$ 本身就是自伴的
- ( ) $T$ 恰有一个自伴扩张
- ( ) $T$ 有一族由 $e^{i\theta}$ 参数化的自伴扩张

### 解析
$T^*f=if$ 的解是 $e^{-x}$，属于 $L^2[0,\infty)$；$T^*f=-if$ 的解是 $e^{x}$，不平方可积。亏指标是 $(1,0)$，两者不等，所以没有自伴扩张。“一族由 $e^{i\theta}$ 参数化的扩张”是有限区间 $[0,1]$ 上亏指标 $(1,1)$ 时的情形。

## [open] 难度4
证明 Hellinger–Toeplitz 定理：若线性算子 $T:H\to H$ 对一切 $\xi,\eta\in H$ 满足 $\langle T\xi,\eta\rangle=\langle\xi,T\eta\rangle$，则 $T$ 有界。

### 解析
由闭图像定理，只需证 $T$ 是闭算子。设 $\xi_n\to\xi$ 且 $T\xi_n\to\eta$。对任意 $\zeta\in H$，

$$\langle\eta,\zeta\rangle=\lim_n\langle T\xi_n,\zeta\rangle=\lim_n\langle\xi_n,T\zeta\rangle=\langle\xi,T\zeta\rangle=\langle T\xi,\zeta\rangle.$$

$\zeta$ 任意，所以 $\eta=T\xi$，图是闭的。$T$ 定义在整个 Banach 空间 $H$ 上且闭，因而有界。

注意证明里“$T\zeta$ 对每个 $\zeta\in H$ 都有意义”用得很要紧：一旦定义域不是全空间，第二个等号后面的式子就只对 $\zeta\in D(T)$ 成立，结论也不再成立。

## [open] 难度5
设 $T$ 是 Hilbert 空间 $H$ 上的稠定对称算子，且 $\mathrm{Ran}(T+i)=\mathrm{Ran}(T-i)=H$。证明 $T$ 自伴。

### 解析
$T$ 对称即 $T\subset T^*$，只需证 $D(T^*)\subset D(T)$。

**第一步，$\ker(T^*-i)=\{0\}$。** 设 $T^*\eta=i\eta$。对任意 $\xi\in D(T)$，

$$\langle(T+i)\xi,\eta\rangle=\langle\xi,T^*\eta\rangle+i\langle\xi,\eta\rangle=\langle\xi,i\eta\rangle+i\langle\xi,\eta\rangle=-i\langle\xi,\eta\rangle+i\langle\xi,\eta\rangle=0.$$

所以 $\eta\perp\mathrm{Ran}(T+i)=H$，$\eta=0$。

**第二步，把 $D(T^*)$ 中的元素拉回 $D(T)$。** 任取 $\eta\in D(T^*)$。因为 $\mathrm{Ran}(T-i)=H$，存在 $\xi\in D(T)$ 使

$$(T-i)\xi=(T^*-i)\eta.$$

又 $T\subset T^*$，左边等于 $(T^*-i)\xi$。于是 $(T^*-i)(\eta-\xi)=0$，由第一步 $\eta-\xi=0$，即 $\eta=\xi\in D(T)$。

所以 $D(T^*)=D(T)$，$T=T^*$。证明中两个值域条件各用了一次：$\mathrm{Ran}(T+i)=H$ 给出 $T^*-i$ 是单射，$\mathrm{Ran}(T-i)=H$ 提供原像。只有其中一个成立是不够的，半直线上的 $-i\frac{\dd}{\dd x}$（亏指标 $(1,0)$）就是例子。
