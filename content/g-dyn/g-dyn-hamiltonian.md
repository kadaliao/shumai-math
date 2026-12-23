---
id: g-dyn-hamiltonian
summary: 可积哈密顿系统的相空间由不变环面铺成，作用-角变量把运动化为匀速转动；KAM 定理说明小扰动下大部分环面保留。
---

# 直觉

一颗行星绕太阳转，轨道是椭圆，周而复始，这是可以精确求解的 Kepler 问题。真实的太阳系是若干个 Kepler 问题加上行星之间微弱的相互吸引：木星的质量约为太阳的千分之一。这点扰动日积月累，会不会让某颗行星最终被甩出去？“太阳系是否稳定”是天体力学两百多年的中心问题，也是哈密顿动力学的源头。

精确可解的系统有一个共同的几何图像：守恒量足够多，相空间被一族不变环面填满，每个环面上的运动是各个角度以固定频率匀速转动。这叫可积系统。统计力学设想的是另一个极端：能量面上的轨道几乎走遍每个角落，时间平均等于空间平均，即遍历。Poincaré 发现，用级数处理扰动时分母里会出现 $k_1\omega_1+\dots+k_n\omega_n$ 这样的组合，频率之间一旦有整数关系，分母就是零，而这样的“共振”环面处处稠密。于是很长时间里人们相信，任意小的扰动都会把不变环面全部摧毁，一般的系统应当是遍历的。

Kolmogorov、Arnold 和 Moser 的定理推翻了这个看法：扰动足够小时，频率“足够无理”的环面只是稍微变形，并不破裂，而且这样的环面占了相空间的绝大部分。被摧毁的是共振环面附近的窄带，混沌就藏在那里。一个典型的哈密顿系统既不可积也不遍历，规则运动和混沌运动犬牙交错地并存。

# 讲解

## 记号与出发点

相空间是 $2n$ 维辛流形，$n$ 称为**自由度**。在 Darboux 坐标 $(q,p)$ 下辛形式为 $\sum_i\dd q_i\wedge\dd p_i$；本篇把它记作 $\sigma$，因为字母 $\omega$ 要留给频率。哈密顿函数 $H$ 的运动方程和 Poisson 括号是

$$\dot q_i=\frac{\partial H}{\partial p_i},\quad\dot p_i=-\frac{\partial H}{\partial q_i};\qquad\{F,G\}=\sum_i\left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i}-\frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right),\quad\dot F=\{F,H\}.$$

- $F$ 是**首次积分**（守恒量）当且仅当 $\{F,H\}=0$；$H$ 自己总是首次积分。
- 哈密顿流保持 $\sigma$，因而保持相体积 $\dd q\,\dd p$（Liouville 定理），并在每个紧的能量面 $\{H=E\}$ 上诱导出一个不变测度。于是遍历论的工具可以用上：Poincaré 回归定理成立，也可以问能量面上的流是否遍历。

## Liouville 可积与 Liouville–Arnold 定理

**定义** 函数 $F_1,\dots,F_n$ 称为**两两对合**，如果 $\{F_i,F_j\}=0$；称为**独立**，如果 $\dd F_1,\dots,\dd F_n$ 线性无关。$n$ 个自由度的哈密顿系统称为（Liouville）**可积**的，如果它有 $n$ 个两两对合、在一个稠密开集上独立的首次积分（通常取 $F_1=H$）。

为什么是 $n$ 个而不是 $2n-1$ 个：对合的积分给出的流两两可交换，它们合起来把 $n$ 维的公共等值面“铺满”；而两两对合的独立函数最多只能有 $n$ 个。

**定理（Liouville–Arnold）** 设 $F=(F_1,\dots,F_n)$ 两两对合，$c$ 是 $F$ 的正则值，等值面 $M_c=F^{-1}(c)$ 紧且连通。则

1. $M_c$ 微分同胚于 $n$ 维环面 $T^n$，并且在每个 $F_i$ 的流下不变；
2. $M_c$ 的一个邻域上有坐标 $(I,\theta)\in D\times T^n$（$D\subset\R^n$ 是开集），使得 $\sigma=\sum_i\dd\theta_i\wedge\dd I_i$，且每个 $F_i$ 只依赖于 $I$；
3. 在这组坐标下 $H=H(I)$，运动方程为

$$\dot I=0,\qquad\dot\theta=\omega(I):=\frac{\partial H}{\partial I},$$

解是 $I(t)=I(0)$，$\theta(t)=\theta(0)+\omega(I)\,t$。

$I$ 称为**作用变量**，$\theta$ 称为**角变量**，这种运动称为**拟周期运动**，$\omega(I)$ 是环面 $\{I=\text{常数}\}$ 上的**频率向量**。

证明思路：$n$ 个向量场 $X_{F_i}$ 在 $M_c$ 上处处线性无关、两两可交换，它们的流合成 $\R^n$ 在 $M_c$ 上的一个作用。$M_c$ 连通，作用是传递的；稳定子群是 $\R^n$ 的离散子群，$M_c$ 紧迫使它是秩为 $n$ 的格 $\Gamma$，于是 $M_c\cong\R^n/\Gamma=T^n$。作用变量由环面上的积分给出：

$$I_k=\frac{1}{2\pi}\oint_{\gamma_k}\sum_ip_i\,\dd q_i,$$

$\gamma_1,\dots,\gamma_n$ 是环面上的一组基本闭路。$\sigma$ 在 $M_c$ 上的限制为零，所以这个积分只依赖闭路的同伦类。

**一个自由度** 这时 $H$ 自己就够了，任何系统都可积。有界的等能线 $\{H=E\}$ 是闭曲线，

$$I(E)=\frac{1}{2\pi}\oint_{H=E}p\,\dd q=\frac{A(E)}{2\pi},$$

$A(E)$ 是闭曲线所围的面积。由 $\omega=\frac{\dd H}{\dd I}$，周期 $T=\frac{2\pi}{\omega}=2\pi\frac{\dd I}{\dd E}=\frac{\dd A}{\dd E}$：周期等于面积对能量的导数。

经典的可积系统：有心力场中的运动（守恒量 $H$、角动量的大小和一个分量）、Kepler 问题、自由刚体、椭球面上的测地流。

## 环面上的线性流：共振与非共振

环面 $T^n$ 上的流 $\theta\mapsto\theta+\omega t$ 的行为由 $\omega$ 的算术性质决定。

- $\omega$ 称为**非共振**的，如果对一切 $k\in\Z^n\setminus\{0\}$ 有 $k\cdot\omega\ne0$（各分量在 $\Q$ 上线性无关）。此时每条轨道都在 $T^n$ 上稠密，并且流是唯一遍历的：任何连续函数沿任何一条轨道的时间平均都等于它在环面上的平均。这是无理旋转的高维版本。
- 存在 $k\ne0$ 使 $k\cdot\omega=0$ 时称为**共振**。轨道的闭包是一个维数更低的子环面；$n=2$ 时共振就是 $\omega_1/\omega_2$ 为有理数，轨道全是闭的。

可积系统因此离遍历最远：$n\ge2$ 时作用变量是能量面上非常数的不变函数。

**非退化条件** 称 $H_0(I)$ 是（Kolmogorov）**非退化**的，如果

$$\det\left(\frac{\partial\omega}{\partial I}\right)=\det\left(\frac{\partial^2H_0}{\partial I_i\partial I_j}\right)\ne0.$$

这时频率映射 $I\mapsto\omega(I)$ 是局部微分同胚，频率随环面而变：共振的环面和非共振的环面都稠密，非共振的占满测度。谐振子 $H_0=\sum_i\omega_iI_i$ 是退化的典型，所有环面频率相同。

## 扰动与小分母

考虑近可积系统

$$H_\varepsilon(I,\theta)=H_0(I)+\varepsilon H_1(I,\theta).$$

自然的想法是找一个接近恒等的辛坐标变换，把 $H_1$ 对 $\theta$ 的依赖在 $\varepsilon$ 的一阶消掉。取辅助函数 $\chi$，用它的哈密顿流的时间 $\varepsilon$ 映射 $\Phi^\varepsilon_\chi$ 作变换（哈密顿流自动保辛）。对任意函数 $F$ 有 $F\circ\Phi^\varepsilon_\chi=F+\varepsilon\{F,\chi\}+O(\varepsilon^2)$，所以

$$H_\varepsilon\circ\Phi^\varepsilon_\chi=H_0+\varepsilon\big(\{H_0,\chi\}+H_1\big)+O(\varepsilon^2),\qquad\{H_0,\chi\}=-\omega(I)\cdot\frac{\partial\chi}{\partial\theta}.$$

要让一阶项不含 $\theta$，需要解**同调方程**

$$\omega(I)\cdot\frac{\partial\chi}{\partial\theta}=H_1-\overline{H_1},$$

$\overline{H_1}(I)$ 是 $H_1$ 对 $\theta$ 的平均。把 $H_1=\sum_kh_k(I)e^{\mathrm ik\cdot\theta}$ 展成 Fourier 级数，形式解为

$$\chi=\sum_{k\ne0}\frac{h_k(I)}{\mathrm i\,k\cdot\omega(I)}\,e^{\mathrm ik\cdot\theta}.$$

分母 $k\cdot\omega(I)$ 在共振环面上等于零，在别处也可以任意小，这就是**小分母问题**。$H_0$ 非退化时共振环面稠密，$\chi$ 在任何开集上都没有定义。Poincaré 由此证明：一般的扰动之下，除 $H$ 以外不再有解析的首次积分。

## Diophantine 条件

出路是放弃“在一个开集上同时处理所有环面”，改为逐个处理频率好的环面。频率向量 $\omega$ 称为满足 $(\gamma,\tau)$-**Diophantine 条件**，如果

$$|k\cdot\omega|\ge\frac{\gamma}{|k|^\tau}\qquad\text{对一切 }k\in\Z^n\setminus\{0\},\qquad|k|=|k_1|+\dots+|k_n|,$$

其中 $\gamma>0$，$\tau>n-1$。它要求 $\omega$ 不仅非共振，而且离每个共振都保持一段随 $|k|$ 多项式衰减的距离。

- 当 $\tau>n-1$ 时，几乎所有的 $\omega\in\R^n$ 都对某个 $\gamma>0$ 满足条件；在有界区域内，不满足 $(\gamma,\tau)$ 条件的 $\omega$ 的测度是 $O(\gamma)$。
- 不满足条件的 $\omega$ 仍然稠密（所有共振频率都在其中）。满足条件的集合是“测度大而处处有洞”的 Cantor 型集合。
- 若 $H_1$ 解析，Fourier 系数指数衰减，$|h_k|\le Ce^{-\rho|k|}$，分母只是多项式地小，上面的级数收敛。

$n=2$、$\omega=(1,\alpha)$ 时条件变成 $|q\alpha-p|\ge\gamma q^{-\tau}$：$\alpha$ 不能被有理数逼近得太好。黄金分割数是最难逼近的无理数。

## KAM 定理

**定理（Kolmogorov–Arnold–Moser）** 设 $H_\varepsilon=H_0(I)+\varepsilon H_1(I,\theta)$ 在 $D\times T^n$ 上实解析，$H_0$ 非退化。固定 $\tau>n-1$ 和 $\gamma>0$。则存在 $\varepsilon_0>0$（依赖于 $\gamma,\tau$ 和 $H_0,H_1$），使得当 $|\varepsilon|<\varepsilon_0$ 时：对每个频率 $\omega^*=\omega(I^*)$ 满足 $(\gamma,\tau)$-Diophantine 条件的未扰环面 $\{I=I^*\}$（$I^*$ 与 $D$ 的边界保持一定距离），$H_\varepsilon$ 都有一个与它接近的不变环面，其上的流共轭于频率为 $\omega^*$ 的线性流 $\theta\mapsto\theta+\omega^*t$。

并且，当 $\varepsilon\to0$ 时这些不变环面的并集趋于占满相空间：它的余集的测度是 $O(\sqrt\varepsilon)$。

读这个定理要注意几点。

- 环面是否保留取决于它的**频率的算术性质**，不取决于它在相空间里的位置。保留下来的环面频率不变，位置和形状略有变化。
- 保留下来的环面组成一个 Cantor 型的族：测度为正，但没有内点，中间处处夹着被摧毁的共振带。
- 条件不能随意去掉：$H_0$ 要非退化（或满足别的非退化条件），扰动要足够光滑且足够小。Kolmogorov 给出了定理和证明纲要，Arnold 对解析情形给出完整证明，Moser 对有限次可微的保面积扭转映射证明了相应的结论。
- 证明思路：固定一个 Diophantine 频率 $\omega^*$，只追踪这一个环面。每一步解一次（截断的）同调方程，把扰动的大小从 $\varepsilon_j$ 降到 $\varepsilon_j^2$ 的量级，同时付出小分母带来的损失。这是 Newton 迭代式的超指数收敛，足以压过每一步累积的损失。

## KAM 之后：规则与混沌并存

- **不遍历。** $\varepsilon$ 小时不变环面的并集有正测度，所以能量面上的流不遍历。近可积系统既不可积，也不遍历。
- **两个自由度：永久稳定。** 能量面是三维的，KAM 环面是二维的，把能量面隔成互不相通的夹层。两个环面之间的轨道永远出不去，作用变量永远只有小的变化（这里需要等能非退化条件）。
- **三个及以上自由度：Arnold 扩散。** $n$ 维环面在 $2n-1$ 维能量面中的余维数是 $n-1\ge2$，隔不开空间，就像三维空间里的线隔不开空间。环面之间的轨道原则上可以沿着共振带构成的网漂到很远，Arnold 构造了这样的例子。但漂移极慢：Nekhoroshev 定理说，对解析且满足陡性条件（例如凸）的 $H_0$，在指数长的时间 $|t|\le T_0\exp(c\,\varepsilon^{-a})$ 内，$|I(t)-I(0)|\le C\varepsilon^b$。
- **共振带里发生了什么。** 被摧毁的共振环面留下有限条周期轨道，椭圆型的与双曲型的交替出现（Poincaré–Birkhoff）；椭圆型周期轨道周围是新的“岛”，双曲型周期轨道的稳定与不稳定流形一般横截相交，产生马蹄和薄薄的混沌层。标准映射 $(\theta,p)\mapsto(\theta+p',p')$，$p'=p+K\sin\theta$ 是观察这一切的模型：$K=0$ 时可积，$K$ 小时大部分不变圆周保留，数值计算表明最后一条绕圈的不变圆周（旋转数为黄金分割数）在 $K\approx0.97$ 处破裂。

至于太阳系：Arnold 在 1963 年宣布了“行星质量充分小时，拟周期运动占正测度”的定理，并对平面三体问题给出证明；任意多个行星的空间情形由 Herman 与 Féjoz 补全（2004）。但真实太阳系的参数不在定理的适用范围内。Laskar 等人的数值模拟显示，内行星的轨道在亿年的时间尺度上是混沌的。

# 例题

## 例 1：谐振子的作用-角变量

设 $H=\dfrac{p^2}{2m}+\dfrac{m\omega_0^2q^2}{2}$。求作用变量 $I$，写出到作用-角变量的变换并验证它保辛。

### 解

**第一步，用面积求 $I$。** 等能线 $H=E$ 是椭圆，半轴为 $q_{\max}=\sqrt{\frac{2E}{m\omega_0^2}}$、$p_{\max}=\sqrt{2mE}$，面积

$$A(E)=\pi\,q_{\max}\,p_{\max}=\frac{2\pi E}{\omega_0},\qquad I=\frac{A}{2\pi}=\frac{E}{\omega_0}.$$

所以 $H=\omega_0I$，$\dot\theta=\frac{\partial H}{\partial I}=\omega_0$；周期 $T=\frac{\dd A}{\dd E}=\frac{2\pi}{\omega_0}$，与能量无关。

**第二步，写出变换。** 椭圆上的点可以用角度参数化。令

$$q=\sqrt{\frac{2I}{m\omega_0}}\,\sin\theta,\qquad p=\sqrt{2m\omega_0I}\,\cos\theta.$$

代入验证：$\frac{p^2}{2m}+\frac{m\omega_0^2q^2}{2}=\omega_0I\cos^2\theta+\omega_0I\sin^2\theta=\omega_0I$。

**第三步，验证保辛。** 记 $a=\sqrt{\frac{2}{m\omega_0}}$，$b=\sqrt{2m\omega_0}$，$ab=2$，$q=a\sqrt I\sin\theta$，$p=b\sqrt I\cos\theta$。

$$\dd q=a\Big(\tfrac{\sin\theta}{2\sqrt I}\,\dd I+\sqrt I\cos\theta\,\dd\theta\Big),\qquad\dd p=b\Big(\tfrac{\cos\theta}{2\sqrt I}\,\dd I-\sqrt I\sin\theta\,\dd\theta\Big).$$

$$\dd q\wedge\dd p=ab\Big(-\tfrac12\sin^2\theta\,\dd I\wedge\dd\theta+\tfrac12\cos^2\theta\,\dd\theta\wedge\dd I\Big)=\frac{ab}{2}\,\dd\theta\wedge\dd I=\dd\theta\wedge\dd I.$$

变换保辛，$(\theta,I)$ 是作用-角变量。注意这里 $\frac{\partial^2H}{\partial I^2}=0$：谐振子是退化的，所有轨道频率相同。

## 例 2：单个共振的摆模型

设两个自由度的系统 $H_\varepsilon=\frac12(I_1^2+I_2^2)+\varepsilon\cos(\theta_1-\theta_2)$，$\varepsilon>0$ 很小。(1) 一阶消去扰动的 $\chi$ 在哪里失效？(2) 证明系统仍然可积，并化为摆。(3) 哪些未扰环面被破坏？

### 解

**(1)** $H_0=\frac12(I_1^2+I_2^2)$，$\omega(I)=(I_1,I_2)$，Hesse 矩阵是单位阵，非退化。扰动只含 $k=\pm(1,-1)$ 的 Fourier 分量，$k\cdot\omega=I_1-I_2$。同调方程 $\omega\cdot\partial_\theta\chi=\cos(\theta_1-\theta_2)$ 的解是

$$\chi=\frac{\sin(\theta_1-\theta_2)}{I_1-I_2},$$

在共振面 $I_1=I_2$（两个频率相等）上没有定义，靠近它时分母很小。

**(2)** 运动方程：$\dot\theta_1=I_1$，$\dot\theta_2=I_2$，$\dot I_1=\varepsilon\sin(\theta_1-\theta_2)$，$\dot I_2=-\varepsilon\sin(\theta_1-\theta_2)$。所以 $P=I_1+I_2$ 守恒，它与 $H_\varepsilon$ 对合且独立，系统可积。令

$$\phi=\theta_1-\theta_2,\qquad J=\tfrac12(I_1-I_2),$$

则 $\dot\phi=2J$，$\dot J=\varepsilon\sin\phi$。这是哈密顿函数

$$h(\phi,J)=J^2+\varepsilon\cos\phi$$

的运动方程（$\dot\phi=\partial h/\partial J$，$\dot J=-\partial h/\partial\phi$），且 $H_\varepsilon=\frac{P^2}{4}+h$。$h$ 描述一个摆：$\ddot\phi=2\varepsilon\sin\phi$。

**(3)** $h$ 的平衡点在 $J=0$、$\sin\phi=0$。$\phi=0$ 处势能 $\varepsilon\cos\phi$ 取最大值，是鞍点，$h=\varepsilon$；$\phi=\pi$ 处是中心，$h=-\varepsilon$。过鞍点的等值线（分界线）为

$$J^2=\varepsilon(1-\cos\phi),\qquad|J|_{\max}=\sqrt{2\varepsilon}\ \ (\phi=\pi).$$

```plot
y = sqrt(0.25(1-cos(x)))
y = -sqrt(0.25(1-cos(x)))
y = sqrt(0.6-0.25cos(x))
y = sqrt(-0.25cos(x))
x: 0, 6.283
y: -1, 1
```

上图取 $\varepsilon=0.25$，横轴是 $\phi$，纵轴是 $J$，画出了分界线、分界线外的一条等值线（$h=0.6$）和分界线内的一条等值线的上半支（$h=0$）。

- $h>\varepsilon$：$\phi$ 单调地转过所有角度，等值线是 $\phi$ 圆周上的图像。它们是未扰环面 $J=\text{常数}$ 的变形，这些环面保留了下来。
- $-\varepsilon<h<\varepsilon$：$\phi$ 在 $\pi$ 附近来回摆动，等值线是绕中心的闭曲线。这是另一种拓扑类型的环面（共振岛），原来那些 $|J|<\sqrt{2\varepsilon}$ 的环面，即 $|I_1-I_2|<2\sqrt{2\varepsilon}$ 的环面，不复存在。

被破坏的带的宽度正比于 $\sqrt\varepsilon$ 而不是 $\varepsilon$，这就是 KAM 定理中测度估计 $O(\sqrt\varepsilon)$ 的来源。这个例子只有一个共振，所以仍然可积；一般的扰动含有所有的 $k$，每个共振都撑开一个岛，岛与岛相互作用时分界线破裂，出现混沌。

## 例 3：不解方程求周期与能量的关系

对 $H=\frac{p^2}{2}+\frac{q^4}{4}$，求周期 $T$ 如何依赖能量 $E$，并判断它在作用变量下是否非退化。

### 解

**第一步，面积的标度律。** 区域 $\{\frac{p^2}{2}+\frac{q^4}{4}\le E\}$ 在代换 $q=E^{1/4}u$、$p=E^{1/2}v$ 下变成 $\{\frac{v^2}{2}+\frac{u^4}{4}\le1\}$，所以

$$A(E)=E^{1/4}\cdot E^{1/2}\cdot A(1)=A(1)\,E^{3/4}.$$

**第二步，周期。** $T=\frac{\dd A}{\dd E}=\frac34A(1)\,E^{-1/4}$。能量越大，振动越快，$T\propto E^{-1/4}$。

**第三步，非退化性。** $I=\frac{A(1)}{2\pi}E^{3/4}$，反解得 $H(I)=c\,I^{4/3}$，$c>0$ 为常数。于是 $\omega(I)=\frac43c\,I^{1/3}$，$\frac{\dd\omega}{\dd I}=\frac49c\,I^{-2/3}\ne0$。频率随振幅变化，系统非退化，与谐振子不同。

# 易错点

- **把 KAM 定理说成“小扰动下所有环面都保留”。** 共振环面和频率接近共振的环面被摧毁；保留的是 Diophantine 频率的环面，它们占大部分测度，但余集是稠密的。
- **以为守恒量够 $2n-1$ 个才可积。** Liouville 可积只要 $n$ 个，但必须两两对合。三维中心力问题里角动量的三个分量都守恒，却不两两对合，要换成 $|L|^2$ 和 $L_z$。
- **把“非共振”当成 Diophantine。** 非共振只要求 $k\cdot\omega\ne0$，Diophantine 条件还要求它不能太小。存在非共振但能被有理数逼近得极好的频率（Liouville 数），对应的环面不在 KAM 定理的保证之内。
- **忽略非退化条件。** 谐振子 $H_0=\sum\omega_iI_i$ 的 Hesse 矩阵为零，Kolmogorov 条件不成立，不能直接套用定理。
- **把两个自由度的稳定性推广到高维。** KAM 环面只在 $n=2$ 时能隔开能量面。$n\ge3$ 时环面之间的轨道可以缓慢漂移，KAM 定理对这些轨道什么也没说。

# 题库

## [fill] 难度1
相空间为 $8$ 维的哈密顿系统要成为 Liouville 可积系统，需要 ____ 个两两对合且独立的首次积分。

= 4

### 解析
相空间 $2n=8$ 维，自由度 $n=4$。Liouville 可积要求 $n$ 个两两对合的独立首次积分，即 $4$ 个；它们的公共等值面是 $4$ 维环面。答 $7$ 是按“$2n-1$ 个积分把轨道完全确定”来数，那不是 Liouville 可积的要求；而且两两对合的独立函数最多只有 $n$ 个。

## [choice] 难度2
谐振子 $H=\frac12(p^2+\omega_0^2q^2)$ 在能量为 $E$ 的轨道上，作用变量 $I=\frac{1}{2\pi}\oint p\,\dd q$ 等于

- (x) $\dfrac{E}{\omega_0}$
- ( ) $\dfrac{2\pi E}{\omega_0}$
- ( ) $E\,\omega_0$
- ( ) $\dfrac{E}{2\omega_0}$

### 解析
等能线是椭圆 $p^2+\omega_0^2q^2=2E$，半轴为 $\sqrt{2E}$ 和 $\frac{\sqrt{2E}}{\omega_0}$，面积 $\frac{2\pi E}{\omega_0}$，除以 $2\pi$ 得 $I=\frac{E}{\omega_0}$。$\frac{2\pi E}{\omega_0}$ 是面积本身，漏了 $\frac{1}{2\pi}$；$\frac{E}{2\omega_0}$ 是把椭圆面积公式里的两个 $\sqrt2$ 丢了。

## [tf] 难度2
KAM 定理断言：非退化的可积系统受到充分小的光滑扰动后，原来的每一个不变环面都保留下来，只是略有变形。

= 错

### 解析
保留的只是频率满足 Diophantine 条件的那些环面。共振环面（频率之间有整数关系）一般被摧毁，它们在相空间中稠密。定理的结论是保留下来的环面占据了大部分测度（余集测度为 $O(\sqrt\varepsilon)$），不是全部。

## [tf] 难度2
二维环面上的线性流 $\theta\mapsto\theta+t\,(1,\sqrt2)$ 的每一条轨道都在环面上稠密。

= 对

### 解析
频率比 $\sqrt2$ 是无理数，频率向量非共振：$k_1+k_2\sqrt2=0$ 只有零解。取截面 $\theta_1=0$，轨道每隔时间 $2\pi$ 回到截面一次，$\theta_2$ 增加 $2\pi\sqrt2$，回归映射是圆周上的无理旋转，轨道稠密；沿流推开就得到整条轨道在环面上稠密。

## [choice] 难度3
下列三维频率向量中，**共振**的是

- (x) $(1,\ \sqrt2,\ 1+\sqrt2)$
- ( ) $(1,\ \sqrt2,\ \sqrt3)$
- ( ) $(1,\ \sqrt2,\ \pi)$
- ( ) $(\sqrt2,\ \sqrt3,\ \sqrt5)$

### 解析
共振指存在非零整数向量 $k$ 使 $k\cdot\omega=0$。对 $(1,\sqrt2,1+\sqrt2)$ 取 $k=(1,1,-1)$ 即可。其余三组的分量在 $\Q$ 上线性无关：$1,\sqrt2,\sqrt3$ 无关是经典事实（$\sqrt2,\sqrt3,\sqrt5$ 同理）；$\pi$ 是超越数，不可能是 $1$ 与 $\sqrt2$ 的有理组合。三个分量都是无理数并不妨碍共振，要看的是它们之间的整数关系。

## [multi] 难度3
下列 $H_0(I_1,I_2)$ 中，满足 Kolmogorov 非退化条件 $\det\left(\frac{\partial^2H_0}{\partial I_i\partial I_j}\right)\ne0$ 的有

- (x) $\frac12(I_1^2+I_2^2)$
- (x) $I_1I_2$
- ( ) $2I_1+3I_2$
- ( ) $I_1^2+I_2$

### 解析
逐个算 Hesse 矩阵。$\frac12(I_1^2+I_2^2)$：单位阵，行列式 $1$。$I_1I_2$：$\begin{pmatrix}0&1\\1&0\end{pmatrix}$，行列式 $-1$，非零即可，不要求正定。$2I_1+3I_2$：零矩阵，这是两个谐振子，所有环面频率相同。$I_1^2+I_2$：$\begin{pmatrix}2&0\\0&0\end{pmatrix}$，行列式 $0$，$\theta_2$ 的频率恒为 $1$，频率映射不是局部微分同胚。

## [choice] 难度3
某单自由度哈密顿系统中，等能线 $H=E$（$E>0$）是闭曲线，所围面积为 $A(E)=\pi E^2$。能量为 $E=3$ 的周期轨道的周期是

- (x) $6\pi$
- ( ) $9\pi$
- ( ) $3$
- ( ) $\dfrac{9}{2}$

### 解析
$I=\frac{A}{2\pi}$，$\omega=\frac{\dd E}{\dd I}$，所以 $T=\frac{2\pi}{\omega}=2\pi\frac{\dd I}{\dd E}=\frac{\dd A}{\dd E}=2\pi E$。$E=3$ 时 $T=6\pi$。$9\pi$ 是面积本身；$\frac92$ 是作用变量 $I=\frac{E^2}{2}$ 的值。

## [fill] 难度3
摆型哈密顿函数 $h(\phi,J)=\dfrac{J^2}{2}-\varepsilon\cos\phi$ 中取 $\varepsilon=0.01$。过鞍点的分界线上 $|J|$ 的最大值是 ____ 。

= 0.2

### 解析
势能 $-\varepsilon\cos\phi$ 在 $\phi=\pi$ 处最大，鞍点为 $(\pi,0)$，$h=\varepsilon$。分界线：$\frac{J^2}{2}=\varepsilon(1+\cos\phi)$，在 $\phi=0$ 处 $J^2=4\varepsilon$ 最大，$|J|_{\max}=2\sqrt\varepsilon=2\times0.1=0.2$。共振带的宽度正比于 $\sqrt\varepsilon$：扰动只有百分之一，带宽却是十分之一的量级。

## [choice] 难度4
设 $H_\varepsilon=\frac12(I_1^2+I_2^2)+\varepsilon\cos(2\theta_1-\theta_2)$。用同调方程在一阶消去扰动时，辅助函数 $\chi$ 在下列哪个集合上没有定义？

- (x) $I_2=2I_1$
- ( ) $I_1=2I_2$
- ( ) $I_1=I_2$
- ( ) $2I_1+I_2=0$

### 解析
扰动的 Fourier 分量是 $k=\pm(2,-1)$，频率 $\omega(I)=(I_1,I_2)$，小分母是 $k\cdot\omega=2I_1-I_2$。同调方程的解 $\chi=\frac{\sin(2\theta_1-\theta_2)}{2I_1-I_2}$ 在 $2I_1=I_2$ 上分母为零。这是 $2:1$ 共振：$\theta_2$ 的频率恰为 $\theta_1$ 的两倍时，$2\theta_1-\theta_2$ 不再转动，扰动的效果不会被平均掉。$I_1=2I_2$ 是把 $k$ 的两个分量配错了频率。

## [multi] 难度4
设近可积系统满足 KAM 定理的条件（含相应的非退化条件），扰动充分小。下列说法正确的有

- (x) 不变环面的并集有正测度，所以能量面上的流不是遍历的
- (x) 两个自由度时，能量面上夹在两个 KAM 环面之间的轨道永远留在它们之间
- ( ) 自由度不少于三个时，KAM 环面同样把能量面分成互不连通的区域
- ( ) 保留下来的不变环面是频率之比为有理数的那些

### 解析
正测度的不变环面族可以分成两个测度为正的不变部分，所以不遍历。两个自由度时能量面三维、环面二维，环面能把能量面隔开；$n\ge3$ 时环面在能量面中的余维数至少为 $2$，隔不开，轨道可以绕过环面漂移（Arnold 扩散）。保留的是频率满足 Diophantine 条件的环面，频率之比为有理数的恰恰是最先被摧毁的共振环面。

## [open] 难度3
设 $\omega_1\ne0$ 且 $\omega_2/\omega_1$ 是无理数。证明环面 $T^2=(\R/2\pi\Z)^2$ 上的流 $\varphi_t(\theta_1,\theta_2)=(\theta_1+\omega_1t,\ \theta_2+\omega_2t)$ 的每一条轨道都在 $T^2$ 上稠密。

### 解析
记 $\alpha=\omega_2/\omega_1$。不妨设 $\omega_1>0$（否则把时间反向）。

**第一步，化为圆周旋转。** 取截面 $S=\{\theta_1=0\}$，用 $\theta_2$ 作坐标，它是一个圆周。从 $(0,s)\in S$ 出发，经过时间 $\frac{2\pi}{\omega_1}$ 后 $\theta_1$ 恰好转一圈，回到 $S$ 上的点 $(0,\ s+2\pi\alpha)$。所以回归映射是 $S$ 上转角为 $2\pi\alpha$ 的旋转；$\alpha$ 是无理数，这是无理旋转，它的每条轨道在 $S$ 中稠密。

**第二步，任意轨道都经过截面。** 任取起点 $x$。$\theta_1$ 以速度 $\omega_1\ne0$ 匀速变化，轨道必在某个时刻到达 $S$，设交点为 $(0,s_0)$；此后它依次经过 $(0,s_0+2\pi m\alpha)$，$m=1,2,\dots$。

**第三步，逼近任意目标点。** 任取目标 $(a,b)$，$a\in[0,2\pi)$，和 $\varepsilon>0$。点 $(a,b)$ 在从 $(0,b-\alpha a)$ 出发的轨道上（流动时间 $\frac{a}{\omega_1}$，$\theta_2$ 增加 $\alpha a$）。由第一步，存在 $m$ 使 $s_0+2\pi m\alpha$ 与 $b-\alpha a$ 在圆周上的距离小于 $\varepsilon$。流是环面上的平移，保持距离，所以 $x$ 的轨道从 $(0,s_0+2\pi m\alpha)$ 再流动时间 $\frac{a}{\omega_1}$ 后，到达的点与 $(a,b)$ 的距离小于 $\varepsilon$。

$\varepsilon$ 和目标点任意，轨道稠密。

## [open] 难度4
设 $F_1,\dots,F_n$ 是 $2n$ 维辛流形 $(M,\sigma)$ 上两两对合的函数，$c$ 是 $F=(F_1,\dots,F_n)$ 的正则值，$M_c=F^{-1}(c)$。采用约定 $\iota_{X_f}\sigma=\dd f$，$\{f,g\}=\sigma(X_f,X_g)=X_g f$，$[X_f,X_g]=-X_{\{f,g\}}$。证明：(1) 每个 $X_{F_j}$ 都与 $M_c$ 相切；(2) $X_{F_1},\dots,X_{F_n}$ 在 $M_c$ 的每一点张成切空间；(3) $\sigma$ 在 $M_c$ 上的限制为零；(4) 这些向量场两两可交换。

### 解析
$c$ 是正则值，所以 $M_c$ 是 $n$ 维子流形，$T_xM_c=\bigcap_i\ker\dd F_i(x)$。

**(1)** 对任意 $i,j$，$\dd F_i(X_{F_j})=X_{F_j}F_i=\{F_i,F_j\}=0$。所以 $X_{F_j}(x)\in\bigcap_i\ker\dd F_i(x)=T_xM_c$。

**(2)** $\sigma$ 非退化，$X\mapsto\iota_X\sigma$ 是切空间到余切空间的同构，它把 $X_{F_j}$ 映为 $\dd F_j$。$\dd F_1,\dots,\dd F_n$ 在 $M_c$ 上线性无关，故 $X_{F_1},\dots,X_{F_n}$ 线性无关。它们是 $n$ 维空间 $T_xM_c$ 中的 $n$ 个线性无关向量，因而张成 $T_xM_c$。

**(3)** 由 (2)，只需在这组基上验证：$\sigma(X_{F_i},X_{F_j})=\{F_i,F_j\}=0$。所以 $\sigma|_{M_c}=0$，$M_c$ 是 Lagrange 子流形。

**(4)** $[X_{F_i},X_{F_j}]=-X_{\{F_i,F_j\}}=-X_0=0$。

这四条正是 Liouville–Arnold 定理证明的起点：$M_c$ 上有 $n$ 个处处线性无关、两两可交换的切向量场，它们的流给出 $\R^n$ 的局部自由作用，紧连通时 $M_c$ 只能是环面。由 (3) 还能看出为什么对合的独立积分至多 $n$ 个：$\sigma$ 限制为零的子空间维数不超过 $n$。

## [open] 难度5
设 $\tau>1$。证明：对 Lebesgue 几乎所有的 $\alpha\in[0,1]$，存在 $\gamma>0$，使得

$$|q\alpha-p|\ge\frac{\gamma}{q^\tau}\qquad\text{对一切整数 }p\text{ 和 }q\ge1\text{ 成立}.$$

并说明不满足这个条件的 $\alpha$ 在 $[0,1]$ 中稠密。

### 解析
对 $0<\gamma\le\frac12$，令

$$B_\gamma=\Big\{\alpha\in[0,1]:\ \text{存在整数 }p\text{ 和 }q\ge1\text{ 使 }|q\alpha-p|<\gamma q^{-\tau}\Big\}.$$

不满足题中条件的 $\alpha$ 恰好是 $B=\bigcap_{0<\gamma\le1/2}B_\gamma$ 中的点。要证 $B$ 的测度为零。

**第一步，估计 $B_\gamma$。** 固定 $q\ge1$。不等式 $|q\alpha-p|<\gamma q^{-\tau}$ 即 $\left|\alpha-\frac pq\right|<\gamma q^{-\tau-1}$，这是以 $\frac pq$ 为中心、长为 $2\gamma q^{-\tau-1}$ 的区间。因 $\alpha\in[0,1]$ 且 $\gamma q^{-\tau}\le\frac12$，$p$ 只能取 $0,1,\dots,q$，至多 $q+1\le2q$ 个值。所以

$$m(B_\gamma)\le\sum_{q=1}^\infty2q\cdot2\gamma q^{-\tau-1}=4\gamma\sum_{q=1}^\infty q^{-\tau}=4\gamma\,\zeta(\tau).$$

$\tau>1$ 保证级数收敛。

**第二步，取交。** $B\subset B_\gamma$ 对每个 $\gamma$ 成立，故 $m(B)\le4\gamma\,\zeta(\tau)$。令 $\gamma\to0$ 得 $m(B)=0$。

**稠密性。** 每个有理数 $\alpha=\frac pq$ 满足 $|q\alpha-p|=0$，不满足条件。有理数在 $[0,1]$ 中稠密。

这就是 $n=2$、频率 $\omega=(1,\alpha)$ 时 Diophantine 条件的测度估计：坏频率的测度是 $O(\gamma)$，但坏频率处处稠密。指数 $\tau>1=n-1$ 正是使级数收敛的门槛。
