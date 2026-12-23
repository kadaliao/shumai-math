---
id: g-dm-tangent
summary: 把切向量定义为导子，建立切映射、向量场的流与 Lie 括号，并用 Frobenius 定理判定分布何时可积。
---

# 直觉

球面上一只蚂蚁的“速度”是一个贴着球面的箭头。如果球面躺在 $\R^3$ 里，这个箭头可以画成 $\R^3$ 中的向量；可是抽象流形没有外围空间，箭头该画在哪里？关键的观察是：一个速度向量 $v$ 真正能做的事，是告诉你每个函数沿着它的变化率 $v(f)$。于是我们干脆把切向量**定义**成“对函数求方向导数”这个操作本身——一个满足 Leibniz 法则的线性泛函（导子）。这个定义不依赖坐标，也不需要外围空间。

每一点放一个切向量并让它光滑变化，就得到向量场。向量场有两副面孔：它是一阶微分算子 $f\mapsto Xf$，也是一个常微分方程组——顺着箭头走就得到**流**。有了两个向量场 $X,Y$，可以做一个实验：先沿 $X$ 走 $\varepsilon$，再沿 $Y$ 走 $\varepsilon$，然后沿 $X$ 退 $\varepsilon$、沿 $Y$ 退 $\varepsilon$。在平面上沿坐标方向这样走会回到原点；一般情形回不来，缺口在 $\varepsilon^2$ 阶上正是 **Lie 括号** $[X,Y]$。

这个“缺口”决定了一个古老的问题：给定每点处的一个 $k$ 维方向平面，能否找到曲面处处与之相切？一维时永远可以（解 ODE），高维时障碍恰好是 Lie 括号跑出了平面——这就是 Frobenius 定理。

# 讲解

## 切向量：导子的观点

设 $p\in M$。$p$ 处的**切向量**（导子）是线性映射 $v:C^\infty(M)\to\R$，满足

$$v(fg)=f(p)\,v(g)+g(p)\,v(f).$$

全体这样的 $v$ 构成实向量空间 $T_pM$，称为**切空间**。两个基本性质：$v$ 作用在常值函数上为 $0$；$v(f)$ 只依赖于 $f$ 在 $p$ 的任意小邻域内的值（局部性，见题库）。

取 $p$ 处的图卡 $(U,\varphi=(x^1,\dots,x^n))$，定义

$$\frac{\partial}{\partial x^i}\Big|_p f=\frac{\partial(f\circ\varphi^{-1})}{\partial x^i}\big(\varphi(p)\big).$$

**定理** $\left\{\partial/\partial x^i|_p\right\}_{i=1}^n$ 是 $T_pM$ 的一组基，特别地 $\dim T_pM=\dim M$，且任一 $v\in T_pM$ 可写成 $v=v(x^i)\,\partial/\partial x^i|_p$（重复指标求和）。

证明的要点是带余项的 Taylor 公式：$f(x)=f(a)+\sum_i(x^i-a^i)g_i(x)$，其中 $g_i$ 光滑且 $g_i(a)=\partial_if(a)$；对两边作用 $v$，用 Leibniz 法则即得 $v(f)=\sum_iv(x^i)\partial_if(a)$。

**等价描述：曲线的速度。** 光滑曲线 $\gamma:(-\varepsilon,\varepsilon)\to M$，$\gamma(0)=p$ 的速度 $\gamma'(0)\in T_pM$ 定义为 $\gamma'(0)f=\frac{\dd}{\dd t}\big|_{t=0}f(\gamma(t))$。每个切向量都是某条曲线的速度。

**坐标变换。** 若 $(y^j)$ 是另一组坐标，由链式法则

$$\frac{\partial}{\partial x^i}\Big|_p=\frac{\partial y^j}{\partial x^i}(p)\,\frac{\partial}{\partial y^j}\Big|_p,\qquad\text{分量：}\ \tilde v^j=\frac{\partial y^j}{\partial x^i}v^i.$$

## 切映射

光滑映射 $F:M\to N$ 在 $p$ 处的**切映射**（微分）$\dd F_p:T_pM\to T_{F(p)}N$ 定义为

$$\dd F_p(v)(f)=v(f\circ F),\qquad f\in C^\infty(N).$$

它是线性的，在坐标基下的矩阵就是 Jacobi 矩阵 $\left(\partial\hat F^j/\partial x^i\right)$；等价地，$\dd F_p(\gamma'(0))=(F\circ\gamma)'(0)$。**链式法则**：$\dd(G\circ F)_p=\dd G_{F(p)}\circ\dd F_p$。微分同胚的切映射是线性同构；反过来，若 $\dd F_p$ 是同构，则 $F$ 在 $p$ 附近是局部微分同胚（反函数定理）。上一节的“秩”就是 $\dd F_p$ 的秩。

## 向量场与流

**向量场** $X$ 给每点 $p$ 指定 $X_p\in T_pM$，并要求在任一图卡内 $X=X^i\,\partial/\partial x^i$ 的分量函数 $X^i$ 光滑。等价地，$X$ 是代数 $C^\infty(M)$ 上的导子：$X(fg)=fXg+gXf$。全体向量场记作 $\mathfrak X(M)$，它是 $C^\infty(M)$ 上的模。

曲线 $\gamma$ 称为 $X$ 的**积分曲线**，如果 $\gamma'(t)=X_{\gamma(t)}$。在坐标下这是自治常微分方程组 $\dot x^i=X^i(x)$。由存在唯一性定理及解对初值的光滑依赖性：

**定理（流的基本定理）** 对每个 $p$ 存在唯一的极大积分曲线 $\theta^{(p)}:(a_p,b_p)\to M$ 过 $p$。映射 $\theta_t(p)=\theta^{(p)}(t)$ 定义在 $\R\times M$ 的一个开子集上，光滑，并满足群律 $\theta_{t+s}=\theta_t\circ\theta_s$（在有定义处）。

若所有积分曲线都对一切 $t\in\R$ 有定义，称 $X$ **完备**，此时 $\{\theta_t\}$ 是 $M$ 的单参数微分同胚群。**紧流形上的向量场总是完备的**（逃逸引理：非完备的积分曲线必须在有限时间内离开每个紧集）。非紧时可能爆破，如 $\R$ 上的 $x^2\,\dd/\dd x$。

## Lie 括号

对 $X,Y\in\mathfrak X(M)$ 定义

$$[X,Y]f=X(Yf)-Y(Xf).$$

单独的 $XY$ 是二阶算子，不是向量场；但二阶项在对易子中抵消，$[X,Y]$ 仍是导子，即向量场。坐标公式：

$$[X,Y]=\left(X^j\frac{\partial Y^i}{\partial x^j}-Y^j\frac{\partial X^i}{\partial x^j}\right)\frac{\partial}{\partial x^i}.$$

性质：

- 对 $\R$ 双线性、反对称：$[X,Y]=-[Y,X]$；
- **Jacobi 恒等式**：$[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$；
- 对函数**不是**线性的：$[fX,gY]=fg[X,Y]+f(Xg)Y-g(Yf)X$；
- 自然性：若 $F$ 是微分同胚，则 $F_*[X,Y]=[F_*X,F_*Y]$；
- 坐标向量场两两交换：$[\partial_i,\partial_j]=0$。

所以 $(\mathfrak X(M),[\cdot,\cdot])$ 是一个（无穷维）Lie 代数。

**几何意义。** 设 $\theta_t$ 是 $X$ 的流，则

$$[X,Y]_p=\frac{\dd}{\dd t}\Big|_{t=0}\dd(\theta_{-t})_{\theta_t(p)}\big(Y_{\theta_t(p)}\big)=:(\mathcal L_XY)_p,$$

即 $[X,Y]$ 是 $Y$ 沿 $X$ 的流的变化率（Lie 导数）。由此可得：**$X$ 与 $Y$ 的流可交换（$\theta_t\circ\psi_s=\psi_s\circ\theta_t$）当且仅当 $[X,Y]=0$**（$X,Y$ 完备时对一切 $t,s$ 成立；一般情形是在每点附近对充分小的 $t,s$ 成立）。进一步，若 $X_1,\dots,X_k$ 逐点线性无关且两两交换，则局部存在坐标使 $X_i=\partial/\partial x^i$。

## 分布与 Frobenius 定理

$M$ 上的秩 $k$ **分布** $D$ 是在每点光滑地选定一个 $k$ 维子空间 $D_p\subset T_pM$（局部由 $k$ 个逐点线性无关的光滑向量场张成）。

- $D$ **对合**：$D$ 的任意两个截面 $X,Y$ 满足 $[X,Y]_p\in D_p$；只需对一组局部张成 $D$ 的向量场验证。
- $D$ **可积**：每点都位于某个**积分流形**上，即浸入子流形 $N$ 满足 $T_qN=D_q$。

**定理（Frobenius）** 分布 $D$ 可积当且仅当它对合。此时每点附近存在“平坦图卡” $(x^1,\dots,x^n)$ 使 $D=\operatorname{span}\{\partial_1,\dots,\partial_k\}$，积分流形局部就是切片 $\{x^{k+1},\dots,x^n=\text{常数}\}$。

**证明梗概** 可积 $\Rightarrow$ 对合：与子流形相切的向量场的括号仍与之相切。对合 $\Rightarrow$ 可积：在 $p$ 附近取坐标使投影 $\pi:\R^n\to\R^k$ 限制在 $D_p$ 上是同构，于是可取 $D$ 的一组基 $X_i$ 满足 $\dd\pi(X_i)=\partial_i$。则 $\dd\pi([X_i,X_j])=[\partial_i,\partial_j]=0$；由对合性 $[X_i,X_j]\in D$，而 $\dd\pi|_D$ 单，故 $[X_i,X_j]=0$。$k$ 个两两交换的无关向量场可同时拉直为坐标向量场，即得平坦图卡。

秩 $1$ 的分布总是对合的（$[fX,gX]$ 仍平行于 $X$），对应于“ODE 总有解”。秩 $k$ 满足 $2\le k<n$ 时，对合性是真正的条件（$k=n$ 时分布就是整个 $TM$，自动对合）。

# 例题

## 例 1：计算 Lie 括号与流

在 $\R^2$ 上设 $X=x\,\partial_y-y\,\partial_x$，$Y=\partial_x$。求 $X$ 的流和 $[X,Y]$，并说明两者的流是否交换。

### 解

**流。** 积分曲线满足 $\dot x=-y$，$\dot y=x$，解为

$$\theta_t(x,y)=(x\cos t-y\sin t,\ x\sin t+y\cos t),$$

即绕原点逆时针旋转角 $t$，对一切 $t$ 有定义，$X$ 完备。$Y$ 的流是平移 $\psi_s(x,y)=(x+s,y)$。

**括号。** 用坐标公式 $[X,Y]^i=X(Y^i)-Y(X^i)$，其中 $X=(-y,x)$，$Y=(1,0)$：

$$[X,Y]^1=X(1)-\partial_x(-y)=0,\qquad[X,Y]^2=X(0)-\partial_x(x)=-1.$$

所以 $[X,Y]=-\partial_y\ne0$。

**流不交换。** 例如 $\theta_{\pi/2}\circ\psi_1(0,0)=\theta_{\pi/2}(1,0)=(0,1)$，而 $\psi_1\circ\theta_{\pi/2}(0,0)=\psi_1(0,0)=(1,0)$。旋转与平移不可交换，与 $[X,Y]\ne0$ 一致。

## 例 2：一个不可积的平面场

在 $\R^3$ 上令 $X_1=\partial_x+y\,\partial_z$，$X_2=\partial_y$，$D=\operatorname{span}\{X_1,X_2\}$。判断 $D$ 是否可积。再对 $D'=\operatorname{span}\{\partial_x+z\,\partial_z,\ \partial_y\}$ 做同样的判断，并在可积时求出积分曲面。

### 解

**对 $D$。** $[X_1,X_2]=[\partial_x+y\,\partial_z,\ \partial_y]=-[\partial_y,\ y\,\partial_z]=-\partial_z$。若 $-\partial_z=aX_1+bX_2$，比较 $\partial_x$ 的系数得 $a=0$，比较 $\partial_y$ 的系数得 $b=0$，矛盾。所以 $[X_1,X_2]\notin D$，$D$ 不对合。由 Frobenius 定理，$D$ 不可积：不存在任何曲面处处与 $D$ 相切。（这是标准的“接触结构”。）

**对 $D'$。** $[\partial_x+z\,\partial_z,\ \partial_y]=0\in D'$，对合，故可积。求积分曲面：沿 $\partial_y$ 方向 $y$ 任意变化；沿 $\partial_x+z\,\partial_z$ 的积分曲线满足 $\dot x=1$，$\dot z=z$，即 $z=Ce^{x}$。所以函数 $u=ze^{-x}$ 沿 $D'$ 的两个方向都不变，积分曲面是

$$\{(x,y,z):z\,e^{-x}=C\},\qquad C\in\R.$$

取 $(x,y,u)$ 为新坐标，$D'=\operatorname{span}\{\partial_x,\partial_y\}$，这就是定理中的平坦图卡。

## 例 3：有限时间爆破

求 $\R$ 上向量场 $X=x^2\,\dd/\dd x$ 过 $x(0)=x_0>0$ 的极大积分曲线，说明 $X$ 不完备。

### 解

解 $\dot x=x^2$：分离变量得 $-1/x=t-1/x_0$，即

$$x(t)=\frac{x_0}{1-x_0t},\qquad t\in\left(-\infty,\tfrac1{x_0}\right).$$

当 $t\to1/x_0$ 时 $x(t)\to+\infty$，解在有限时间内跑出了每个紧集，无法延拓，所以 $X$ 不完备。这与“紧流形上的向量场完备”并不矛盾：$\R$ 非紧。

# 易错点

- 认为 $[X,Y]_p$ 只由 $X_p$、$Y_p$ 决定。括号涉及分量的一阶导数：$x\,\partial_y$ 在原点为零，但 $[\partial_x,x\,\partial_y]=\partial_y$ 在原点非零。Lie 括号不是张量。
- 把 $[fX,Y]$ 写成 $f[X,Y]$。正确的是 $[fX,Y]=f[X,Y]-(Yf)X$，漏掉导数项是最常见的计算错误。
- 把复合 $XY$ 当成向量场。$XY$ 含二阶导数项，不满足 Leibniz 法则；只有对易子 $XY-YX$ 才是向量场。
- 默认向量场的流对所有时间有定义。非紧流形上积分曲线可以在有限时间内爆破，$\theta_t$ 一般只是局部流。
- 以为任何平面场都有积分曲面。秩 $\ge2$ 的分布必须对合才可积；$\operatorname{span}\{\partial_x+y\,\partial_z,\partial_y\}$ 就没有积分曲面。

# 题库

## [choice] 难度2
在 $\R^2$ 上设 $X=y\,\partial_x$，$Y=x\,\partial_y$。则 $[X,Y]$ 等于

- (x) $y\,\partial_y-x\,\partial_x$
- ( ) $x\,\partial_x-y\,\partial_y$
- ( ) $0$
- ( ) $x\,\partial_y-y\,\partial_x$

### 解析
用 $[X,Y]^i=X(Y^i)-Y(X^i)$，其中 $X=(y,0)$，$Y=(0,x)$。第一分量：$X(0)-Y(y)=-x\,\partial_y(y)=-x$；第二分量：$X(x)-Y(0)=y\,\partial_x(x)=y$。所以 $[X,Y]=-x\,\partial_x+y\,\partial_y$。把两项的顺序弄反会得到相差一个负号的 $x\,\partial_x-y\,\partial_y$。

## [tf] 难度2
紧光滑流形上的每个光滑向量场都是完备的。

= 对

### 解析
若某条极大积分曲线只定义到有限时间 $b$，由逃逸引理它在 $t\to b$ 时必须离开每一个紧集；但 $M$ 自身就是紧集，曲线无处可逃，矛盾。所以每条积分曲线都对一切 $t\in\R$ 有定义。

## [tf] 难度3
设 $X,Y,Y'$ 是光滑向量场，若在某点 $p$ 有 $Y_p=Y'_p$，则 $[X,Y]_p=[X,Y']_p$。

= 错

### 解析
$[X,Y]_p$ 依赖 $Y$ 在 $p$ 附近的一阶导数，而不只是 $Y_p$。反例：在 $\R^2$ 上取 $X=\partial_x$，$Y=x\,\partial_y$，$Y'=0$，$p$ 为原点。则 $Y_p=Y'_p=0$，但 $[X,Y]=\partial_y$ 在原点非零，而 $[X,Y']=0$。

## [fill] 难度3
$\R$ 上的向量场 $X=x^2\,\dfrac{\dd}{\dd x}$ 过初值 $x(0)=1$ 的极大积分曲线的定义区间是 $(-\infty,T)$，其中 $T=$ ____。

= 1

### 解析
解 $\dot x=x^2$，$x(0)=1$ 得 $x(t)=\dfrac1{1-t}$。当 $t\to1^-$ 时 $x\to+\infty$，无法再延拓；向负时间方向 $x(t)\to0^+$，对一切 $t<0$ 都有定义。所以 $T=1$。

## [choice] 难度3
下列 $\R^3$ 上的秩 $2$ 分布中，可积的是

- ( ) $\operatorname{span}\{\partial_x,\ \partial_y+x\,\partial_z\}$
- ( ) $\operatorname{span}\{\partial_x+y\,\partial_z,\ \partial_y\}$
- (x) $\operatorname{span}\{\partial_x+z\,\partial_z,\ \partial_y\}$
- ( ) $\operatorname{span}\{\partial_x-y\,\partial_z,\ \partial_y+x\,\partial_z\}$

### 解析
由 Frobenius 定理只需检查括号是否落回分布。逐个计算生成元的括号：$[\partial_x,\partial_y+x\,\partial_z]=\partial_z$；$[\partial_x+y\,\partial_z,\partial_y]=-\partial_z$；$[\partial_x+z\,\partial_z,\partial_y]=0$；$[\partial_x-y\,\partial_z,\partial_y+x\,\partial_z]=2\,\partial_z$。括号为 $\partial_z$ 的非零常数倍的那三个分布里，$\partial_z$ 都不是两个生成元的线性组合（比较 $\partial_x$、$\partial_y$ 的系数即知系数必须全为零），所以不对合、不可积。只有 $\operatorname{span}\{\partial_x+z\,\partial_z,\partial_y\}$ 对合，积分曲面是 $\{ze^{-x}=C\}$。

## [multi] 难度3
设 $X,Y,Z$ 是光滑流形 $M$ 上的光滑向量场，$f\in C^\infty(M)$。下列结论中正确的有

- (x) $[X,Y]=-[Y,X]$
- (x) $[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$
- ( ) $[fX,Y]=f[X,Y]$
- (x) 若 $F:M\to N$ 是微分同胚，则 $F_*[X,Y]=[F_*X,F_*Y]$

### 解析
反对称性和 Jacobi 恒等式直接由定义 $[X,Y]=XY-YX$ 得到（对任何结合代数里的对易子都成立）。自然性成立，因为 Lie 括号的定义只用到光滑结构。$[fX,Y]=f[X,Y]$ 不成立：对函数 $g$ 计算 $[fX,Y]g=fX(Yg)-Y(fXg)=f[X,Y]g-(Yf)(Xg)$，即 $[fX,Y]=f[X,Y]-(Yf)X$，多出一个导数项，说明括号不是 $C^\infty(M)$-线性的。

## [open] 难度3
设 $v\in T_pM$ 是 $p$ 处的导子。证明：(1) 若 $c$ 是常值函数，则 $v(c)=0$；(2) 若 $f,g\in C^\infty(M)$ 在 $p$ 的某个邻域 $U$ 上相等，则 $v(f)=v(g)$。

### 解析
(1) 对常值函数 $1$ 用 Leibniz 法则：$v(1)=v(1\cdot1)=1\cdot v(1)+1\cdot v(1)=2v(1)$，故 $v(1)=0$。由线性性 $v(c)=c\,v(1)=0$。

(2) 令 $h=f-g$，它在 $U$ 上恒为零，只需证 $v(h)=0$。$\operatorname{supp}h$ 是含于 $M\setminus U$ 的闭集，因此不含 $p$。取鼓包函数 $\psi\in C^\infty(M)$，使 $\psi$ 在闭集 $\operatorname{supp}h$ 上恒为 $1$，且 $\operatorname{supp}\psi\subset M\setminus\{p\}$（闭集含于开集 $M\setminus\{p\}$，这样的函数由单位分解给出）。于是 $\psi h=h$，且 $\psi(p)=0$，$h(p)=0$。由 Leibniz 法则

$$v(h)=v(\psi h)=\psi(p)\,v(h)+h(p)\,v(\psi)=0.$$

所以 $v(f)=v(g)$。这说明切向量是“局部”的对象，可以放心地用局部坐标计算。

## [open] 难度4
设 $X,Y$ 是光滑向量场。证明 $[X,Y]=XY-YX$ 满足 Leibniz 法则（因而是向量场），并举例说明 $XY$ 本身一般不满足。

### 解析
对 $f,g\in C^\infty(M)$，

$$XY(fg)=X(f\,Yg+g\,Yf)=Xf\cdot Yg+f\,XYg+Xg\cdot Yf+g\,XYf.$$

交换 $X,Y$ 得

$$YX(fg)=Yf\cdot Xg+f\,YXg+Yg\cdot Xf+g\,YXf.$$

两式相减，交叉项 $Xf\cdot Yg+Xg\cdot Yf$ 完全抵消，得

$$[X,Y](fg)=f\,[X,Y]g+g\,[X,Y]f.$$

又 $[X,Y]$ 显然是 $\R$-线性的，所以它是 $C^\infty(M)$ 的导子，即一个光滑向量场。

$XY$ 不是导子的例子：在 $\R$ 上取 $X=Y=\dd/\dd x$，则 $XY(f)=f''$。取 $f=g=x$，有 $XY(fg)=(x^2)''=2$，而 $f\,XYg+g\,XYf=0$，Leibniz 法则不成立——多出来的正是上式中的交叉项 $2f'g'$。
