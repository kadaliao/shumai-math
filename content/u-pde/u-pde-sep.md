---
id: u-pde-sep
summary: 分离变量把偏微分方程化为常微分方程的特征值问题，解按特征函数展开；S–L 理论保证特征函数正交完备。
---

# 直觉

拨动吉他的一根弦，听到的不是杂音，而是一个确定的音高加上一串泛音。原因是两端固定的弦有一族特别简单的振动方式：整根弦按固定的形状同步地上下振动，形状不变，只是振幅随时间按正弦规律变化。这样的运动叫**驻波**，形状只能是 $\sin\dfrac{n\pi x}{L}$ 中的一个，$n=1$ 是基音，$n=2,3,\dots$ 是泛音。

```plot
y = sin(x)
y = sin(2x)
y = sin(3x)
x: 0, 3.1416
y: -1.2, 1.2
```

图中是 $L=\pi$ 时的前三个振型。它们有三个重要特点：都满足边界条件（两端为零）；第 $n$ 个在弦的内部恰有 $n-1$ 个不动的点（节点）；彼此正交。

驻波的数学形式是 $u(x,t)=X(x)T(t)$，空间和时间的依赖“分离”开了。**分离变量法**的想法是：先找出所有这种形式的特解，它们各自满足一个常微分方程；再利用方程是线性的，把无穷多个特解叠加起来去凑初始条件。能凑出任意的初始形状吗？这等于问：任意函数能否展开成 $\sin\dfrac{n\pi x}{L}$ 的级数。这正是 Fourier 级数回答过的问题。

线性代数里有一个完全平行的故事：解 $x'=Ax$（$A$ 实对称）时，先求特征向量 $v_n$，特解是 $e^{\lambda_nt}v_n$，任意初值按特征向量展开。分离变量法就是把矩阵 $A$ 换成微分算子 $\dfrac{\dd^2}{\dd x^2}$，特征向量换成**特征函数**。Sturm–Liouville 理论说明，在很一般的条件下，这样的微分算子和实对称矩阵一样好：特征值是实的，特征函数正交，并且足够多。

# 讲解

## 分离变量法的四个步骤

以有限杆的热传导为例：

$$u_t=ku_{xx}\ (0<x<L,\ t>0),\qquad u(0,t)=u(L,t)=0,\qquad u(x,0)=\varphi(x).$$

**第一步：分离变量。** 设 $u=X(x)T(t)$，代入方程得 $XT'=kX''T$，两边除以 $kXT$：

$$\frac{T'(t)}{kT(t)}=\frac{X''(x)}{X(x)}.$$

左边只依赖 $t$，右边只依赖 $x$，两者相等只能都等于同一个常数，记作 $-\lambda$。于是

$$X''+\lambda X=0,\qquad T'+k\lambda T=0.$$

**第二步：解特征值问题。** 边界条件 $u(0,t)=u(L,t)=0$ 要求 $X(0)=X(L)=0$。问题变成：对哪些 $\lambda$，

$$X''+\lambda X=0,\qquad X(0)=X(L)=0$$

有非零解？这样的 $\lambda$ 叫**特征值**，对应的非零解叫**特征函数**。分三种情形：

- $\lambda<0$：记 $\lambda=-\nu^2$，$X=Ae^{\nu x}+Be^{-\nu x}$，由两个边界条件只能 $A=B=0$；
- $\lambda=0$：$X=Ax+B$，同样只有零解；
- $\lambda>0$：记 $\lambda=\mu^2$，$X=A\cos\mu x+B\sin\mu x$。$X(0)=0$ 给出 $A=0$；$X(L)=B\sin\mu L=0$，要 $B\ne0$ 必须 $\mu L=n\pi$。

所以

$$\lambda_n=\left(\frac{n\pi}{L}\right)^2,\qquad X_n(x)=\sin\frac{n\pi x}{L},\qquad n=1,2,3,\dots$$

**第三步：解关于 $t$ 的方程。** $T_n'=-k\lambda_nT_n$，$T_n(t)=e^{-k\lambda_nt}$。

**第四步：叠加并确定系数。** 每个 $X_nT_n$ 都满足方程和边界条件，由线性，

$$u(x,t)=\sum_{n=1}^{\infty}b_n\,e^{-k(n\pi/L)^2t}\sin\frac{n\pi x}{L}$$

也满足。令 $t=0$：$\varphi(x)=\sum b_n\sin\dfrac{n\pi x}{L}$，这是 $\varphi$ 的正弦级数，由正交性

$$b_n=\frac2L\int_0^L\varphi(x)\sin\frac{n\pi x}{L}\,\dd x.$$

当 $t>0$ 时，因子 $e^{-k(n\pi/L)^2t}$ 随 $n$ 极快地衰减；对任意 $\delta>0$，级数及其各阶导数都在 $t\ge\delta$ 上一致收敛，所以解在 $t>0$ 时无穷次可微，这就是热方程的光滑化效应。

## 波动方程：驻波的叠加

对 $u_{tt}=c^2u_{xx}$，$u(0,t)=u(L,t)=0$，$u(x,0)=\varphi$，$u_t(x,0)=\psi$：空间部分的特征值问题完全相同，时间部分变成 $T''+c^2\lambda_nT=0$，解是正弦余弦。所以

$$u(x,t)=\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi ct}{L}+b_n\sin\frac{n\pi ct}{L}\right)\sin\frac{n\pi x}{L},$$

$$a_n=\frac2L\int_0^L\varphi(x)\sin\frac{n\pi x}{L}\,\dd x,\qquad b_n=\frac{2}{n\pi c}\int_0^L\psi(x)\sin\frac{n\pi x}{L}\,\dd x.$$

第 $n$ 项是角频率为 $\omega_n=\dfrac{n\pi c}{L}$ 的驻波。所有频率都是基频 $\omega_1=\dfrac{\pi c}{L}$ 的整数倍，这是弦乐器音色和谐的原因；弦越短、绷得越紧（$c$ 越大），音越高。与热方程不同，各项不衰减，系数 $a_n,b_n$ 随 $n$ 衰减的快慢完全取决于初值的光滑程度。

## 边界条件决定特征函数

同一个方程 $X''+\lambda X=0$，边界条件不同，特征值和特征函数就不同：

| 边界条件 | 特征值 $\lambda_n$ | 特征函数 | $n$ 的范围 |
| --- | --- | --- | --- |
| $X(0)=0,\ X(L)=0$ | $\left(\dfrac{n\pi}{L}\right)^2$ | $\sin\dfrac{n\pi x}{L}$ | $n\ge1$ |
| $X'(0)=0,\ X'(L)=0$ | $\left(\dfrac{n\pi}{L}\right)^2$ | $\cos\dfrac{n\pi x}{L}$ | $n\ge0$ |
| $X(0)=0,\ X'(L)=0$ | $\left(\dfrac{(n-\frac12)\pi}{L}\right)^2$ | $\sin\dfrac{(n-\frac12)\pi x}{L}$ | $n\ge1$ |
| $X'(0)=0,\ X(L)=0$ | $\left(\dfrac{(n-\frac12)\pi}{L}\right)^2$ | $\cos\dfrac{(n-\frac12)\pi x}{L}$ | $n\ge1$ |

注意 Neumann 条件（第二行）下 $\lambda_0=0$ 是特征值，特征函数是常数。对热方程，它对应不衰减的一项：两端绝热时总热量守恒，温度最终趋于初始温度的平均值。

## Sturm–Liouville 问题

上面的例子是下述一般问题的特例。**正则 Sturm–Liouville 问题**：在有限区间 $[a,b]$ 上，

$$\big(p(x)y'\big)'-q(x)y+\lambda w(x)y=0,$$

$$\alpha_1y(a)+\alpha_2y'(a)=0,\qquad\beta_1y(b)+\beta_2y'(b)=0,$$

其中 $p,p',q,w$ 在 $[a,b]$ 上连续，$p>0$，$w>0$，$(\alpha_1,\alpha_2)\ne(0,0)$，$(\beta_1,\beta_2)\ne(0,0)$。$w$ 称为**权函数**。取 $p=w=1$、$q=0$ 就是前面的问题。

**定理（Sturm–Liouville）** 对正则 S–L 问题：

1. 特征值都是实数，有可数无穷多个，可排成 $\lambda_1<\lambda_2<\lambda_3<\cdots$，且 $\lambda_n\to+\infty$；
2. 每个特征值是单的：对应的特征函数除常数倍外唯一；
3. 对应不同特征值的特征函数**带权正交**：$\displaystyle\int_a^by_m(x)y_n(x)w(x)\,\dd x=0$（$m\ne n$）；
4. 第 $n$ 个特征函数 $y_n$ 在开区间 $(a,b)$ 内恰有 $n-1$ 个零点；
5. **完备性**：任何满足 $\displaystyle\int_a^bf^2w\,\dd x<\infty$ 的函数 $f$ 都可以展开成

$$f(x)=\sum_{n=1}^{\infty}c_ny_n(x),\qquad c_n=\frac{\displaystyle\int_a^bf\,y_n\,w\,\dd x}{\displaystyle\int_a^by_n^2\,w\,\dd x},$$

级数在带权均方意义下收敛；$f$ 分段光滑时，在 $(a,b)$ 内逐点收敛到 $\dfrac{f(x^+)+f(x^-)}{2}$。

**为什么成立。** 记 $\mathcal Ay=\dfrac1w\big[-(py')'+qy\big]$，方程就是 $\mathcal Ay=\lambda y$。对满足边界条件的 $u,v$，分部积分两次得（Lagrange 恒等式）

$$\int_a^b\big(u\,\mathcal Av-v\,\mathcal Au\big)w\,\dd x=\Big[p\,(u'v-uv')\Big]_a^b=0.$$

这说明 $\mathcal A$ 关于内积 $\langle u,v\rangle=\displaystyle\int_a^buvw\,\dd x$ 是**对称算子**，地位相当于实对称矩阵。第 1 条的“实”和第 3 条的正交性由此直接推出，论证与线性代数中一字不差（见题库）。完备性的证明较深，需要泛函分析中紧算子的谱理论。

**化成 S–L 形式。** 任何 $a(x)y''+b(x)y'+c(x)y+\lambda d(x)y=0$（$a>0$，$d>0$）乘上 $\mu=\dfrac1a\exp\left(\displaystyle\int\frac ba\,\dd x\right)$ 后都成为 S–L 形式，其中 $p=\exp\left(\displaystyle\int\frac ba\,\dd x\right)$，$q=-\mu c$，$w=\mu d$。权函数就是这样出现的。

## 非齐次问题：特征函数展开法

有热源时 $u_t=ku_{xx}+f(x,t)$，边界条件仍是齐次的。此时乘积解不再适用，但特征函数 $X_n$ 仍是“正确的坐标系”：设

$$u(x,t)=\sum_nT_n(t)X_n(x),\qquad f(x,t)=\sum_nf_n(t)X_n(x),$$

代入方程并比较 $X_n$ 的系数，得到一串互不耦合的常微分方程 $T_n'+k\lambda_nT_n=f_n(t)$，初值 $T_n(0)$ 是 $\varphi$ 的展开系数。

边界条件非齐次时（如 $u(0,t)=A$，$u(L,t)=B$），先减去一个满足这些边界条件的已知函数（通常取稳态解），把问题化为齐次边界条件。

在圆盘、圆柱、球等区域上分离变量，径向和角向的方程是变系数的（Bessel 方程、Legendre 方程），它们是端点处 $p=0$ 的**奇异** S–L 问题，正交性和展开定理依然成立，但权函数可能不是 $1$（例如圆盘上 Bessel 方程的权是 $r$；Legendre 方程以 $x=\cos\theta$ 为变量时，权仍是 $1$）。

# 例题

## 例 1：热方程的初边值问题

求解 $u_t=u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$，$u(x,0)=x(\pi-x)$。

### 解

$L=\pi$，$k=1$，特征函数 $\sin nx$，解的形式为 $u=\sum\limits_{n\ge1}b_ne^{-n^2t}\sin nx$。

**计算系数。** 记 $\varphi=x(\pi-x)$，$\varphi'=\pi-2x$，$\varphi''=-2$，$\varphi(0)=\varphi(\pi)=0$。分部积分两次：

$$\int_0^\pi\varphi\sin nx\,\dd x=\Big[-\frac{\varphi\cos nx}{n}\Big]_0^\pi+\frac1n\int_0^\pi\varphi'\cos nx\,\dd x=\frac1n\left(\Big[\frac{\varphi'\sin nx}{n}\Big]_0^\pi-\frac1n\int_0^\pi\varphi''\sin nx\,\dd x\right).$$

两个边界项都为零，剩下 $\dfrac{2}{n^2}\displaystyle\int_0^\pi\sin nx\,\dd x=\dfrac{2\big(1-(-1)^n\big)}{n^3}$。所以

$$b_n=\frac2\pi\cdot\frac{2\big(1-(-1)^n\big)}{n^3}=\begin{cases}\dfrac{8}{\pi n^3},&n\text{ 为奇数},\\ 0,&n\text{ 为偶数}.\end{cases}$$

**解。**

$$u(x,t)=\frac8\pi\left(e^{-t}\sin x+\frac{e^{-9t}}{27}\sin3x+\frac{e^{-25t}}{125}\sin5x+\cdots\right).$$

**解读。** 偶数项为零是因为初值关于 $x=\dfrac\pi2$ 对称。第一项的系数 $\dfrac8\pi\approx2.55$，第二项只有它的 $\dfrac1{27}$，而且衰减快得多；$t$ 稍大以后 $u\approx\dfrac8\pi e^{-t}\sin x$。在 $t=0$、$x=\dfrac\pi2$ 处核对：$\dfrac8\pi\left(1-\dfrac1{27}+\dfrac1{125}-\cdots\right)$ 应等于 $\varphi\left(\dfrac\pi2\right)=\dfrac{\pi^2}{4}$，这与已知的级数和 $\sum\dfrac{(-1)^k}{(2k+1)^3}=\dfrac{\pi^3}{32}$ 一致。

## 例 2：波动方程的初边值问题

求解 $u_{tt}=u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$，$u(x,0)=\sin2x$，$u_t(x,0)=\sin x$。

### 解

$L=\pi$，$c=1$，解的形式为 $u=\sum\limits_{n\ge1}(a_n\cos nt+b_n\sin nt)\sin nx$。

**由初始位移定 $a_n$。** $u(x,0)=\sum a_n\sin nx=\sin2x$，比较系数：$a_2=1$，其余为零。

**由初始速度定 $b_n$。** $u_t(x,0)=\sum nb_n\sin nx=\sin x$，比较系数：$1\cdot b_1=1$，其余为零。

**解。**

$$u(x,t)=\sin t\,\sin x+\cos2t\,\sin2x.$$

**检验。** 对第一项 $u_{tt}=-u=u_{xx}$；对第二项 $u_{tt}=-4u=u_{xx}$。$u(x,0)=\sin2x$，$u_t(x,0)=\cos0\cdot\sin x-2\sin0\cdot\sin2x=\sin x$。两个驻波各自以角频率 $1$ 和 $2$ 振动，互不影响；整个运动的周期是 $2\pi$。初值本身就是有限个特征函数的组合时，不必做积分，直接比较系数即可。

## 例 3：Robin 边界条件下的特征值问题

求 $X''+\lambda X=0$，$X(0)=0$，$X'(1)+X(1)=0$ 的特征值和特征函数。

### 解

**$\lambda<0$。** 记 $\lambda=-\nu^2$（$\nu>0$），由 $X(0)=0$ 得 $X=B\sinh\nu x$。第二个条件：$B(\nu\cosh\nu+\sinh\nu)=0$，括号内为正，所以 $B=0$，无非零解。

**$\lambda=0$。** $X=Bx$，$X'(1)+X(1)=2B=0$，无非零解。

**$\lambda>0$。** 记 $\lambda=\mu^2$（$\mu>0$），$X=B\sin\mu x$。第二个条件：

$$\mu\cos\mu+\sin\mu=0\quad\Longleftrightarrow\quad\tan\mu=-\mu.$$

这是超越方程，不能用初等方法解出，但从图像（$y=\tan\mu$ 与 $y=-\mu$ 的交点）可知：在每个区间 $\left(\left(n-\dfrac12\right)\pi,\ n\pi\right)$ 内恰有一个根 $\mu_n$，$n=1,2,\dots$。数值上 $\mu_1\approx2.029$，$\mu_2\approx4.913$，$\mu_3\approx7.979$；$n$ 很大时 $\mu_n$ 越来越接近 $\left(n-\dfrac12\right)\pi$。

**结论。** 特征值 $\lambda_n=\mu_n^2$，特征函数 $X_n=\sin\mu_nx$。

**验证正交性。** 这是正则 S–L 问题（$p=w=1$，$q=0$），理论保证 $\displaystyle\int_0^1\sin\mu_mx\sin\mu_nx\,\dd x=0$（$m\ne n$）。直接计算：这个积分等于

$$\frac{\mu_n\sin\mu_m\cos\mu_n-\mu_m\cos\mu_m\sin\mu_n}{\mu_m^2-\mu_n^2},$$

把 $\sin\mu_m=-\mu_m\cos\mu_m$、$\sin\mu_n=-\mu_n\cos\mu_n$ 代入，分子为 $-\mu_n\mu_m\cos\mu_m\cos\mu_n+\mu_m\mu_n\cos\mu_m\cos\mu_n=0$。虽然 $\mu_n$ 不是整数倍的关系，特征函数仍然正交，可以像 Fourier 级数一样用来展开函数。

# 易错点

- **特征值问题中漏掉对 $\lambda\le0$ 的讨论，或漏掉 $\lambda=0$。** Dirichlet 条件下 $\lambda=0$ 不是特征值，但 Neumann 条件下是（特征函数为常数），漏掉它会丢掉级数的常数项。
- **把零解当成特征函数。** 特征函数必须是非零解；$n=0$ 时 $\sin\dfrac{n\pi x}{L}\equiv0$，不算。
- **边界条件非齐次时直接分离变量。** 乘积解叠加后只能满足齐次边界条件，必须先把边界条件齐次化。
- **波动方程由初始速度定系数时漏掉频率因子。** $u_t(x,0)=\sum\omega_nb_n\sin\dfrac{n\pi x}{L}$，所以 $b_n$ 的公式里有 $\dfrac{1}{\omega_n}$。
- **带权正交时忘了权函数。** 对一般的 S–L 问题，正交关系和展开系数公式里都要带上 $w(x)$。

# 题库

## [choice] 难度1
特征值问题 $X''+\lambda X=0$，$X(0)=X(\pi)=0$ 的全部特征值是

- (x) $\lambda_n=n^2$，$n=1,2,3,\dots$
- ( ) $\lambda_n=n$，$n=1,2,3,\dots$
- ( ) $\lambda_n=n^2$，$n=0,1,2,\dots$
- ( ) $\lambda_n=\left(n-\dfrac12\right)^2$，$n=1,2,3,\dots$

### 解析
$\lambda=\mu^2>0$ 时 $X=B\sin\mu x$，$X(\pi)=0$ 要求 $\mu=n$，所以 $\lambda_n=n^2$，特征函数 $\sin nx$。$n=0$ 对应 $\lambda=0$，此时 $X=Ax+B$ 在两个边界条件下只有零解，不是特征值。$\lambda_n=n$ 是把 $\mu$ 当成了 $\lambda$；$\left(n-\dfrac12\right)^2$ 是一端 Dirichlet、一端 Neumann 的结果。

## [tf] 难度2
对特征值问题 $X''+\lambda X=0$，$X'(0)=X'(L)=0$，$\lambda=0$ 是一个特征值。

= 对

### 解析
$\lambda=0$ 时方程为 $X''=0$，$X=Ax+B$，$X'=A$。边界条件要求 $A=0$，而 $B$ 任意，所以 $X\equiv1$ 是非零解，$\lambda=0$ 是特征值。它对应余弦级数中的常数项。物理上，两端绝热的杆允许“温度处处相同”这种不随时间变化的状态。

## [fill] 难度2
设 $u$ 满足 $u_t=2u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$，$u(x,0)=\sin3x$。则 $u(x,t)=e^{-at}\sin3x$，其中 $a=$ ____

= 18

### 解析
初值恰是第 $3$ 个特征函数，解只有这一项：$u=T(t)\sin3x$。代入方程：$T'\sin3x=2T\cdot(-9\sin3x)$，$T'=-18T$，$T=e^{-18t}$。一般公式是 $a=k\lambda_n=k\left(\dfrac{n\pi}{L}\right)^2=2\times9=18$。常见错误是忘了扩散系数 $2$ 而填 $9$。

## [choice] 难度3
特征值问题 $X''+\lambda X=0$，$X(0)=0$，$X'(\pi)=0$ 的特征函数是（$n=1,2,3,\dots$）

- (x) $\sin\left(n-\dfrac12\right)x$
- ( ) $\cos\left(n-\dfrac12\right)x$
- ( ) $\sin nx$
- ( ) $\cos nx$

### 解析
$\lambda=\mu^2>0$：$X(0)=0$ 给出 $X=B\sin\mu x$；$X'(\pi)=B\mu\cos\mu\pi=0$ 要求 $\mu\pi=\left(n-\dfrac12\right)\pi$，即 $\mu=n-\dfrac12$。（$\lambda\le0$ 时只有零解。）$\cos\left(n-\dfrac12\right)x$ 对应左端 Neumann、右端 Dirichlet；$\sin nx$ 对应两端 Dirichlet；$\cos nx$ 对应两端 Neumann。检查的办法：$\sin\dfrac x2$ 在 $x=0$ 处为零，在 $x=\pi$ 处达到最大值，导数为零。

## [multi] 难度3
对正则 Sturm–Liouville 问题 $(py')'-qy+\lambda wy=0$（$a\le x\le b$，带分离型的齐次边界条件），下列结论中正确的有

- (x) 特征值都是实数
- (x) 对应不同特征值的特征函数带权 $w$ 正交
- ( ) 特征值有最大值，没有最小值
- (x) 每个特征值对应的特征函数除常数倍外是唯一的
- ( ) 按特征值从小到大排列，第 $n$ 个特征函数在 $(a,b)$ 内恰有 $n$ 个零点

### 解析
实性、正交性、单重性都是 S–L 定理的内容。特征值排成 $\lambda_1<\lambda_2<\cdots\to+\infty$，所以是有最小值、没有最大值，选项说反了。第 $n$ 个特征函数在开区间内恰有 $n-1$ 个零点（不是 $n$ 个）：例如 $\sin x,\sin2x,\sin3x$ 在 $(0,\pi)$ 内分别有 $0,1,2$ 个零点。

## [fill] 难度3
两端固定的弦满足 $u_{tt}=4u_{xx}$（$0<x<\pi$），$u(0,t)=u(\pi,t)=0$，初始位移 $u(x,0)=0$，初始速度 $u_t(x,0)=3\sin3x$。则解为 $u=B\sin6t\,\sin3x$，其中 $B=$ ____

= 1/2

### 解析
$c=2$，第 $3$ 个振型的角频率 $\omega_3=\dfrac{3\pi c}{L}=6$。初始位移为零，所以只有 $\sin6t$ 项。对 $t$ 求导：$u_t(x,0)=6B\sin3x=3\sin3x$，$B=\dfrac12$。漏掉求导产生的因子 $6$ 会错填成 $3$。

## [choice] 难度4
把方程 $x^2y''+xy'+\lambda y=0$（$1\le x\le e$）化成 Sturm–Liouville 形式 $(py')'+\lambda wy=0$，其权函数 $w(x)$ 是

- (x) $\dfrac1x$
- ( ) $x$
- ( ) $1$
- ( ) $x^2$

### 解析
方程两边除以 $x$：$xy''+y'+\dfrac{\lambda}{x}y=0$，而 $xy''+y'=(xy')'$，所以 $p=x$，$w=\dfrac1x$。按通用公式，$a=x^2$，$b=x$，$p=\exp\left(\displaystyle\int\frac{b}{a}\dd x\right)=x$，$\mu=\dfrac pa=\dfrac1x$，$w=\mu\cdot1=\dfrac1x$。在边界条件 $y(1)=y(e)=0$ 下，令 $s=\ln x$ 可解出特征函数 $y_n=\sin(n\pi\ln x)$，$\lambda_n=n^2\pi^2$；它们满足 $\displaystyle\int_1^ey_my_n\,\frac{\dd x}{x}=\int_0^1\sin m\pi s\sin n\pi s\,\dd s=0$，正交关系中确实带着权 $\dfrac1x$，不带权则不正交。

## [open] 难度4
设 $p,p',q,w$ 在 $[a,b]$ 上连续且为实值，$p>0$，$w>0$。考虑特征值问题

$$(py')'-qy+\lambda wy=0,\qquad\alpha_1y(a)+\alpha_2y'(a)=0,\qquad\beta_1y(b)+\beta_2y'(b)=0,$$

其中 $\alpha_i,\beta_i$ 为实数，$(\alpha_1,\alpha_2)\ne(0,0)$，$(\beta_1,\beta_2)\ne(0,0)$。

(1) 证明：对应不同特征值 $\lambda_m\ne\lambda_n$ 的（实）特征函数 $y_m,y_n$ 满足 $\displaystyle\int_a^by_my_nw\,\dd x=0$。(2) 证明特征值都是实数。

### 解析
**(1)** $y_m,y_n$ 分别满足

$$(py_m')'-qy_m+\lambda_mwy_m=0,\qquad(py_n')'-qy_n+\lambda_nwy_n=0.$$

第一式乘 $y_n$，第二式乘 $y_m$，相减（含 $q$ 的项抵消）：

$$(py_m')'y_n-(py_n')'y_m+(\lambda_m-\lambda_n)wy_my_n=0.$$

注意 $\dfrac{\dd}{\dd x}\big[p\,(y_m'y_n-y_n'y_m)\big]=(py_m')'y_n-(py_n')'y_m$（交叉项 $py_m'y_n'$ 抵消）。在 $[a,b]$ 上积分：

$$(\lambda_m-\lambda_n)\int_a^by_my_nw\,\dd x=-\Big[p\,(y_m'y_n-y_n'y_m)\Big]_a^b.$$

**边界项为零。** 在 $x=b$ 处，向量 $(y_m(b),y_m'(b))$ 和 $(y_n(b),y_n'(b))$ 都与非零向量 $(\beta_1,\beta_2)$ 正交，而平面上与一个非零向量正交的向量都在同一条直线上，所以这两个向量线性相关，行列式 $y_m(b)y_n'(b)-y_n(b)y_m'(b)=0$。在 $x=a$ 处同理。所以右边为零，又 $\lambda_m\ne\lambda_n$，得 $\displaystyle\int_a^by_my_nw\,\dd x=0$。

**(2)** 设 $\lambda$ 是特征值（先允许是复数），$y$ 是对应的（可能复值的）特征函数。对方程和边界条件取复共轭，由于 $p,q,w,\alpha_i,\beta_i$ 都是实的，$\bar y$ 是对应于 $\bar\lambda$ 的特征函数。(1) 中的推导对复值函数同样成立（把 $y_m$ 换成 $y$，$y_n$ 换成 $\bar y$），给出

$$(\lambda-\bar\lambda)\int_a^by\,\bar y\,w\,\dd x=(\lambda-\bar\lambda)\int_a^b|y|^2w\,\dd x=0.$$

因为 $w>0$ 且 $y$ 不恒为零，积分为正，所以 $\lambda=\bar\lambda$，即 $\lambda$ 是实数。

**说明。** 这与“实对称矩阵的特征值是实数、不同特征值的特征向量正交”的证明是同一个论证：那里用 $\langle Au,v\rangle=\langle u,Av\rangle$，这里用分部积分加边界条件得到同样的对称性。

## [open] 难度5
求解带热源和非齐次边界条件的问题

$$u_t=u_{xx}+\sin x\ (0<x<\pi,\ t>0),\qquad u(0,t)=0,\quad u(\pi,t)=\pi,\qquad u(x,0)=0,$$

并求 $\lim\limits_{t\to+\infty}u(x,t)$。

### 解析
**第一步：求稳态解，把边界条件和热源一起消掉。** 设 $v(x)$ 满足 $v''+\sin x=0$，$v(0)=0$，$v(\pi)=\pi$。积分两次：$v=\sin x+Ax+B$，由边界条件 $B=0$，$A=1$：

$$v(x)=x+\sin x.$$

**第二步：对差值得到齐次问题。** 令 $w=u-v$。则 $w_t=u_t=u_{xx}+\sin x=w_{xx}+v''+\sin x=w_{xx}$，$w(0,t)=0$，$w(\pi,t)=\pi-\pi=0$，$w(x,0)=-x-\sin x$。

**第三步：分离变量。** $w=\sum\limits_{n\ge1}c_ne^{-n^2t}\sin nx$，其中 $c_n$ 是 $-x-\sin x$ 的正弦系数。

- $x$ 在 $(0,\pi)$ 上的正弦级数：$\dfrac2\pi\displaystyle\int_0^\pi x\sin nx\,\dd x=\dfrac2\pi\cdot\dfrac{\pi(-1)^{n+1}}{n}=\dfrac{2(-1)^{n+1}}{n}$，所以 $-x=\sum\limits_{n\ge1}\dfrac{2(-1)^n}{n}\sin nx$；
- $-\sin x$ 只贡献 $n=1$ 的系数 $-1$。

于是 $c_n=\dfrac{2(-1)^n}{n}$（$n\ge2$），$c_1=-2-1=-3$。

**第四步：写出解。**

$$u(x,t)=x+\sin x-3e^{-t}\sin x+\sum_{n=2}^{\infty}\frac{2(-1)^n}{n}e^{-n^2t}\sin nx.$$

也可以整理成 $u=x+(1-e^{-t})\sin x+\sum\limits_{n\ge1}\dfrac{2(-1)^n}{n}e^{-n^2t}\sin nx$。

**检验。** $t=0$ 时级数之和为 $-x$（$0\le x<\pi$），$u(x,0)=x+0-x=0$。$x=0$ 时各项为零；$x=\pi$ 时 $u=\pi$。逐项代入方程：$x$ 项贡献零；$(1-e^{-t})\sin x$ 满足 $\partial_t=e^{-t}\sin x$，$\partial_{xx}+\sin x=-(1-e^{-t})\sin x+\sin x=e^{-t}\sin x$；级数的每一项满足齐次热方程。

**长时间行为。** 所有含 $e^{-n^2t}$ 的项趋于零，

$$\lim_{t\to+\infty}u(x,t)=x+\sin x=v(x).$$

温度趋于稳态：线性部分 $x$ 来自两端的温差，$\sin x$ 来自内部热源。趋近的速度由最慢的一项 $e^{-t}$ 决定。
