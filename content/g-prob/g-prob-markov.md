---
id: g-prob-markov
summary: 用转移半群与无穷小生成元描述连续时间 Markov 过程，并导出 Kolmogorov 方程。
---

# 直觉

离散时间 Markov 链的全部信息都装在一步转移矩阵 $P$ 里，$n$ 步转移就是 $P^n$。连续时间没有“一步”，取而代之的是一族算子 $(P_t)_{t\ge0}$，满足 $P_{t+s}=P_tP_s$。看到这个关系就该想到指数函数：有没有一个算子 $\mathcal L$，使得 $P_t=e^{t\mathcal L}$？如果有，那么无穷多个 $P_t$ 就被一个对象 $\mathcal L=\frac{\dd}{\dd t}P_t\big|_{t=0}$ 完全决定。

这个 $\mathcal L$ 就是**生成元**，它描述过程在无穷短时间内的行为。对有限状态的跳过程，它是跳跃速率矩阵 $Q$；对布朗运动，它是 $\frac12\Delta$；对带漂移的扩散，它是一个二阶微分算子。生成元通常是无界算子，“$e^{t\mathcal L}$”要小心解释，但这个图像是对的。

好处是把概率问题变成了线性分析问题：$t$ 时刻的期望 $u(t,x)=E_xf(X_t)$ 满足方程 $\partial_tu=\mathcal Lu$；平稳分布满足 $\mathcal L^*\pi=0$；离出时间的期望满足 $\mathcal Lu=-1$；击中概率满足 $\mathcal Lu=0$。热方程与布朗运动、Laplace 方程与击中概率之间的对应，都是这个框架的特例。

# 讲解

## 转移核与 Markov 性

状态空间 $S$（如 $\R^d$ 或可数集）上的**转移核**族 $\{p_t(x,A)\}_{t\ge0}$：对固定的 $x$ 是概率测度，对固定的 $A$ 关于 $x$ 可测，$p_0(x,\cdot)=\delta_x$，并满足 **Chapman–Kolmogorov 方程**

$$p_{t+s}(x,A)=\int_Sp_t(x,\dd y)\,p_s(y,A).$$

适应过程 $X$ 称为以 $\{p_t\}$ 为转移核的（时齐）**Markov 过程**，如果对有界可测 $f$，

$$E\big[f(X_{t+s})\mid\mathcal F_s\big]=\int_Sf(y)\,p_t(X_s,\dd y).$$

记 $P_x$、$E_x$ 为从 $x$ 出发的分布与期望。

## 转移半群

定义 $P_tf(x)=\displaystyle\int_Sf(y)\,p_t(x,\dd y)=E_xf(X_t)$。Chapman–Kolmogorov 方程翻译成**半群性质** $P_{t+s}=P_tP_s$，$P_0=I$。此外：

- **保正**：$f\ge0\Rightarrow P_tf\ge0$；
- **保常数**：$P_t1=1$；
- **压缩**：$\|P_tf\|_\infty\le\|f\|_\infty$。

若 $P_t$ 把 $C_0(S)$（无穷远处趋于零的连续函数）映入自身，且 $\|P_tf-f\|_\infty\to0$（$t\downarrow0$），称为 **Feller 半群**。Feller 过程有右连左极的轨道修正，并具有强 Markov 性。布朗运动、OU 过程、Poisson 过程都是 Feller 过程。

测度方面，若 $X_0\sim\mu$，则 $X_t\sim\mu P_t$，其中 $(\mu P_t)(A)=\int\mu(\dd x)\,p_t(x,A)$。半群作用在函数上是“向后看”（对起点取期望），作用在测度上是“向前推”。

## 生成元

**定义** Feller 半群的**生成元** $\mathcal L$ 定义为

$$\mathcal Lf=\lim_{t\downarrow0}\frac{P_tf-f}{t},$$

定义域 $D(\mathcal L)$ 是使该极限在一致范数下存在的 $f\in C_0$ 全体。

$\mathcal L$ 一般是无界算子，$D(\mathcal L)$ 稠密但不是全空间。对 $f\in D(\mathcal L)$ 有 $P_tf\in D(\mathcal L)$ 且

$$\frac{\dd}{\dd t}P_tf=\mathcal LP_tf=P_t\mathcal Lf.$$

当 $\mathcal L$ 有界时（有限状态空间，或跳跃速率有界）$P_t=e^{t\mathcal L}=\sum_n\frac{t^n}{n!}\mathcal L^n$ 在算子范数下收敛。一般情形由预解式 $R_\lambda=\int_0^\infty e^{-\lambda t}P_t\,\dd t=(\lambda-\mathcal L)^{-1}$ 联系半群与生成元（Hille–Yosida 定理刻画了哪些算子能生成压缩半群）。

| 过程 | 生成元 $\mathcal Lf(x)$ |
| --- | --- |
| 有限状态跳过程，速率矩阵 $Q=(q_{ij})$ | $\sum_jq_{ij}f(j)=\sum_{j\ne i}q_{ij}\big(f(j)-f(i)\big)$ |
| 速率 $\lambda$ 的 Poisson 过程 | $\lambda\big(f(x+1)-f(x)\big)$ |
| $\R^d$ 上的布朗运动 | $\frac12\Delta f(x)$ |
| 带漂移 $\mu$、扩散系数 $\sigma$ 的布朗运动 | $\mu f'(x)+\frac12\sigma^2f''(x)$ |
| OU 过程 | $-\theta xf'(x)+\frac12\sigma^2f''(x)$ |
| 一般扩散 | $\sum_ib_i(x)\partial_if+\frac12\sum_{i,j}a_{ij}(x)\partial_{ij}f$ |

速率矩阵 $Q$ 满足 $q_{ij}\ge0$（$i\ne j$）、每行和为 $0$：$q_{ij}$ 是从 $i$ 跳到 $j$ 的速率，$-q_{ii}$ 是离开 $i$ 的总速率。一般扩散中 $b$ 是漂移向量，$a$ 是非负定的扩散矩阵；这样的过程可以用随机微分方程 $\dd X=b\,\dd t+\sigma\,\dd B$（$a=\sigma\sigma^{\mathsf T}$）构造出来。

## Kolmogorov 方程

**向后方程**：$u(t,x)=P_tf(x)=E_xf(X_t)$ 满足

$$\partial_tu=\mathcal Lu,\qquad u(0,\cdot)=f.$$

算子作用在**起点**变量 $x$ 上。

**向前方程（Fokker–Planck）**：设 $X_t$ 有密度 $p(t,y)$。由 $\frac{\dd}{\dd t}\int f\,p(t,y)\,\dd y=\int\mathcal Lf\cdot p\,\dd y=\int f\cdot\mathcal L^*p\,\dd y$ 得

$$\partial_tp=\mathcal L^*p,\qquad\mathcal L^*p=-\partial_y\big(b\,p\big)+\tfrac12\partial_{yy}\big(a\,p\big)\quad(\text{一维}),$$

算子作用在**终点**变量 $y$ 上，$\mathcal L^*$ 是 $\mathcal L$ 的形式伴随（分部积分）。对有限状态链，两个方程分别是 $P'(t)=QP(t)$ 与 $P'(t)=P(t)Q$。

## Dynkin 公式

**定理** 对 $f\in D(\mathcal L)$，

$$M^f_t=f(X_t)-f(X_0)-\int_0^t\mathcal Lf(X_s)\,\dd s$$

是鞅。若 $\tau$ 是停时且 $E_x\tau<\infty$，则 $E_xf(X_\tau)=f(x)+E_x\displaystyle\int_0^\tau\mathcal Lf(X_s)\,\dd s$。

证明：由 Markov 性，$E[M^f_t-M^f_s\mid\mathcal F_s]=P_{t-s}f(X_s)-f(X_s)-\int_0^{t-s}P_r\mathcal Lf(X_s)\,\dd r=0$，最后一步用了 $\frac{\dd}{\dd r}P_rf=P_r\mathcal Lf$。

应用：设 $\tau$ 是离开有界区域 $D$ 的时刻，$E_x\tau<\infty$，且下面的 $u$ 足够光滑、使 Dynkin 公式可以用到 $\tau$ 为止。

- 若 $\mathcal Lu=0$（$D$ 内），$u=g$（$\partial D$ 上），则 $u(x)=E_xg(X_\tau)$：调和函数是击中分布的平均。
- 若 $\mathcal Lu=-1$（$D$ 内），$u=0$（$\partial D$ 上），则 $u(x)=E_x\tau$。

反过来，“对足够多的 $f$，$M^f$ 都是鞅”可以用来**定义**过程（Stroock–Varadhan 的鞅问题）。

## 不变测度与可逆性

概率测度 $\pi$ 称为**不变的**，如果 $\pi P_t=\pi$ 对一切 $t$ 成立。等价的无穷小条件是

$$\int\mathcal Lf\,\dd\pi=0\quad(\text{对一个核心中的 }f),$$

即 $\mathcal L^*\pi=0$；对有限状态链就是 $\pi Q=0$。若进一步有 $\int g\,\mathcal Lf\,\dd\pi=\int f\,\mathcal Lg\,\dd\pi$，称 $\pi$ **可逆**（对链即细致平衡 $\pi_iq_{ij}=\pi_jq_{ji}$），此时 $\mathcal L$ 是 $L^2(\pi)$ 上的自伴算子，谱隙决定收敛到平衡的指数速率。例如 OU 过程的不变测度 $N\left(0,\frac{\sigma^2}{2\theta}\right)$ 可逆，$\mathcal L$ 的特征函数是 Hermite 多项式，特征值为 $0,-\theta,-2\theta,\dots$，谱隙为 $\theta$。

# 例题

## 例 1：两状态链

状态空间 $\{0,1\}$，从 $0$ 到 $1$ 的速率为 $a>0$，从 $1$ 到 $0$ 的速率为 $b>0$。求 $P_t=e^{tQ}$ 与不变分布，并写出 $a=1$、$b=2$ 时的 $p_{00}(t)$。

### 解

$Q=\begin{pmatrix}-a&a\\b&-b\end{pmatrix}$。特征值：$\operatorname{tr}Q=-(a+b)$，$\det Q=0$，所以特征值为 $0$ 和 $-(a+b)$。

**不变分布**：解 $\pi Q=0$，$-a\pi_0+b\pi_1=0$，得 $\pi=\left(\frac{b}{a+b},\frac{a}{a+b}\right)$。

**半群**：令 $\Pi$ 为两行都等于 $\pi$ 的矩阵。直接验证 $Q\Pi=\Pi Q=0$，$Q(I-\Pi)=Q$，且 $Q^2=-(a+b)Q$。于是 $Q$ 在 $I-\Pi$ 的像上作用为 $-(a+b)$ 倍，

$$P_t=e^{tQ}=\Pi+e^{-(a+b)t}(I-\Pi).$$

逐项写出：$p_{00}(t)=\frac{b}{a+b}+\frac{a}{a+b}e^{-(a+b)t}$，$p_{10}(t)=\frac{b}{a+b}\left(1-e^{-(a+b)t}\right)$。

$a=1,b=2$ 时 $p_{00}(t)=\frac23+\frac13e^{-3t}$，$p_{10}(t)=\frac23-\frac23e^{-3t}$。检验：$t=0$ 时分别为 $1$ 和 $0$；$p_{00}'(0)=-1=q_{00}$；$t\to\infty$ 时都趋于 $\pi_0=\frac23$，收敛速率 $a+b=3$ 就是谱隙。

```plot
y = 2/3 + exp(-3x)/3
y = 2/3 - 2exp(-3x)/3
x: 0, 2
y: 0, 1.05
```

## 例 2：布朗运动的生成元

设 $f$ 有界、二阶连续可微，且 $f''$ 有界并一致连续。证明对一维布朗运动，$\lim_{t\downarrow0}\dfrac{P_tf(x)-f(x)}{t}=\dfrac12f''(x)$，并且收敛关于 $x$ 一致。

### 解

$P_tf(x)=E\,f(x+\sqrt tZ)$，$Z\sim N(0,1)$。带 Lagrange 余项的 Taylor 展开：

$$f(x+\sqrt tZ)=f(x)+\sqrt tZf'(x)+\tfrac12tZ^2f''(\xi),$$

$\xi$ 介于 $x$ 与 $x+\sqrt tZ$ 之间。取期望，用 $EZ=0$、$EZ^2=1$：

$$\frac{P_tf(x)-f(x)}{t}-\frac12f''(x)=\frac12E\Big[Z^2\big(f''(\xi)-f''(x)\big)\Big].$$

设 $\omega(\delta)=\sup_{|u-v|\le\delta}|f''(u)-f''(v)|$ 是 $f''$ 的连续模，$|\xi-x|\le\sqrt t|Z|$，所以右边的绝对值不超过 $\frac12E\big[Z^2\omega(\sqrt t|Z|)\big]$，与 $x$ 无关。$\omega$ 有界且 $\omega(\delta)\to0$（$\delta\to0$），由控制收敛定理它趋于 $0$。

所以这类 $f$ 若还属于 $C_0(\R)$，就在生成元的定义域中，且 $\mathcal Lf=\frac12f''$。检验：$f(x)=x^2$ 时（虽然无界）$P_tf(x)=x^2+t$，$\frac{\dd}{\dd t}\big|_{t=0}=1=\frac12f''$。向后方程 $\partial_tu=\frac12\partial_{xx}u$ 就是热方程，$p_t(x,y)=\frac{1}{\sqrt{2\pi t}}e^{-(y-x)^2/(2t)}$ 是它的基本解。

## 例 3：用生成元求平均离出时间

设 $X$ 是一维布朗运动，$\tau$ 是离开区间 $(-a,b)$ 的时刻（$a,b>0$）。求 $u(x)=E_x\tau$ 与 $h(x)=P_x(X_\tau=b)$。

### 解

**离出时间。** 解边值问题 $\frac12u''=-1$，$u(-a)=u(b)=0$。通解 $u=-x^2+c_1x+c_0$，代入边界条件得

$$u(x)=(x+a)(b-x).$$

由 Dynkin 公式：$0=E_xu(X_\tau)=u(x)+E_x\int_0^\tau\frac12u''(X_s)\,\dd s=u(x)-E_x\tau$，所以 $E_x\tau=(x+a)(b-x)$，特别地 $E_0\tau=ab$。

**击中概率。** 解 $\frac12h''=0$，$h(-a)=0$，$h(b)=1$：$h(x)=\frac{x+a}{a+b}$。Dynkin 公式给出 $E_xh(X_\tau)=h(x)$，而 $E_xh(X_\tau)=P_x(X_\tau=b)$。

这与用鞅 $B_t$、$B_t^2-t$ 的算法结果相同——那两个鞅正是 $f(x)=x$ 与 $f(x)=x^2$ 对应的 $M^f$。生成元方法的优势在于对一般扩散同样适用：只需把 $\frac12u''$ 换成 $\mathcal Lu$。

# 易错点

- **生成元矩阵 $Q$ 不是转移概率矩阵**。$Q$ 的行和为 $0$、对角元为负；$P_t=e^{tQ}$ 的行和才是 $1$。$e^{q_{ii}t}$ 是“到时刻 $t$ 一直没有离开 $i$”的概率，不等于 $p_{ii}(t)$（离开后还可能回来）。
- **向后与向前方程不要混**。向后方程对起点 $x$ 求导，用 $\mathcal L$；向前方程对终点 $y$ 求导，用伴随 $\mathcal L^*$，系数在导数**里面**：$-\partial_y(bp)+\frac12\partial_{yy}(ap)$。只有常系数时两者形式才相近。
- **$P_t$ 不保持乘积**：$P_t(fg)\ne P_tf\cdot P_tg$，因为 $E[fg]\ne E[f]E[g]$。
- **生成元有定义域**。$\mathcal L=\frac12\Delta$ 只对足够光滑且满足边界（或无穷远）条件的函数成立；同一个微分表达式配上不同的边界条件（吸收、反射）对应不同的过程。
- **不变不等于可逆**。$\pi Q=0$ 是全局平衡；细致平衡 $\pi_iq_{ij}=\pi_jq_{ji}$ 更强，三个状态上单向循环的链有均匀的不变分布但不可逆。

# 题库

## [fill] 难度2
速率为 $\lambda=3$ 的 Poisson 过程的生成元为 $\mathcal Lf(x)=\lambda\big(f(x+1)-f(x)\big)$。取 $f(x)=x^2$，则 $\mathcal Lf(2)=$ ____

= 15

### 解析
$\mathcal Lf(x)=3\big((x+1)^2-x^2\big)=3(2x+1)$，$x=2$ 时为 $15$。含义：从 $N_0=2$ 出发，$E[N_t^2]$ 在 $t=0$ 处的导数是 $15$。验证：$N_t=2+\text{Poisson}(3t)$，$E[N_t^2]=(2+3t)^2+3t$，导数为 $12+3=15$。

## [choice] 难度2
$\R^d$ 上标准布朗运动的生成元（作用在光滑函数上）是

- ( ) $\Delta$
- (x) $\tfrac12\Delta$
- ( ) $-\tfrac12\Delta$
- ( ) $\tfrac12\nabla$

### 解析
$E_xf(B_t)=f(x)+\frac t2\Delta f(x)+o(t)$：一阶项因增量均值为零而消失，二阶项中 $E[(B^i_t-x_i)(B^j_t-x_j)]=t\delta_{ij}$，所以 $\mathcal L=\frac12\Delta$。因子 $\frac12$ 来自 Taylor 展开，漏掉它就对应方差为 $2t$ 的过程。

## [choice] 难度3
两状态连续时间 Markov 链，从 $0$ 到 $1$ 的速率为 $1$，从 $1$ 到 $0$ 的速率为 $2$。则 $p_{00}(t)=P_0(X_t=0)$ 等于

- ( ) $e^{-t}$
- (x) $\tfrac23+\tfrac13e^{-3t}$
- ( ) $\tfrac13+\tfrac23e^{-3t}$
- ( ) $\tfrac23+\tfrac13e^{-t}$

### 解析
$Q$ 的特征值是 $0$ 和 $-(1+2)=-3$，不变分布 $\pi=\left(\frac23,\frac13\right)$。$p_{00}(t)=\pi_0+(1-\pi_0)e^{-3t}=\frac23+\frac13e^{-3t}$。检验：$p_{00}(0)=1$，$p_{00}'(0)=-1=q_{00}$。$e^{-t}$ 是“到 $t$ 为止从未离开 $0$”的概率，没有计入离开后又回来的情形；$\frac13+\frac23e^{-3t}$ 把不变分布的两个分量弄反了；衰减速率应是两个速率之和 $3$ 而不是 $1$。

## [fill] 难度3
设扩散过程的生成元为 $\mathcal Lf(x)=-xf'(x)+f''(x)$。若 $N(0,s^2)$ 是它的不变分布，则 $s^2=$ ____

= 1

### 解析
不变性要求 $\int\mathcal Lf\,\dd\pi=0$。取 $f(x)=x^2$：$\mathcal Lf=-2x^2+2$，$\int\mathcal Lf\,\dd\pi=-2s^2+2=0$，得 $s^2=1$。这是 $\theta=1$、$\frac12\sigma^2=1$ 的 OU 过程，$\frac{\sigma^2}{2\theta}=\frac22=1$。再用 $f=x^4$ 检验：$\mathcal Lf=-4x^4+12x^2$，在 $N(0,1)$ 下积分为 $-12+12=0$。

## [fill] 难度3
一维布朗运动从 $x=1$ 出发，$\tau$ 是首次离开区间 $(0,3)$ 的时刻。则 $E_1\tau=$ ____

= 2

### 解析
$u(x)=E_x\tau$ 满足 $\frac12u''=-1$，$u(0)=u(3)=0$，解为 $u(x)=x(3-x)$，所以 $u(1)=2$。与公式 $ab$ 对照：从 $1$ 出发到两端的距离是 $a=1$、$b=2$。

## [multi] 难度3
设 $(P_t)$ 是 Markov 过程的转移半群，$f,g$ 是有界可测函数。下列性质中总成立的有

- (x) $P_{t+s}f=P_t(P_sf)$
- (x) 若 $f\ge0$，则 $P_tf\ge0$
- (x) $\sup_x|P_tf(x)|\le\sup_x|f(x)|$
- ( ) $P_t(fg)=(P_tf)(P_tg)$

### 解析
半群性质来自 Chapman–Kolmogorov 方程；保正性和压缩性来自 $P_tf(x)$ 是 $f$ 关于概率测度 $p_t(x,\cdot)$ 的积分。乘积性质不成立：$P_t(fg)(x)=E_x[f(X_t)g(X_t)]$，一般不等于 $E_xf(X_t)\cdot E_xg(X_t)$。例如布朗运动取 $f=g=\mathbf 1_{(0,\infty)}$，$t>0$：$P_t(fg)(0)=P(B_t>0)=\frac12$，而 $P_tf(0)\cdot P_tg(0)=\frac14$。$P_t$ 保持乘积当且仅当运动是确定性的。

## [tf] 难度2
有限状态连续时间 Markov 链的生成元矩阵 $Q$ 的每一行元素之和等于 $1$。

= 错

### 解析
行和等于 $0$。由 $P_t\mathbf 1=\mathbf 1$ 对 $t$ 求导得 $Q\mathbf 1=0$。非对角元 $q_{ij}\ge0$ 是跳跃速率，对角元 $q_{ii}=-\sum_{j\ne i}q_{ij}\le0$。行和为 $1$ 的是转移概率矩阵 $P_t$。

## [tf] 难度3
设 $B$ 是标准布朗运动，则 $B_t^4-6\displaystyle\int_0^tB_s^2\,\dd s$ 是鞅。

= 对

### 解析
取 $f(x)=x^4$，$\mathcal Lf=\frac12f''=6x^2$。由 Dynkin 公式，$f(B_t)-\int_0^t\mathcal Lf(B_s)\,\dd s$ 是鞅（$f$ 无界，但布朗运动各阶矩有限，结论仍成立）。检验期望：$E[B_t^4]=3t^2$，$6\int_0^tE[B_s^2]\,\dd s=3t^2$，差恒为 $0$。

## [choice] 难度4
一维扩散的生成元为 $\mathcal Lf=b(x)f'+\frac12a(x)f''$，其中 $b,a$ 是一般的光滑函数。$X_t$ 的密度 $p(t,y)$ 满足的向前方程（Fokker–Planck 方程）是

- ( ) $\partial_tp=b\,\partial_yp+\tfrac12a\,\partial_{yy}p$
- (x) $\partial_tp=-\partial_y(b\,p)+\tfrac12\partial_{yy}(a\,p)$
- ( ) $\partial_tp=\partial_y(b\,p)+\tfrac12\partial_{yy}(a\,p)$
- ( ) $\partial_tp=-b\,\partial_yp+\tfrac12a\,\partial_{yy}p$

### 解析
对试验函数 $f$，$\frac{\dd}{\dd t}\int fp\,\dd y=\int(bf'+\frac12af'')p\,\dd y$。分部积分一次：$\int bf'p=-\int f\,\partial_y(bp)$；两次：$\int\frac12af''p=\int f\cdot\frac12\partial_{yy}(ap)$。所以 $\partial_tp=-\partial_y(bp)+\frac12\partial_{yy}(ap)$。$b\,\partial_yp+\frac12a\,\partial_{yy}p$ 是把向后算子直接搬过来；一阶项符号为正的写法漏了分部积分产生的负号；把系数留在导数外面的写法只在 $a,b$ 为常数时才正确。

## [open] 难度4
设 $Q$ 是有限状态空间上的速率矩阵，$P_t=e^{tQ}$，$\pi$ 是行向量表示的概率分布。证明：$\pi P_t=\pi$ 对一切 $t\ge0$ 成立，当且仅当 $\pi Q=0$。

### 解析
**必要性。** 设 $\pi P_t=\pi$ 对一切 $t$ 成立。$P_t=e^{tQ}$ 关于 $t$ 可导，$\frac{\dd}{\dd t}P_t=QP_t$，在 $t=0$ 处导数为 $Q$。对 $\pi P_t=\pi$ 两边在 $t=0$ 求导得 $\pi Q=0$。

**充分性。** 设 $\pi Q=0$，则 $\pi Q^n=0$ 对一切 $n\ge1$ 成立。由幂级数（有限维下绝对收敛）

$$\pi P_t=\pi\sum_{n\ge0}\frac{t^n}{n!}Q^n=\pi+\sum_{n\ge1}\frac{t^n}{n!}\pi Q^n=\pi.$$

也可以用微分方程：$v(t)=\pi P_t$ 满足 $v'(t)=\pi P_tQ=v(t)Q$（向前方程），$v(0)=\pi$；常值函数 $v\equiv\pi$ 满足同一个线性常微分方程（因为 $\pi Q=0$）和同一初值，由唯一性 $v(t)=\pi$。

这就是“不变分布等价于 $\mathcal L^*\pi=0$”在有限状态下的严格形式；写成对函数的作用即 $\sum_i\pi_i(Qf)(i)=0$ 对一切 $f$ 成立。

## [open] 难度5
OU 半群由 Mehler 公式给出：$P_tf(x)=E\,f\left(xe^{-\theta t}+s_tZ\right)$，其中 $Z\sim N(0,1)$，$s_t^2=\frac{\sigma^2}{2\theta}\left(1-e^{-2\theta t}\right)$，$\theta>0$。设 $f$ 三阶连续可微且 $f',f'',f'''$ 有界。证明对每个 $x$，

$$\lim_{t\downarrow0}\frac{P_tf(x)-f(x)}{t}=-\theta xf'(x)+\tfrac12\sigma^2f''(x).$$

### 解析
记 $h=h_t=x\left(e^{-\theta t}-1\right)+s_tZ$，则 $P_tf(x)=E\,f(x+h)$。先算 $h$ 的矩（$t\downarrow0$）：

- $Eh=x\left(e^{-\theta t}-1\right)=-\theta xt+O(t^2)$；
- $Eh^2=x^2\left(e^{-\theta t}-1\right)^2+s_t^2=O(t^2)+\sigma^2t+O(t^2)=\sigma^2t+O(t^2)$，这里用了 $1-e^{-2\theta t}=2\theta t+O(t^2)$；
- $E|h|^3\le4\left(|x|^3|e^{-\theta t}-1|^3+s_t^3E|Z|^3\right)=O(t^{3/2})$，因为 $s_t=O(\sqrt t)$。

三阶 Taylor 展开：$f(x+h)=f(x)+f'(x)h+\frac12f''(x)h^2+R$，$|R|\le\frac16\|f'''\|_\infty|h|^3$。取期望：

$$P_tf(x)-f(x)=f'(x)\,Eh+\tfrac12f''(x)\,Eh^2+ER=-\theta xf'(x)\,t+\tfrac12\sigma^2f''(x)\,t+O(t^{3/2}).$$

除以 $t$ 并令 $t\downarrow0$，余项 $O(t^{1/2})\to0$，即得结论。

说明：漂移系数 $-\theta x$ 来自条件均值的移动速率，扩散系数 $\sigma^2$ 来自条件方差的增长速率——生成元的一阶、二阶系数分别是“无穷小均值”和“无穷小方差”。这里证明的是逐点收敛；因为漂移 $-\theta x$ 无界，关于 $x$ 的一致收敛需要对 $f$ 在无穷远处的衰减另加条件，这正是生成元“定义域”问题的体现。
