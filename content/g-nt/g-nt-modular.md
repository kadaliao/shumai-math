---
id: g-nt-modular
summary: 模形式是上半平面上满足权 $k$ 变换律的全纯函数；空间 $M_k$ 有限维，由 $E_4,E_6$ 生成。
---

# 直觉

复平面上的格 $\Lambda=\Z\omega_1+\Z\omega_2$ 给出复环面 $\C/\Lambda$，也就是一条椭圆曲线。想研究“所有椭圆曲线”，就要研究“格的函数”。最自然的一类是齐次函数：$F(\lambda\Lambda)=\lambda^{-k}F(\Lambda)$。把格缩放成 $\Z\tau+\Z$（$\tau$ 在上半平面 $\mathbb H$），$F$ 就变成 $\tau$ 的函数 $f(\tau)$。但同一个格有很多组基，换基相当于用 $\mathrm{SL}_2(\Z)$ 的元素作用在 $\tau$ 上，于是 $f$ 必须满足一条变换律。这样的函数就是**模形式**。

模形式令人着迷的地方在于“刚性”。对称性的要求太强，以至于给定权的模形式只构成一个很小的有限维空间。比如权 $8$ 的空间只有一维。于是两个长相完全不同的权 $8$ 模形式只要常数项相同，就必须处处相等。而模形式的 Fourier 系数往往是算术函数（除数和、表示数、分拆数的亲戚），这种“被迫相等”立刻翻译成深刻的数论恒等式，例如
$$\sigma_7(n)=\sigma_3(n)+120\sum_{m=1}^{n-1}\sigma_3(m)\sigma_3(n-m),$$
它用初等方法很难看出，在模形式里只是一句“$E_4^2=E_8$”。

# 讲解

## 模群与基本区域

**模群** $\Gamma=\mathrm{SL}_2(\Z)$ 通过分式线性变换作用在上半平面 $\mathbb H=\{\tau:\operatorname{Im}\tau>0\}$ 上：
$$\gamma\tau=\frac{a\tau+b}{c\tau+d},\qquad\gamma=\begin{pmatrix}a&b\\c&d\end{pmatrix}.$$
$\Gamma$ 由 $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$（$\tau\mapsto\tau+1$）与 $S=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$（$\tau\mapsto-1/\tau$）生成。一个**基本区域**是
$$\mathcal F=\left\{\tau\in\mathbb H:\ |\operatorname{Re}\tau|\le\tfrac12,\ |\tau|\ge1\right\}.$$

```geo
点: c(-0.5,2.4) a(-0.5,0.866) m(-0.259,0.966) t(0,1) n(0.259,0.966) b(0.5,0.866) d(0.5,2.4) e(-1.3,0) f(1.3,0)
填充: c-a-m-t-n-b-d
线段: c-a-m-t-n-b-d
虚线: e-f
文字: (-0.72,0.78) ρ
文字: (0.82,0.78) ρ+1
文字: (0,1.16) i
```

$\mathbb H$ 中每个点都与 $\mathcal F$ 中某点等价，内部的点两两不等价。有两个特殊点：$i$（被 $S$ 固定）和 $\rho=e^{2\pi i/3}$（被 $ST$ 固定），它们的稳定子在 $\Gamma/\{\pm I\}$ 中的阶分别是 $2$ 和 $3$。商 $\Gamma\backslash\mathbb H$ 参数化格的位似类，也就是 $\C$ 上椭圆曲线的同构类。

## 模形式的定义

**定义** 设 $k$ 是整数。权 $k$ 的（全）**模形式**是全纯函数 $f:\mathbb H\to\C$，满足

1. 对一切 $\gamma\in\Gamma$：$f\left(\dfrac{a\tau+b}{c\tau+d}\right)=(c\tau+d)^kf(\tau)$；
2. 在无穷远处全纯：由 $f(\tau+1)=f(\tau)$，$f$ 是 $q=e^{2\pi i\tau}$ 的函数，要求它的展开没有负幂次项，
$$f(\tau)=\sum_{n\ge0}a_nq^n.$$

若还有 $a_0=0$，称 $f$ 为**尖形式**。权 $k$ 的模形式与尖形式的空间分别记作 $M_k\supseteq S_k$。

- 条件 1 只需对生成元验证：$f(\tau+1)=f(\tau)$，$f(-1/\tau)=\tau^kf(\tau)$。
- 取 $\gamma=-I$ 得 $f=(-1)^kf$，所以 $k$ 为奇数时 $M_k=0$。
- $M_k\cdot M_l\subseteq M_{k+l}$，$\bigoplus_kM_k$ 是分次环。

## Eisenstein 级数

对偶数 $k\ge4$，
$$G_k(\tau)=\sum_{(m,n)\ne(0,0)}\frac{1}{(m\tau+n)^k}$$
绝对收敛，是“格的齐次函数” $\sum_{\omega\in\Lambda\setminus0}\omega^{-k}$ 在 $\Lambda=\Z\tau+\Z$ 上的值，因而是权 $k$ 的模形式。规范化 $E_k=G_k/(2\zeta(k))$ 的 $q$-展开为
$$E_k(\tau)=1-\frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)q^n,\qquad\sigma_r(n)=\sum_{d\mid n}d^r,$$
其中 $B_k$ 是 Bernoulli 数。它来自 Lipschitz 公式 $\sum_{n\in\Z}(\tau+n)^{-k}=\frac{(-2\pi i)^k}{(k-1)!}\sum_{r\ge1}r^{k-1}q^r$。具体地：
$$E_4=1+240\sum\sigma_3(n)q^n,\qquad E_6=1-504\sum\sigma_5(n)q^n,\qquad E_8=1+480\sum\sigma_7(n)q^n.$$

$k=2$ 时级数只是条件收敛，$E_2=1-24\sum\sigma_1(n)q^n$ **不是**模形式：$E_2(-1/\tau)=\tau^2E_2(\tau)+\dfrac{12\tau}{2\pi i}$，多出一项。

## $\Delta$ 与 $j$

**判别式形式**
$$\Delta=\frac{E_4^3-E_6^2}{1728}=q\prod_{n\ge1}(1-q^n)^{24}=q-24q^2+252q^3-1472q^4+\cdots\in S_{12}.$$
系数 $\tau(n)$ 称为 Ramanujan $\tau$ 函数。由乘积公式，$\Delta$ 在 $\mathbb H$ 上处处非零。在格的语言里，椭圆曲线 $y^2=4x^3-g_2x-g_3$（$g_2=60G_4$，$g_3=140G_6$）的判别式 $g_2^3-27g_3^2$ 等于 $(2\pi)^{12}\Delta$；它非零正是曲线光滑的条件。

**$j$ 不变量**
$$j(\tau)=\frac{E_4^3}{\Delta}=\frac1q+744+196884q+\cdots$$
权为 $0$，在 $\mathbb H$ 上全纯，在无穷远处有单极点。它诱导双射 $\Gamma\backslash\mathbb H\to\C$，所以两条复椭圆曲线同构当且仅当 $j$ 值相同；$j(i)=1728$，$j(\rho)=0$。

## 价公式与维数公式

对非零亚纯函数，记 $v_P(f)$ 为 $f$ 在 $P$ 处的零点阶，$v_\infty(f)$ 为 $q$-展开的最低次数。

**定理（价公式）** 设 $0\ne f\in M_k$。则
$$v_\infty(f)+\frac12v_i(f)+\frac13v_\rho(f)+\sum_{P}v_P(f)=\frac{k}{12},$$
其中求和遍历 $\Gamma\backslash\mathbb H$ 中异于 $i,\rho$ 的轨道。

*证明思路*：沿截断的基本区域边界对 $\frac{f'}{f}$ 做围道积分。竖直两边因 $f(\tau+1)=f(\tau)$ 抵消；顶边给出 $-v_\infty$；圆弧两半因 $f(-1/\tau)=\tau^kf(\tau)$ 相差 $k\frac{\dd\tau}{\tau}$，积出 $\frac k{12}$；绕过 $i,\rho$ 的小弧只扫过 $\frac12$、$\frac13$ 个圆周（$\rho$ 与 $\rho+1$ 各 $\frac16$）。

左边每一项非负，这是极强的限制。由它依次得到：

- $k<0$ 或 $k=2$ 时 $M_k=0$；$M_0=\C$。
- $M_4=\C E_4$，$M_6=\C E_6$，$M_8=\C E_4^2$，$M_{10}=\C E_4E_6$。$E_4$ 只在 $\rho$ 处有单零点，$E_6$ 只在 $i$ 处有单零点。
- $\Delta$ 只在无穷远处有单零点，所以乘以 $\Delta$ 给出同构 $M_{k-12}\cong S_k$。
- **维数公式**：对偶数 $k\ge0$，
$$\dim M_k=\begin{cases}\lfloor k/12\rfloor+1,&k\not\equiv2\pmod{12},\\ \lfloor k/12\rfloor,&k\equiv2\pmod{12}.\end{cases}$$
- **结构定理**：$\bigoplus_kM_k=\C[E_4,E_6]$，即 $\{E_4^aE_6^b:4a+6b=k\}$ 是 $M_k$ 的基。

| $k$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ | $14$ | $16$ | $18$ | $24$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\dim M_k$ | $1$ | $0$ | $1$ | $1$ | $1$ | $1$ | $2$ | $1$ | $2$ | $2$ | $3$ |

**判定相等的原则**：若 $f\in M_k$ 的系数 $a_0,a_1,\dots,a_{\lfloor k/12\rfloor}$ 全为零，则 $v_\infty(f)>\frac k{12}$，由价公式 $f=0$。所以比较有限多个系数就能证明两个模形式相等。

# 例题

## 例 1：$E_4^2=E_8$ 与除数和恒等式

证明 $E_4^2=E_8$，并推出 $\sigma_7(n)=\sigma_3(n)+120\displaystyle\sum_{m=1}^{n-1}\sigma_3(m)\sigma_3(n-m)$。

### 解

$E_4^2$ 与 $E_8$ 都属于 $M_8$，而 $\dim M_8=1$，所以它们成比例。两者常数项都是 $1$，故 $E_4^2=E_8$。

比较 $q^n$（$n\ge1$）的系数。左边
$$\left(1+240\sum\sigma_3(m)q^m\right)^2\ \text{中 }q^n\text{ 的系数}=2\cdot240\,\sigma_3(n)+240^2\sum_{m=1}^{n-1}\sigma_3(m)\sigma_3(n-m),$$
右边是 $480\,\sigma_7(n)$。两边除以 $480$ 即得所求。

验证 $n=2$：$\sigma_7(2)=1+128=129$；右边 $\sigma_3(2)+120\sigma_3(1)^2=9+120=129$。

## 例 2：算出 $\Delta$ 的前几项

用两种表达式计算 $\Delta$ 的 $q$、$q^2$ 系数，验证它们一致。

### 解

**用 $E_4,E_6$。** $E_4=1+240q+2160q^2+\cdots$，$E_6=1-504q-16632q^2-\cdots$。
$$E_4^3=1+720q+(3\cdot2160+3\cdot240^2)q^2+\cdots=1+720q+179280q^2+\cdots,$$
$$E_6^2=1-1008q+(2\cdot(-16632)+504^2)q^2+\cdots=1-1008q+220752q^2+\cdots.$$
相减：$E_4^3-E_6^2=1728q-41472q^2+\cdots$，除以 $1728$ 得 $\Delta=q-24q^2+\cdots$。

**用乘积。** $q\prod(1-q^n)^{24}=q(1-q)^{24}(1-q^2)^{24}\cdots=q(1-24q+\cdots)=q-24q^2+\cdots$。

两者一致，$\tau(1)=1$，$\tau(2)=-24$。注意 $E_4^3-E_6^2$ 的所有系数都被 $1728=12^3$ 整除，这并不显然。

## 例 3：$E_4$、$E_6$ 的零点与 $j$ 的特殊值

证明 $E_6(i)=0$、$E_4(\rho)=0$，并求 $j(i)$、$j(\rho)$。

### 解

**$E_6(i)=0$。** 在 $f(-1/\tau)=\tau^kf(\tau)$ 中取 $\tau=i$（$-1/i=i$）：$f(i)=i^kf(i)$。$k=6$ 时 $i^6=-1$，所以 $E_6(i)=0$。

**$E_4(\rho)=0$。** $ST:\tau\mapsto-\dfrac{1}{\tau+1}$ 固定 $\rho$（因为 $\rho^2+\rho+1=0$）。变换律给出 $f(\rho)=(\rho+1)^kf(\rho)$，而 $\rho+1=e^{\pi i/3}$。$k=4$ 时 $(\rho+1)^4=e^{4\pi i/3}\ne1$，所以 $E_4(\rho)=0$。

**没有别的零点。** 对 $E_4$：价公式右边是 $\frac4{12}=\frac13$，非负整数解只有 $v_\rho=1$、其余为 $0$。对 $E_6$：$\frac6{12}=\frac12$，只有 $v_i=1$。

**$j$ 的值。** $j=E_4^3/\Delta$，$E_4(\rho)=0$ 而 $\Delta(\rho)\ne0$，所以 $j(\rho)=0$。在 $\tau=i$ 处 $E_6(i)=0$，所以 $1728\Delta(i)=E_4(i)^3$，$j(i)=\dfrac{E_4(i)^3}{\Delta(i)}=1728$。

这两个 $j$ 值对应有额外自同构的椭圆曲线：$j=1728$ 是 $y^2=x^3-x$（格 $\Z[i]$），$j=0$ 是 $y^2=x^3+1$（格 $\Z[\rho]$）。

# 易错点

- 把 $E_2$ 当作权 $2$ 的模形式。$\sum(m\tau+n)^{-2}$ 不绝对收敛，$E_2$ 的变换律多出一项；事实上 $M_2=0$。
- 维数公式漏掉 $k\equiv2\pmod{12}$ 的例外：$\dim M_{14}=1$ 而不是 $2$，$\dim M_2=0$ 而不是 $1$。
- 忘记“在无穷远处全纯”这个条件。$j$ 满足权 $0$ 的变换律且在 $\mathbb H$ 上全纯，但在无穷远处有极点，所以不是 $M_0$ 的元素；$M_0$ 只有常数。
- 价公式中漏掉 $i$、$\rho$ 处的权重 $\frac12$、$\frac13$，或者把 $\rho$ 和 $\rho+1$ 当成两个不同的点各算一次（它们在 $\Gamma$ 下等价）。
- 以为 $E_4E_8$、$E_6^2$、$E_{12}$ 都相等。$\dim M_{12}=2$，常数项相同不足以推出相等；事实上 $E_4^3-E_6^2=1728\Delta\ne0$。

# 题库

## [fill] 难度1
$\dim M_{12}=$ ____

= 2

### 解析
$12\not\equiv2\pmod{12}$，$\dim M_{12}=\lfloor12/12\rfloor+1=2$。一组基是 $E_4^3,E_6^2$，另一组是 $E_{12},\Delta$。

## [tf] 难度2
$E_2(\tau)=1-24\sum_{n\ge1}\sigma_1(n)q^n$ 是权 $2$ 的模形式。

= 错

### 解析
由价公式，$M_2=0$：$\frac{2}{12}=\frac16$ 不能写成 $a+\frac b2+\frac c3+d$（$a,b,c,d$ 为非负整数）。$E_2$ 满足的是带修正项的变换律 $E_2(-1/\tau)=\tau^2E_2(\tau)+\frac{12\tau}{2\pi i}$，称为拟模形式。

## [fill] 难度2
权 $24$ 的尖形式空间的维数 $\dim S_{24}=$ ____

= 2

### 解析
$\dim M_{24}=\lfloor24/12\rfloor+1=3$，$\dim S_{24}=\dim M_{24}-1=2$。也可以用 $S_{24}=\Delta\cdot M_{12}$，$\dim M_{12}=2$；一组基是 $\Delta E_4^3,\ \Delta^2$。

## [choice] 难度2
$j(i)$ 等于

- (x) $1728$
- ( ) $0$
- ( ) $744$
- ( ) $1$

### 解析
$E_6(i)=0$（由 $f(i)=i^6f(i)$），所以 $1728\Delta(i)=E_4(i)^3-E_6(i)^2=E_4(i)^3$，$j(i)=E_4(i)^3/\Delta(i)=1728$。$0$ 是 $j(\rho)$；$744$ 是 $j$ 的 $q$-展开的常数项。

## [choice] 难度3
关于 $E_6$ 在基本区域 $\mathcal F$ 中的零点，正确的是

- (x) 只在 $\tau=i$ 处有一个单零点
- ( ) 只在 $\tau=\rho$ 处有一个单零点
- ( ) 在 $i$ 与 $\rho$ 处各有一个单零点
- ( ) 在 $\mathbb H$ 上没有零点

### 解析
价公式：$v_\infty+\frac12v_i+\frac13v_\rho+\sum v_P=\frac6{12}=\frac12$。非负整数解只有 $v_i=1$，其余全为 $0$。在 $\rho$ 处有单零点的是 $E_4$（$\frac4{12}=\frac13$）；处处非零的是 $\Delta$。

## [multi] 难度3
下列说法正确的有

- (x) 当 $k$ 为奇数时 $M_k=0$
- (x) $\Delta\in S_{12}$ 在上半平面上没有零点
- ( ) $\dim M_{14}=2$
- (x) $E_4E_6=E_{10}$

### 解析
取 $\gamma=-I$ 得 $f=(-1)^kf$，奇数权没有非零模形式。$\Delta=q\prod(1-q^n)^{24}$，$|q|<1$ 时每个因子非零。$14\equiv2\pmod{12}$，$\dim M_{14}=\lfloor14/12\rfloor=1$，不是 $2$。$\dim M_{10}=1$ 且 $E_4E_6$、$E_{10}$ 常数项都是 $1$，所以相等（比较 $q$ 的系数：$240-504=-264$）。

## [fill] 难度3
$\Delta=\sum\tau(n)q^n$ 中 $q^2$ 的系数 $\tau(2)=$ ____

= -24

### 解析
$\Delta=q\prod_{n\ge1}(1-q^n)^{24}=q(1-q)^{24}\cdots=q(1-24q+\cdots)$，所以 $\tau(2)=-24$。也可由 $(E_4^3-E_6^2)/1728$ 算出：$q^2$ 的系数是 $(179280-220752)/1728=-24$。

## [open] 难度4
用价公式证明：（1）$M_2=0$；（2）$\dim M_4=1$。

### 解析
设 $0\ne f\in M_k$，记 $a=v_\infty(f)$，$b=v_i(f)$，$c=v_\rho(f)$，$d=\sum_Pv_P(f)$，都是非负整数，价公式为 $a+\frac b2+\frac c3+d=\frac k{12}$。

**（1）** $k=2$：要 $a+\frac b2+\frac c3+d=\frac16$。因为 $\frac16<1$，必须 $a=d=0$；再由 $\frac b2+\frac c3=\frac16$，即 $3b+2c=1$，没有非负整数解。所以不存在非零的 $f$，$M_2=0$。

**（2）** $k=4$：$a+\frac b2+\frac c3+d=\frac13$，同理 $a=d=0$，$3b+2c=2$，唯一解 $b=0,c=1$。所以 $M_4$ 中每个非零元在无穷远处不为零，即常数项 $a_0(f)\ne0$。

换言之，线性映射 $M_4\to\C$，$f\mapsto a_0(f)$ 是单射，$\dim M_4\le1$。而 $E_4\in M_4$ 非零，所以 $\dim M_4=1$，$M_4=\C E_4$。

## [open] 难度5
已知 $\dim M_{12}=2$，$E_{12}=1+\dfrac{65520}{691}\sum_{n\ge1}\sigma_{11}(n)q^n$，且 $E_4^3$ 的 $q$-展开系数都是整数。证明 Ramanujan 同余：对一切 $n\ge1$，$\tau(n)\equiv\sigma_{11}(n)\pmod{691}$。

### 解析
**第一步：把 $E_{12}$ 用基表示。** $E_4^3$ 与 $\Delta$ 线性无关（常数项分别为 $1$ 和 $0$），构成 $M_{12}$ 的基。设 $E_{12}=\alpha E_4^3+\beta\Delta$。比较常数项得 $\alpha=1$。比较 $q$ 的系数：$E_4^3=1+720q+\cdots$，$\Delta=q+\cdots$，所以
$$\frac{65520}{691}=720+\beta,\qquad\beta=\frac{65520-720\cdot691}{691}=-\frac{432000}{691}.$$
于是 $691E_{12}=691E_4^3-432000\Delta$。

**第二步：比较 $q^n$ 的系数。** 设 $E_4^3=\sum c_nq^n$，$c_n\in\Z$。对 $n\ge1$：
$$65520\,\sigma_{11}(n)=691\,c_n-432000\,\tau(n).$$

**第三步：模 $691$。** $65520=94\cdot691+566$；$432000=625\cdot691+125$，所以 $-432000\equiv-125\equiv566\pmod{691}$。于是
$$566\,\sigma_{11}(n)\equiv566\,\tau(n)\pmod{691}.$$
$691$ 是素数且 $691\nmid566$，可以消去 $566$，得 $\tau(n)\equiv\sigma_{11}(n)\pmod{691}$。

验证 $n=2$：$\sigma_{11}(2)=2049$，$\tau(2)=-24$，差为 $2073=3\cdot691$。

素数 $691$ 来自 Bernoulli 数 $B_{12}=-\frac{691}{2730}$ 的分子：模 $691$ 时 Eisenstein 级数 $E_{12}$ 的常数项“消失”，变得与尖形式同余。
