---
id: u-dg-curves
summary: 用弧长参数描述空间曲线：曲率量弯曲、挠率量扭转，Frenet 标架及其公式把曲线的形状完全确定下来。
---

# 直觉

开车时，方向盘打得越多，车转弯越急。“转弯有多急”可以这样量：每前进一米，车头方向转过多少弧度。沿半径 $r$ 的圆周前进一圈，路程 $2\pi r$，方向转过 $2\pi$，所以每米转 $\frac1r$ 弧度。这个数就是**曲率**：圆越小，曲率越大；直线的曲率是 $0$。对一般曲线，每一点处都有一个贴合得最好的圆（密切圆），它的半径的倒数就是该点的曲率。

平面曲线只会“弯”。空间曲线还会“扭”：弹簧形的螺旋线一边转弯一边爬升，不肯待在任何一个平面里。衡量曲线离开平面的快慢的量叫**挠率**。

这里有一个必须处理的技术问题。同一条曲线可以用不同的速度跑过（不同的参数化），而弯曲和扭转是曲线本身的性质，不应当依赖跑得快慢。解决办法是统一用**弧长**作参数，相当于规定以单位速率行驶。在弧长参数下，一切都变得干净：曲率就是加速度的大小。

曲线论的结局非常圆满：只要曲率处处不为零，曲率和挠率这两个函数就完全决定了曲线的形状。两条这样的曲线若曲率、挠率作为弧长的函数相同，就只差一个刚体运动。

# 讲解

## 正则曲线与弧长参数

**参数曲线**是光滑映射 $\alpha:I\to\R^3$（$I$ 是区间）。若处处 $\alpha'(t)\ne0$，称 $\alpha$ **正则**。正则性保证每点有确定的切线方向。

从 $t_0$ 起的**弧长**是

$$s(t)=\int_{t_0}^t|\alpha'(u)|\,\dd u.$$

正则时 $\dfrac{\dd s}{\dd t}=|\alpha'(t)|>0$，$s$ 是 $t$ 的严格增函数，可以反解出 $t=t(s)$，把曲线改用 $s$ 作参数。此时 $\left|\dfrac{\dd\alpha}{\dd s}\right|=1$，称为**弧长参数**（单位速率）曲线。本节中对 $s$ 求导记作撇号，并默认 $\alpha(s)$ 是弧长参数的。

## 曲率与 Frenet 标架

单位切向量 $T(s)=\alpha'(s)$。由 $T\cdot T=1$ 求导得 $T'\cdot T=0$：$T$ 的变化率总与 $T$ 垂直，它纯粹反映方向的改变。

> **定义** $\kappa(s)=|T'(s)|=|\alpha''(s)|$ 称为曲线的**曲率**。

在 $\kappa(s)\ne0$ 的点，定义

- **主法向量** $N=\dfrac{T'}{\kappa}$；
- **副法向量** $B=T\times N$。

$\{T,N,B\}$ 是一组随点移动的右手单位正交基，称为 **Frenet 标架**。$T,N$ 张成**密切平面**（曲线在该点“最贴近”的平面），$B$ 是它的法向量。

## 挠率与 Frenet 公式

$B$ 的变化反映密切平面的转动。由 $B\cdot B=1$ 知 $B'\perp B$；又 $B'=T'\times N+T\times N'=\kappa N\times N+T\times N'=T\times N'$，所以 $B'\perp T$。于是 $B'$ 只能平行于 $N$。

> **定义** 由 $B'=-\tau N$ 确定的函数 $\tau(s)$ 称为**挠率**。

（负号是约定，这样右手螺旋线的挠率为正。有的教材写 $B'=\tau N$，符号相反。）再由 $N=B\times T$ 求导：$N'=B'\times T+B\times T'=-\tau N\times T+\kappa B\times N=\tau B-\kappa T$。合起来就是

> **Frenet 公式**
> $$T'=\kappa N,\qquad N'=-\kappa T+\tau B,\qquad B'=-\tau N.$$

写成矩阵，系数矩阵是反对称的：

$$\begin{pmatrix}T\\N\\B\end{pmatrix}'=\begin{pmatrix}0&\kappa&0\\-\kappa&0&\tau\\0&-\tau&0\end{pmatrix}\begin{pmatrix}T\\N\\B\end{pmatrix}.$$

**几何意义**

- $\kappa\equiv0$ 当且仅当曲线是直线（段）：$\alpha''=0$ 积分两次得 $\alpha(s)=as+b$。
- 设 $\kappa>0$。$\tau\equiv0$ 当且仅当曲线落在一个平面内。事实上若 $\tau\equiv0$，则 $B'=0$，$B$ 是常向量，$(\alpha\cdot B)'=T\cdot B=0$，故 $\alpha\cdot B$ 为常数，曲线在以 $B$ 为法向量的平面上。反之平面曲线的 $T,N$ 都平行于该平面，$B$ 是平面的单位法向量（连续，故为常向量），$\tau=0$。

## 一般参数下的计算公式

实际的曲线很少以弧长为参数，把弧长积出来再反解往往做不到。下面的公式对任意正则参数 $t$ 成立（撇号表示对 $t$ 求导）：

$$\kappa=\frac{|\alpha'\times\alpha''|}{|\alpha'|^3},\qquad\tau=\frac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}.$$

**推导** 记 $v=|\alpha'|=\frac{\dd s}{\dd t}$。由链式法则和 Frenet 公式，

$$\alpha'=vT,\qquad\alpha''=v'T+v^2\kappa N,\qquad\alpha'\times\alpha''=v^3\kappa B.$$

取模即得 $\kappa$ 的公式。再求一次导，$\alpha'''$ 中 $B$ 方向的分量只来自 $v^2\kappa N'$ 中的 $v^2\kappa\cdot v\tau B$，所以 $(\alpha'\times\alpha'')\cdot\alpha'''=v^6\kappa^2\tau$，除以 $|\alpha'\times\alpha''|^2=v^6\kappa^2$ 得 $\tau$。

**平面曲线**可以定义带符号的曲率（向左转为正）：

$$\kappa_s=\frac{x'y''-x''y'}{(x'^2+y'^2)^{3/2}},\qquad\text{对函数图像 }y=f(x):\ \kappa_s=\frac{f''}{(1+f'^2)^{3/2}}.$$

例如抛物线 $y=x^2$ 在顶点处 $\kappa=2$，密切圆的半径是 $\frac12$：

```plot
y = x^2
y = 0.5 - sqrt(0.25 - x^2)
y = 0.5 + sqrt(0.25 - x^2)
x: -1.2, 1.2
y: -0.2, 1.5
点: (0, 0.5) 密切圆圆心
```

## 两个基本例子

| 曲线 | 参数方程 | 曲率 | 挠率 |
| --- | --- | --- | --- |
| 半径 $r$ 的圆 | $(r\cos t,r\sin t,0)$ | $\dfrac1r$ | $0$ |
| 圆柱螺旋线 | $(a\cos t,a\sin t,bt)$，$a>0$ | $\dfrac{a}{a^2+b^2}$ | $\dfrac{b}{a^2+b^2}$ |

## 曲线论基本定理

> **定理** 给定区间 $I$ 上的光滑函数 $\kappa(s)>0$ 和 $\tau(s)$，存在以 $s$ 为弧长参数、以 $\kappa,\tau$ 为曲率和挠率的曲线 $\alpha:I\to\R^3$；任意两条这样的曲线相差 $\R^3$ 的一个刚体运动（旋转加平移）。

**证明思路** Frenet 公式是关于 $(T,N,B)$ 的线性常微分方程组，给定初始标架后有唯一解；系数矩阵反对称保证解始终是单位正交标架；再积分 $\alpha(s)=\alpha(s_0)+\int T$ 得到曲线。初始位置和初始标架的不同选择恰好对应刚体运动。

由唯一性：$\kappa$ 为正常数、$\tau\equiv0$ 的曲线是圆弧；$\kappa$ 为正常数、$\tau$ 为非零常数的曲线是圆柱螺旋线。

# 例题

## 例 1：圆柱螺旋线的 Frenet 标架

设 $\alpha(t)=(a\cos t,a\sin t,bt)$，$a>0$。把它化为弧长参数，并按定义求 $T,N,B,\kappa,\tau$。

### 解

**弧长参数。** $\alpha'(t)=(-a\sin t,a\cos t,b)$，$|\alpha'|=\sqrt{a^2+b^2}=:c$ 是常数，所以 $s=ct$，$t=\dfrac sc$。记 $\theta=\dfrac sc$，

$$\alpha(s)=\left(a\cos\theta,\ a\sin\theta,\ b\theta\right).$$

**切向量与曲率。** 对 $s$ 求导（每次多出因子 $\frac1c$）：

$$T=\frac1c(-a\sin\theta,\ a\cos\theta,\ b),\qquad T'=\frac{a}{c^2}(-\cos\theta,\ -\sin\theta,\ 0).$$

所以 $\kappa=|T'|=\dfrac{a}{c^2}=\dfrac{a}{a^2+b^2}$，$N=(-\cos\theta,-\sin\theta,0)$，指向圆柱的轴。

**副法向量与挠率。**

$$B=T\times N=\frac1c(b\sin\theta,\ -b\cos\theta,\ a),\qquad B'=\frac{b}{c^2}(\cos\theta,\ \sin\theta,\ 0)=-\frac{b}{c^2}N.$$

与 $B'=-\tau N$ 比较得 $\tau=\dfrac{b}{c^2}=\dfrac{b}{a^2+b^2}$。

**检查。** $b=0$ 时是半径 $a$ 的圆，$\kappa=\frac1a$，$\tau=0$；$b>0$ 时螺旋线向上爬升（右手螺旋），$\tau>0$。$\kappa$ 与 $\tau$ 都是常数，由基本定理，曲率和挠率为常数的曲线只能是螺旋线（或圆）。

## 例 2：用一般参数公式

求曲线 $\alpha(t)=\left(t,\ t^2,\ \frac23t^3\right)$ 的曲率和挠率，以及从 $t=0$ 到 $t=1$ 的弧长。

### 解

**逐阶求导。**

$$\alpha'=(1,2t,2t^2),\qquad\alpha''=(0,2,4t),\qquad\alpha'''=(0,0,4).$$

**速率与弧长。** $|\alpha'|^2=1+4t^2+4t^4=(1+2t^2)^2$，所以 $|\alpha'|=1+2t^2$，弧长为 $\int_0^1(1+2t^2)\,\dd t=1+\dfrac23=\dfrac53$。

**向量积。**

$$\alpha'\times\alpha''=\bigl(2t\cdot4t-2t^2\cdot2,\ 2t^2\cdot0-1\cdot4t,\ 1\cdot2-2t\cdot0\bigr)=(4t^2,-4t,2),$$

$|\alpha'\times\alpha''|^2=16t^4+16t^2+4=4(1+2t^2)^2$，即 $|\alpha'\times\alpha''|=2(1+2t^2)$。

**曲率与挠率。**

$$\kappa=\frac{2(1+2t^2)}{(1+2t^2)^3}=\frac{2}{(1+2t^2)^2},\qquad\tau=\frac{(4t^2,-4t,2)\cdot(0,0,4)}{4(1+2t^2)^2}=\frac{2}{(1+2t^2)^2}.$$

**观察。** 这条曲线处处有 $\tau=\kappa$，比值 $\frac\tau\kappa$ 是常数。这样的曲线称为**一般螺线**：它的切向量与某个固定方向成定角。确实，取 $u=\frac{1}{\sqrt2}(1,0,1)$，则 $T\cdot u=\dfrac{1+2t^2}{\sqrt2\,(1+2t^2)}=\dfrac{1}{\sqrt2}$，切线与 $u$ 始终成 $45^\circ$ 角。

# 易错点

- 在非弧长参数下直接用 $\kappa=|\alpha''|$。这个式子只对弧长参数成立；一般参数下 $\alpha''$ 里还混有速率变化的切向分量，要用 $\kappa=\frac{|\alpha'\times\alpha''|}{|\alpha'|^3}$。
- 忘记 $N$、$B$、$\tau$ 只在 $\kappa\ne0$ 的点有定义。在曲率为零的点主法向量没有意义，“挠率为零则为平面曲线”的结论也需要 $\kappa>0$ 的前提。
- 挠率的符号约定不统一。本讲用 $B'=-\tau N$（右手螺旋线挠率为正）；do Carmo 的书用 $B'=\tau N$。查公式前先核对约定。
- 认为空间曲线的曲率可以取负。空间曲线的 $\kappa=|T'|\ge0$；只有平面曲线才能定义带符号的曲率 $\kappa_s$。
- 认为曲率相同的曲线形状相同。半径 $2$ 的圆与螺旋线 $(\cos t,\sin t,t)$ 的曲率都是 $\frac12$，但挠率不同。空间曲线要曲率和挠率都相同才合同。

# 题库

## [fill] 难度1
半径为 $4$ 的圆的曲率是 ____

= 1/4

### 解析
半径 $r$ 的圆以弧长为参数是 $\alpha(s)=\left(r\cos\frac sr,r\sin\frac sr\right)$，$\alpha''(s)=-\frac1r\left(\cos\frac sr,\sin\frac sr\right)$，$\kappa=|\alpha''|=\frac1r$。$r=4$ 时 $\kappa=\frac14$。圆越大弯得越缓。

## [choice] 难度2
圆柱螺旋线 $\alpha(t)=(3\cos t,\ 3\sin t,\ 4t)$ 的曲率是

- (x) $\dfrac{3}{25}$
- ( ) $\dfrac35$
- ( ) $\dfrac{4}{25}$
- ( ) $\dfrac13$

### 解析
对 $(a\cos t,a\sin t,bt)$ 有 $\kappa=\dfrac{a}{a^2+b^2}$，这里 $a=3,b=4$，$\kappa=\dfrac{3}{25}$。$\dfrac{4}{25}$ 是它的挠率 $\dfrac{b}{a^2+b^2}$；$\dfrac13$ 是把它当成半径 $3$ 的圆，忽略了爬升使曲线“变直”；$\dfrac35$ 是少除了一次速率 $5$。

## [tf] 难度2
曲率恒等于零的正则曲线一定是直线（或直线的一部分）。

= 对

### 解析
取弧长参数，$\kappa=|\alpha''(s)|\equiv0$ 即 $\alpha''\equiv0$。积分一次得 $\alpha'(s)=a$（常向量，$|a|=1$），再积分得 $\alpha(s)=as+b$，是直线。曲率与参数选取无关，所以结论对任意正则参数化都成立。

## [fill] 难度3
曲线 $\alpha(t)=(t,\ t^2,\ t^3)$ 在 $t=0$ 处的挠率（按约定 $B'=-\tau N$）是 ____

= 3

### 解析
$\alpha'=(1,2t,3t^2)$，$\alpha''=(0,2,6t)$，$\alpha'''=(0,0,6)$。在 $t=0$：$\alpha'=(1,0,0)$，$\alpha''=(0,2,0)$，$\alpha'\times\alpha''=(0,0,2)$。于是 $\tau=\dfrac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}=\dfrac{2\times6}{4}=3$。同一点的曲率是 $\dfrac{|\alpha'\times\alpha''|}{|\alpha'|^3}=2$。

## [choice] 难度3
椭圆 $\dfrac{x^2}{4}+y^2=1$ 在点 $(2,0)$ 处的曲率是

- ( ) $\dfrac12$
- ( ) $\dfrac14$
- (x) $2$
- ( ) $4$

### 解析
参数化 $x=2\cos t$，$y=\sin t$，点 $(2,0)$ 对应 $t=0$。$x'=-2\sin t$，$y'=\cos t$，$x''=-2\cos t$，$y''=-\sin t$，$x'y''-x''y'=2\sin^2t+2\cos^2t=2$，$\kappa=\dfrac{2}{(4\sin^2t+\cos^2t)^{3/2}}$。$t=0$ 时 $\kappa=2$。在长轴端点椭圆弯得最急；$\dfrac14$ 是短轴端点 $(0,1)$ 处的曲率；$\dfrac12$ 是误把椭圆当作半径 $2$ 的圆。

## [tf] 难度3
设两条弧长参数的空间曲线有相同的曲率函数 $\kappa(s)>0$，则它们一定只相差一个刚体运动。

= 错

### 解析
曲线论基本定理要求曲率**和挠率**都相同。反例：半径 $2$ 的圆（$\kappa=\frac12$，$\tau=0$）与螺旋线 $(\cos t,\sin t,t)$（$\kappa=\frac{1}{1+1}=\frac12$，$\tau=\frac12$）曲率相同，但一条是平面曲线，一条不是，不可能经刚体运动重合。对平面曲线，带符号的曲率函数确实足以决定曲线。

## [multi] 难度3
采用约定 $B'=-\tau N$。下列关于弧长参数曲线（$\kappa>0$）的 Frenet 标架的等式中，正确的有

- (x) $T'=\kappa N$
- (x) $N'=-\kappa T+\tau B$
- ( ) $B'=\tau T$
- (x) $B=T\times N$
- ( ) $N'=\kappa T-\tau B$

### 解析
Frenet 公式是 $T'=\kappa N$，$N'=-\kappa T+\tau B$，$B'=-\tau N$，系数矩阵反对称；$B=T\times N$ 是副法向量的定义。$B'$ 与 $T$ 垂直（$B'=T\times N'$），不可能是 $\tau T$。$N'=\kappa T-\tau B$ 把两项的符号都写反了，可以用 $N\cdot T=0$ 求导检验：$N'\cdot T=-N\cdot T'=-\kappa$。

## [open] 难度4
设弧长参数曲线 $\alpha(s)$ 落在以原点为中心、半径为 $r$ 的球面上。证明曲线的曲率处处满足 $\kappa\ge\dfrac1r$，并说明等号成立时曲线在该点的主法向量指向球心。

### 解析
曲线在球面上，即 $\alpha(s)\cdot\alpha(s)=r^2$ 对所有 $s$ 成立。

**求导一次。** $2\alpha\cdot\alpha'=0$，即 $\alpha\cdot T=0$：切向量与位置向量垂直。

**再求导一次。** $\alpha'\cdot T+\alpha\cdot T'=0$。因为 $\alpha'\cdot T=T\cdot T=1$，得

$$\alpha\cdot T'=-1.$$

特别地 $T'\ne0$，即 $\kappa>0$ 处处成立，主法向量 $N$ 有定义，$T'=\kappa N$，于是 $\kappa\,(\alpha\cdot N)=-1$。

**估计。** 由 Cauchy–Schwarz 不等式，$|\alpha\cdot N|\le|\alpha|\,|N|=r$，所以

$$1=\kappa\,|\alpha\cdot N|\le\kappa r,\qquad\text{即 }\kappa\ge\frac1r.$$

**等号。** 等号成立当且仅当 $|\alpha\cdot N|=|\alpha||N|$，即 $N$ 与 $\alpha$ 共线；又 $\alpha\cdot N=-\frac1\kappa<0$，所以 $N=-\dfrac{\alpha}{r}$，主法向量从曲线上的点指向球心。大圆处处满足这一条件，曲率恒为 $\frac1r$。

**注** 直观上，球面上的曲线至少要像球面本身那样弯。小圆（半径 $\rho<r$）的曲率 $\frac1\rho>\frac1r$。

## [open] 难度5
（Lancret 定理）设 $\alpha(s)$ 是弧长参数曲线，$\kappa>0$。若存在单位常向量 $u$ 使 $T(s)\cdot u$ 为常数，称 $\alpha$ 为**一般螺线**。证明：$\alpha$ 是一般螺线当且仅当 $\dfrac{\tau}{\kappa}$ 是常数。

### 解析
**必要性。** 设 $T\cdot u=\cos\theta$ 为常数。求导并用 Frenet 公式：$\kappa\,N\cdot u=0$。因 $\kappa>0$，得 $N\cdot u=0$。

于是 $u$ 在标架 $\{T,N,B\}$ 下可写成 $u=\cos\theta\,T+\beta B$，其中 $\beta=u\cdot B$。由 $|u|=1$ 得 $\beta^2=1-\cos^2\theta$ 是常数，而 $\beta(s)$ 连续，所以 $\beta$ 本身是常数。若 $\beta=0$，则 $u=\pm T$，$T$ 是常向量，$\kappa=0$，矛盾；所以 $\beta\ne0$。

对 $N\cdot u=0$ 再求导：$N'\cdot u=(-\kappa T+\tau B)\cdot u=-\kappa\cos\theta+\tau\beta=0$。因此

$$\frac\tau\kappa=\frac{\cos\theta}{\beta}$$

是常数。

**充分性。** 设 $\tau=c\,\kappa$，$c$ 为常数。取 $\theta\in(0,\pi)$ 使 $\cot\theta=c$，令

$$u(s)=\cos\theta\,T(s)+\sin\theta\,B(s).$$

$u$ 是单位向量（$T\perp B$）。用 Frenet 公式求导：

$$u'=\cos\theta\,\kappa N+\sin\theta\,(-\tau N)=(\kappa\cos\theta-\tau\sin\theta)N=\kappa\sin\theta\,(\cot\theta-c)\,N=0.$$

所以 $u$ 是常向量，并且 $T\cdot u=\cos\theta$ 是常数。$\alpha$ 是一般螺线。

**注** 圆柱螺旋线的 $\kappa,\tau$ 都是常数，是最简单的情形；例 2 中的曲线 $\left(t,t^2,\frac23t^3\right)$ 有 $\tau=\kappa$，对应 $\cot\theta=1$，$\theta=45^\circ$，$u=\frac{1}{\sqrt2}(T+B)$。
