---
id: u-ode-laplace
summary: 拉普拉斯变换把对 $t$ 求导变成乘 $s$，把线性常系数初值问题化为代数方程，并能统一处理间断与冲击输入。
---

# 直觉

对数的发明者注意到：$\ln(ab)=\ln a+\ln b$，乘法在对数的世界里变成了加法。于是算乘法可以分三步：查对数表，做加法，再查反对数表。难的运算被搬到另一个世界里变成了容易的运算。

拉普拉斯变换对微分方程做的是同一件事。它把函数 $f(t)$ 变成另一个函数 $F(s)$，在这个对应下，“对 $t$ 求导”变成了“乘以 $s$”（再减去初值）。于是常系数线性微分方程 $ay''+by'+cy=f(t)$ 变成关于 $Y(s)$ 的一次代数方程，解出 $Y(s)$ 后查表变回 $y(t)$。整个过程只有代数运算。

它比“先求齐次通解、再找特解、最后定常数”的老办法多两个好处。其一，初始条件在变换时就自动代进去了，不用最后再解方程组定常数。其二，工程中常见的输入往往是“某时刻合上开关”（阶跃）或“敲一锤子”（冲击），这类分段的、不连续的右端用老办法要分段求解再拼接，而它们的拉普拉斯变换只是多了一个因子 $e^{-as}$，处理起来与连续输入没有区别。

# 讲解

## 定义与存在条件

设 $f(t)$ 定义在 $t\ge0$ 上，它的**拉普拉斯变换**是

$$F(s)=\mathcal L[f](s)=\int_0^{+\infty}e^{-st}f(t)\,\dd t,$$

对使这个反常积分收敛的 $s$ 有定义。

**存在定理** 若 $f$ 在 $[0,+\infty)$ 的任何有限区间上分段连续，且是**指数阶**的，即存在常数 $M,c$ 使 $|f(t)|\le Me^{ct}$（$t\ge0$），则 $\mathcal L[f](s)$ 对所有 $s>c$ 存在（积分绝对收敛），且

$$|F(s)|\le\int_0^{+\infty}Me^{-(s-c)t}\,\dd t=\frac{M}{s-c}\to0\quad(s\to+\infty).$$

多项式、指数函数、正弦余弦以及它们的乘积都是指数阶的；$e^{t^2}$ 增长太快，没有拉普拉斯变换。“$F(s)\to0$”是一个有用的检验：$F(s)=1$ 或 $F(s)=s$ 不可能是任何普通函数的变换。

## 基本变换表

| $f(t)$ | $F(s)$ | $f(t)$ | $F(s)$ |
| --- | --- | --- | --- |
| $1$ | $\dfrac1s$ | $t^n$ | $\dfrac{n!}{s^{n+1}}$ |
| $e^{at}$ | $\dfrac{1}{s-a}$ | $t^ne^{at}$ | $\dfrac{n!}{(s-a)^{n+1}}$ |
| $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ | $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ |
| $e^{at}\sin\omega t$ | $\dfrac{\omega}{(s-a)^2+\omega^2}$ | $e^{at}\cos\omega t$ | $\dfrac{s-a}{(s-a)^2+\omega^2}$ |
| $u(t-a)$ | $\dfrac{e^{-as}}{s}$ | $\delta(t-a)$ | $e^{-as}$ |

其中 $u(t-a)$ 是**单位阶跃函数**（$t<a$ 时为 $0$，$t\ge a$ 时为 $1$，$a\ge0$）；$\delta(t-a)$ 是在 $t=a$ 时刻的**单位冲击**，可以理解为“宽度趋于零、面积保持为 $1$ 的脉冲”的极限，它不是普通函数（它的变换不趋于零），但形式运算是可靠的。

## 运算性质

设 $\mathcal L[f]=F$，$\mathcal L[g]=G$。

1. **线性**：$\mathcal L[af+bg]=aF+bG$。
2. **微分性质**：若 $f$ 连续且为指数阶、$f'$ 分段连续，则下面第一式成立；若 $f'$ 也连续且为指数阶、$f''$ 分段连续，则第二式也成立：
$$\mathcal L[f']=sF(s)-f(0),\qquad\mathcal L[f'']=s^2F(s)-sf(0)-f'(0).$$
3. **$s$ 域平移**：$\mathcal L[e^{at}f(t)]=F(s-a)$。
4. **$t$ 域平移**：$\mathcal L[u(t-a)f(t-a)]=e^{-as}F(s)$（$a\ge0$）。
5. **乘 $t$**：$\mathcal L[tf(t)]=-F'(s)$。
6. **积分性质**：$\mathcal L\left[\displaystyle\int_0^tf(\tau)\,\dd\tau\right]=\dfrac{F(s)}{s}$。
7. **卷积定理**：定义 $(f*g)(t)=\displaystyle\int_0^tf(\tau)g(t-\tau)\,\dd\tau$，则 $\mathcal L[f*g]=F(s)\,G(s)$。

微分性质是全部应用的核心，它来自一次分部积分：

$$\int_0^{+\infty}e^{-st}f'(t)\,\dd t=\Big[e^{-st}f(t)\Big]_0^{+\infty}+s\int_0^{+\infty}e^{-st}f(t)\,\dd t=-f(0)+sF(s),$$

其中 $s>c$ 时边界项在无穷远处为零。初值 $f(0)$ 就是这样进入公式的。

## 逆变换

**唯一性（Lerch 定理）** 若两个连续函数（指数阶）的拉普拉斯变换相同，则这两个函数相同。所以由 $F(s)$ 可以唯一地还原出连续的 $f(t)$，记作 $f=\mathcal L^{-1}[F]$。

求逆变换的基本办法是**部分分式分解加查表**：

- 单实根因子 $\dfrac{A}{s-a}\to Ae^{at}$；
- 重根因子 $\dfrac{A}{(s-a)^k}\to\dfrac{A}{(k-1)!}t^{k-1}e^{at}$；
- 不可约二次因子先配方成 $(s-a)^2+\omega^2$，再把分子写成 $B(s-a)+C$，对应 $e^{at}\left(B\cos\omega t+\dfrac{C}{\omega}\sin\omega t\right)$；
- 因子 $e^{-as}$ 表示把结果延迟 $a$ 并乘以 $u(t-a)$。

## 解初值问题与传递函数

解 $ay''+by'+cy=f(t)$，$y(0)=y_0$，$y'(0)=y_1$ 的三个步骤：

1. 两边取变换：$a\big(s^2Y-sy_0-y_1\big)+b\big(sY-y_0\big)+cY=F(s)$；
2. 解出 $Y(s)=\dfrac{F(s)+a(sy_0+y_1)+by_0}{as^2+bs+c}$；
3. 求逆变换得 $y(t)$。

分母 $as^2+bs+c$ 正是特征多项式。当初值全为零时 $Y(s)=H(s)F(s)$，其中 $H(s)=\dfrac{1}{as^2+bs+c}$ 称为**传递函数**，$h=\mathcal L^{-1}[H]$ 是系统对单位冲击 $\delta(t)$ 的响应（**脉冲响应**）。由卷积定理，

$$y(t)=(h*f)(t)=\int_0^th(t-\tau)f(\tau)\,\dd\tau,$$

即任意输入的响应等于各时刻输入引起的脉冲响应的叠加。这与常数变易公式是同一件事的两种写法。

# 例题

## 例 1：带初值的二阶方程

求解 $y''+3y'+2y=e^{-t}$，$y(0)=1$，$y'(0)=0$。

### 解

**取变换。** 记 $Y=\mathcal L[y]$。$\mathcal L[y'']=s^2Y-s$，$\mathcal L[y']=sY-1$，$\mathcal L[e^{-t}]=\dfrac{1}{s+1}$：

$$(s^2Y-s)+3(sY-1)+2Y=\frac{1}{s+1}.$$

**解出 $Y$。** $(s^2+3s+2)Y=s+3+\dfrac{1}{s+1}=\dfrac{(s+3)(s+1)+1}{s+1}=\dfrac{(s+2)^2}{s+1}$。又 $s^2+3s+2=(s+1)(s+2)$，所以

$$Y=\frac{(s+2)^2}{(s+1)^2(s+2)}=\frac{s+2}{(s+1)^2}=\frac{1}{s+1}+\frac{1}{(s+1)^2}.$$

**逆变换。** $y(t)=e^{-t}+te^{-t}=(1+t)e^{-t}$。

**检验。** $y(0)=1$；$y'=-te^{-t}$，$y'(0)=0$；$y''=(t-1)e^{-t}$，$y''+3y'+2y=e^{-t}\big[(t-1)-3t+2(1+t)\big]=e^{-t}$。右端 $e^{-t}$ 与特征根 $-1$ 共振，解中自动出现了 $te^{-t}$，不需要事先判断特解的形式。

## 例 2：开关在中途合上

求解 $y''+y=u(t-\pi)$，$y(0)=0$，$y'(0)=0$。

### 解

右端在 $t<\pi$ 时为 $0$，$t\ge\pi$ 时为 $1$。

**取变换。** $s^2Y+Y=\dfrac{e^{-\pi s}}{s}$，所以 $Y=e^{-\pi s}\cdot\dfrac{1}{s(s^2+1)}$。

**部分分式。** $\dfrac{1}{s(s^2+1)}=\dfrac1s-\dfrac{s}{s^2+1}$，其逆变换是 $g(t)=1-\cos t$。

**$t$ 域平移。** 因子 $e^{-\pi s}$ 对应延迟 $\pi$：

$$y(t)=u(t-\pi)\,g(t-\pi)=u(t-\pi)\big(1-\cos(t-\pi)\big)=u(t-\pi)(1+\cos t).$$

即 $t<\pi$ 时 $y=0$（系统静止，还没有外力）；$t\ge\pi$ 时 $y=1+\cos t$，在新的平衡位置 $y=1$ 附近以振幅 $1$ 振荡。

```plot
y = (sign(x - pi) + 1)/2 * (1 + cos(x))
x: 0, 16
y: -0.5, 2.5
```

**检验。** $t>\pi$ 时 $y''+y=-\cos t+1+\cos t=1$；在 $t=\pi$ 处 $y=1+\cos\pi=0$，$y'=-\sin\pi=0$，与左边的零解光滑地接上（$y$ 和 $y'$ 连续，$y''$ 有跳跃，这正是右端有跳跃的反映）。

## 例 3：卷积定理与共振

求 $\mathcal L^{-1}\left[\dfrac{1}{(s^2+1)^2}\right]$，并由此解 $y''+y=\sin t$，$y(0)=y'(0)=0$。

### 解

**用卷积定理。** $\dfrac{1}{(s^2+1)^2}=\dfrac{1}{s^2+1}\cdot\dfrac{1}{s^2+1}$，而 $\mathcal L^{-1}\left[\dfrac{1}{s^2+1}\right]=\sin t$，所以

$$\mathcal L^{-1}\left[\frac{1}{(s^2+1)^2}\right]=(\sin*\sin)(t)=\int_0^t\sin\tau\,\sin(t-\tau)\,\dd\tau.$$

用积化和差 $\sin\tau\sin(t-\tau)=\dfrac12\big[\cos(2\tau-t)-\cos t\big]$：

$$\int_0^t\sin\tau\sin(t-\tau)\,\dd\tau=\frac12\left[\frac{\sin(2\tau-t)}{2}\right]_0^t-\frac t2\cos t=\frac{\sin t-t\cos t}{2}.$$

**解方程。** 取变换：$(s^2+1)Y=\dfrac{1}{s^2+1}$，$Y=\dfrac{1}{(s^2+1)^2}$，所以

$$y(t)=\frac{\sin t-t\cos t}{2}.$$

**检验。** $y'=\dfrac{t\sin t}{2}$，$y''=\dfrac{\sin t+t\cos t}{2}$，$y''+y=\sin t$；$y(0)=y'(0)=0$。外力频率等于固有频率，解中出现振幅线性增长的 $t\cos t$。从变换的角度看，共振就是 $Y(s)$ 的分母出现了重因子。

# 易错点

- **把乘积的变换当成变换的乘积。** $\mathcal L[fg]\ne\mathcal L[f]\,\mathcal L[g]$；变换的乘积对应的是**卷积** $f*g$。
- **微分性质中漏掉或写错初值项。** $\mathcal L[y'']=s^2Y-sy(0)-y'(0)$，$y(0)$ 前面要乘 $s$，两项都是减号。
- **两个平移性质混淆。** 乘 $e^{at}$ 对应 $s\to s-a$；延迟（$u(t-a)f(t-a)$）对应乘 $e^{-as}$。注意延迟公式要求函数写成 $f(t-a)$ 的形式，$u(t-a)f(t)$ 要先改写。
- **配方后分子没有跟着改写。** 对 $\dfrac{s+3}{(s+1)^2+4}$，分子必须写成 $(s+1)+2$，才能分别对应 $e^{-t}\cos2t$ 和 $e^{-t}\sin2t$；正弦项还要注意分子需要的是 $\omega$。
- **忘了阶跃因子。** $e^{-as}F(s)$ 的逆变换是 $u(t-a)f(t-a)$，在 $t<a$ 时恒为零，不能只写 $f(t-a)$。

# 题库

## [choice] 难度1
函数 $f(t)=e^{3t}$ 的拉普拉斯变换（$s>3$）是

- (x) $\dfrac{1}{s-3}$
- ( ) $\dfrac{1}{s+3}$
- ( ) $\dfrac{3}{s}$
- ( ) $\dfrac{e^{3}}{s}$

### 解析
直接计算：$\displaystyle\int_0^{+\infty}e^{-st}e^{3t}\,\dd t=\int_0^{+\infty}e^{-(s-3)t}\,\dd t=\frac{1}{s-3}$（$s>3$ 时收敛）。$\dfrac{1}{s+3}$ 是 $e^{-3t}$ 的变换，符号记反是最常见的错误；$\dfrac3s$ 是常数 $3$ 的变换。

## [tf] 难度2
对任意两个有拉普拉斯变换的函数 $f$、$g$，都有 $\mathcal L[f(t)g(t)]=\mathcal L[f]\cdot\mathcal L[g]$。

= 错

### 解析
取 $f=g=1$：左边 $\mathcal L[1]=\dfrac1s$，右边 $\dfrac1s\cdot\dfrac1s=\dfrac1{s^2}$，不相等。$\dfrac{1}{s^2}$ 是 $t$ 的变换，而 $t=\displaystyle\int_0^t1\cdot1\,\dd\tau=(1*1)(t)$。变换的乘积对应的是卷积，不是逐点乘积。

## [choice] 难度2
设 $y(0)=2$，$y'(0)=-1$，$Y(s)=\mathcal L[y]$，则 $\mathcal L[y'']$ 等于

- (x) $s^2Y-2s+1$
- ( ) $s^2Y-2s-1$
- ( ) $s^2Y+2s-1$
- ( ) $s^2Y-s+2$

### 解析
$\mathcal L[y'']=s^2Y-sy(0)-y'(0)=s^2Y-2s-(-1)=s^2Y-2s+1$。$s^2Y-2s-1$ 是没有处理好 $y'(0)=-1$ 的负号；$s^2Y+2s-1$ 是把公式里的减号都记成了加号；$s^2Y-s+2$ 是把 $y(0)$ 和 $y'(0)$ 的位置放反，同时又把减号记成了加号。

## [choice] 难度3
$\mathcal L^{-1}\left[\dfrac{s+3}{s^2+2s+5}\right]$ 等于

- (x) $e^{-t}(\cos2t+\sin2t)$
- ( ) $e^{-t}(\cos2t+2\sin2t)$
- ( ) $e^{t}(\cos2t+\sin2t)$
- ( ) $e^{-t}\left(\cos2t+\dfrac32\sin2t\right)$

### 解析
配方：$s^2+2s+5=(s+1)^2+4$。分子改写为 $(s+1)+2$：

$$\frac{s+3}{(s+1)^2+4}=\frac{s+1}{(s+1)^2+2^2}+\frac{2}{(s+1)^2+2^2},$$

分别对应 $e^{-t}\cos2t$ 和 $e^{-t}\sin2t$。系数 $2$ 的选项是忘了正弦项的分子本身需要一个 $\omega=2$；$e^{t}$ 是把平移方向弄反；系数 $\dfrac32$ 是没有把分子改写成 $(s+1)+2$，直接用了 $s+3$ 中的 $3$。

## [fill] 难度3
设 $f(t)$ 是连续函数，$\mathcal L[f](s)=\dfrac{2s+1}{s(s+1)}$，则 $f(\ln2)=$ ____

= 3/2

### 解析
部分分式：$\dfrac{2s+1}{s(s+1)}=\dfrac{A}{s}+\dfrac{B}{s+1}$，$A=\dfrac{2\cdot0+1}{0+1}=1$，$B=\dfrac{2(-1)+1}{-1}=1$。所以 $f(t)=1+e^{-t}$，$f(\ln2)=1+\dfrac12=\dfrac32$。

## [multi] 难度3
下列等式或说法中正确的有

- (x) $\mathcal L[te^{-t}]=\dfrac{1}{(s+1)^2}$
- (x) $\mathcal L[u(t-2)]=\dfrac{e^{-2s}}{s}$
- ( ) $\mathcal L[\sin2t]=\dfrac{s}{s^2+4}$
- (x) 常数函数 $1$ 与自身的卷积 $1*1$ 的拉普拉斯变换是 $\dfrac{1}{s^2}$
- ( ) 函数 $e^{t^2}$ 的拉普拉斯变换对充分大的 $s$ 存在

### 解析
$\mathcal L[t]=\dfrac1{s^2}$，乘 $e^{-t}$ 相当于 $s\to s+1$，得 $\dfrac{1}{(s+1)^2}$。$\mathcal L[u(t-2)]=\displaystyle\int_2^{+\infty}e^{-st}\,\dd t=\dfrac{e^{-2s}}{s}$。$1*1=\displaystyle\int_0^t\dd\tau=t$，变换为 $\dfrac{1}{s^2}=\dfrac1s\cdot\dfrac1s$，与卷积定理一致。$\mathcal L[\sin2t]=\dfrac{2}{s^2+4}$，$\dfrac{s}{s^2+4}$ 是 $\cos2t$ 的变换。$e^{t^2}$ 不是指数阶的：对任何 $s$，$e^{-st}e^{t^2}=e^{t(t-s)}\to+\infty$，积分发散。

## [choice] 难度4
初值问题 $y''+y=\delta(t-\pi)$，$y(0)=0$，$y'(0)=0$ 的解是

- (x) $y=-u(t-\pi)\sin t$
- ( ) $y=u(t-\pi)\sin t$
- ( ) $y=-\sin t$（对所有 $t\ge0$）
- ( ) $y=u(t-\pi)\cos(t-\pi)$

### 解析
取变换：$(s^2+1)Y=e^{-\pi s}$，$Y=\dfrac{e^{-\pi s}}{s^2+1}$。$\dfrac{1}{s^2+1}$ 的逆变换是 $\sin t$，延迟 $\pi$ 得 $y=u(t-\pi)\sin(t-\pi)=-u(t-\pi)\sin t$。物理图像：系统静止到 $t=\pi$，此刻受到一个单位冲击，速度从 $0$ 跳到 $1$（$y'(\pi^+)=-\cos\pi=1$），此后自由振动。漏掉 $\sin(t-\pi)=-\sin t$ 的负号会得到 $u(t-\pi)\sin t$；漏掉阶跃因子会得到在 $t<\pi$ 时就不为零的 $-\sin t$；余弦的选项在 $t=\pi$ 处位移有跳跃，而冲击只能使速度跳跃。

## [open] 难度4
用拉普拉斯变换求解初值问题 $y''-2y'+y=te^{t}$，$y(0)=1$，$y'(0)=0$。

### 解析
**取变换。** $\mathcal L[y'']=s^2Y-s$，$\mathcal L[y']=sY-1$，$\mathcal L[te^t]=\dfrac{1}{(s-1)^2}$。

$$(s^2Y-s)-2(sY-1)+Y=\frac{1}{(s-1)^2}\quad\Longrightarrow\quad(s-1)^2Y=s-2+\frac{1}{(s-1)^2}.$$

**解出 $Y$。**

$$Y=\frac{s-2}{(s-1)^2}+\frac{1}{(s-1)^4}=\frac{(s-1)-1}{(s-1)^2}+\frac{1}{(s-1)^4}=\frac{1}{s-1}-\frac{1}{(s-1)^2}+\frac{1}{(s-1)^4}.$$

**逆变换。** 利用 $\mathcal L^{-1}\left[\dfrac{1}{(s-1)^{k}}\right]=\dfrac{t^{k-1}}{(k-1)!}e^t$：

$$y(t)=e^t-te^t+\frac{t^3}{6}e^t=\left(1-t+\frac{t^3}{6}\right)e^t.$$

**检验。** 令 $w=1-t+\dfrac{t^3}{6}$，$y=we^t$。$y(0)=w(0)=1$；$y'=(w+w')e^t$，$w'=-1+\dfrac{t^2}{2}$，$y'(0)=1-1=0$；$y''-2y'+y=w''e^t=te^t$。全部满足。

## [open] 难度5
设 $f$、$g$ 在 $[0,+\infty)$ 上连续，且 $|f(t)|\le Me^{ct}$，$|g(t)|\le Ne^{ct}$。

(1) 证明卷积定理：当 $s>c$ 时 $\mathcal L[f*g](s)=F(s)G(s)$。(2) 利用卷积定理求连续函数 $y(t)$，使其满足积分方程

$$y(t)=t+\int_0^t\sin(t-\tau)\,y(\tau)\,\dd\tau.$$

### 解析
**(1)** 当 $s>c$ 时，$F(s)$、$G(s)$ 的定义积分都绝对收敛，乘积可以写成二重积分：

$$F(s)G(s)=\int_0^{+\infty}e^{-s\tau}f(\tau)\,\dd\tau\int_0^{+\infty}e^{-s\sigma}g(\sigma)\,\dd\sigma=\int_0^{+\infty}\!\!\int_0^{+\infty}e^{-s(\tau+\sigma)}f(\tau)g(\sigma)\,\dd\sigma\,\dd\tau.$$

对内层积分作代换 $t=\tau+\sigma$（$\tau$ 固定，$t$ 从 $\tau$ 到 $+\infty$）：

$$F(s)G(s)=\int_0^{+\infty}\left(\int_\tau^{+\infty}e^{-st}f(\tau)g(t-\tau)\,\dd t\right)\dd\tau.$$

积分区域是 $\{(\tau,t):0\le\tau\le t<+\infty\}$。被积函数的绝对值不超过 $MNe^{-(s-c)t}$，而 $\displaystyle\int_0^{+\infty}\!\!\int_0^te^{-(s-c)t}\,\dd\tau\,\dd t=\int_0^{+\infty}te^{-(s-c)t}\,\dd t<+\infty$，所以二重积分绝对收敛，可以交换积分次序：

$$F(s)G(s)=\int_0^{+\infty}e^{-st}\left(\int_0^tf(\tau)g(t-\tau)\,\dd\tau\right)\dd t=\mathcal L[f*g](s).$$

**(2)** 方程右端的积分是卷积 $(\sin*y)(t)$。设 $Y=\mathcal L[y]$，两边取变换：

$$Y=\frac{1}{s^2}+\frac{1}{s^2+1}\,Y\quad\Longrightarrow\quad Y\cdot\frac{s^2}{s^2+1}=\frac{1}{s^2}\quad\Longrightarrow\quad Y=\frac{s^2+1}{s^4}=\frac{1}{s^2}+\frac{1}{s^4}.$$

逆变换得 $y(t)=t+\dfrac{t^3}{6}$。

**检验。** 需要验证 $\displaystyle\int_0^t\sin(t-\tau)\left(\tau+\frac{\tau^3}{6}\right)\dd\tau=\frac{t^3}{6}$。左边的变换是 $\dfrac{1}{s^2+1}\left(\dfrac1{s^2}+\dfrac{1}{s^4}\right)=\dfrac{1}{s^2+1}\cdot\dfrac{s^2+1}{s^4}=\dfrac{1}{s^4}$，正是 $\dfrac{t^3}{6}$ 的变换，由唯一性两者相等。

这类未知函数出现在卷积里的方程叫 Volterra 积分方程；变换把卷积变成乘法，方程就成了一次代数方程。
