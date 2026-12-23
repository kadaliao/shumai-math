---
id: g-prob-brownian
summary: 布朗运动的定义与构造、轨道性质、强 Markov 性、反射原理和 Donsker 不变原理。
---

# 直觉

把简单随机游走的步长缩小到 $\frac{1}{\sqrt n}$、每步用时缩短到 $\frac1n$，再让 $n\to\infty$，折线会趋于一个什么对象？中心极限定理告诉我们每个固定时刻的位置趋于正态分布，但我们想要的是**整条轨道**的极限：一个连续时间、连续轨道的随机过程，它的增量独立、平稳、服从正态分布。这个极限对象就是布朗运动。Donsker 定理说，无论每一步的分布是什么（只要均值 $0$、方差 $1$），极限都是同一个——布朗运动之于随机过程，就像正态分布之于随机变量。

布朗运动的轨道很反常：处处连续却处处不可导，在任何区间上都有无穷的长度，放大任何一小段看起来和整体一样粗糙（自相似）。尺度关系 $|B_{t+h}-B_t|\approx\sqrt h$ 是一切的根源：$\sqrt h/h\to\infty$ 使它不可导，而 $(\sqrt h)^2=h$ 使它的“二次变差”恰好等于时间。后者正是 Itô 积分里 $(\dd B)^2=\dd t$ 的来历。

它同时是鞅、是 Markov 过程、是 Gauss 过程，三种结构各自带来一套工具：可选停止定理算出击中概率与离出时间，强 Markov 性与反射原理算出最大值的分布，Gauss 结构则让协方差计算变成代数。

# 讲解

## 定义

概率空间上的实值过程 $(B_t)_{t\ge0}$ 称为（标准）**布朗运动**，如果

1. $B_0=0$；
2. **独立增量**：对 $0\le t_0<t_1<\dots<t_k$，$B_{t_1}-B_{t_0},\dots,B_{t_k}-B_{t_{k-1}}$ 相互独立；
3. **正态增量**：对 $s<t$，$B_t-B_s\sim N(0,t-s)$；
4. **连续轨道**：$t\mapsto B_t(\omega)$ 几乎必然连续。

等价刻画：$B$ 是轨道连续的中心化 Gauss 过程，协方差为

$$\operatorname{Cov}(B_s,B_t)=\min(s,t).$$

（对 $s<t$：$E[B_sB_t]=E[B_s^2]+E[B_s(B_t-B_s)]=s$。）$d$ 维布朗运动是 $d$ 个独立的一维布朗运动组成的向量。

## 存在性

条件 1–3 确定了相容的有限维分布，Kolmogorov 扩张定理给出 $\R^{[0,\infty)}$ 上的过程，但乘积 σ-代数看不见“连续性”。需要补上：

**Kolmogorov 连续性定理** 若过程 $X$ 满足 $E|X_t-X_s|^{\alpha}\le C|t-s|^{1+\beta}$（$\alpha,\beta>0$），则 $X$ 有一个轨道连续的修正，且其轨道对每个 $\gamma<\beta/\alpha$ 局部 $\gamma$-Hölder 连续。

对布朗运动 $E|B_t-B_s|^{2m}=c_m|t-s|^m$，取 $m$ 任意大，得到 Hölder 指数可以任意接近 $\frac12$。

另一条路是 **Lévy–Ciesielski 构造**：取独立标准正态变量 $\{Z_k\}$ 和 $[0,1]$ 上的 Schauder 函数 $\{\phi_k\}$（Haar 基的积分），级数 $B_t=\sum_kZ_k\phi_k(t)$ 几乎必然一致收敛。直观上就是逐级在二进中点处加入独立的正态修正。

## 不变性

若 $B$ 是布朗运动，下列过程也是：

| 变换 | 过程 |
| --- | --- |
| 对称 | $-B_t$ |
| 尺度（自相似） | $cB_{t/c^2}$，$c>0$ |
| 时间平移（Markov 性） | $B_{t+s}-B_s$，且与 $\mathcal F_s$ 独立 |
| 时间反演 | $tB_{1/t}$（$t>0$），在 $0$ 处取 $0$ |

验证方法都一样：它们是轨道连续的中心化 Gauss 过程，只需算协方差是 $\min(s,t)$。时间反演在 $0$ 处的连续性等价于大数定律 $B_t/t\to0$（$t\to\infty$）。

## 轨道性质

以下性质几乎必然成立：

- 对每个 $\gamma<\frac12$ 局部 $\gamma$-Hölder 连续；在任何点都不是 $\gamma$-Hölder 的（$\gamma>\frac12$），特别地**处处不可导**（Paley–Wiener–Zygmund）。
- **二次变差**：沿 $[0,t]$ 的分割 $\pi_n$（网径趋于 $0$），$\sum_i(B_{t_{i+1}}-B_{t_i})^2\to t$ 在 $L^2$ 中成立。因此轨道在任何区间上都不是有界变差的。
- **重对数律**：$\limsup_{t\to\infty}\dfrac{B_t}{\sqrt{2t\ln\ln t}}=1$。由时间反演，$t\downarrow0$ 时有对应的局部版本。
- 零点集 $\{t:B_t=0\}$ 是 Lebesgue 测度为零的无孤立点闭集（完全集）。

## 鞅性质

关于自然滤子 $\mathcal F_t=\sigma(B_s:s\le t)$，以下都是连续鞅：

$$B_t,\qquad B_t^2-t,\qquad\exp\left(\theta B_t-\tfrac12\theta^2t\right)\ (\theta\in\R).$$

离散时间的可选停止定理对连续鞅同样成立（有界停时，或停止过程有界且停时 a.s. 有限）。

## 强 Markov 性与反射原理

随机时间 $T$ 是**停时**，如果 $\{T\le t\}\in\mathcal F_t$ 对所有 $t$ 成立。首次击中闭集的时刻是停时。

**定理（强 Markov 性）** 设 $T$ 是 a.s. 有限的停时，则 $\tilde B_t=B_{T+t}-B_T$ 是布朗运动，且与 $\mathcal F_T$ 独立。

**反射原理** 设 $a>0$，$T_a=\inf\{t:B_t=a\}$，$M_t=\max_{s\le t}B_s$。把 $T_a$ 之后的轨道关于水平线 $a$ 反射，得到的仍是布朗运动。由此

$$P(M_t\ge a)=P(T_a\le t)=2P(B_t\ge a)=P(|B_t|\ge a).$$

所以 $M_t$ 与 $|B_t|$ 同分布，$T_a$ 与 $a^2/Z^2$（$Z\sim N(0,1)$）同分布，密度为

$$f_{T_a}(t)=\frac{a}{\sqrt{2\pi t^3}}\,e^{-a^2/(2t)},\qquad t>0.$$

下图是 $a=1$ 时的密度：峰值在 $t=\frac13$ 附近，尾部按 $t^{-3/2}$ 缓慢衰减，所以 $T_a<\infty$ a.s. 但 $ET_a=\infty$。

```plot
y = exp(-1/(2x)) / sqrt(2 pi x^3)
x: 0.02, 6
y: 0, 0.5
```

## Donsker 不变原理

设 $\xi_1,\xi_2,\dots$ 独立同分布，$E\xi_1=0$，$\operatorname{Var}\xi_1=1$，$S_k=\xi_1+\dots+\xi_k$。定义 $C[0,1]$ 中的随机折线：$W^{(n)}(k/n)=S_k/\sqrt n$，其间线性插值。

**定理（Donsker）** $W^{(n)}\Rightarrow B$，这里的弱收敛是 $C[0,1]$（一致范数）上概率测度的弱收敛。

证明分两步：有限维分布收敛（多维中心极限定理）与胎紧性（用极大不等式控制连续模）。由连续映射定理，对 $C[0,1]$ 上任何 a.s. 连续的泛函 $\Phi$ 有 $\Phi(W^{(n)})\Rightarrow\Phi(B)$。例如 $\max_{k\le n}S_k/\sqrt n\Rightarrow\max_{t\le1}B_t\overset{d}{=}|B_1|$；随机游走在正半轴停留时间的比例趋于反正弦分布。极限与 $\xi$ 的具体分布无关，这就是“不变原理”的含义。

# 例题

## 例 1：用协方差验证时间反演

设 $B$ 是布朗运动，$X_t=tB_{1/t}$（$t>0$），$X_0=0$。证明 $X$ 的有限维分布与布朗运动相同，并由此求 $E[B_s\mid B_t]$（$0<s<t$）。

### 解

$X$ 的任意有限个分量的线性组合是 $B$ 的若干分量的线性组合，所以 $X$ 是中心化 Gauss 过程。对 $0<s\le t$，

$$\operatorname{Cov}(X_s,X_t)=st\operatorname{Cov}(B_{1/s},B_{1/t})=st\cdot\min\left(\tfrac1s,\tfrac1t\right)=st\cdot\frac1t=s=\min(s,t).$$

中心化 Gauss 过程的有限维分布由协方差决定，所以 $X$ 与 $B$ 的有限维分布相同。（轨道在 $t>0$ 处显然连续；在 $0$ 处的连续性可由“分布相同且连续性是可数个时刻决定的事件”推出。）

条件期望：对联合正态向量，$E[B_s\mid B_t]=\dfrac{\operatorname{Cov}(B_s,B_t)}{\operatorname{Var}(B_t)}B_t=\dfrac stB_t$。验证：$B_s-\frac stB_t$ 与 $B_t$ 的协方差为 $s-\frac st\cdot t=0$，联合正态下不相关即独立，所以它的条件期望是 $0$。这说明给定终点 $B_t$ 时，中间时刻的平均位置落在连接 $(0,0)$ 与 $(t,B_t)$ 的线段上——这是布朗桥的出发点。

## 例 2：离出区间的概率与平均时间

设 $a,b>0$，$T=\inf\{t:B_t\notin(-a,b)\}$。求 $P(B_T=b)$ 与 $ET$。

### 解

**先说明 $T<\infty$ a.s.。** $P(T>n)\le P(|B_k-B_{k-1}|<a+b,\ k=1,\dots,n)=\rho^n$，$\rho<1$，所以 $T$ 有各阶矩。

**击中概率。** $B_{t\wedge T}$ 是有界鞅（取值于 $[-a,b]$），由可选停止定理 $0=EB_T=b\,P(B_T=b)-a\,P(B_T=-a)$，结合两概率之和为 $1$：

$$P(B_T=b)=\frac{a}{a+b},\qquad P(B_T=-a)=\frac{b}{a+b}.$$

**平均时间。** $B_t^2-t$ 是鞅，故 $E[B_{t\wedge T}^2]=E[t\wedge T]$。令 $t\to\infty$，左边有界收敛，右边单调收敛：

$$ET=EB_T^2=b^2\cdot\frac{a}{a+b}+a^2\cdot\frac{b}{a+b}=ab.$$

这与简单随机游走的结果完全一致，并不是巧合：Donsker 定理下离出问题互相对应。

## 例 3：最大值的分布

求 $P\left(\max_{0\le s\le1}B_s\ge1\right)$；并说明对均值 $0$、方差 $1$ 的独立同分布步长的随机游走，$P\left(\max_{k\le n}S_k\ge\sqrt n\right)$ 的极限是多少。

### 解

由反射原理，$P(M_1\ge1)=2P(B_1\ge1)=2(1-\Phi(1))\approx2\times0.1587=0.3173$。

反射原理的推理：在 $\{T_1\le1\}$ 上，由强 Markov 性，$B_1-B_{T_1}$ 关于 $0$ 对称且与 $\mathcal F_{T_1}$ 独立，所以 $P(T_1\le1,B_1>1)=P(T_1\le1,B_1<1)=\frac12P(T_1\le1)$；而 $\{B_1>1\}\subset\{T_1\le1\}$，故 $P(T_1\le1)=2P(B_1>1)$。

对随机游走：泛函 $\Phi(w)=\max_{t\le1}w(t)$ 在 $C[0,1]$ 上连续，折线的最大值在节点取到，所以 $\max_{k\le n}S_k/\sqrt n=\Phi(W^{(n)})\Rightarrow M_1$。$M_1$ 的分布连续，$[1,\infty)$ 是连续集，于是 $P(\max_{k\le n}S_k\ge\sqrt n)\to0.3173$，与步长的具体分布无关。

# 易错点

- **$B_{2t}$ 不是 $\sqrt2B_t$**。二者对每个固定的 $t$ 同分布，作为过程也同分布，但不是同一个随机变量；尺度变换讲的是分布相同。
- **只验证“每个时刻的方差是 $t$”不够**。$B_{2t}-B_t$ 在每个时刻方差为 $t$，却没有独立增量，不是布朗运动。必须验证整个协方差函数。
- **最后一次经过零点的时刻不是停时**，强 Markov 性不能用在它上面。首次击中时刻才是停时。
- **$T_a<\infty$ a.s. 与 $ET_a=\infty$ 同时成立**。因此对 $T_a$ 不能随意用可选停止定理：$EB_{T_a}=a\ne0$。
- **连续不等于“好”**。布朗轨道 a.s. 无界变差，$\int f\,\dd B$ 不能按 Riemann–Stieltjes 积分逐轨道定义，需要 Itô 的 $L^2$ 构造。

# 题库

## [fill] 难度2
设 $B$ 是标准布朗运动。则 $\operatorname{Var}(B_1+B_3)=$ ____

= 6

### 解析
$\operatorname{Var}(B_1+B_3)=\operatorname{Var}B_1+\operatorname{Var}B_3+2\operatorname{Cov}(B_1,B_3)=1+3+2\min(1,3)=6$。也可以写成 $B_1+B_3=2B_1+(B_3-B_1)$，两项独立，方差为 $4+2=6$。答 $4$ 的同学把 $B_1$ 与 $B_3$ 当成了独立的。

## [choice] 难度2
设 $B$ 是标准布朗运动，则 $E[B_t^4]$ 等于

- ( ) $t^2$
- (x) $3t^2$
- ( ) $3t$
- ( ) $6t^2$

### 解析
$B_t\sim N(0,t)$，即 $B_t\overset{d}{=}\sqrt tZ$，$Z\sim N(0,1)$。标准正态的四阶矩 $EZ^4=3$，所以 $EB_t^4=3t^2$。选 $t^2$ 是误以为 $EB_t^4=(EB_t^2)^2$。

## [multi] 难度3
设 $B$ 是标准布朗运动。下列过程（$t\ge0$）中，仍是标准布朗运动的有

- (x) $-B_t$
- (x) $2B_{t/4}$
- ( ) $\tfrac12B_{2t}$
- ( ) $B_{2t}-B_t$

### 解析
对称性给出 $-B_t$；尺度性质 $cB_{t/c^2}$ 取 $c=2$ 给出 $2B_{t/4}$（方差 $4\cdot\frac t4=t$）。$\frac12B_{2t}$ 的方差是 $\frac14\cdot2t=\frac t2$，不对。$B_{2t}-B_t$ 在每个时刻方差为 $t$，但对 $s<t$，协方差为 $\min(2s,2t)-\min(2s,t)-\min(s,2t)+\min(s,t)=2s-\min(2s,t)$，当 $2s\le t$ 时等于 $0$ 而不是 $s$，所以不是布朗运动。

## [choice] 难度3
设 $B$ 是标准布朗运动，$\Phi$ 是标准正态分布函数。则 $P\left(\max_{0\le s\le4}B_s\ge2\right)$ 等于

- ( ) $1-\Phi(1)\approx0.159$
- (x) $2\big(1-\Phi(1)\big)\approx0.317$
- ( ) $2\big(1-\Phi(2)\big)\approx0.046$
- ( ) $2\big(1-\Phi(\tfrac12)\big)\approx0.617$

### 解析
由反射原理 $P(M_4\ge2)=2P(B_4\ge2)$。$B_4\sim N(0,4)$，标准差为 $2$，所以 $P(B_4\ge2)=1-\Phi(1)$，答案是 $2(1-\Phi(1))$。$1-\Phi(1)$ 漏了因子 $2$（把最大值超过 $2$ 与终点超过 $2$ 混为一谈）；$2(1-\Phi(2))$ 没有标准化，把 $B_4$ 当成了标准正态；$2(1-\Phi(\frac12))$ 是除以方差 $4$ 而不是标准差 $2$。

## [fill] 难度3
设 $B$ 是标准布朗运动，$T=\inf\{t:B_t=-1\text{ 或 }B_t=4\}$。则 $ET=$ ____

= 4

### 解析
用鞅 $B_t$：$P(B_T=4)=\frac{1}{1+4}=\frac15$，$P(B_T=-1)=\frac45$。用鞅 $B_t^2-t$：$ET=EB_T^2=16\cdot\frac15+1\cdot\frac45=4$。一般公式是 $ET=ab$，这里 $a=1$，$b=4$。

## [tf] 难度3
设 $B$ 是标准布朗运动，$\tau=\sup\{t\le1:B_t=0\}$ 是 $[0,1]$ 内最后一次经过零点的时刻。则 $\tau$ 是关于 $B$ 的自然滤子的停时。

= 错

### 解析
要判断 $\{\tau\le t\}$ 是否发生，需要知道 $(t,1]$ 上轨道是否再回到 $0$，这是“未来”的信息，不属于 $\mathcal F_t$。也可以用强 Markov 性反证：若 $\tau$ 是停时，则 $B_{\tau+s}-B_\tau=B_{\tau+s}$ 是与 $\mathcal F_\tau$ 独立的布朗运动，它在任意短的时间内会无穷多次回到 $0$，这与 $\tau$ 是 $[0,1]$ 内最后一个零点矛盾（$\tau<1$ a.s.）。

## [tf] 难度3
布朗运动的轨道在 $[0,1]$ 上的二次变差为 $1$，由此可以推出：轨道几乎必然不是 $[0,1]$ 上的有界变差函数。

= 对

### 解析
若连续函数 $f$ 在 $[0,1]$ 上有界变差，总变差为 $V$，则沿任意分割 $\sum(\Delta f)^2\le\max_i|\Delta_if|\cdot\sum|\Delta_if|\le\max_i|\Delta_if|\cdot V$，由一致连续性，网径趋于 $0$ 时它趋于 $0$。布朗运动沿一列分割的平方和（取 a.s. 收敛的子列）趋于 $1\ne0$，所以轨道 a.s. 无界变差。

## [choice] 难度4
设 $B$ 是标准布朗运动，$0<s<t$。则 $E[B_s\mid B_t]$ 等于

- (x) $\dfrac stB_t$
- ( ) $B_t$
- ( ) $0$
- ( ) $\sqrt{\dfrac st}\,B_t$

### 解析
$(B_s,B_t)$ 联合正态，$\operatorname{Cov}(B_s,B_t)=s$，$\operatorname{Var}B_t=t$，所以回归系数是 $\frac st$：$B_s-\frac stB_t$ 与 $B_t$ 不相关从而独立，均值为 $0$。选 $B_t$ 是把鞅性质 $E[B_t\mid\mathcal F_s]=B_s$ 的方向弄反了——这里是用**将来**的值预测**过去**的值。选 $\sqrt{s/t}\,B_t$ 是把相关系数当成了回归系数。

## [open] 难度4
设 $B$ 是标准布朗运动，$\pi_n=\{0=t_0<t_1<\dots<t_n=t\}$ 是 $[0,t]$ 的等距分割（$t_i=it/n$），$Q_n=\sum_{i=0}^{n-1}(B_{t_{i+1}}-B_{t_i})^2$。证明 $E[(Q_n-t)^2]=\dfrac{2t^2}{n}$，从而 $Q_n\to t$ 在 $L^2$ 中成立。

### 解析
记 $\Delta_i=B_{t_{i+1}}-B_{t_i}$，它们相互独立，$\Delta_i\sim N(0,t/n)$。于是 $E\Delta_i^2=\frac tn$，$EQ_n=n\cdot\frac tn=t$，所以

$$E[(Q_n-t)^2]=\operatorname{Var}(Q_n)=\sum_{i=0}^{n-1}\operatorname{Var}(\Delta_i^2).$$

这里用了独立随机变量之和的方差等于方差之和。对 $\Delta\sim N(0,h)$，$E\Delta^4=3h^2$，所以 $\operatorname{Var}(\Delta^2)=3h^2-h^2=2h^2$。取 $h=\frac tn$：

$$E[(Q_n-t)^2]=n\cdot2\left(\frac tn\right)^2=\frac{2t^2}{n}\to0.$$

注：对一般的分割，同样的计算给出 $E[(Q-t)^2]=2\sum_i(t_{i+1}-t_i)^2\le2t\cdot\max_i(t_{i+1}-t_i)$，网径趋于 $0$ 时仍趋于 $0$。若分割的网径可和（如二进分割），由 Borel–Cantelli 引理还可得到 a.s. 收敛。

## [open] 难度5
设 $B$ 是标准布朗运动，$a>0$，$T_a=\inf\{t\ge0:B_t=a\}$。利用强 Markov 性证明 $P(T_a\le t)=2P(B_t\ge a)$，并由此证明 $P(T_a<\infty)=1$ 而 $ET_a=\infty$。

### 解析
**反射原理。** 由轨道连续，$\{B_t>a\}\subset\{T_a<t\}$。在 $\{T_a\le t\}$ 上写 $B_t=a+\tilde B_{t-T_a}$，其中 $\tilde B_u=B_{T_a+u}-B_{T_a}$。由强 Markov 性，$\tilde B$ 是布朗运动且与 $\mathcal F_{T_a}$（特别地与 $T_a$）独立；对 $T_a$ 取条件，由 $\tilde B_u$ 关于 $0$ 对称且 $P(\tilde B_u=0)=0$（$u>0$）得

$$P(T_a\le t,\ B_t>a)=P(T_a\le t,\ B_t<a)=\tfrac12P(T_a\le t),$$

这里用到 $P(T_a=t)\le P(B_t=a)=0$。于是 $P(T_a\le t)=2P(T_a\le t,B_t>a)=2P(B_t>a)=2P(B_t\ge a)$。

**有限性。** $P(T_a\le t)=2P(B_t\ge a)=2\big(1-\Phi(a/\sqrt t)\big)$。令 $t\to\infty$，$a/\sqrt t\to0$，$\Phi(0)=\frac12$，所以 $P(T_a<\infty)=2\cdot\frac12=1$。

**期望无穷。** $P(T_a>t)=1-2\big(1-\Phi(a/\sqrt t)\big)=2\Phi(a/\sqrt t)-1=P(|Z|\le a/\sqrt t)$，其中 $Z\sim N(0,1)$。当 $t\ge a^2$ 时 $a/\sqrt t\le1$，标准正态密度在 $[-1,1]$ 上不小于 $\varphi(1)=\frac{1}{\sqrt{2\pi e}}$，故

$$P(T_a>t)\ge\frac{2a}{\sqrt t}\cdot\frac{1}{\sqrt{2\pi e}}.$$

于是 $ET_a=\int_0^\infty P(T_a>t)\,\dd t\ge\frac{2a}{\sqrt{2\pi e}}\int_{a^2}^\infty t^{-1/2}\,\dd t=\infty$。

另一种证法：若 $ET_a<\infty$，对鞅 $B_t^2-t$ 和有界停时 $T_a\wedge n$ 用可选停止定理得 $E[B_{T_a\wedge n}^2]=E[T_a\wedge n]\le ET_a$，所以 $\{B_{T_a\wedge n}\}_n$ 在 $L^2$ 中有界，从而一致可积；于是 $EB_{T_a}=\lim_nEB_{T_a\wedge n}=0$，与 $B_{T_a}=a>0$ 矛盾。
