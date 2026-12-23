---
id: g-pde-hyperbolic
summary: 用能量估计证明双曲方程的有限传播速度，并建立对称双曲组在 $H^s$ 中的局部适定性。
---

# 直觉

波方程 $u_{tt}=\Delta u$ 与热方程只差一个时间导数，性格却截然相反。热方程把一切抹平、瞬间传遍全空间、只能向前解；波方程**不光滑化**（初值有尖角，解就一直带着尖角沿特征线传播）、扰动以**有限速度**传播、时间可逆、能量守恒。把 $t$ 换成 $-t$ 方程不变，所以它不可能偏爱光滑性：如果向前演化能提高正则性，倒过来就会降低正则性，矛盾。

双曲方程的基本工具仍是能量方法，只是乘子从 $u$ 换成 $u_t$：

$$\frac{\dd}{\dd t}\,\frac12\int\big(u_t^2+|\nabla u|^2\big)\dd x=\int u_t\big(u_{tt}-\Delta u\big)\dd x.$$

把同样的计算放在一个以光速收缩的球上，边界项的符号恰好有利，就得到有限传播速度：一点处的解只依赖于初始时刻“依赖域”里的数据。

对一阶方程组，这套方法能运转的结构条件是**对称性**：系数矩阵对称时，最高阶项 $\int(A^j\partial_ju,u)$ 可以分部积分成低阶项，能量估计才能闭合。物理上的波动方程（Maxwell 方程、弹性力学方程、可压缩 Euler 方程）几乎都可以写成对称双曲组。对拟线性的情形，系数依赖于解本身，能量估计只能在解的梯度有界的前提下闭合，而梯度的有界性又要靠足够高阶的 Sobolev 范数经嵌入定理来保证——由此产生正则性门槛 $s>\frac n2+1$，以及“只能保证局部存在”的结论。

# 讲解

## 二阶双曲方程的弱解与能量

在有界区域 $\Omega$ 上考虑 $u_{tt}+Lu=f$，$u|_{\partial\Omega}=0$，$u(0)=g$，$u_t(0)=h$，其中 $L$ 是散度型一致椭圆算子（系数足够光滑）。弱解的空间是

$$\mathbf u\in L^2(0,T;H_0^1),\qquad\mathbf u'\in L^2(0,T;L^2),\qquad\mathbf u''\in L^2(0,T;H^{-1}),$$

满足 $\langle\mathbf u'',v\rangle+B[\mathbf u,v;t]=(f,v)$（$\forall v\in H_0^1$，几乎所有 $t$）。

> **定理** 设 $g\in H_0^1(\Omega)$，$h\in L^2(\Omega)$，$f\in L^2(0,T;L^2)$。则存在唯一的弱解，并且
> $$\operatorname*{ess\,sup}_{0\le t\le T}\big(\|\mathbf u(t)\|_{H_0^1}+\|\mathbf u'(t)\|_{L^2}\big)\le C\big(\|g\|_{H_0^1}+\|h\|_{L^2}+\|f\|_{L^2(0,T;L^2)}\big).$$

证明仍是 Galerkin 方法，能量估计来自在近似方程中乘以 $\mathbf u_m'$。注意估计的形状：**解与数据在同一个正则性层次上**，没有增益。相应地，若 $(g,h)\in H^{k+1}\times H^k$（并满足相容性条件），则 $\mathbf u\in C([0,T];H^{k+1})\cap C^1([0,T];H^k)$；正则性被传播而不被提高。

对 $\R^n$ 上的波方程 $u_{tt}-\Delta u=0$，能量 $E(t)=\frac12\int_{\R^n}(u_t^2+|\nabla u|^2)\dd x$ 守恒。

## 有限传播速度

> **定理** 设 $u\in C^2(\R^n\times[0,\infty))$ 满足 $u_{tt}-\Delta u=0$。若在球 $B(x_0,t_0)$ 上 $u(\cdot,0)=u_t(\cdot,0)=0$，则 $u\equiv0$ 于锥
> $$K(x_0,t_0)=\{(x,t):0\le t\le t_0,\ |x-x_0|\le t_0-t\}.$$

等价的说法：$u(x_0,t_0)$ 只依赖于初值在**依赖域** $\overline{B(x_0,t_0)}$ 上的限制；支在集合 $D$ 上的初始扰动在时刻 $t$ 只影响到 $D$ 的 $t$-邻域（**影响域**）。若波速为 $c$（方程 $u_{tt}-c^2\Delta u=0$），球的半径换成 $ct_0$。

证明用局部能量 $e(t)=\frac12\int_{B(x_0,t_0-t)}(u_t^2+|\nabla u|^2)\dd x$，证明 $e'(t)\le0$（见题库）。这个证明不依赖于解的显式公式，因此对变系数方程 $u_{tt}-\partial_j(a^{ij}\partial_iu)=0$ 同样有效，传播速度不超过 $\sup\sqrt{\lambda_{\max}(a^{ij})}$。

## 对称双曲组

考虑未知函数 $u:\R^n\times[0,T]\to\R^N$ 的一阶方程组

$$A^0(x,t)\,\partial_tu+\sum_{j=1}^nA^j(x,t)\,\partial_ju+B(x,t)u=f.$$

称它是**对称双曲**的（Friedrichs），若 $A^0,A^1,\dots,A^n$ 都是对称矩阵，且 $A^0\ge c_0I$（$c_0>0$）。系数假设光滑有界。

> **命题（$L^2$ 能量估计）** 光滑且在空间无穷远处衰减的解满足
> $$\frac{\dd}{\dd t}\int(A^0u,u)\dd x=\int\Big(\big(\partial_tA^0+\textstyle\sum_j\partial_jA^j-B-B^T\big)u,u\Big)\dd x+2\int(f,u)\dd x,$$
> 从而 $\|u(t)\|_{L^2}\le C_T\big(\|u(0)\|_{L^2}+\int_0^t\|f(\tau)\|_{L^2}\dd\tau\big)$。

对称性的作用是 $2(A^j\partial_ju,u)=\partial_j(A^ju,u)-((\partial_jA^j)u,u)$：最高阶项变成一个散度加上零阶项。对 $\partial^\alpha u$（$|\alpha|\le s$）重复，换位子 $[\partial^\alpha,A^j]\partial_ju$ 至多含 $u$ 的 $|\alpha|$ 阶导数，于是得到 $H^s$ 估计。有了先验估计，线性问题的存在性可由对偶论证、磨光或添加人工粘性得到。

对称双曲组同样有有限传播速度，速度不超过矩阵 $(A^0)^{-1}\sum_j\nu_jA^j$（$|\nu|=1$）的特征值的最大模。

**对称性不能随意去掉。** 常系数方程组 $u_t+Au_x=0$ 在 $L^2$ 中适定，当且仅当 $A$ 有实特征值且可对角化（等价于可对称化：存在正定的 $A^0$ 使 $A^0A$ 对称）。特征值为复数时（如 Cauchy–Riemann 方程组）高频分量指数增长，Cauchy 问题不适定；特征值实但 $A$ 有 Jordan 块时，解要损失导数。

## 拟线性对称双曲组的局部适定性

现在让系数依赖于解：

$$A^0(u)\,\partial_tu+\sum_{j=1}^nA^j(u)\,\partial_ju=F(u),\qquad u(\cdot,0)=u_0,$$

$A^\mu$、$F$ 光滑，$F(0)=0$（这样 $u\in H^s(\R^n)$ 时 $F(u)\in H^s(\R^n)$），$A^\mu(u)$ 对称，$A^0(u)$ 正定。

> **定理（Kato；Majda）** 设 $s>\frac n2+1$，$u_0\in H^s(\R^n)$。则存在 $T>0$（只依赖于 $\|u_0\|_{H^s}$ 的上界）与唯一的解
> $$u\in C([0,T];H^s)\cap C^1([0,T];H^{s-1}).$$
> 解连续依赖于初值（$H^s\to C([0,T];H^s)$）。若最大存在时间 $T^*<\infty$，则 $\limsup_{t\to T^*}\|u(t)\|_{W^{1,\infty}}=\infty$。

**证明的骨架**

1. **先验估计。** 对方程作用 $\partial^\alpha$（$|\alpha|\le s$）并做能量估计，用 Moser 型换位子估计 $\|[\partial^\alpha,A^j(u)]\partial_ju\|_{L^2}\le C(\|u\|_{W^{1,\infty}})\|u\|_{H^s}$，得
$$\frac{\dd}{\dd t}\|u\|_{H^s}^2\le C\big(\|u\|_{W^{1,\infty}}\big)\|u\|_{H^s}^2.$$
2. **闭合。** 由 Sobolev 嵌入 $H^{s-1}\subset L^\infty$（需要 $s-1>\frac n2$），$\|u\|_{W^{1,\infty}}\le C\|u\|_{H^s}$。于是 $y=\|u\|_{H^s}^2$ 满足常微分不等式 $y'\le\Phi(y)y$，在只依赖于 $y(0)$ 的时间区间上有界。
3. **迭代。** 解线性问题 $A^0(u^k)\partial_tu^{k+1}+\sum_jA^j(u^k)\partial_ju^{k+1}=F(u^k)$。序列 $\{u^k\}$ 在高范数 $C([0,T];H^s)$ 中有界，在低范数 $C([0,T];L^2)$ 中压缩；插值给出在 $H^{s'}$（$s'<s$）中收敛。
4. **唯一性**：对两个解之差作 $L^2$ 能量估计。

“高范数有界 + 低范数压缩”是拟线性问题的典型手法：差的方程含有 $(A(u)-A(v))\partial_jv$，估计它要用到 $v$ 多一阶的导数，所以无法在 $H^s$ 中直接压缩。

**一般只有局部解。** 最简单的拟线性对称双曲“组”是 Burgers 方程 $u_t+uu_x=0$（$N=n=1$）：只要初值某处 $u_0'<0$，$u_x$ 就在有限时间内趋于 $-\infty$，与延拓准则一致。奇点形成之后如何继续，是守恒律与激波理论的主题。

# 例题

## 例 1：把波方程写成对称双曲组

把 $\R^2$ 上的波方程 $u_{tt}-\Delta u=0$ 写成一阶对称双曲组，并求其传播速度。

### 解

**引入新未知量。** 令 $v=(v_0,v_1,v_2)=(u_t,\partial_1u,\partial_2u)$。波方程给出 $\partial_tv_0=\partial_1v_1+\partial_2v_2$；混合偏导数相等给出 $\partial_tv_1=\partial_1v_0$，$\partial_tv_2=\partial_2v_0$。

**矩阵形式。** $\partial_tv-A^1\partial_1v-A^2\partial_2v=0$，其中

$$A^1=\begin{pmatrix}0&1&0\\1&0&0\\0&0&0\end{pmatrix},\qquad A^2=\begin{pmatrix}0&0&1\\0&0&0\\1&0&0\end{pmatrix}.$$

$A^0=I$，$A^1,A^2$ 对称，所以是对称双曲组。它的 $L^2$ 能量 $\int|v|^2=\int(u_t^2+|\nabla u|^2)$ 正是波方程的能量，守恒律 $\frac{\dd}{\dd t}\int|v|^2=0$ 就是能量守恒。

**传播速度。** 对单位向量 $\nu$，$A(\nu)=\nu_1A^1+\nu_2A^2=\begin{pmatrix}0&\nu_1&\nu_2\\\nu_1&0&0\\\nu_2&0&0\end{pmatrix}$，特征多项式 $\det(\lambda I-A(\nu))=\lambda^3-\lambda(\nu_1^2+\nu_2^2)=\lambda(\lambda^2-1)$，特征值 $0,\pm1$。最大模为 $1$，与波方程的传播速度一致。特征值 $0$ 对应约束 $\partial_1v_2=\partial_2v_1$（$v$ 的空间部分是梯度），它被演化保持。

## 例 2：Burgers 方程的 $H^2$ 先验估计

设 $u$ 是 $u_t+uu_x=0$ 在 $\R$ 上的光滑、在无穷远处衰减的解。证明

$$\frac{\dd}{\dd t}\|u\|_2^2=0,\qquad\frac{\dd}{\dd t}\|u_x\|_2^2=-\int u_x^3\dd x,\qquad\frac{\dd}{\dd t}\|u_{xx}\|_2^2=-5\int u_xu_{xx}^2\dd x,$$

并由此解释正则性门槛与延拓准则。

### 解

**零阶。** $\frac{\dd}{\dd t}\int u^2=-2\int u^2u_x=-\frac23\int(u^3)_x=0$。

**一阶。** 对方程求导：$u_{xt}=-u_x^2-uu_{xx}$。于是

$$\frac12\frac{\dd}{\dd t}\int u_x^2=-\int u_x^3-\int u\,u_xu_{xx}=-\int u_x^3-\int u\Big(\frac{u_x^2}{2}\Big)_x=-\int u_x^3+\frac12\int u_x^3=-\frac12\int u_x^3.$$

关键在第二项：$u\,\partial_x(\cdot)$ 型的最高阶项经分部积分把导数从高阶项转移到系数 $u$ 上，这就是“对称性”在标量情形的体现。

**二阶。** $u_{xxt}=-3u_xu_{xx}-uu_{xxx}$，同样处理 $\int u\,u_{xx}u_{xxx}=-\frac12\int u_xu_{xx}^2$：

$$\frac12\frac{\dd}{\dd t}\int u_{xx}^2=-3\int u_xu_{xx}^2+\frac12\int u_xu_{xx}^2=-\frac52\int u_xu_{xx}^2.$$

**结论。** 三式相加，$y(t)=\|u(t)\|_{H^2}^2$ 满足 $y'\le5\|u_x\|_{L^\infty}y$。

- 延拓准则：$y(t)\le y(0)\exp\big(5\int_0^t\|u_x\|_\infty\big)$。只要 $\int_0^{T}\|u_x\|_{L^\infty}\dd t<\infty$，$H^2$ 范数就不会爆破；解的破裂只能是梯度爆破。
- 闭合：$n=1$ 时 $s=2>\frac n2+1=\frac32$，嵌入 $H^1(\R)\subset L^\infty$ 给出 $\|u_x\|_\infty\le C\|u\|_{H^2}$，于是 $y'\le Cy^{3/2}$。解这个不等式，$y$ 在 $0\le t<\frac{2}{C\sqrt{y(0)}}$ 上有界：存在时间与 $\|u_0\|_{H^2}$ 成反比。若只有 $u\in H^1$，$\|u_x\|_\infty$ 无法控制，估计不能闭合。

# 易错点

- 期待波方程有光滑化效应。$(g,h)\in H^1\times L^2$ 的解一般不比这更光滑；一维的 d'Alembert 公式 $u=\frac12[g(x+t)+g(x-t)]+\cdots$ 清楚地表明奇性沿特征线原样传播。
- 把“有限传播速度”与“Huygens 原理”混为一谈。前者说依赖域是整个实心球，在任何维数成立；后者（依赖域只是球面）只在 $n\ge3$ 的奇数维成立。
- 认为实特征值就足以保证适定性。$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 特征值实但不可对角化，解为 $u_1=g_1(x-t)-t\,g_2'(x-t)$，损失一阶导数。
- 把局部适定性的门槛记成 $s>\frac n2$。$s>\frac n2$ 只保证 $u\in L^\infty$；拟线性方程需要控制 $\nabla u\in L^\infty$，所以是 $s>\frac n2+1$。
- 以为初值光滑、小就一定有整体解。对拟线性双曲方程，一维时任意小的光滑初值一般都会在有限时间破裂；整体存在需要额外的结构（色散衰减加上零条件等）。

# 题库

## [tf] 难度2
若初值 $(g,h)\in H^1(\R^n)\times L^2(\R^n)$，则波方程 $u_{tt}-\Delta u=0$ 的解在 $t>0$ 时属于 $C^\infty$。

= 错

### 解析
波方程没有光滑化效应。方程关于时间可逆：若 $t>0$ 时解总是光滑的，把某个 $t_1>0$ 时刻的光滑状态作为初值反向演化，就会从光滑数据产生不光滑的解，与正则性的传播矛盾。一维的例子：$g$ 有尖角、$h=0$ 时，$u=\frac12[g(x+t)+g(x-t)]$ 永远带着两个尖角。

## [fill] 难度2
在 $\R^3$ 上，拟线性对称双曲组的经典局部适定性定理要求初值属于 $H^s$，$s>\frac n2+1=$ ____

= 5/2

### 解析
$n=3$ 时 $\frac n2+1=\frac52$。这个门槛保证 $H^{s-1}\subset L^\infty$，从而 $\|\nabla u\|_{L^\infty}\le C\|u\|_{H^s}$，能量估计才能闭合。

## [choice] 难度3
设 $u(x,t)$ 是 $u_{tt}-4u_{xx}=0$ 在 $\R\times[0,\infty)$ 上的解。点 $(x,t)=(3,1)$ 的依赖域，即初值 $u(\cdot,0)$、$u_t(\cdot,0)$ 在其上的限制足以决定 $u(3,1)$ 的最小闭区间，是

- (x) $[1,5]$
- ( ) $[2,4]$
- ( ) $[-1,7]$
- ( ) $[\frac52,\frac72]$

### 解析
方程是 $u_{tt}-c^2u_{xx}=0$，$c=2$。依赖域是 $[x_0-ct_0,x_0+ct_0]=[3-2,3+2]=[1,5]$。$[2,4]$ 对应把波速当成 $1$；$[-1,7]$ 对应把波速当成 $4$（忘记开方）。

## [multi] 难度3
常系数方程组 $u_t+Au_x=0$（$u\in\R^2$）的 Cauchy 问题在 $L^2$ 中适定，当且仅当 $A$ 有实特征值且可对角化（此时称方程组是强双曲的）。下列矩阵 $A$ 中满足这一条件的有

- (x) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
- ( ) $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$
- (x) $\begin{pmatrix}1&2\\2&-3\end{pmatrix}$
- ( ) $\begin{pmatrix}1&1\\0&1\end{pmatrix}$

### 解析
实对称矩阵总有实特征值且可对角化，所以 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$（对应一维波方程）与 $\begin{pmatrix}1&2\\2&-3\end{pmatrix}$ 满足条件。$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ 的特征值是 $\pm i$：方程组等价于 Cauchy–Riemann 方程组，是椭圆的，初值问题不适定。$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的特征值为 $1$（二重）但不可对角化，解 $u_1=g_1(x-t)-t\,g_2'(x-t)$ 的 $L^2$ 范数不能被初值的 $L^2$ 范数控制。

## [tf] 难度3
设 $u$ 是 $u_{tt}-\Delta u=0$ 在 $\R^n\times[0,\infty)$ 上的光滑解，初值有紧支集。则 $E(t)=\frac12\int_{\R^n}\big(u_t^2+|\nabla u|^2\big)\dd x$ 与 $t$ 无关。

= 对

### 解析
由有限传播速度，每个时刻 $u(\cdot,t)$ 仍有紧支集，分部积分没有边界项：$E'(t)=\int(u_tu_{tt}+\nabla u\cdot\nabla u_t)=\int u_t(u_{tt}-\Delta u)=0$。

## [choice] 难度4
拟线性对称双曲组的局部适定性定理中，条件 $s>\frac n2+1$ 的根本作用是

- (x) 保证 $\|\nabla u\|_{L^\infty}\le C\|u\|_{H^s}$，使依赖于 $\|u\|_{W^{1,\infty}}$ 的能量不等式闭合
- ( ) 保证 $H^s(\R^n)$ 到 $L^2(\R^n)$ 的嵌入是紧的，从而可以抽取收敛子列
- ( ) 保证初值是实解析的，从而可以使用 Cauchy–Kovalevskaya 定理
- ( ) 保证解在 $t>0$ 时获得额外的光滑性

### 解析
$H^s$ 能量估计的形式是 $\frac{\dd}{\dd t}\|u\|_{H^s}^2\le C(\|u\|_{W^{1,\infty}})\|u\|_{H^s}^2$，系数里出现解的梯度的上确界。要用 $H^s$ 范数本身控制它，需要 $H^{s-1}\subset L^\infty$，即 $s-1>\frac n2$。其余选项都不对：$\R^n$ 上 $H^s\subset L^2$ 不紧；$H^s$ 函数远非解析；双曲方程不光滑化。

## [open] 难度4
设 $u\in C^2(\R^n\times[0,\infty))$ 满足 $u_{tt}-\Delta u=0$，且在球 $B(x_0,t_0)$ 上 $u(\cdot,0)=u_t(\cdot,0)=0$。用局部能量 $e(t)=\frac12\int_{B(x_0,t_0-t)}\big(u_t^2+|\nabla u|^2\big)\dd x$ 证明 $u\equiv0$ 于锥 $K(x_0,t_0)=\{0\le t\le t_0,\ |x-x_0|\le t_0-t\}$。

### 解析
记 $B_t=B(x_0,t_0-t)$，$0\le t<t_0$。球的半径以单位速度减小，所以对 $t$ 求导时除了积分号下求导，还有一个边界项（余面积公式）：

$$e'(t)=\int_{B_t}\big(u_tu_{tt}+\nabla u\cdot\nabla u_t\big)\dd x-\frac12\int_{\partial B_t}\big(u_t^2+|\nabla u|^2\big)\dd S.$$

对第二项分部积分：$\int_{B_t}\nabla u\cdot\nabla u_t=-\int_{B_t}\Delta u\,u_t+\int_{\partial B_t}\frac{\partial u}{\partial\nu}u_t\dd S$。代入并用方程 $u_{tt}-\Delta u=0$：

$$e'(t)=\int_{\partial B_t}\Big(\frac{\partial u}{\partial\nu}u_t-\frac12u_t^2-\frac12|\nabla u|^2\Big)\dd S.$$

由 $\big|\frac{\partial u}{\partial\nu}u_t\big|\le|\nabla u||u_t|\le\frac12u_t^2+\frac12|\nabla u|^2$，被积函数非正，故 $e'(t)\le0$。

初始时刻在 $B(x_0,t_0)$ 上 $u=0$（从而 $\nabla u=0$）且 $u_t=0$，所以 $e(0)=0$。又 $e\ge0$，于是 $e(t)\equiv0$：在锥 $K$ 内 $u_t=0$、$\nabla u=0$，$u$ 在 $K$ 内为常数，由初值知这个常数是 $0$。

边界项的符号之所以有利，正因为球以波速 $1$ 收缩；若收缩得更慢，$-\frac12(u_t^2+|\nabla u|^2)$ 的系数变小，就压不住能流 $\frac{\partial u}{\partial\nu}u_t$。

## [open] 难度4
设 $A^0,A^1,\dots,A^n,B$ 是 $\R^n\times[0,T]$ 上光滑有界（各阶导数有界）的 $N\times N$ 矩阵函数，$A^\mu$ 对称，$A^0\ge c_0I$。设 $u$ 是 $A^0\partial_tu+\sum_jA^j\partial_ju+Bu=0$ 的光滑解，对每个 $t$ 关于 $x$ 有紧支集。证明存在常数 $C$ 使 $\|u(t)\|_{L^2}\le Ce^{Ct}\|u(0)\|_{L^2}$，并由此得到解的唯一性。

### 解析
令 $E(t)=\int(A^0u,u)\dd x$。由 $A^0$ 对称，

$$\partial_t(A^0u,u)=((\partial_tA^0)u,u)+2(A^0\partial_tu,u)=((\partial_tA^0)u,u)-2\sum_j(A^j\partial_ju,u)-2(Bu,u).$$

由 $A^j$ 对称，$\partial_j(A^ju,u)=((\partial_jA^j)u,u)+2(A^j\partial_ju,u)$，即 $2(A^j\partial_ju,u)=\partial_j(A^ju,u)-((\partial_jA^j)u,u)$。对 $x$ 积分，散度项因紧支集而消失：

$$E'(t)=\int\Big(\big(\partial_tA^0+\textstyle\sum_j\partial_jA^j-2B\big)u,u\Big)\dd x\le M\|u(t)\|_{L^2}^2,$$

其中 $M$ 是 $\partial_tA^0+\sum_j\partial_jA^j-2B$ 的范数的上确界。由 $A^0\ge c_0I$ 得 $c_0\|u\|_{L^2}^2\le E\le\|A^0\|_\infty\|u\|_{L^2}^2$，于是 $E'\le\frac{M}{c_0}E$，Gronwall 不等式给出 $E(t)\le e^{Mt/c_0}E(0)$，即

$$\|u(t)\|_{L^2}^2\le\frac{\|A^0\|_\infty}{c_0}\,e^{Mt/c_0}\|u(0)\|_{L^2}^2.$$

唯一性：方程线性，两个（满足假设的）解之差仍是解，初值为零，故恒为零。

证明里对称性用了两次，都是为了把含 $\partial u$ 的二次型写成全导数加零阶项。若 $A^j$ 不对称，$(A^j\partial_ju,u)$ 的反对称部分无法分部积分，就得不到只含 $\|u\|_{L^2}$ 的估计。
