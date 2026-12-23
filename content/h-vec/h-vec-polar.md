---
id: h-vec-polar
summary: 用模和辐角把复数写成三角形式，看清复数乘除就是“旋转加伸缩”，并用棣莫弗定理计算乘方。
---

# 直觉

复数的加法就是向量的加法，几何上是平移，很直观。乘法呢？按 $(a+b\mathrm{i})(c+d\mathrm{i})=(ac-bd)+(ad+bc)\mathrm{i}$ 算是算得出，可这个公式看不出任何几何意义。

先看最简单的情形：乘以 $\mathrm{i}$。$(a+b\mathrm{i})\cdot\mathrm{i}=-b+a\mathrm{i}$，点 $(a,b)$ 变成了点 $(-b,a)$。画一下就会发现，这恰好是把向量绕原点**逆时针旋转了 $90^\circ$**。再乘一次 $\mathrm{i}$，又转 $90^\circ$，一共转了 $180^\circ$，向量变成原来的相反向量——这正是 $\mathrm{i}^2=-1$。原来“虚数单位”不过是“转四分之一圈”。

```geo
点: O(0,0) z1(1.73,1) z2(1.06,1.06) p(0.78,2.9) xa(-1,0) xb(3,0) ya(0,-0.5) yb(0,3.3)
箭头: xa-xb ya-yb O-z1 O-z2 O-p
文字: (2.1,1.05) z1
文字: (1.5,1.3) z2
文字: (1.25,3.0) z1·z2
```

这提示我们：乘法的本质和“角度”有关。如果不用横纵坐标 $(a,b)$，而改用“离原点多远、朝哪个方向”来描述一个复数，乘法的规律就会变得一目了然——**长度相乘，角度相加**。上图中 $z_1$ 的模是 $2$、方向角 $30^\circ$，$z_2$ 的模是 $1.5$、方向角 $45^\circ$，它们的积的模是 $3$、方向角是 $75^\circ$。这种用模和角度表示复数的方式，就是复数的三角形式。

# 讲解

## 辐角

设非零复数 $z=a+b\mathrm{i}$ 对应向量 $\overrightarrow{OZ}$。以 $x$ 轴的非负半轴为始边、射线 $OZ$ 为终边的角 $\theta$，叫做 $z$ 的**辐角**。

- 一个非零复数的辐角有无穷多个，彼此相差 $2\pi$ 的整数倍。
- 其中落在 $[0,2\pi)$ 内的那一个叫**辐角主值**，记作 $\arg z$。
- 复数 $0$ 的辐角是任意的。

例如 $\arg1=0$，$\arg\mathrm{i}=\frac{\pi}{2}$，$\arg(-1)=\pi$，$\arg(-\mathrm{i})=\frac{3\pi}{2}$。

## 三角形式

设 $|z|=r$，辐角为 $\theta$。由任意角三角函数的定义，$a=r\cos\theta$，$b=r\sin\theta$，所以

$$z=r(\cos\theta+\mathrm{i}\sin\theta).$$

这叫复数的**三角形式**，原来的 $a+b\mathrm{i}$ 叫**代数形式**。三角形式有四个特征，缺一不可：

1. 模 $r\ge0$；
2. 括号里**余弦在前、正弦在后**；
3. 余弦和正弦是**同一个角**；
4. 中间用**加号**连接。

**代数形式化三角形式**：先求 $r=\sqrt{a^2+b^2}$，再由 $\cos\theta=\frac{a}{r}$、$\sin\theta=\frac{b}{r}$ 定 $\theta$。实际操作时，先看点 $(a,b)$ 在第几象限，再用 $\tan\theta=\frac{b}{a}$ 找出这个象限里的角。只看 $\tan\theta$ 不看象限会差出一个 $\pi$。

**不规范的形式要用诱导公式改造**，例如：

- $2\left(\cos\frac{\pi}{3}-\mathrm{i}\sin\frac{\pi}{3}\right)=2\left[\cos\left(-\frac{\pi}{3}\right)+\mathrm{i}\sin\left(-\frac{\pi}{3}\right)\right]$；
- $-2(\cos\theta+\mathrm{i}\sin\theta)=2[\cos(\theta+\pi)+\mathrm{i}\sin(\theta+\pi)]$；
- $\sin\theta+\mathrm{i}\cos\theta=\cos\left(\frac{\pi}{2}-\theta\right)+\mathrm{i}\sin\left(\frac{\pi}{2}-\theta\right)$。

## 乘法：模相乘，辐角相加

设 $z_1=r_1(\cos\theta_1+\mathrm{i}\sin\theta_1)$，$z_2=r_2(\cos\theta_2+\mathrm{i}\sin\theta_2)$，则

$$z_1z_2=r_1r_2\left[\cos(\theta_1+\theta_2)+\mathrm{i}\sin(\theta_1+\theta_2)\right].$$

证明只需展开并使用和角公式：

$$(\cos\theta_1+\mathrm{i}\sin\theta_1)(\cos\theta_2+\mathrm{i}\sin\theta_2)=(\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2)+\mathrm{i}(\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2).$$

实部正是 $\cos(\theta_1+\theta_2)$，虚部正是 $\sin(\theta_1+\theta_2)$。和角公式那两个看似复杂的式子，在这里合成了一句话。

**几何意义**：$z_1$ 乘以 $z_2$，就是把向量 $\overrightarrow{OZ_1}$ 绕原点**逆时针旋转** $\theta_2$（$\theta_2<0$ 时是顺时针旋转 $|\theta_2|$），再把长度**伸缩为原来的 $r_2$ 倍**。特别地：

- 乘以 $\mathrm{i}=\cos\frac{\pi}{2}+\mathrm{i}\sin\frac{\pi}{2}$：逆时针旋转 $90^\circ$；
- 乘以 $\cos\alpha+\mathrm{i}\sin\alpha$：逆时针旋转 $\alpha$，长度不变。

## 除法：模相除，辐角相减

当 $z_2\ne0$ 时，

$$\frac{z_1}{z_2}=\frac{r_1}{r_2}\left[\cos(\theta_1-\theta_2)+\mathrm{i}\sin(\theta_1-\theta_2)\right].$$

理由：右边的复数乘以 $z_2$，按乘法法则正好得到 $z_1$。几何上，除以 $z_2$ 是顺时针旋转 $\theta_2$，再把长度缩为原来的 $\frac{1}{r_2}$。

## 棣莫弗定理

把乘法法则反复用于 $n$ 个相同的复数，得到

$$[r(\cos\theta+\mathrm{i}\sin\theta)]^n=r^n(\cos n\theta+\mathrm{i}\sin n\theta)\quad(n\in\N^*).$$

即**乘方时模取 $n$ 次方，辐角乘 $n$**。它有三个典型用途：

- **算高次幂**：先化三角形式，再用定理，最后把角化到 $[0,2\pi)$ 内求值。
- **推导倍角公式**：把 $(\cos\theta+\mathrm{i}\sin\theta)^n$ 按多项式乘法直接展开，与 $\cos n\theta+\mathrm{i}\sin n\theta$ 比较实部和虚部。$n=2$ 时得到 $\cos2\theta=\cos^2\theta-\sin^2\theta$ 和 $\sin2\theta=2\sin\theta\cos\theta$。
- **开方**：解方程 $z^n=w$ 时，设 $z=\rho(\cos\varphi+\mathrm{i}\sin\varphi)$，由 $\rho^n$ 等于 $w$ 的模、$n\varphi$ 等于 $w$ 的辐角加 $2k\pi$，可求出 $n$ 个不同的根，它们均匀分布在以原点为圆心的一个圆上。

# 例题

## 例 1：代数形式化为三角形式

把下列复数化为三角形式（辐角取主值）：（1）$1+\sqrt3\mathrm{i}$；（2）$-1+\mathrm{i}$；（3）$-2\mathrm{i}$。

### 解

（1）$r=\sqrt{1+3}=2$。对应点 $(1,\sqrt3)$ 在第一象限，$\tan\theta=\sqrt3$，所以 $\theta=\frac{\pi}{3}$。

$$1+\sqrt3\mathrm{i}=2\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right).$$

（2）$r=\sqrt{1+1}=\sqrt2$。对应点 $(-1,1)$ 在**第二象限**，$\tan\theta=-1$，第二象限中正切为 $-1$ 的角是 $\frac{3\pi}{4}$。

$$-1+\mathrm{i}=\sqrt2\left(\cos\frac{3\pi}{4}+\mathrm{i}\sin\frac{3\pi}{4}\right).$$

如果不看象限，由 $\tan\theta=-1$ 可能误取 $\frac{7\pi}{4}$，那对应的是 $1-\mathrm{i}$。

（3）$r=2$。对应点 $(0,-2)$ 在虚轴的负半轴上，$\theta=\frac{3\pi}{2}$。

$$-2\mathrm{i}=2\left(\cos\frac{3\pi}{2}+\mathrm{i}\sin\frac{3\pi}{2}\right).$$

## 例 2：三角形式的乘除

计算，并把结果写成代数形式：

（1）$2\left(\cos\frac{\pi}{12}+\mathrm{i}\sin\frac{\pi}{12}\right)\cdot3\left(\cos\frac{\pi}{4}+\mathrm{i}\sin\frac{\pi}{4}\right)$；

（2）$4\left(\cos\frac{4\pi}{3}+\mathrm{i}\sin\frac{4\pi}{3}\right)\div\left[2\left(\cos\frac{5\pi}{6}+\mathrm{i}\sin\frac{5\pi}{6}\right)\right]$。

### 解

（1）模相乘，辐角相加：$2\times3=6$，$\frac{\pi}{12}+\frac{\pi}{4}=\frac{\pi}{3}$。

$$\text{原式}=6\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right)=6\left(\frac12+\frac{\sqrt3}{2}\mathrm{i}\right)=3+3\sqrt3\mathrm{i}.$$

（2）模相除，辐角相减：$4\div2=2$，$\frac{4\pi}{3}-\frac{5\pi}{6}=\frac{\pi}{2}$。

$$\text{原式}=2\left(\cos\frac{\pi}{2}+\mathrm{i}\sin\frac{\pi}{2}\right)=2\mathrm{i}.$$

如果先把每个复数化成代数形式再乘除，第（1）题要用到 $\frac{\pi}{12}$ 的三角函数值，麻烦得多。

## 例 3：用乘法实现旋转

在复平面内，$O$ 为原点，点 $A$ 对应的复数是 $\sqrt3+\mathrm{i}$。若 $\triangle OAB$ 是等边三角形，求点 $B$ 对应的复数。

### 解

等边三角形 $OAB$ 中，$|OB|=|OA|$，$\angle AOB=\frac{\pi}{3}$。所以向量 $\overrightarrow{OB}$ 可以由 $\overrightarrow{OA}$ 绕原点旋转 $\frac{\pi}{3}$ 得到，长度不变。旋转方向有逆时针、顺时针两种，因此有两个答案。

先把 $A$ 对应的复数化成三角形式：$\sqrt3+\mathrm{i}=2\left(\cos\frac{\pi}{6}+\mathrm{i}\sin\frac{\pi}{6}\right)$。

**逆时针旋转 $\frac{\pi}{3}$**：辐角加 $\frac{\pi}{3}$，

$$2\left[\cos\left(\frac{\pi}{6}+\frac{\pi}{3}\right)+\mathrm{i}\sin\left(\frac{\pi}{6}+\frac{\pi}{3}\right)\right]=2\left(\cos\frac{\pi}{2}+\mathrm{i}\sin\frac{\pi}{2}\right)=2\mathrm{i}.$$

**顺时针旋转 $\frac{\pi}{3}$**：辐角减 $\frac{\pi}{3}$，

$$2\left[\cos\left(-\frac{\pi}{6}\right)+\mathrm{i}\sin\left(-\frac{\pi}{6}\right)\right]=2\left(\frac{\sqrt3}{2}-\frac12\mathrm{i}\right)=\sqrt3-\mathrm{i}.$$

所以点 $B$ 对应的复数是 $2\mathrm{i}$ 或 $\sqrt3-\mathrm{i}$。检验第一个：$A(\sqrt3,1)$、$B(0,2)$，$|AB|=\sqrt{3+1}=2=|OA|=|OB|$，确实是等边三角形。

## 例 4：用棣莫弗定理算高次幂

计算：（1）$(1+\mathrm{i})^{10}$；（2）$(\sqrt3-\mathrm{i})^6$。

### 解

（1）$1+\mathrm{i}=\sqrt2\left(\cos\frac{\pi}{4}+\mathrm{i}\sin\frac{\pi}{4}\right)$，所以

$$(1+\mathrm{i})^{10}=(\sqrt2)^{10}\left(\cos\frac{10\pi}{4}+\mathrm{i}\sin\frac{10\pi}{4}\right)=32\left(\cos\frac{5\pi}{2}+\mathrm{i}\sin\frac{5\pi}{2}\right)=32\left(\cos\frac{\pi}{2}+\mathrm{i}\sin\frac{\pi}{2}\right)=32\mathrm{i}.$$

用代数方法验证：$(1+\mathrm{i})^2=2\mathrm{i}$，$(1+\mathrm{i})^{10}=(2\mathrm{i})^5=32\mathrm{i}^5=32\mathrm{i}$。

（2）$\sqrt3-\mathrm{i}$ 的模是 $2$，对应点 $(\sqrt3,-1)$ 在第四象限，可取辐角 $-\frac{\pi}{6}$：$\sqrt3-\mathrm{i}=2\left[\cos\left(-\frac{\pi}{6}\right)+\mathrm{i}\sin\left(-\frac{\pi}{6}\right)\right]$。所以

$$(\sqrt3-\mathrm{i})^6=2^6\left[\cos(-\pi)+\mathrm{i}\sin(-\pi)\right]=64\times(-1)=-64.$$

用定理时辐角不必取主值，取任何一个辐角都可以。

# 易错点

- 把不规范的式子当成三角形式：$2\left(\cos\frac{\pi}{3}-\mathrm{i}\sin\frac{\pi}{3}\right)$（中间是减号）、$-2\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right)$（系数为负）、$\sin\theta+\mathrm{i}\cos\theta$（正弦在前）都不是三角形式，它们的辐角也不是式子里写的那个角。
- 求辐角时只用 $\tan\theta=\frac{b}{a}$，不看点所在的象限。$-1+\mathrm{i}$ 与 $1-\mathrm{i}$ 的 $\frac{b}{a}$ 相同，辐角主值却分别是 $\frac{3\pi}{4}$ 和 $\frac{7\pi}{4}$。
- 乘法时把辐角也相乘，或者把模相加。正确的是“模相乘，辐角相加”。
- 用棣莫弗定理时只把辐角乘了 $n$，忘了模要取 $n$ 次方。
- 涉及旋转的问题只考虑逆时针一个方向，漏掉顺时针的解。

# 题库

## [choice] 难度1
复数 $2\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right)$ 的代数形式是

- (x) $1+\sqrt3\mathrm{i}$
- ( ) $\sqrt3+\mathrm{i}$
- ( ) $\frac12+\frac{\sqrt3}{2}\mathrm{i}$
- ( ) $2+2\sqrt3\mathrm{i}$

### 解析
$\cos\frac{\pi}{3}=\frac12$，$\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$，所以原式 $=2\left(\frac12+\frac{\sqrt3}{2}\mathrm{i}\right)=1+\sqrt3\mathrm{i}$。$\sqrt3+\mathrm{i}$ 是把正弦、余弦的值记反了；$\frac12+\frac{\sqrt3}{2}\mathrm{i}$ 是忘了乘模 $2$。

## [tf] 难度1
$2\left(\cos\frac{\pi}{3}-\mathrm{i}\sin\frac{\pi}{3}\right)$ 是复数的三角形式。

= 错

### 解析
三角形式要求括号里是“余弦加上 $\mathrm{i}$ 乘正弦”，中间必须是加号。这个式子的规范写法是 $2\left[\cos\left(-\frac{\pi}{3}\right)+\mathrm{i}\sin\left(-\frac{\pi}{3}\right)\right]$，它的一个辐角是 $-\frac{\pi}{3}$（主值为 $\frac{5\pi}{3}$），而不是 $\frac{\pi}{3}$。

## [choice] 难度2
复数 $-1+\sqrt3\mathrm{i}$ 的辐角主值是

- (x) $\frac{2\pi}{3}$
- ( ) $\frac{\pi}{3}$
- ( ) $\frac{5\pi}{6}$
- ( ) $\frac{5\pi}{3}$

### 解析
对应点 $(-1,\sqrt3)$ 在第二象限，模 $r=2$，$\cos\theta=-\frac12$，$\sin\theta=\frac{\sqrt3}{2}$，在 $[0,2\pi)$ 内 $\theta=\frac{2\pi}{3}$。只看 $\tan\theta=-\sqrt3$ 而不看象限，会误选 $\frac{5\pi}{3}$（那是 $1-\sqrt3\mathrm{i}$ 的辐角主值）；$\frac{\pi}{3}$ 是忽略了实部的负号。

## [fill] 难度2
已知 $z_1=2\left(\cos\frac{\pi}{12}+\mathrm{i}\sin\frac{\pi}{12}\right)$，$z_2=3\left(\cos\frac{\pi}{4}+\mathrm{i}\sin\frac{\pi}{4}\right)$，则 $z_1z_2$ 的实部是 ____

= 3

### 解析
模相乘、辐角相加：$z_1z_2=6\left[\cos\left(\frac{\pi}{12}+\frac{\pi}{4}\right)+\mathrm{i}\sin\left(\frac{\pi}{12}+\frac{\pi}{4}\right)\right]=6\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right)=3+3\sqrt3\mathrm{i}$，实部是 $3$。

## [choice] 难度2
在复平面内，把复数 $3+4\mathrm{i}$ 对应的向量绕原点按逆时针方向旋转 $90^\circ$，所得向量对应的复数是

- (x) $-4+3\mathrm{i}$
- ( ) $4-3\mathrm{i}$
- ( ) $-3+4\mathrm{i}$
- ( ) $4+3\mathrm{i}$

### 解析
逆时针旋转 $90^\circ$ 相当于乘以 $\cos\frac{\pi}{2}+\mathrm{i}\sin\frac{\pi}{2}=\mathrm{i}$：$(3+4\mathrm{i})\cdot\mathrm{i}=3\mathrm{i}+4\mathrm{i}^2=-4+3\mathrm{i}$。$4-3\mathrm{i}$ 是顺时针旋转 $90^\circ$（乘以 $-\mathrm{i}$）的结果；$-3+4\mathrm{i}$ 是关于虚轴对称；$4+3\mathrm{i}$ 是把实部、虚部交换。

## [choice] 难度3
$\left(\frac12+\frac{\sqrt3}{2}\mathrm{i}\right)^{2025}$ 的值是

- (x) $-1$
- ( ) $1$
- ( ) $\frac12+\frac{\sqrt3}{2}\mathrm{i}$
- ( ) $-\frac12+\frac{\sqrt3}{2}\mathrm{i}$

### 解析
$\frac12+\frac{\sqrt3}{2}\mathrm{i}=\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}$，模为 $1$。由棣莫弗定理，原式 $=\cos\frac{2025\pi}{3}+\mathrm{i}\sin\frac{2025\pi}{3}=\cos675\pi+\mathrm{i}\sin675\pi$。$675$ 是奇数，$675\pi$ 与 $\pi$ 终边相同，所以原式 $=\cos\pi+\mathrm{i}\sin\pi=-1$。也可以利用周期：这个复数的 $6$ 次方等于 $1$，$2025=6\times337+3$，所以原式等于它的 $3$ 次方 $\cos\pi+\mathrm{i}\sin\pi=-1$。

## [multi] 难度3
已知复数 $z=-2\left(\cos\frac{\pi}{6}+\mathrm{i}\sin\frac{\pi}{6}\right)$，下列结论正确的有

- (x) $|z|=2$
- ( ) $\arg z=\frac{\pi}{6}$
- (x) $z^2=2+2\sqrt3\mathrm{i}$
- (x) $z$ 在复平面内对应的点位于第三象限

### 解析
题中的式子系数为负，不是三角形式。先改写：$z=2\left[\cos\left(\frac{\pi}{6}+\pi\right)+\mathrm{i}\sin\left(\frac{\pi}{6}+\pi\right)\right]=2\left(\cos\frac{7\pi}{6}+\mathrm{i}\sin\frac{7\pi}{6}\right)=-\sqrt3-\mathrm{i}$。所以 $|z|=2$，正确；$\arg z=\frac{7\pi}{6}$ 而不是 $\frac{\pi}{6}$，所以“$\arg z=\frac{\pi}{6}$”错误；$z^2=4\left(\cos\frac{7\pi}{3}+\mathrm{i}\sin\frac{7\pi}{3}\right)=4\left(\cos\frac{\pi}{3}+\mathrm{i}\sin\frac{\pi}{3}\right)=2+2\sqrt3\mathrm{i}$，正确；对应点 $(-\sqrt3,-1)$ 在第三象限，正确。

## [choice] 难度4
在复平面内，正方形 $OABC$ 的顶点 $O$、$A$、$B$、$C$ 按逆时针方向排列，$O$ 为原点，点 $A$ 对应的复数是 $2+\mathrm{i}$，则点 $B$ 对应的复数是

- (x) $1+3\mathrm{i}$
- ( ) $3-\mathrm{i}$
- ( ) $-1+2\mathrm{i}$
- ( ) $1-2\mathrm{i}$

### 解析
顶点按逆时针排列，所以 $\overrightarrow{OC}$ 是把 $\overrightarrow{OA}$ 逆时针旋转 $90^\circ$ 得到的，点 $C$ 对应的复数是 $(2+\mathrm{i})\cdot\mathrm{i}=-1+2\mathrm{i}$。正方形中 $\overrightarrow{OB}=\overrightarrow{OA}+\overrightarrow{OC}$，所以点 $B$ 对应 $(2+\mathrm{i})+(-1+2\mathrm{i})=1+3\mathrm{i}$。$-1+2\mathrm{i}$ 是点 $C$；若顶点按顺时针排列，则 $C$ 对应 $1-2\mathrm{i}$，$B$ 对应 $3-\mathrm{i}$。

## [open] 难度4
利用棣莫弗定理推导三倍角公式：$\cos3\theta=4\cos^3\theta-3\cos\theta$，$\sin3\theta=3\sin\theta-4\sin^3\theta$。

### 解析
由棣莫弗定理（取 $r=1$，$n=3$）：

$$(\cos\theta+\mathrm{i}\sin\theta)^3=\cos3\theta+\mathrm{i}\sin3\theta.$$

另一方面，用完全立方公式 $(x+y)^3=x^3+3x^2y+3xy^2+y^3$ 直接展开左边，并注意 $\mathrm{i}^2=-1$，$\mathrm{i}^3=-\mathrm{i}$：

$$(\cos\theta+\mathrm{i}\sin\theta)^3=\cos^3\theta+3\mathrm{i}\cos^2\theta\sin\theta-3\cos\theta\sin^2\theta-\mathrm{i}\sin^3\theta.$$

两种算法的结果是同一个复数，实部、虚部分别相等：

$$\cos3\theta=\cos^3\theta-3\cos\theta\sin^2\theta,\qquad\sin3\theta=3\cos^2\theta\sin\theta-\sin^3\theta.$$

再用 $\sin^2\theta=1-\cos^2\theta$ 和 $\cos^2\theta=1-\sin^2\theta$ 分别统一函数名：

$$\cos3\theta=\cos^3\theta-3\cos\theta(1-\cos^2\theta)=4\cos^3\theta-3\cos\theta,$$

$$\sin3\theta=3(1-\sin^2\theta)\sin\theta-\sin^3\theta=3\sin\theta-4\sin^3\theta.$$

一个复数等式同时给出了两个实数等式，余弦和正弦的三倍角公式一次得到。

## [open] 难度5
（1）在复数范围内求方程 $z^3=1$ 的全部根，并说明它们在复平面内对应的点构成什么图形；

（2）设 $\omega$ 是方程 $z^3=1$ 的一个虚根，证明：$1+\omega+\omega^2=0$；

（3）在（2）的条件下，计算 $(1-\omega+\omega^2)(1+\omega-\omega^2)$。

### 解析
（1）设 $z=r(\cos\theta+\mathrm{i}\sin\theta)$（$r>0$）。由棣莫弗定理，$z^3=r^3(\cos3\theta+\mathrm{i}\sin3\theta)$。而 $1=\cos0+\mathrm{i}\sin0$。两个复数相等，则模相等、辐角相差 $2\pi$ 的整数倍：

$$r^3=1,\qquad3\theta=2k\pi\ (k\in\Z).$$

所以 $r=1$，$\theta=\frac{2k\pi}{3}$。取 $k=0,1,2$ 得到三个不同的辐角 $0$、$\frac{2\pi}{3}$、$\frac{4\pi}{3}$（$k$ 取其他整数时与这三个之一终边相同，得到的是重复的根）。于是三个根是

$$z_1=1,\qquad z_2=\cos\frac{2\pi}{3}+\mathrm{i}\sin\frac{2\pi}{3}=-\frac12+\frac{\sqrt3}{2}\mathrm{i},\qquad z_3=\cos\frac{4\pi}{3}+\mathrm{i}\sin\frac{4\pi}{3}=-\frac12-\frac{\sqrt3}{2}\mathrm{i}.$$

它们的模都是 $1$，辐角依次相差 $\frac{2\pi}{3}$，所以对应的三个点把单位圆三等分，构成单位圆的内接正三角形的三个顶点。

（2）因为 $\omega^3=1$，所以 $\omega^3-1=0$，因式分解：

$$(\omega-1)(\omega^2+\omega+1)=0.$$

$\omega$ 是虚根，$\omega\ne1$，即 $\omega-1\ne0$，所以 $\omega^2+\omega+1=0$。

（也可以直接验证：取 $\omega=-\frac12+\frac{\sqrt3}{2}\mathrm{i}$，则 $\omega^2=-\frac12-\frac{\sqrt3}{2}\mathrm{i}$，三者相加为 $0$；另一个虚根同理。）

（3）由（2），$1+\omega^2=-\omega$，$1+\omega=-\omega^2$。所以

$$1-\omega+\omega^2=(1+\omega^2)-\omega=-2\omega,\qquad1+\omega-\omega^2=(1+\omega)-\omega^2=-2\omega^2.$$

于是

$$(1-\omega+\omega^2)(1+\omega-\omega^2)=(-2\omega)(-2\omega^2)=4\omega^3=4.$$

结果与 $\omega$ 取哪一个虚根无关。$\omega^3=1$ 与 $1+\omega+\omega^2=0$ 是处理这类问题的两个基本关系。
