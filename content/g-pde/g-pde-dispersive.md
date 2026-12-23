---
id: g-pde-dispersive
summary: 色散使自由解逐点衰减，对偶论证把它变成 Strichartz 时空估计，并由此建立非线性方程的适定性。
---

# 直觉

把平面波 $e^{i(x\cdot\xi-\omega t)}$ 代入自由 Schrödinger 方程 $iu_t+\Delta u=0$，得到色散关系 $\omega=|\xi|^2$。频率为 $\xi$ 的波包以群速度 $\nabla_\xi\omega=2\xi$ 运动：**不同频率的成分跑得不一样快**。一个初始时刻局部化的波包由许多频率叠加而成，这些成分随时间各奔东西，波包越铺越开。而 $e^{it\Delta}$ 是酉的，$L^2$ 范数（总质量）一点不少；质量守恒加上支集扩散，振幅就必须下降。这就是**色散**：没有任何耗散，解却逐点衰减。

这与热方程的衰减机制完全不同。热方程是耗散的、不可逆的、光滑化的；Schrödinger 方程可逆，$e^{it\Delta}$ 在每个 $H^s$ 上都是等距，整体的 $H^s$ 正则性丝毫不会提高（只有在有界区域上对时间平均之后，才有半阶导数的增益，称为局部光滑效应）。Strichartz 理论利用的不是导数的增益，而是**可积性**的增益：对 $L^2$ 初值，解在几乎所有时刻属于比 $L^2$ 更好的 $L^r_x$，并且这种改善在时间上可积。精确的表述就是 Strichartz 估计。

对非线性问题，这恰是所需要的。能量方法处理 $|u|^{p-1}u$ 要靠 $L^\infty$ 的控制，从而需要 $s>\frac n2$ 阶导数；Strichartz 估计用时空可积性代替逐点有界性，把适定性一直推进到尺度不变性所允许的临界正则性。

波方程的色散关系是 $\omega=|\xi|$，群速度 $\xi/|\xi|$ 的大小恒为 $1$：不同频率只在**方向**上分开，径向不分开。所以波方程的色散弱一些（衰减率少半个维数），一维时完全没有。

# 讲解

## 自由 Schrödinger 方程的基本解与色散估计

对 $iu_t+\Delta u=0$，$u(0)=f$ 作 Fourier 变换，$\hat u(\xi,t)=e^{-4\pi^2it|\xi|^2}\hat f(\xi)$。记解算子为 $e^{it\Delta}$。

- **酉性**：$\|e^{it\Delta}f\|_{L^2}=\|f\|_{L^2}$；更一般地 $\|e^{it\Delta}f\|_{H^s}=\|f\|_{H^s}$，$e^{it\Delta}$ 构成酉群，$(e^{it\Delta})^*=e^{-it\Delta}$。
- **显式核**：对 $t\ne0$，
$$e^{it\Delta}f(x)=\frac{1}{(4\pi it)^{n/2}}\int_{\R^n}e^{i|x-y|^2/(4t)}f(y)\dd y.$$
它是热核 $(4\pi t)^{-n/2}e^{-|x-y|^2/(4t)}$ 中把 $t$ 换成 $it$ 的结果。

核的模恒为 $(4\pi|t|)^{-n/2}$，立刻得到

> **色散估计** $\|e^{it\Delta}f\|_{L^\infty}\le(4\pi|t|)^{-n/2}\|f\|_{L^1}$。与 $L^2$ 守恒插值（Riesz–Thorin）：对 $2\le r\le\infty$，
> $$\|e^{it\Delta}f\|_{L^r}\le(4\pi|t|)^{-n\left(\frac12-\frac1r\right)}\|f\|_{L^{r'}}.$$

注意估计是 $L^{r'}\to L^r$ 的，两边指标不同。$e^{it\Delta}$（$t\ne0$）在 $L^p$（$p\ne2$）上**无界**：从核的表达式看，$|e^{it\Delta}f(x)|=(4\pi|t|)^{-n/2}\big|\widehat{g}\big(\frac{x}{4\pi t}\big)\big|$，$g=e^{i|\cdot|^2/(4t)}f$，所以它在 $L^p$ 上有界等价于 Fourier 变换在 $L^p$ 上有界。

## Strichartz 估计

色散估计在 $t=0$ 附近奇异，而且要求初值在 $L^1$ 中。对时间积分可以消去这两个缺点。

> **定义** 称 $(q,r)$ 是（Schrödinger）**容许对**，若 $2\le q,r\le\infty$，
> $$\frac2q+\frac nr=\frac n2,$$
> 且 $(q,r,n)\ne(2,\infty,2)$。

各维数下的范围：$n=1$ 时 $4\le q\le\infty$；$n=2$ 时 $2<q\le\infty$（$2\le r<\infty$）；$n\ge3$ 时 $2\le q\le\infty$，$2\le r\le\frac{2n}{n-2}$。对角线上的容许对是 $q=r=2+\frac4n$。

> **定理（Strichartz；Ginibre–Velo；Yajima；Keel–Tao）** 设 $(q,r)$、$(\tilde q,\tilde r)$ 是容许对。则
> 1. （齐次）$\|e^{it\Delta}f\|_{L^q_tL^r_x(\R\times\R^n)}\le C\|f\|_{L^2}$；
> 2. （对偶）$\Big\|\displaystyle\int_\R e^{-is\Delta}F(s)\dd s\Big\|_{L^2}\le C\|F\|_{L^{q'}_tL^{r'}_x}$；
> 3. （非齐次）$\Big\|\displaystyle\int_0^te^{i(t-s)\Delta}F(s)\dd s\Big\|_{L^q_tL^r_x}\le C\|F\|_{L^{\tilde q'}_tL^{\tilde r'}_x}$。

第 3 条中两组指标可以**不同**，这给非线性估计留出了余地。

**证明的想法（$TT^*$ 方法）。** 令 $Tf=e^{it\Delta}f$，则 $T^*F=\int e^{-is\Delta}F(s)\dd s$，

$$TT^*F(t)=\int_\R e^{i(t-s)\Delta}F(s)\dd s.$$

$T:L^2\to L^q_tL^r_x$ 有界 $\iff$ $T^*$ 有界 $\iff$ $TT^*:L^{q'}_tL^{r'}_x\to L^q_tL^r_x$ 有界。而 $TT^*$ 只涉及 $e^{i(t-s)\Delta}$，可以直接用色散估计：

$$\|TT^*F(t)\|_{L^r_x}\le C\int_\R|t-s|^{-n\left(\frac12-\frac1r\right)}\|F(s)\|_{L^{r'}_x}\dd s=C\int_\R\frac{\|F(s)\|_{L^{r'}_x}}{|t-s|^{2/q}}\dd s.$$

右边是一维的分数次积分，Hardy–Littlewood–Sobolev 不等式（需要 $0<\frac2q<1$）给出 $L^{q'}_t\to L^q_t$ 有界性。这证明了 $2<q<\infty$ 的情形；$q=\infty$ 就是 $L^2$ 守恒。端点 $q=2$（$n\ge3$）时 HLS 不等式失效，Keel–Tao 用双线性实插值证明了它。$n=2$ 的端点 $(2,\infty)$ 确实不成立。

**必要性。** 条件 $\frac2q+\frac nr=\frac n2$ 由尺度变换 $u(x,t)\mapsto u(\lambda x,\lambda^2t)$ 强制（例 2）；$q\ge2$ 来自时间平移不变性。

## 波方程的色散与 Strichartz 估计

$u_{tt}-\Delta u=0$ 的解是 $u=\cos(t|\nabla|)u_0+\frac{\sin(t|\nabla|)}{|\nabla|}u_1$，由半波算子 $e^{\pm it|\nabla|}$ 组成。光锥 $\{\tau=\pm|\xi|\}$ 沿径向是直的，只有 $n-1$ 个非零主曲率（抛物面 $\tau=|\xi|^2$ 有 $n$ 个），驻相法给出的衰减率相应地是 $\frac{n-1}{2}$。对频率局部化在 $|\xi|\sim2^j$ 的数据：

$$\|e^{it|\nabla|}P_jf\|_{L^\infty}\le C\,2^{j\frac{n+1}{2}}|t|^{-\frac{n-1}{2}}\|P_jf\|_{L^1}.$$

因为各频率的衰减不能直接求和，波方程的 Strichartz 估计要借助 Littlewood–Paley 分解，并且左右两边的正则性指标由尺度决定：

> **定理** 设 $n\ge2$，$2\le q\le\infty$，$2\le r<\infty$，
> $$\frac1q+\frac{n-1}{2r}\le\frac{n-1}{4},\qquad\frac1q+\frac nr=\frac n2-s.$$
> 则 $u_{tt}-\Delta u=0$ 的解满足 $\|u\|_{L^q_tL^r_x(\R\times\R^n)}\le C\big(\|u_0\|_{\dot H^s}+\|u_1\|_{\dot H^{s-1}}\big)$。

Strichartz 最初的估计是 $n=3$、$q=r=4$、$s=\frac12$：$\|u\|_{L^4(\R^{1+3})}\le C(\|u_0\|_{\dot H^{1/2}}+\|u_1\|_{\dot H^{-1/2}})$。它等价于 Fourier 限制到锥面上的 Tomas–Stein 型定理。

## 非线性 Schrödinger 方程：尺度与守恒律

考虑

$$iu_t+\Delta u=\lambda|u|^{p-1}u,\qquad u(0)=u_0,\qquad p>1,$$

$\lambda=1$ 称为**散焦**，$\lambda=-1$ 称为**聚焦**。

**守恒量。** 质量 $M[u]=\int|u|^2\dd x$；能量 $E[u]=\int\big(\frac12|\nabla u|^2+\frac{\lambda}{p+1}|u|^{p+1}\big)\dd x$。散焦时能量控制 $\|\nabla u\|_2$；聚焦时两项异号，能量不再控制任何范数。

**尺度。** 若 $u$ 是解，则 $u_\mu(x,t)=\mu^{\frac{2}{p-1}}u(\mu x,\mu^2t)$ 也是解，且 $\|u_\mu(0)\|_{\dot H^s}=\mu^{\frac{2}{p-1}+s-\frac n2}\|u_0\|_{\dot H^s}$。范数不变的指标

$$s_c=\frac n2-\frac{2}{p-1}$$

称为**临界正则性**。

| | 条件 | 例 |
| --- | --- | --- |
| 质量临界 | $s_c=0$，即 $p=1+\frac4n$ | $n=1$ 五次，$n=2$ 三次 |
| 能量临界 | $s_c=1$，即 $p=1+\frac{4}{n-2}$（$n\ge3$） | $n=3$ 五次，$n=4$ 三次 |

在 $H^s$（$s\ge0$，并设非线性项足够光滑）中解方程时：$s>s_c$（次临界）时，放大尺度可以把大初值、短时间的问题变成小初值的问题，局部适定性成立且存在时间只依赖于 $\|u_0\|_{H^s}$；$s=s_c$（临界）时存在时间依赖于初值的具体形状；$s<s_c$（超临界）时一般不适定。

## 适定性理论

把方程写成 Duhamel 积分形式

$$u(t)=e^{it\Delta}u_0-i\lambda\int_0^te^{i(t-s)\Delta}\big(|u|^{p-1}u\big)(s)\dd s,$$

在 Strichartz 空间 $C([0,T];H^s)\cap L^q([0,T];W^{s,r})$ 中对右端的映射用压缩映射原理。

> **定理（Ginibre–Velo；Kato；Tsutsumi；Cazenave–Weissler）**
> 1. （$L^2$ 理论）设 $1<p<1+\frac4n$。对任意 $u_0\in L^2(\R^n)$ 存在唯一的整体解 $u\in C(\R;L^2)\cap L^q_{\mathrm{loc}}(\R;L^r)$（对一切容许对），质量守恒。
> 2. （$H^1$ 理论）设 $1<p<1+\frac{4}{n-2}$（$n\le2$ 时 $p<\infty$）。对任意 $u_0\in H^1(\R^n)$ 存在唯一的局部解，存在时间只依赖于 $\|u_0\|_{H^1}$，质量与能量守恒。散焦时解整体存在；聚焦且 $p<1+\frac4n$ 时解也整体存在。
> 3. （临界情形）$p=1+\frac4n$、$u_0\in L^2$ 或 $p=1+\frac{4}{n-2}$、$u_0\in\dot H^1$ 时局部适定；小初值的解整体存在并**散射**：存在 $u_\pm$ 使 $\|u(t)-e^{it\Delta}u_\pm\|\to0$（$t\to\pm\infty$，范数分别取 $L^2$ 与 $\dot H^1$）。

**聚焦情形的爆破（Glassey）。** 对位力量 $V(t)=\int|x|^2|u(x,t)|^2\dd x$ 有恒等式

$$V''(t)=8\|\nabla u\|_2^2+\frac{4n(p-1)\lambda}{p+1}\int|u|^{p+1}\dd x=16E+\frac{4\lambda\,(n(p-1)-4)}{p+1}\int|u|^{p+1}\dd x.$$

若 $\lambda=-1$、$p\ge1+\frac4n$，则 $V''\le16E$。设 $u_0\in H^1$、$|x|u_0\in L^2$ 且 $E<0$：非负的量 $V$ 被一条开口向下的抛物线控制，必在有限时间内变负，矛盾；所以解不能整体存在，$\|\nabla u(t)\|_2$ 在有限时间爆破。

大初值的临界问题是近二十多年的主线：能量临界散焦方程的整体适定性与散射（Bourgain、Grillakis 的径向情形；Colliander–Keel–Staffilani–Takaoka–Tao 的三维一般情形；Ryckman–Visan 与 Visan 的高维情形），聚焦情形以基态为阈值的二分定理（Kenig–Merle 的集中紧性与刚性方法），质量临界情形（Dodson）。

# 例题

## 例 1：Gauss 波包的演化

求 $iu_t+\Delta u=0$、$u(x,0)=e^{-|x|^2}$ 在 $\R^n$ 上的解，验证质量守恒，并与色散估计比较。

### 解

**求解。** 热方程 $v_t=\Delta v$ 以 $e^{-|x|^2}$ 为初值的解是 $v=(1+4t)^{-n/2}e^{-|x|^2/(1+4t)}$。Schrödinger 方程即 $u_t=i\Delta u$，把 $t$ 换成 $it$（可直接代入验证，或对 Fourier 变换作解析延拓）：

$$u(x,t)=\frac{1}{(1+4it)^{n/2}}\exp\Big(-\frac{|x|^2}{1+4it}\Big).$$

**模。** $\operatorname{Re}\frac{1}{1+4it}=\frac{1}{1+16t^2}$，$|1+4it|=\sqrt{1+16t^2}$，所以

$$|u(x,t)|=(1+16t^2)^{-n/4}\exp\Big(-\frac{|x|^2}{1+16t^2}\Big).$$

波包的宽度按 $\sqrt{1+16t^2}\approx4|t|$ 线性增长，振幅按 $|t|^{-n/2}$ 衰减。下图是 $n=1$ 时 $t=0$、$\frac14$、$\frac12$ 的 $|u|$（此时 $1+16t^2=1,2,5$）：

```plot
y = exp(-x^2)
y = 2^(-0.25) * exp(-x^2/2)
y = 5^(-0.25) * exp(-x^2/5)
x: -5, 5
y: -0.1, 1.1
```

**质量守恒。** $\int|u|^2\dd x=(1+16t^2)^{-n/2}\int e^{-2|x|^2/(1+16t^2)}\dd x=(1+16t^2)^{-n/2}\Big(\frac{\pi(1+16t^2)}{2}\Big)^{n/2}=\Big(\frac\pi2\Big)^{n/2}$，与 $t$ 无关。

**与色散估计比较。** $\|u_0\|_{L^1}=\pi^{n/2}$，色散估计给出 $\|u(t)\|_\infty\le(4\pi|t|)^{-n/2}\pi^{n/2}=(4|t|)^{-n/2}$。实际值 $\|u(t)\|_\infty=(1+16t^2)^{-n/4}<(16t^2)^{-n/4}=(4|t|)^{-n/2}$，且当 $|t|\to\infty$ 时两者之比趋于 $1$：色散估计的衰减率与常数都是最优的。

**在 $L^r$ 中。** $\|u(t)\|_{L^r}^r=(1+16t^2)^{-nr/4}\big(\frac{\pi(1+16t^2)}{r}\big)^{n/2}$，即 $\|u(t)\|_{L^r}=C_r(1+16t^2)^{-\frac n2(\frac12-\frac1r)}$：$r>2$ 时衰减，$r=2$ 时守恒，$r<2$ 时**增长**。这也说明 $e^{it\Delta}$ 不可能在 $L^r$（$r\ne2$）上一致有界。

## 例 2：用尺度分析确定指标

（1）证明若估计 $\|e^{it\Delta}f\|_{L^q_tL^r_x(\R\times\R^n)}\le C\|f\|_{L^2}$ 对一切 $f$ 成立，则必有 $\frac2q+\frac nr=\frac n2$。
（2）求三次 NLS $iu_t+\Delta u=\pm|u|^2u$ 在各维数下的临界正则性，指出它何时是质量临界、能量临界的。

### 解

**（1）** 设 $u=e^{it\Delta}f$。对 $\lambda>0$，$u_\lambda(x,t)=u(\lambda x,\lambda^2t)$ 仍是自由方程的解，初值为 $f_\lambda(x)=f(\lambda x)$。计算

$$\|f_\lambda\|_{L^2}=\lambda^{-n/2}\|f\|_{L^2},\qquad\|u_\lambda\|_{L^q_tL^r_x}=\lambda^{-\frac nr-\frac2q}\|u\|_{L^q_tL^r_x}.$$

对 $f_\lambda$ 用假设的估计：$\lambda^{-\frac nr-\frac2q}\|u\|_{L^q_tL^r_x}\le C\lambda^{-\frac n2}\|f\|_{L^2}$，即

$$\|u\|_{L^q_tL^r_x}\le C\lambda^{\frac2q+\frac nr-\frac n2}\|f\|_{L^2}\qquad\forall\lambda>0.$$

若指数不为零，令 $\lambda\to0$ 或 $\lambda\to\infty$ 得 $u\equiv0$，矛盾。

**（2）** $p=3$，$s_c=\frac n2-\frac{2}{p-1}=\frac n2-1$：

| $n$ | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $s_c$ | $-\frac12$ | $0$ | $\frac12$ | $1$ |

所以三次 NLS 在 $n=1$ 时是质量次临界的（$L^2$ 中整体适定，见例 3），$n=2$ 时质量临界，$n=3$ 时介于质量与能量之间（$\dot H^{1/2}$ 临界；在 $H^1$ 中次临界），$n=4$ 时能量临界，$n\ge5$ 时能量超临界。

## 例 3：一维三次 NLS 在 $L^2$ 中的适定性

证明 $iu_t+u_{xx}=\lambda|u|^2u$（$\lambda=\pm1$）对任意 $u_0\in L^2(\R)$ 存在唯一的整体解 $u\in C(\R;L^2)\cap L^8_{\mathrm{loc}}(\R;L^4)$。

### 解

**选指标。** $n=1$ 时 $(q,r)=(8,4)$ 是容许对：$\frac28+\frac14=\frac12$。对偶指标 $(q',r')=(\frac87,\frac43)$。取空间

$$X_T=C([0,T];L^2)\cap L^8([0,T];L^4),\qquad\|u\|_{X_T}=\|u\|_{L^\infty_TL^2_x}+\|u\|_{L^8_TL^4_x}.$$

**非线性估计。** 空间上 $\||u|^2u\|_{L^{4/3}_x}=\|u\|_{L^4_x}^3$。时间上用 Hölder 不等式（$\frac78=\frac38+\frac12$）：

$$\big\||u|^2u\big\|_{L^{8/7}_TL^{4/3}_x}=\big\|\|u\|_{L^4_x}^3\big\|_{L^{8/7}_T}\le T^{1/2}\big\|\|u\|_{L^4_x}^3\big\|_{L^{8/3}_T}=T^{1/2}\|u\|_{L^8_TL^4_x}^3.$$

正的幂次 $T^{1/2}$ 正是次临界性（$s_c=-\frac12<0$）的体现。

**压缩。** 令 $\Phi(u)(t)=e^{it\partial_x^2}u_0-i\lambda\int_0^te^{i(t-s)\partial_x^2}(|u|^2u)(s)\dd s$。由 Strichartz 估计（左边用 $(\infty,2)$ 与 $(8,4)$，右边用 $(8,4)$ 的对偶）：

$$\|\Phi(u)\|_{X_T}\le C_0\|u_0\|_{L^2}+C_0T^{1/2}\|u\|_{X_T}^3.$$

同理，由 $\big||u|^2u-|v|^2v\big|\le\frac32(|u|^2+|v|^2)|u-v|$，

$$\|\Phi(u)-\Phi(v)\|_{X_T}\le3C_0T^{1/2}\big(\|u\|_{X_T}^2+\|v\|_{X_T}^2\big)\|u-v\|_{X_T}.$$

取 $R=2C_0\|u_0\|_2$，在球 $\{\|u\|_{X_T}\le R\}$ 上：若 $C_0T^{1/2}R^2\le\frac1{12}$，则 $\|\Phi(u)\|_{X_T}\le\frac R2+\frac{R}{12}\le R$，且 $\Phi$ 的 Lipschitz 常数不超过 $6C_0T^{1/2}R^2\le\frac12$。压缩映射原理给出 $[0,T]$ 上的唯一解，其中

$$T=c\,\|u_0\|_{L^2}^{-4}.$$

球外也不会有别的解：若 $u,v\in X_T$ 都是解，把上面的差估计用在足够短的区间上（区间短到 Lipschitz 常数小于 $1$）得 $u=v$，再逐段推进到整个 $[0,T]$。

**整体存在。** 质量守恒 $\|u(t)\|_2=\|u_0\|_2$（对光滑解直接验证，一般情形由逼近与连续依赖性得到）。存在时间只依赖于 $\|u_0\|_2$，所以可以用同一步长 $T$ 无限次延拓，解整体存在。这个论证对聚焦与散焦情形同样有效：次临界时，质量守恒本身就排除了爆破。

对比：用能量方法与 Sobolev 嵌入处理同一方程需要 $u_0\in H^s$，$s>\frac12$。

# 易错点

- 把色散衰减理解成耗散。$e^{it\Delta}$ 是酉群，方程可逆，$L^2$ 与一切 $H^s$ 范数守恒；衰减的是 $L^r$（$r>2$）范数，原因是质量散开而不是损失。
- 认为 $e^{it\Delta}$ 在 $L^p$ 上有界。色散估计是 $L^{r'}\to L^r$ 的；$p\ne2$ 时 $e^{it\Delta}$ 在 $L^p$ 上无界。
- 把 Strichartz 估计当成正则性的增益。它给出的是时空可积性；$L^2$ 初值的解仍只在 $C_tL^2_x$ 中，不会进入 $H^s$（$s>0$）。
- 忽略端点。$n=1$ 时 $q\ge4$；$n=2$ 时 $(2,\infty)$ 不成立；$n\ge3$ 时端点 $(2,\frac{2n}{n-2})$ 成立但证明完全不同。
- 把 Schrödinger 的容许条件 $\frac2q+\frac nr=\frac n2$ 套到波方程上。波方程的条件是 $\frac1q+\frac{n-1}{2r}\le\frac{n-1}{4}$，且估计两边带有由尺度确定的导数指标。
- 混淆非线性项的两种写法。$|u|^{p-1}u$ 对应 $s_c=\frac n2-\frac{2}{p-1}$；若写成 $|u|^{\alpha}u$ 则是 $\frac n2-\frac2\alpha$。

# 题库

## [fill] 难度2
在 $\R^3$ 上，自由 Schrödinger 演化满足色散估计 $\|e^{it\Delta}f\|_{L^\infty}\le C|t|^{-a}\|f\|_{L^1}$，其中 $a=$ ____

= 3/2
= 1.5

### 解析
基本解的模是 $(4\pi|t|)^{-n/2}$，$n=3$ 时 $a=\frac32$。波方程在 $\R^3$ 中的相应衰减率只有 $\frac{n-1}{2}=1$。

## [multi] 难度3
在空间维数 $n=3$ 时，下列 $(q,r)$ 中使 Strichartz 估计 $\|e^{it\Delta}f\|_{L^q_tL^r_x(\R\times\R^3)}\le C\|f\|_{L^2}$ 成立的有

- (x) $(\infty,2)$
- (x) $(2,6)$
- (x) $\big(\frac{10}{3},\frac{10}{3}\big)$
- ( ) $(4,4)$

### 解析
容许条件是 $\frac2q+\frac3r=\frac32$，$2\le q\le\infty$。$(\infty,2)$：$0+\frac32$，即质量守恒。$(2,6)$：$1+\frac12=\frac32$，是 Keel–Tao 端点，$n\ge3$ 时成立。$(\frac{10}{3},\frac{10}{3})$：$\frac35+\frac9{10}=\frac32$，是对角线情形 $q=r=2+\frac4n$。$(4,4)$：$\frac12+\frac34=\frac54\ne\frac32$，由尺度论证知估计不可能成立。

## [fill] 难度3
三次非线性 Schrödinger 方程 $iu_t+\Delta u=|u|^2u$ 在 $\R^3$ 上的临界 Sobolev 指数 $s_c=$ ____

= 1/2
= 0.5

### 解析
$p=3$，$s_c=\frac n2-\frac{2}{p-1}=\frac32-1=\frac12$。验证：$u_\mu=\mu u(\mu x,\mu^2t)$ 保持方程，$\|u_\mu(0)\|_{\dot H^s}=\mu^{1+s-\frac32}\|u_0\|_{\dot H^s}$，$s=\frac12$ 时不变。

## [choice] 难度3
在 $\R^4$ 上，使 $iu_t+\Delta u=|u|^{p-1}u$ 成为能量临界方程（$s_c=1$）的 $p$ 是

- (x) $3$
- ( ) $2$
- ( ) $5$
- ( ) $\frac73$

### 解析
$s_c=1\iff\frac{2}{p-1}=\frac n2-1\iff p=1+\frac{4}{n-2}$，$n=4$ 时 $p=3$。$p=2=1+\frac44$ 是 $\R^4$ 上的质量临界指数；$5$ 是 $\R^3$ 上的能量临界指数；$\frac73$ 是 $\R^3$ 上的质量临界指数。

## [tf] 难度4
在空间维数 $n=2$ 时，端点 Strichartz 估计 $\|e^{it\Delta}f\|_{L^2_tL^\infty_x(\R\times\R^2)}\le C\|f\|_{L^2(\R^2)}$ 成立。

= 错

### 解析
$(q,r)=(2,\infty)$ 在 $n=2$ 时满足尺度关系 $\frac22+\frac2\infty=1=\frac n2$，但这个端点估计不成立（Montgomery-Smith 的反例），容许对的定义明确排除了 $(q,r,n)=(2,\infty,2)$。$n\ge3$ 时端点 $(2,\frac{2n}{n-2})$ 才成立。

## [choice] 难度3
关于 $\R^n$ 上的自由 Schrödinger 演化 $e^{it\Delta}$（$t\ne0$），下列说法中**错误**的是

- ( ) 它是 $L^2(\R^n)$ 上的酉算子
- ( ) 它把 $L^1$ 映入 $L^\infty$，算子范数不超过 $(4\pi|t|)^{-n/2}$
- (x) 对每个 $1<p<\infty$，它是 $L^p(\R^n)$ 上的有界算子
- ( ) 对每个实数 $s$，它保持 $H^s(\R^n)$ 范数

### 解析
乘子 $e^{-4\pi^2it|\xi|^2}$ 的模为 $1$，所以在 $L^2$ 及每个 $H^s$ 上是等距；核的模为 $(4\pi|t|)^{-n/2}$，给出 $L^1\to L^\infty$ 估计。但它只在 $p=2$ 时是 $L^p$ 有界的：由核的公式，$|e^{it\Delta}f(x)|=(4\pi|t|)^{-n/2}|\hat g(\frac{x}{4\pi t})|$，$g=e^{i|\cdot|^2/(4t)}f$，$L^p$ 有界性等价于 Fourier 变换在 $L^p$ 上有界，这在 $p\ne2$ 时不成立（用伸缩 $f(\lambda x)$ 检验）。

## [open] 难度3
（1）由 $L^2$ 守恒与 $L^1\to L^\infty$ 色散估计证明：对 $2\le r\le\infty$，$\|e^{it\Delta}f\|_{L^r}\le(4\pi|t|)^{-n(\frac12-\frac1r)}\|f\|_{L^{r'}}$。
（2）设 $f\in L^1\cap L^2$，$2<r\le\infty$。说明 $\|e^{it\Delta}f\|_{L^r}\to0$（$|t|\to\infty$）为什么与 $\|e^{it\Delta}f\|_{L^2}=\|f\|_{L^2}$ 不矛盾，并证明对任意有界集 $K$，$\int_K|e^{it\Delta}f|^2\dd x\to0$。

### 解析
**（1）** 固定 $t\ne0$，线性算子 $e^{it\Delta}$ 满足

$$\|e^{it\Delta}f\|_{L^2}\le\|f\|_{L^2},\qquad\|e^{it\Delta}f\|_{L^\infty}\le(4\pi|t|)^{-n/2}\|f\|_{L^1}.$$

对 $\theta\in[0,1]$，取 $\frac1{p_\theta}=\frac{1-\theta}{2}+\frac\theta1$，$\frac{1}{q_\theta}=\frac{1-\theta}{2}+\frac\theta\infty$。Riesz–Thorin 定理给出 $\|e^{it\Delta}\|_{L^{p_\theta}\to L^{q_\theta}}\le1^{1-\theta}\cdot(4\pi|t|)^{-n\theta/2}$。令 $q_\theta=r$，则 $\theta=1-\frac2r$，$\frac1{p_\theta}=\frac1r+1-\frac2r=1-\frac1r$，即 $p_\theta=r'$；指数 $\frac{n\theta}{2}=n\big(\frac12-\frac1r\big)$。

**（2）** $f\in L^1\cap L^2\subset L^{r'}$（$1\le r'<2$），由（1），$\|e^{it\Delta}f\|_{L^r}\le C|t|^{-n(\frac12-\frac1r)}\to0$。

这与质量守恒不矛盾：一个函数可以 $L^2$ 范数固定而 $L^r$（$r>2$）范数很小，只要它“矮而宽”。例如 $\lambda^{-n/2}\phi(x/\lambda)$ 的 $L^2$ 范数与 $\lambda$ 无关，$L^r$ 范数为 $\lambda^{-n(\frac12-\frac1r)}\|\phi\|_r\to0$（$\lambda\to\infty$）。自由解正是这样：在时刻 $t$ 它铺开在尺度 $\sim|t|$ 的范围内。

局部质量：由 Hölder 不等式，

$$\int_K|e^{it\Delta}f|^2\dd x\le|K|\,\|e^{it\Delta}f\|_{L^\infty}^2\le|K|(4\pi|t|)^{-n}\|f\|_{L^1}^2\to0.$$

所以质量并没有消失，而是全部离开了任何有界区域——散到了无穷远。

## [open] 难度5
设 $(q,r)$ 是 Schrödinger 容许对且 $2<q<\infty$。利用色散估计 $\|e^{it\Delta}g\|_{L^r}\le C|t|^{-n(\frac12-\frac1r)}\|g\|_{L^{r'}}$ 与一维 Hardy–Littlewood–Sobolev 不等式（$0<\gamma<1$、$1<a<b<\infty$、$1+\frac1b=\frac1a+\gamma$ 时 $\||\cdot|^{-\gamma}*h\|_{L^b(\R)}\le C\|h\|_{L^a(\R)}$），证明
$$\|e^{it\Delta}f\|_{L^q_tL^r_x(\R\times\R^n)}\le C\|f\|_{L^2(\R^n)}.$$

### 解析
记 $Tf(t)=e^{it\Delta}f$。对 $F\in C_c^\infty(\R\times\R^n)$，

$$\int_\R\langle Tf(t),F(t)\rangle\dd t=\Big\langle f,\int_\R e^{-it\Delta}F(t)\dd t\Big\rangle,$$

所以形式伴随是 $T^*F=\int_\R e^{-is\Delta}F(s)\dd s$。由对偶性，只需证明

$$\|T^*F\|_{L^2}\le C\|F\|_{L^{q'}_tL^{r'}_x}\qquad(\ast)$$

（这类 $F$ 在 $L^{q'}_tL^{r'}_x$ 中稠密，因为 $1\le q',r'<\infty$）。

**第一步：展开平方。** 用 $(e^{-it\Delta})^*=e^{it\Delta}$ 与群性质：

$$\|T^*F\|_{L^2}^2=\iint\big\langle e^{-is\Delta}F(s),e^{-it\Delta}F(t)\big\rangle\dd s\,\dd t=\int_\R\Big\langle\int_\R e^{i(t-s)\Delta}F(s)\dd s,\ F(t)\Big\rangle\dd t.$$

对 $x$ 再对 $t$ 用 Hölder 不等式：

$$\|T^*F\|_{L^2}^2\le\Big\|\int_\R e^{i(t-s)\Delta}F(s)\dd s\Big\|_{L^q_tL^r_x}\|F\|_{L^{q'}_tL^{r'}_x}.$$

**第二步：色散估计。** 由 Minkowski 不等式与色散估计，

$$\Big\|\int_\R e^{i(t-s)\Delta}F(s)\dd s\Big\|_{L^r_x}\le C\int_\R|t-s|^{-n(\frac12-\frac1r)}\|F(s)\|_{L^{r'}_x}\dd s.$$

容许条件 $\frac2q+\frac nr=\frac n2$ 恰好说明 $n\big(\frac12-\frac1r\big)=\frac2q$。记 $h(s)=\|F(s)\|_{L^{r'}_x}$，右边是 $C\big(|\cdot|^{-2/q}*h\big)(t)$。

**第三步：HLS 不等式。** 取 $\gamma=\frac2q$，$a=q'$，$b=q$。条件逐一核对：$0<\gamma<1$ 因为 $q>2$；$1<q'<q<\infty$ 因为 $2<q<\infty$；$1+\frac1q=\frac1{q'}+\frac2q$ 因为 $\frac1{q'}=1-\frac1q$。于是

$$\Big\|\int_\R e^{i(t-s)\Delta}F(s)\dd s\Big\|_{L^q_tL^r_x}\le C\big\||\cdot|^{-2/q}*h\big\|_{L^q_t}\le C\|h\|_{L^{q'}_t}=C\|F\|_{L^{q'}_tL^{r'}_x}.$$

**第四步：结论。** 代回第一步，$\|T^*F\|_{L^2}^2\le C\|F\|_{L^{q'}_tL^{r'}_x}^2$，即 $(\ast)$。再由对偶：

$$\|Tf\|_{L^q_tL^r_x}=\sup_{\|F\|_{L^{q'}_tL^{r'}_x}\le1}\Big|\int\langle Tf,F\rangle\dd t\Big|=\sup|\langle f,T^*F\rangle|\le C^{1/2}\|f\|_{L^2}.$$

**注。** $q=2$ 时 $\gamma=1$，核 $|t|^{-1}$ 不局部可积，HLS 不等式失效，这就是端点情形需要新想法的原因。整个论证只用到两点：$e^{it\Delta}$ 是酉群，以及 $L^1\to L^\infty$ 的衰减率 $|t|^{-n/2}$；因此它适用于一切满足这两个性质的演化（Keel–Tao 的抽象定理）。
