---
id: u-la-inner
summary: 把长度、夹角、垂直推广到一般向量空间：内积、Gram–Schmidt 正交化、正交补与正交投影。
---

# 直觉

在平面和空间里，数量积一手包办了所有度量：长度是 $|a|=\sqrt{a\cdot a}$，夹角由 $\cos\theta=\dfrac{a\cdot b}{|a||b|}$ 给出，垂直就是 $a\cdot b=0$。而且互相垂直的单位向量用起来最顺手：向量在这样一组基下的坐标，直接就是它与各个基向量的数量积；换成一组歪斜的基，求坐标就得解方程组。

向量空间的公理里只有加法和数乘，没有“长度”“垂直”这些词。这一节做两件事。第一，把数量积最本质的几条性质抽出来作为公理，使得 $\R^n$、甚至函数空间里也能谈长度、夹角和垂直。第二，给出一个把任意一组基“掰正”成互相垂直的单位向量的办法，即 Gram–Schmidt 正交化。

这套语言能解决一个很实际的问题：在一个子空间里找离给定向量最近的点。几何直觉告诉我们，答案是垂足。

```geo
点: O(0,0) U(4,2) V(1,3) P(2,1)
箭头: O-U O-V
虚线: V-P
直角: O-P-V
```

图中 $\overrightarrow{OU}=u=(4,2)$，$\overrightarrow{OV}=v=(1,3)$。直线 $OU$ 上离 $V$ 最近的点是垂足 $P(2,1)$，$\overrightarrow{OP}$ 称为 $v$ 在 $u$ 方向上的正交投影。“用直线去拟合数据”“用低次多项式去逼近函数”，本质上都是在做这样的投影，只是空间的维数更高。

# 讲解

## 内积的定义

设 $V$ 是实向量空间。$V$ 上的一个**内积**是一个把每对向量 $u,v$ 对应到实数 $\langle u,v\rangle$ 的规则，满足：

1. **对称性**：$\langle u,v\rangle=\langle v,u\rangle$；
2. **线性性**：$\langle au+bw,v\rangle=a\langle u,v\rangle+b\langle w,v\rangle$（由对称性，对第二个位置也线性）；
3. **正定性**：$\langle v,v\rangle\ge0$，且等号成立当且仅当 $v=0$。

带有内积的实向量空间称为**实内积空间**，有限维时也叫**欧氏空间**。

常见的例子：

- $\R^n$ 上的标准内积 $\langle x,y\rangle=x^{\mathrm T}y=x_1y_1+\cdots+x_ny_n$，就是数量积的推广。
- $\R^2$ 上的 $\langle x,y\rangle=2x_1y_1+3x_2y_2$。同一个向量空间可以有不同的内积，“垂直”的含义随之改变。
- 区间 $[a,b]$ 上全体连续函数构成的空间 $C[a,b]$，取 $\langle f,g\rangle=\displaystyle\int_a^bf(x)g(x)\,\dd x$。正定性用到了连续性：连续函数 $f$ 若满足 $\int_a^bf^2\,\dd x=0$，则 $f$ 恒为零。

复向量空间上也有内积，只需把对称性改成共轭对称 $\langle u,v\rangle=\overline{\langle v,u\rangle}$，例如 $\C^n$ 上取 $\langle x,y\rangle=x_1\overline{y_1}+\cdots+x_n\overline{y_n}$。下面只讨论实的情形，结论在复的情形适当添上共轭后同样成立。

## 长度、夹角与两个基本不等式

定义向量的**长度（范数）** $\|v\|=\sqrt{\langle v,v\rangle}$。显然 $\|cv\|=|c|\,\|v\|$。

**Cauchy–Schwarz 不等式.** 对任意 $u,v\in V$，

$$|\langle u,v\rangle|\le\|u\|\,\|v\|,$$

等号成立当且仅当 $u,v$ 线性相关。

证明：$v=0$ 时两边都是 $0$。设 $v\ne0$，对任意实数 $t$，

$$0\le\|u-tv\|^2=\|u\|^2-2t\langle u,v\rangle+t^2\|v\|^2.$$

取 $t=\dfrac{\langle u,v\rangle}{\|v\|^2}$，得 $0\le\|u\|^2-\dfrac{\langle u,v\rangle^2}{\|v\|^2}$，整理即得。等号成立当且仅当 $u-tv=0$。

由它立刻得到**三角不等式** $\|u+v\|\le\|u\|+\|v\|$（把 $\|u+v\|^2$ 展开，对交叉项用 Cauchy–Schwarz）。它还保证了 $\dfrac{\langle u,v\rangle}{\|u\|\|v\|}\in[-1,1]$，于是可以定义非零向量的**夹角** $\theta\in[0,\pi]$，$\cos\theta=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}$。

若 $\langle u,v\rangle=0$，称 $u$ 与 $v$ **正交**，记作 $u\perp v$。此时有**勾股定理**：$\|u+v\|^2=\|u\|^2+\|v\|^2$。

## 正交组与标准正交基

一组两两正交的**非零**向量称为**正交组**；如果每个向量的长度还都是 $1$，称为**标准正交组**。

**正交组一定线性无关。** 设 $c_1u_1+\cdots+c_ku_k=0$，两边与 $u_j$ 作内积，其他项都消失，只剩 $c_j\langle u_j,u_j\rangle=0$，而 $\langle u_j,u_j\rangle>0$，所以 $c_j=0$。

如果 $e_1,\dots,e_n$ 是 $V$ 的一组**标准正交基**，那么求坐标不用解方程。对 $v=c_1e_1+\cdots+c_ne_n$ 两边与 $e_i$ 作内积，得

$$c_i=\langle v,e_i\rangle,\qquad\text{即}\quad v=\sum_{i=1}^n\langle v,e_i\rangle e_i.$$

并且内积和长度可以像在 $\R^n$ 里一样用坐标计算：若 $u,v$ 的坐标分别是 $(a_i)$、$(b_i)$，则 $\langle u,v\rangle=\sum a_ib_i$，$\|v\|^2=\sum b_i^2$。

## Gram–Schmidt 正交化

设 $v_1,\dots,v_k$ 线性无关。依次令

$$\begin{aligned}
u_1&=v_1,\\
u_2&=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1,\\
u_3&=v_3-\frac{\langle v_3,u_1\rangle}{\langle u_1,u_1\rangle}u_1-\frac{\langle v_3,u_2\rangle}{\langle u_2,u_2\rangle}u_2,\\
&\ \,\vdots\\
u_j&=v_j-\sum_{i=1}^{j-1}\frac{\langle v_j,u_i\rangle}{\langle u_i,u_i\rangle}u_i.
\end{aligned}$$

每一步做的事情是：从 $v_j$ 里减去它在已经得到的各个 $u_i$ 方向上的分量，剩下的部分就与它们都垂直。可以直接验证 $\langle u_j,u_i\rangle=0$（$i<j$）。并且对每个 $j$，

$$\operatorname{span}(u_1,\dots,u_j)=\operatorname{span}(v_1,\dots,v_j).$$

这也说明 $u_j\ne0$：否则 $v_j$ 就落在 $\operatorname{span}(u_1,\dots,u_{j-1})=\operatorname{span}(v_1,\dots,v_{j-1})$ 里，与线性无关矛盾。最后令 $e_j=u_j/\|u_j\|$ 做单位化，就得到标准正交组。

**推论.** 有限维内积空间一定有标准正交基；任何一个标准正交组都可以扩充成标准正交基。

## 正交补

设 $W$ 是 $V$ 的子空间。与 $W$ 中所有向量都正交的向量的全体

$$W^\perp=\{v\in V:\langle v,w\rangle=0\ \text{对所有}\ w\in W\}$$

是 $V$ 的子空间，称为 $W$ 的**正交补**。验证 $v\in W^\perp$ 时，只需验证 $v$ 与 $W$ 的一组基中每个向量正交。

**定理.** 设 $V$ 是有限维内积空间，$W$ 是子空间，则

1. $V=W\oplus W^\perp$；
2. $\dim W+\dim W^\perp=\dim V$；
3. $(W^\perp)^\perp=W$。

证明思路：取 $W$ 的标准正交基 $e_1,\dots,e_k$，扩充成 $V$ 的标准正交基 $e_1,\dots,e_n$。向量 $v=\sum c_ie_i$ 与 $W$ 正交，当且仅当 $c_1=\cdots=c_k=0$，所以 $W^\perp=\operatorname{span}(e_{k+1},\dots,e_n)$，三条结论都一目了然。

一个重要的例子：对实矩阵 $A$，方程 $Ax=0$ 是说 $x$ 与 $A$ 的每一行都正交，所以 $Ax=0$ 的解空间正是 $A$ 的行空间在 $\R^n$ 中的正交补。

## 正交投影

由 $V=W\oplus W^\perp$，每个 $v\in V$ 可以唯一地写成

$$v=p+q,\qquad p\in W,\ q\in W^\perp.$$

$p$ 称为 $v$ 在 $W$ 上的**正交投影**，记作 $\operatorname{proj}_Wv$。若 $u_1,\dots,u_k$ 是 $W$ 的一组**正交**基，则

$$\operatorname{proj}_Wv=\sum_{i=1}^k\frac{\langle v,u_i\rangle}{\langle u_i,u_i\rangle}u_i;$$

如果是标准正交基 $e_1,\dots,e_k$，公式简化为 $\sum\langle v,e_i\rangle e_i$。在 $\R^n$ 中，把这组标准正交基作为列排成矩阵 $Q$，则 $\operatorname{proj}_Wv=QQ^{\mathrm T}v$。回头看 Gram–Schmidt 过程，$u_j$ 就是 $v_j$ 减去它在 $\operatorname{span}(u_1,\dots,u_{j-1})$ 上的正交投影。

**最佳逼近定理.** $p=\operatorname{proj}_Wv$ 是 $W$ 中离 $v$ 最近的向量：对任意 $w\in W$，

$$\|v-p\|\le\|v-w\|,$$

等号只在 $w=p$ 时成立。

证明：$v-w=(v-p)+(p-w)$，其中 $v-p\in W^\perp$，$p-w\in W$，两者正交。由勾股定理，$\|v-w\|^2=\|v-p\|^2+\|p-w\|^2\ge\|v-p\|^2$。

因此 $v$ 到子空间 $W$ 的**距离**就是 $\|v-\operatorname{proj}_Wv\|$。最小二乘法、Fourier 级数的部分和，都是这个定理的应用。

# 例题

## 例 1：Gram–Schmidt 正交化

在 $\R^3$（标准内积）中，把 $v_1=(1,1,0)$，$v_2=(1,0,1)$，$v_3=(0,1,1)$ 化成标准正交基。

### 解

**第一步。** $u_1=v_1=(1,1,0)$，$\langle u_1,u_1\rangle=2$。

**第二步。** $\langle v_2,u_1\rangle=1$，所以

$$u_2=v_2-\frac12u_1=\left(\frac12,-\frac12,1\right),\qquad\langle u_2,u_2\rangle=\frac14+\frac14+1=\frac32.$$

**第三步。** $\langle v_3,u_1\rangle=1$，$\langle v_3,u_2\rangle=-\frac12+1=\frac12$，所以

$$u_3=v_3-\frac12u_1-\frac{1/2}{3/2}u_2=(0,1,1)-\left(\frac12,\frac12,0\right)-\left(\frac16,-\frac16,\frac13\right)=\left(-\frac23,\frac23,\frac23\right).$$

**检验正交性。** $\langle u_3,u_1\rangle=-\frac23+\frac23=0$，$\langle u_3,u_2\rangle=-\frac13-\frac13+\frac23=0$，$\langle u_2,u_1\rangle=\frac12-\frac12=0$。

**单位化。** $u_2$ 与 $(1,-1,2)$ 同向，$u_3$ 与 $(-1,1,1)$ 同向，所以

$$e_1=\frac1{\sqrt2}(1,1,0),\qquad e_2=\frac1{\sqrt6}(1,-1,2),\qquad e_3=\frac1{\sqrt3}(-1,1,1).$$

单位化之前先把 $u_j$ 换成同方向的整数向量，可以少算很多分数。

## 例 2：正交投影与点到平面的距离

设 $W=\operatorname{span}\{(1,1,0),(1,0,1)\}\subset\R^3$，$v=(1,2,3)$。求 $v$ 在 $W$ 上的正交投影，以及 $v$ 到 $W$ 的距离。

### 解

投影公式要求用**正交**基。$(1,1,0)$ 与 $(1,0,1)$ 的内积是 $1$，并不正交，不能直接代公式。由例 1，$W$ 有正交基 $u_1=(1,1,0)$，$u_2=(1,-1,2)$。

$$\langle v,u_1\rangle=3,\ \langle u_1,u_1\rangle=2;\qquad\langle v,u_2\rangle=1-2+6=5,\ \langle u_2,u_2\rangle=6.$$

$$p=\frac32(1,1,0)+\frac56(1,-1,2)=\left(\frac73,\frac23,\frac53\right).$$

余下的部分

$$v-p=\left(-\frac43,\frac43,\frac43\right)=\frac43(-1,1,1)$$

与 $u_1,u_2$ 都正交，确实落在 $W^\perp$ 中。距离为

$$\|v-p\|=\frac43\sqrt3=\frac{4\sqrt3}{3}.$$

另一种算法：$W^\perp$ 是一维的，由 $n=(-1,1,1)$ 张成。$v$ 在 $W^\perp$ 上的投影是 $\dfrac{\langle v,n\rangle}{\langle n,n\rangle}n=\dfrac43n$，它就是 $v-p$。当 $W^\perp$ 的维数比 $W$ 小时，先投影到 $W^\perp$ 更省事。

## 例 3：函数空间里的最佳逼近

在 $C[-1,1]$ 中取内积 $\langle f,g\rangle=\displaystyle\int_{-1}^1f(x)g(x)\,\dd x$。在所有形如 $a+bx$ 的函数（次数不超过 $1$ 的多项式）中，求使 $\displaystyle\int_{-1}^1\left(x^2-a-bx\right)^2\dd x$ 最小的那一个，并求最小值。

### 解

要求的量正是 $\|x^2-(a+bx)\|^2$，所以问题是求 $f(x)=x^2$ 在子空间 $W=\operatorname{span}\{1,x\}$ 上的正交投影。

$1$ 与 $x$ 在这个内积下正交：$\langle1,x\rangle=\int_{-1}^1x\,\dd x=0$。计算

$$\langle x^2,1\rangle=\int_{-1}^1x^2\,\dd x=\frac23,\quad\langle1,1\rangle=2,\quad\langle x^2,x\rangle=\int_{-1}^1x^3\,\dd x=0.$$

所以

$$\operatorname{proj}_W(x^2)=\frac{2/3}{2}\cdot1+0\cdot x=\frac13.$$

最佳的函数是常数 $\dfrac13$（$a=\frac13$，$b=0$）。最小值为

$$\int_{-1}^1\left(x^2-\frac13\right)^2\dd x=\int_{-1}^1\left(x^4-\frac23x^2+\frac19\right)\dd x=\frac25-\frac49+\frac29=\frac8{45}.$$

$b=0$ 并不意外：$x^2$ 是偶函数，奇函数 $x$ 帮不上忙。

# 易错点

- Gram–Schmidt 中减去的是在**已经正交化的** $u_1,\dots,u_{j-1}$ 上的分量，不是在原来的 $v_1,\dots,v_{j-1}$ 上的分量。写成 $v_3-\frac{\langle v_3,v_1\rangle}{\langle v_1,v_1\rangle}v_1-\frac{\langle v_3,v_2\rangle}{\langle v_2,v_2\rangle}v_2$ 得到的向量一般与 $v_1$、$v_2$ 都不正交（用例 1 的三个向量一试便知）。
- 投影公式 $\sum\frac{\langle v,u_i\rangle}{\langle u_i,u_i\rangle}u_i$ 只对正交基成立。基不正交时，各方向上的分量会互相重复计算，必须先正交化。
- 系数的分母是 $\langle u_i,u_i\rangle=\|u_i\|^2$，不是 $\|u_i\|$。只有 $u_i$ 是单位向量时分母才可以省略。
- 把 $W^\perp$ 理解成“$W$ 以外的所有向量”。$W\cup W^\perp$ 远远不是整个空间；正确的关系是每个向量都能唯一**分解**成 $W$ 中的一个向量与 $W^\perp$ 中的一个向量之和。
- 忘了“正交”依赖于所选的内积。在 $C[-1,1]$ 的积分内积下 $1\perp x$，但在 $C[0,1]$ 上 $\int_0^1x\,\dd x=\frac12\ne0$，它们就不正交了。

# 题库

## [fill] 难度1
在 $\R^3$ 的标准内积下，向量 $u=(1,2,2)$ 的长度 $\|u\|=$ ____

= 3

### 解析
$\|u\|=\sqrt{\langle u,u\rangle}=\sqrt{1+4+4}=3$。

## [tf] 难度1
内积空间中，一组两两正交的非零向量一定线性无关。

= 对

### 解析
设 $c_1u_1+\cdots+c_ku_k=0$。两边与 $u_j$ 作内积，由正交性只剩下 $c_j\langle u_j,u_j\rangle=0$；$u_j\ne0$ 保证 $\langle u_j,u_j\rangle>0$，所以 $c_j=0$。“非零”这个条件不能少，零向量与任何向量都正交。

## [choice] 难度2
在 $\R^2$ 的标准内积下，$v=(3,4)$ 在 $u=(1,1)$ 所张成的直线上的正交投影是

- ( ) $(7,7)$
- (x) $\left(\frac72,\frac72\right)$
- ( ) $\left(\frac{7}{\sqrt2},\frac{7}{\sqrt2}\right)$
- ( ) $\left(\frac{21}{25},\frac{28}{25}\right)$

### 解析
$\langle v,u\rangle=7$，$\langle u,u\rangle=2$，投影是 $\frac72u=\left(\frac72,\frac72\right)$。$(7,7)$ 是忘了除以 $\langle u,u\rangle$；$\left(\frac7{\sqrt2},\frac7{\sqrt2}\right)$ 是只除以了 $\|u\|$ 而不是 $\|u\|^2$；$\left(\frac{21}{25},\frac{28}{25}\right)$ 是把角色弄反，算成了 $u$ 在 $v$ 上的投影。

## [fill] 难度2
设 $W$ 是 $\R^5$（标准内积）中由两个线性无关的向量张成的子空间，则 $\dim W^\perp=$ ____

= 3

### 解析
$\dim W=2$，由 $\dim W+\dim W^\perp=\dim\R^5=5$ 得 $\dim W^\perp=3$。

## [choice] 难度2
对 $v_1=(1,1)$，$v_2=(1,0)$ 按这个顺序做 Gram–Schmidt 正交化（标准内积，不单位化），得到 $u_1=v_1$，则 $u_2$ 等于

- (x) $\left(\frac12,-\frac12\right)$
- ( ) $(0,-1)$
- ( ) $\left(\frac12,\frac12\right)$
- ( ) $\left(\frac32,\frac12\right)$

### 解析
$u_2=v_2-\dfrac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1=(1,0)-\frac12(1,1)=\left(\frac12,-\frac12\right)$。$(0,-1)$ 是漏掉了分母 $\langle u_1,u_1\rangle=2$；$\left(\frac12,\frac12\right)$ 是被减掉的投影本身；$\left(\frac32,\frac12\right)$ 是把减号写成了加号。这三个错误结果都不与 $u_1$ 正交，可以据此排除。

## [tf] 难度2
在实内积空间中，对任意向量 $u$、$v$ 都有 $\|u+v\|^2=\|u\|^2+\|v\|^2$。

= 错

### 解析
展开得 $\|u+v\|^2=\|u\|^2+2\langle u,v\rangle+\|v\|^2$，所以等式成立当且仅当 $\langle u,v\rangle=0$，即 $u\perp v$。例如取 $u=v\ne0$，左边是 $4\|u\|^2$，右边是 $2\|u\|^2$。

## [multi] 难度3
对 $x=(x_1,x_2)$，$y=(y_1,y_2)\in\R^2$，下列各式中定义了 $\R^2$ 上的内积的有

- (x) $\langle x,y\rangle=2x_1y_1+3x_2y_2$
- (x) $\langle x,y\rangle=x_1y_1+x_1y_2+x_2y_1+2x_2y_2$
- ( ) $\langle x,y\rangle=x_1y_1-x_2y_2$
- ( ) $\langle x,y\rangle=x_1y_1$

### 解析
四个式子都对称、双线性，区别在正定性。对 $2x_1y_1+3x_2y_2$：$\langle x,x\rangle=2x_1^2+3x_2^2$，只在 $x=0$ 时为零，是内积。对 $x_1y_1+x_1y_2+x_2y_1+2x_2y_2$：$\langle x,x\rangle=x_1^2+2x_1x_2+2x_2^2=(x_1+x_2)^2+x_2^2$，同样只在 $x=0$ 时为零，是内积。对 $x_1y_1-x_2y_2$：取 $x=(0,1)$，$\langle x,x\rangle=-1<0$，不是内积。对 $x_1y_1$：取 $x=(0,1)\ne0$，$\langle x,x\rangle=0$，不满足“等号只在零向量成立”，也不是内积。

## [choice] 难度3
在 $\R^3$ 的标准内积下，点 $v=(1,1,1)$ 到平面 $W=\{x\in\R^3:x_1+2x_2+2x_3=0\}$ 的距离是

- ( ) $5$
- (x) $\frac53$
- ( ) $\frac59$
- ( ) $\sqrt3$

### 解析
$W^\perp$ 由法向量 $n=(1,2,2)$ 张成，$\|n\|=3$。$v$ 到 $W$ 的距离等于 $v$ 在 $W^\perp$ 上的投影的长度：$\dfrac{|\langle v,n\rangle|}{\|n\|}=\dfrac53$。$5$ 是没有除以 $\|n\|$；$\frac59$ 是投影系数 $\frac{\langle v,n\rangle}{\langle n,n\rangle}$，还要再乘 $\|n\|$ 才是长度；$\sqrt3$ 是 $\|v\|$。

## [fill] 难度3
设实数 $x,y,z$ 满足 $x^2+y^2+z^2=1$，则 $x+2y+2z$ 的最大值是 ____

= 3

### 解析
把 $x+2y+2z$ 看成 $u=(x,y,z)$ 与 $a=(1,2,2)$ 的内积。由 Cauchy–Schwarz 不等式，$\langle u,a\rangle\le\|u\|\,\|a\|=1\cdot3=3$。当 $u$ 与 $a$ 同向，即 $u=\left(\frac13,\frac23,\frac23\right)$ 时取到等号。

## [choice] 难度3
在 $C[0,1]$ 中取内积 $\langle f,g\rangle=\displaystyle\int_0^1f(x)g(x)\,\dd x$。对 $v_1=1$，$v_2=x$ 做 Gram–Schmidt 正交化（不单位化），得到 $u_1=1$，则 $u_2$ 等于

- ( ) $x-1$
- ( ) $x-\frac13$
- (x) $x-\frac12$
- ( ) $x+\frac12$

### 解析
$\langle x,1\rangle=\int_0^1x\,\dd x=\frac12$，$\langle1,1\rangle=1$，所以 $u_2=x-\frac12$。检验：$\int_0^1\left(x-\frac12\right)\dd x=0$。$x-1$、$x-\frac13$、$x+\frac12$ 与 $1$ 的内积分别是 $-\frac12$、$\frac16$、$1$，都不为零，所以都不对。

## [open] 难度4
设 $W$ 是有限维内积空间 $V$ 的子空间。证明 $(W^\perp)^\perp=W$。

### 解析
**先证 $W\subseteq(W^\perp)^\perp$。** 任取 $w\in W$。对任意 $v\in W^\perp$，按 $W^\perp$ 的定义有 $\langle v,w\rangle=0$，这正说明 $w$ 与 $W^\perp$ 中每个向量正交，即 $w\in(W^\perp)^\perp$。

**再比较维数。** 设 $\dim V=n$。对子空间 $W$ 用维数公式，$\dim W^\perp=n-\dim W$；对子空间 $W^\perp$ 再用一次，

$$\dim(W^\perp)^\perp=n-\dim W^\perp=\dim W.$$

$W$ 是 $(W^\perp)^\perp$ 的子空间，两者维数相等，所以 $W=(W^\perp)^\perp$。

包含关系 $W\subseteq(W^\perp)^\perp$ 在任何内积空间都成立；反向的包含用到了有限维的维数公式。

## [open] 难度4
设 $e_1,\dots,e_k$ 是内积空间 $V$ 中的一个标准正交组，$v\in V$。证明 Bessel 不等式

$$\sum_{i=1}^k\langle v,e_i\rangle^2\le\|v\|^2,$$

并说明等号成立当且仅当 $v\in\operatorname{span}(e_1,\dots,e_k)$。

### 解析
令 $p=\sum_{i=1}^k\langle v,e_i\rangle e_i$，$q=v-p$。

对每个 $j$，由标准正交性，$\langle p,e_j\rangle=\langle v,e_j\rangle$，所以 $\langle q,e_j\rangle=\langle v,e_j\rangle-\langle p,e_j\rangle=0$。$p$ 是 $e_1,\dots,e_k$ 的线性组合，故 $\langle q,p\rangle=0$。

由勾股定理，

$$\|v\|^2=\|p\|^2+\|q\|^2\ge\|p\|^2.$$

再算 $\|p\|^2$：由标准正交性，$\|p\|^2=\sum_{i=1}^k\langle v,e_i\rangle^2$。这就是 Bessel 不等式。

等号成立当且仅当 $\|q\|=0$，即 $v=p$。若 $v=p$，显然 $v\in\operatorname{span}(e_1,\dots,e_k)$；反过来，若 $v=\sum c_ie_i$，与 $e_i$ 作内积得 $c_i=\langle v,e_i\rangle$，所以 $v=p$。

## [open] 难度5
设 $v_1,\dots,v_k$ 是实内积空间中的向量，$G$ 是以 $g_{ij}=\langle v_i,v_j\rangle$ 为元素的 $k$ 阶矩阵（Gram 矩阵）。证明：$v_1,\dots,v_k$ 线性无关，当且仅当齐次线性方程组 $Gc=0$ 只有零解。

### 解析
关键的恒等式：对任意 $c=(c_1,\dots,c_k)^{\mathrm T}\in\R^k$，

$$c^{\mathrm T}Gc=\sum_{i,j}c_ic_j\langle v_i,v_j\rangle=\Bigl\langle\sum_ic_iv_i,\ \sum_jc_jv_j\Bigr\rangle=\Bigl\|\sum_ic_iv_i\Bigr\|^2.$$

**必要性。** 设 $v_1,\dots,v_k$ 线性无关，且 $Gc=0$。则 $c^{\mathrm T}Gc=0$，由恒等式 $\bigl\|\sum c_iv_i\bigr\|=0$，即 $\sum c_iv_i=0$。由线性无关得 $c=0$。所以 $Gc=0$ 只有零解。

**充分性。** 设 $Gc=0$ 只有零解，并设 $\sum_ic_iv_i=0$。两边与 $v_j$ 作内积：

$$\sum_ic_i\langle v_i,v_j\rangle=0\qquad(j=1,\dots,k).$$

由内积的对称性，左边就是 $Gc$ 的第 $j$ 个分量，所以 $Gc=0$，于是 $c=0$。这说明 $v_1,\dots,v_k$ 线性无关。

这个结论把“向量是否线性无关”变成了“一个由内积构成的方阵是否非奇异”的问题，在函数空间里尤其有用，因为那里的向量没有现成的坐标。
