---
id: u-ana-indef
summary: 原函数与不定积分的概念，换元积分法、分部积分法，以及有理函数的部分分式积分。
---

# 直觉

求导是一台机器：把任何初等函数喂进去，按法则一步步算，总能得到答案。不定积分是它的逆运算：已知导函数，问原来的函数是什么。逆运算往往比正运算难得多，就像把鸡蛋打散容易、复原很难。

第一个困难是答案不唯一。$x^2$、$x^2+1$、$x^2-7$ 的导数都是 $2x$，所以“导数是 $2x$ 的函数”是一整族 $x^2+C$。

第二个困难是没有通用的机械步骤。乘积的导数有公式，乘积的积分却没有；我们手里只有两件主要工具：把链式法则倒过来用（换元法），把乘积求导法则倒过来用（分部积分法）。面对一个积分，选哪种工具、怎么换元，需要观察和经验。

第三个困难最出人意料：有些看上去很简单的函数，如 $e^{-x^2}$、$\dfrac{\sin x}x$，它们的原函数存在，却不能用初等函数表示，也就是所谓“积不出来”。与此相对，**有理函数的原函数一定是初等函数**，并且有一套确定的算法可以求出，这是本节的一个重要结论。

# 讲解

## 原函数与不定积分

设 $f$ 定义在区间 $I$ 上。若 $F'(x)=f(x)$ 对一切 $x\in I$ 成立，称 $F$ 是 $f$ 在 $I$ 上的一个**原函数**。

> **定理** 若 $F$ 是 $f$ 在**区间** $I$ 上的一个原函数，则 $f$ 在 $I$ 上的全体原函数是 $\{F(x)+C: C\in\R\}$。

因为若 $G'=F'=f$，则 $(G-F)'\equiv0$，由 Lagrange 中值定理的推论，$G-F$ 在区间上是常数。全体原函数记作

$$\int f(x)\,\dd x=F(x)+C,$$

称为 $f$ 的**不定积分**。它是一族函数，不是一个函数。

关于存在性：区间上的连续函数一定有原函数（这要到定积分理论中才能证明）；而有第一类间断点的函数一定没有原函数，因为导函数不可能有第一类间断点。

## 基本积分表

$$\begin{aligned}
&\int x^\alpha\,\dd x=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\ne-1),&&\int\frac{\dd x}x=\ln|x|+C,\\
&\int a^x\,\dd x=\frac{a^x}{\ln a}+C,&&\int\frac{\dd x}{1+x^2}=\arctan x+C,\\
&\int\sin x\,\dd x=-\cos x+C,&&\int\cos x\,\dd x=\sin x+C,\\
&\int\sec^2x\,\dd x=\tan x+C,&&\int\frac{\dd x}{\sqrt{1-x^2}}=\arcsin x+C.
\end{aligned}$$

其中 $\int a^x\,\dd x$ 一式要求 $a>0$ 且 $a\ne1$；每个公式都在被积函数有定义的区间上成立。补充几个常用结果（$a>0$）：

$$\int\tan x\,\dd x=-\ln|\cos x|+C,\quad\int\frac{\dd x}{x^2+a^2}=\frac1a\arctan\frac xa+C,\quad\int\frac{\dd x}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|+C.$$

## 第一换元法（凑微分）

若 $\int f(u)\,\dd u=F(u)+C$，$u=\varphi(x)$ 可导，则

$$\int f(\varphi(x))\varphi'(x)\,\dd x=F(\varphi(x))+C.$$

这是链式法则的逆用。关键是从被积式中看出“某个函数 $\varphi$ 和它的导数 $\varphi'$”，把 $\varphi'(x)\,\dd x$ 凑成 $\dd\varphi(x)$。例如 $\int\dfrac{\ln x}{x}\,\dd x=\int\ln x\,\dd(\ln x)=\dfrac12\ln^2x+C$。

## 第二换元法

设 $x=\varphi(t)$ 可导、严格单调且 $\varphi'(t)\ne0$。若 $\int f(\varphi(t))\varphi'(t)\,\dd t=G(t)+C$，则

$$\int f(x)\,\dd x=G\bigl(\varphi^{-1}(x)\bigr)+C.$$

即主动引入新变量把被积函数化简，积完后**必须换回原变量**。典型的是用三角代换去根号（$a>0$）：

| 被积函数含有 | 代换 | 根式化为 |
| --- | --- | --- |
| $\sqrt{a^2-x^2}$ | $x=a\sin t$，$|t|<\frac\pi2$ | $a\cos t$ |
| $\sqrt{a^2+x^2}$ | $x=a\tan t$，$|t|<\frac\pi2$ | $a\sec t$ |
| $\sqrt{x^2-a^2}$ | $x=a\sec t$，$0<t<\frac\pi2$（设 $x>a$） | $a\tan t$ |

含 $\sqrt[n]{ax+b}$ 时直接令 $t=\sqrt[n]{ax+b}$。

## 分部积分法

由 $(uv)'=u'v+uv'$ 得

$$\int u\,\dd v=uv-\int v\,\dd u.$$

它把 $\int uv'\,\dd x$ 换成 $\int u'v\,\dd x$，目的是让新的积分更简单。选取 $u$ 的经验顺序是“反、对、幂、三、指”：排在前面的（反三角函数、对数函数）求导后变简单，优先作 $u$；排在后面的（三角函数、指数函数）容易积分，优先凑进 $\dd v$。三种常见情形：

- **降幂**：$\int x^ne^x\,\dd x$、$\int x^n\sin x\,\dd x$，取 $u=x^n$；
- **去掉对数或反三角函数**：$\int x^n\ln x\,\dd x$、$\int\arctan x\,\dd x$，取 $u$ 为对数或反三角函数；
- **循环型**：$\int e^x\sin x\,\dd x$，分部两次后回到自身，解方程；类似地可以建立**递推公式**。

## 有理函数的积分

有理函数 $R(x)=\dfrac{P(x)}{Q(x)}$（$P,Q$ 为实系数多项式）的积分分三步。

1. **化为真分式**：若 $\deg P\ge\deg Q$，用多项式除法分出一个多项式。
2. **分解分母**：实系数多项式总可以分解为一次因式 $(x-a)^k$ 与没有实根的二次因式 $(x^2+px+q)^m$（$p^2-4q<0$）的乘积。
3. **部分分式分解**：分母中每个因子 $(x-a)^k$ 对应 $\dfrac{A_1}{x-a}+\cdots+\dfrac{A_k}{(x-a)^k}$；每个因子 $(x^2+px+q)^m$ 对应 $\dfrac{B_1x+C_1}{x^2+px+q}+\cdots+\dfrac{B_mx+C_m}{(x^2+px+q)^m}$。系数用比较系数或代入特殊值确定。

每种最简分式都能积出：

$$\int\frac{\dd x}{x-a}=\ln|x-a|+C,\qquad\int\frac{\dd x}{(x-a)^k}=\frac{-1}{(k-1)(x-a)^{k-1}}+C\ (k\ge2),$$

二次的情形把分子拆成“分母的导数的倍数”加常数，前者积出对数，后者配方后积出反正切（高次幂用递推）。

> **结论** 有理函数的原函数都是初等函数，由有理函数、对数函数和反正切函数组成。

三角函数的有理式 $\int R(\sin x,\cos x)\,\dd x$ 可以用**万能代换** $t=\tan\dfrac x2$ 化为有理函数的积分：

$$\sin x=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2},\qquad\dd x=\frac{2\,\dd t}{1+t^2}.$$

它总是可行，但常常不是最简便的方法。

# 例题

## 例 1：三角代换

求 $\int\sqrt{a^2-x^2}\,\dd x$（$a>0$）。

### 解

令 $x=a\sin t$，$t\in\left(-\dfrac\pi2,\dfrac\pi2\right)$，对应 $|x|<a$。在这个范围内 $\cos t>0$，所以 $\sqrt{a^2-x^2}=a\cos t$，$\dd x=a\cos t\,\dd t$。

$$\int\sqrt{a^2-x^2}\,\dd x=a^2\int\cos^2t\,\dd t=a^2\int\frac{1+\cos2t}2\,\dd t=\frac{a^2}2t+\frac{a^2}2\sin t\cos t+C.$$

**换回原变量。** $t=\arcsin\dfrac xa$，$\sin t=\dfrac xa$，$\cos t=\dfrac{\sqrt{a^2-x^2}}a$。所以

$$\int\sqrt{a^2-x^2}\,\dd x=\frac{a^2}2\arcsin\frac xa+\frac x2\sqrt{a^2-x^2}+C.$$

限定 $t$ 的范围不是多余的：它既保证 $x=a\sin t$ 有反函数，也决定了开方时取正号。

## 例 2：循环型分部积分

求 $I=\int e^x\sin x\,\dd x$。

### 解

把 $e^x$ 凑进微分，连续分部两次：

$$I=\int\sin x\,\dd(e^x)=e^x\sin x-\int e^x\cos x\,\dd x,$$

$$\int e^x\cos x\,\dd x=\int\cos x\,\dd(e^x)=e^x\cos x+\int e^x\sin x\,\dd x=e^x\cos x+I.$$

代入得 $I=e^x\sin x-e^x\cos x-I$，解出

$$I=\frac{e^x(\sin x-\cos x)}2+C.$$

两次分部必须选**同一类**函数作 $u$（这里都是三角函数）；如果第二次反过来选，会原路退回去得到 $I=I$。另外，解方程得到的是一个原函数，最后要补上任意常数 $C$。

## 例 3：部分分式

求 $\int\dfrac{\dd x}{x^3+1}$。

### 解

**分解分母。** $x^3+1=(x+1)(x^2-x+1)$，二次因式的判别式 $1-4<0$，不能再分解。

**设部分分式。** $\dfrac1{x^3+1}=\dfrac A{x+1}+\dfrac{Bx+C}{x^2-x+1}$，去分母得 $1=A(x^2-x+1)+(Bx+C)(x+1)$。

令 $x=-1$：$1=3A$，$A=\dfrac13$。比较 $x^2$ 的系数：$A+B=0$，$B=-\dfrac13$。比较常数项：$A+C=1$，$C=\dfrac23$。

**积分二次部分。** 把分子写成分母导数 $2x-1$ 的倍数加常数：

$$\frac{-\frac13x+\frac23}{x^2-x+1}=-\frac16\cdot\frac{2x-1}{x^2-x+1}+\frac12\cdot\frac1{\left(x-\frac12\right)^2+\frac34}.$$

**逐项积分。**

$$\int\frac{\dd x}{x^3+1}=\frac13\ln|x+1|-\frac16\ln(x^2-x+1)+\frac1{\sqrt3}\arctan\frac{2x-1}{\sqrt3}+C.$$

其中最后一项用了 $\int\dfrac{\dd u}{u^2+a^2}=\dfrac1a\arctan\dfrac ua$，$u=x-\dfrac12$，$a=\dfrac{\sqrt3}2$。

# 易错点

- 漏写任意常数 $C$，或者认为两个形式不同的答案必有一个是错的。$\frac12\sin^2x$、$-\frac12\cos^2x$、$-\frac14\cos2x$ 都是 $\sin x\cos x$ 的原函数，彼此只差常数。
- 把 $\int\dfrac{\dd x}x$ 写成 $\ln x+C$。$x<0$ 时 $\ln x$ 无意义，正确的是 $\ln|x|+C$。
- 第二换元法积完后忘记换回原变量，或者开方时不看 $t$ 的范围随意取符号。
- 以为 $\int f(x)g(x)\,\dd x=\int f(x)\,\dd x\cdot\int g(x)\,\dd x$。乘积的积分没有这样的公式，只能靠换元或分部。
- 部分分式分解时，对重因子 $(x-a)^k$ 只设一项 $\dfrac{A}{(x-a)^k}$，漏掉较低次幂的各项；或者对二次因式只设常数分子。

# 题库

## [tf] 难度1
若 $F$ 与 $G$ 都是 $f$ 在区间 $I$ 上的原函数，则 $F(x)-G(x)$ 在 $I$ 上恒等于某个常数。

= 对

### 解析
$(F-G)'=f-f=0$ 在区间 $I$ 上恒成立，由 Lagrange 中值定理的推论，$F-G$ 是常数。这里“区间”二字不能少：$\ln|x|$ 与“$x>0$ 时取 $\ln x$、$x<0$ 时取 $\ln(-x)+1$”的函数在 $(-\infty,0)\cup(0,+\infty)$ 上导数都是 $\frac1x$，但它们的差不是常数。

## [choice] 难度1
$\int xe^{x^2}\,\dd x$ 等于

- (x) $\dfrac12e^{x^2}+C$
- ( ) $e^{x^2}+C$
- ( ) $2e^{x^2}+C$
- ( ) $\dfrac{x^2}2e^{x^2}+C$

### 解析
凑微分：$x\,\dd x=\dfrac12\dd(x^2)$，所以 $\int xe^{x^2}\,\dd x=\dfrac12\int e^{x^2}\dd(x^2)=\dfrac12e^{x^2}+C$。验证：$\left(\frac12e^{x^2}\right)'=\frac12e^{x^2}\cdot2x=xe^{x^2}$。“$\frac{x^2}2e^{x^2}+C$”是只把 $x$ 积分成 $\frac{x^2}2$、让 $e^{x^2}$ 原样保留再相乘，没有这样的法则。

## [multi] 难度2
下列函数中，是 $\sin x\cos x$ 的原函数的有

- (x) $\dfrac12\sin^2x$
- (x) $-\dfrac12\cos^2x$
- (x) $-\dfrac14\cos2x$
- ( ) $\dfrac14\cos2x$

### 解析
逐个求导验证：$\left(\frac12\sin^2x\right)'=\sin x\cos x$；$\left(-\frac12\cos^2x\right)'=-\cos x\cdot(-\sin x)=\sin x\cos x$；$\left(-\frac14\cos2x\right)'=\frac12\sin2x=\sin x\cos x$；$\left(\frac14\cos2x\right)'=-\frac12\sin2x$，符号相反。三个正确的函数形式不同，但两两之差是常数：$\frac12\sin^2x-\left(-\frac12\cos^2x\right)=\frac12$。

## [fill] 难度2
设 $\dfrac{x+5}{(x-1)(x+2)}=\dfrac{A}{x-1}+\dfrac{B}{x+2}$，则 $A=$ ____

= 2

### 解析
去分母：$x+5=A(x+2)+B(x-1)$。令 $x=1$：$6=3A$，$A=2$。（令 $x=-2$：$3=-3B$，$B=-1$。）于是 $\int\dfrac{x+5}{(x-1)(x+2)}\,\dd x=2\ln|x-1|-\ln|x+2|+C$。

## [choice] 难度3
已知 $\dfrac{\sin x}{x}$ 是 $f(x)$ 的一个原函数，则 $\int xf'(x)\,\dd x$ 等于

- (x) $\cos x-\dfrac{2\sin x}{x}+C$
- ( ) $\cos x-\dfrac{\sin x}{x}+C$
- ( ) $x\cos x-\sin x+C$
- ( ) $\cos x+\dfrac{2\sin x}{x}+C$

### 解析
分部积分：$\int xf'(x)\,\dd x=\int x\,\dd f(x)=xf(x)-\int f(x)\,\dd x$。由条件，$\int f(x)\,\dd x=\dfrac{\sin x}x+C$，且 $f(x)=\left(\dfrac{\sin x}x\right)'=\dfrac{x\cos x-\sin x}{x^2}$，故 $xf(x)=\cos x-\dfrac{\sin x}x$。合起来得 $\cos x-\dfrac{2\sin x}x+C$。只减了一次 $\dfrac{\sin x}{x}$ 是漏掉了 $xf(x)$ 或 $\int f\,\dd x$ 中的一项。

## [choice] 难度3
$\int\dfrac{\dd x}{1+\sqrt x}$ 等于

- (x) $2\sqrt x-2\ln(1+\sqrt x)+C$
- ( ) $2\sqrt x+2\ln(1+\sqrt x)+C$
- ( ) $\ln(1+\sqrt x)+C$
- ( ) $2\ln(1+\sqrt x)+C$

### 解析
令 $t=\sqrt x$，则 $x=t^2$，$\dd x=2t\,\dd t$：

$$\int\frac{2t}{1+t}\,\dd t=2\int\left(1-\frac1{1+t}\right)\dd t=2t-2\ln(1+t)+C.$$

换回 $t=\sqrt x$ 即得。选 $\ln(1+\sqrt x)+C$ 是把它错当成了 $\int\frac{\dd u}{u}$ 的形式，忘记 $\dd x\ne\dd(1+\sqrt x)$。

## [tf] 难度3
$|x|$ 是符号函数 $\operatorname{sgn}x$（$x>0$ 时为 $1$，$x<0$ 时为 $-1$，$x=0$ 时为 $0$）在 $(-1,1)$ 上的一个原函数。

= 错

### 解析
原函数要求在区间的**每一点**都可导且导数等于被积函数。$|x|$ 在 $x=0$ 处不可导，所以不是。事实上 $\operatorname{sgn}x$ 在 $(-1,1)$ 上根本没有原函数：它在 $0$ 处有跳跃间断点，而导函数不可能有第一类间断点。

## [open] 难度4
记 $I_n=\int\sin^nx\,\dd x$（$n\ge2$ 为整数）。证明递推公式

$$I_n=-\frac1n\sin^{n-1}x\cos x+\frac{n-1}nI_{n-2},$$

并由此求 $\int\sin^4x\,\dd x$。

### 解析
**推导。** 把一个 $\sin x$ 凑进微分，分部积分：

$$\begin{aligned}
I_n&=-\int\sin^{n-1}x\,\dd(\cos x)=-\sin^{n-1}x\cos x+(n-1)\int\sin^{n-2}x\cos^2x\,\dd x\\
&=-\sin^{n-1}x\cos x+(n-1)\int\sin^{n-2}x\,(1-\sin^2x)\,\dd x\\
&=-\sin^{n-1}x\cos x+(n-1)I_{n-2}-(n-1)I_n.
\end{aligned}$$

移项得 $nI_n=-\sin^{n-1}x\cos x+(n-1)I_{n-2}$，两边除以 $n$ 即为所证。

**计算。** $I_0=\int\dd x=x+C$。

$$I_2=-\frac12\sin x\cos x+\frac12x+C,$$

$$I_4=-\frac14\sin^3x\cos x+\frac34I_2=-\frac14\sin^3x\cos x-\frac38\sin x\cos x+\frac38x+C.$$

## [open] 难度5
求 $\int e^x\,\dfrac{1+\sin x}{1+\cos x}\,\dd x$。

### 解析
**关键观察。** 对任意可导函数 $g$，$\left(e^xg(x)\right)'=e^x\bigl(g(x)+g'(x)\bigr)$。所以如果被积函数能写成 $e^x(g+g')$ 的形式，原函数就是 $e^xg(x)$。

**拆分。** 用半角公式 $1+\cos x=2\cos^2\dfrac x2$，$\sin x=2\sin\dfrac x2\cos\dfrac x2$：

$$\frac{1+\sin x}{1+\cos x}=\frac{1}{2\cos^2\frac x2}+\frac{2\sin\frac x2\cos\frac x2}{2\cos^2\frac x2}=\frac12\sec^2\frac x2+\tan\frac x2.$$

令 $g(x)=\tan\dfrac x2$，则 $g'(x)=\dfrac12\sec^2\dfrac x2$，被积函数正好是 $e^x\bigl(g'(x)+g(x)\bigr)$。

**结论。**

$$\int e^x\,\frac{1+\sin x}{1+\cos x}\,\dd x=e^x\tan\frac x2+C.$$

**不用技巧的做法**：对 $\int e^x\tan\dfrac x2\,\dd x$ 分部积分，$\int\tan\dfrac x2\,\dd(e^x)=e^x\tan\dfrac x2-\int e^x\cdot\dfrac12\sec^2\dfrac x2\,\dd x$，移项后同样得到结果。两项各自都“积不出”，合在一起却恰好抵消。
