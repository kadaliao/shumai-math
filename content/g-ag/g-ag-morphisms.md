---
id: g-ag-morphisms
summary: 簇之间的态射由正则函数给出；有理映射只需几乎处处有定义，双有理等价即函数域同构，胀开是它的基本例子。
---

# 直觉

有了对象（簇），就要有对象之间的映射。代数几何里“允许的”映射只能用多项式或多项式的商来写，这比连续、光滑、甚至全纯都刚硬得多。刚硬带来一个漂亮的事实：仿射簇之间的态射与坐标环之间的同态（方向相反）完全是一回事，几何问题可以原封不动地翻译成代数问题。它也带来一个警示：$t\mapsto(t^2,t^3)$ 把直线一一地、连续地映到尖点曲线上，逆映射也连续，却不是同构——因为逆映射 $(x,y)\mapsto\frac yx$ 在原点不是多项式函数。

把要求放宽一点：只要映射在一个稠密开集上有定义就行，像 $\frac yx$ 这样的。这就是有理映射。两个簇如果在去掉一些低维子集后同构，就称为双有理等价。这是一种粗得多、却极其自然的分类：圆 $x^2+y^2=1$ 能被有理函数 $t\mapsto\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$ 参数化，所以它与直线双有理等价；所有“几乎一样”的簇共享同一个函数域。

最后，胀开是制造双有理映射的标准机器：把一个点换成“过该点的所有方向”组成的一条射影直线，其他地方不动。它能把交叉的分支拉开，是消解奇点的基本手术。全节约定 $k$ 是代数闭域，簇指拟射影簇（不可约）。

# 讲解

## 正则函数

设 $X$ 是簇，$U\subseteq X$ 是开集。函数 $f\colon U\to k$ 称为在点 $P\in U$ 处**正则**，如果存在 $P$ 的开邻域 $V\subseteq U$，在 $V$ 上 $f=\frac gh$，其中 $g,h$ 是多项式（$X$ 在射影空间中时要求是**同次齐次**多项式），且 $h$ 在 $V$ 上处处不为零。处处正则的函数构成环 $\mathcal O(U)$。正则函数关于 Zariski 拓扑连续；两个正则函数在非空开集上相等则处处相等。

**定理.**

1. 若 $X$ 是仿射簇，则 $\mathcal O(X)=k[X]$；对 $f\in k[X]$，$\mathcal O(D(f))=k[X]\left[\frac1f\right]$。
2. 若 $X$ 是射影簇，则 $\mathcal O(X)=k$：整体正则函数只有常数。

第 1 条的证明：对整体正则函数 $f$，“分母理想” $\{h\in k[X]:\ hf\in k[X]\}$ 没有零点，由零点定理它含有 $1$。第 2 条说明射影簇与仿射簇性质截然相反，是代数版的“紧连通复流形上的全纯函数为常数”。

- **局部环** $\mathcal O_{X,P}$：$P$ 附近正则函数的芽。它是局部环，极大理想 $\mathfrak m_P$ 由在 $P$ 处为零的芽组成。对仿射簇，$\mathcal O_{X,P}=\left\{\frac gh:\ g,h\in k[X],\ h(P)\ne0\right\}$。
- **函数域** $k(X)$：定义在某个非空开集上的正则函数，在公共定义域上相等的视为相同；其元素称为**有理函数**。对仿射簇 $k(X)=\operatorname{Frac}k[X]$；$k(\mathbb P^n)=k\left(\frac{x_1}{x_0},\dots,\frac{x_n}{x_0}\right)$。$\dim X=\operatorname{trdeg}_kk(X)$。

对任意 $P$ 有 $k[X]\subseteq\mathcal O_{X,P}\subseteq k(X)$（$X$ 仿射）。

## 态射

簇之间的映射 $\varphi\colon X\to Y$ 称为**态射**，如果它连续，并且把正则函数拉回为正则函数：对开集 $V\subseteq Y$ 和 $f\in\mathcal O(V)$，$f\circ\varphi\in\mathcal O(\varphi^{-1}(V))$。有逆态射的态射称为**同构**。

具体地：到 $\mathbb A^m$ 的态射由 $m$ 个正则函数给出；到 $\mathbb P^m$ 的态射局部上写成 $[f_0:\dots:f_m]$，$f_i$ 正则且无公共零点。

**定理.** 设 $X$ 是簇，$Y$ 是仿射簇。则 $\varphi\mapsto\varphi^*$（$\varphi^*(f)=f\circ\varphi$）给出一一对应

$$\operatorname{Mor}(X,Y)\ \xrightarrow{\ \sim\ }\ \operatorname{Hom}_{k\text{-代数}}\big(k[Y],\ \mathcal O(X)\big).$$

特别地，仿射簇 $X\cong Y$ 当且仅当 $k[X]\cong k[Y]$（作为 $k$-代数）；仿射簇范畴与“有限生成的 $k$-代数整环”范畴反等价。

几个必须记住的例子：

| 态射 | 现象 |
| --- | --- |
| $\mathbb A^1\to Z(y^2-x^3)$，$t\mapsto(t^2,t^3)$ | 双射、同胚，但不是同构 |
| $\mathbb A^1\setminus\{0\}\to Z(xy-1)$，$t\mapsto(t,t^{-1})$ | 同构：仿射簇中 $D(f)$ 仍是仿射的 |
| $\mathbb A^2\setminus\{0\}\hookrightarrow\mathbb A^2$ | $\mathcal O(\mathbb A^2\setminus\{0\})=k[x,y]$，$\mathbb A^2\setminus\{0\}$ 不是仿射的 |
| $\mathbb P^1\to Z_+(xz-y^2)$，$[s:t]\mapsto[s^2:st:t^2]$ | 同构：二次曲线同构于 $\mathbb P^1$ |
| $\mathbb A^2\to\mathbb A^2$，$(x,y)\mapsto(x,xy)$ | 像既不开也不闭 |

射影簇在态射下的像总是闭的；对一般的簇，像只是“可构造集”（局部闭集的有限并）。

## 有理映射与双有理等价

**有理映射** $\varphi\colon X\dashrightarrow Y$ 是一对 $(U,\varphi_U)$ 的等价类，其中 $U\subseteq X$ 是非空开集，$\varphi_U\colon U\to Y$ 是态射；两对等价是指它们在公共定义域上相等。它不是处处有定义的映射。像稠密的有理映射称为**支配**的；支配有理映射可以复合。

**定理.** 支配有理映射 $X\dashrightarrow Y$ 与 $k$-代数的域嵌入 $k(Y)\hookrightarrow k(X)$ 一一对应。

有有理逆的有理映射称为**双有理映射**，此时称 $X$ 与 $Y$ **双有理等价**。

**定理.** 对簇 $X,Y$，下列等价：

1. $X$ 与 $Y$ 双有理等价；
2. $k(X)\cong k(Y)$（作为 $k$ 的扩域）；
3. 存在非空开集 $U\subseteq X$、$V\subseteq Y$ 使 $U\cong V$。

所以**双有理分类就是函数域的分类**。与 $\mathbb A^n$ 双有理等价的簇称为**有理簇**，即 $k(X)\cong k(t_1,\dots,t_n)$ 是纯超越扩张。例如：

- 尖点曲线、结点曲线、所有不可约二次曲线都是有理曲线。
- $\mathbb P^1\times\mathbb P^1$ 与 $\mathbb P^2$ 双有理等价（都含有开集 $\mathbb A^2$），但不同构。
- **Cremona 变换** $[x:y:z]\mapsto[yz:xz:xy]$ 是 $\mathbb P^2$ 到自身的双有理映射，在三个坐标点处没有定义，自己是自己的逆。
- 每个 $n$ 维簇都双有理等价于 $\mathbb P^{n+1}$ 中的一个超曲面（本原元定理）。

对曲线有一个特别的事实：从光滑曲线到射影簇的有理映射总能延拓成态射，因此光滑射影曲线之间“双有理等价 $=$ 同构”。高维时不然。

## 胀开

$\mathbb A^2$ 在原点 $O$ 处的**胀开**是

$$B=\left\{\big((x,y),[u:v]\big)\in\mathbb A^2\times\mathbb P^1:\ xv=yu\right\},\qquad\pi\colon B\to\mathbb A^2\ \text{为第一投影}.$$

- 若 $(x,y)\ne O$，条件 $xv=yu$ 迫使 $[u:v]=[x:y]$：$\pi$ 在 $O$ 之外是同构。
- $\pi^{-1}(O)=\{O\}\times\mathbb P^1=:E$ 称为**例外曲线**；$E$ 的点对应过 $O$ 的直线方向。
- $B$ 由两张 $\mathbb A^2$ 粘成：在 $u\ne0$ 处取坐标 $(x,v)$（令 $u=1$），则 $y=xv$，$\pi(x,v)=(x,xv)$，$E=\{x=0\}$；在 $v\ne0$ 处取坐标 $(u,y)$，$x=uy$，$E=\{y=0\}$。

所以 $\pi$ 是双有理态射，$B$ 是不可约的光滑曲面。对过 $O$ 的曲线 $C$，$\pi^{-1}(C)$ 称为**全变换**，它包含 $E$；$\pi^{-1}(C\setminus\{O\})$ 在 $B$ 中的闭包 $\widetilde C$ 称为**严格变换**。$\widetilde C\cap E$ 的点正是 $C$ 在 $O$ 处的各个切线方向。

胀开还能“消去不定点”：有理映射 $\mathbb A^2\dashrightarrow\mathbb P^1$，$(x,y)\mapsto[x:y]$ 在 $O$ 处无定义，但复合上 $\pi$ 后就是处处有定义的第二投影 $B\to\mathbb P^1$。

# 例题

## 例 1：圆的有理参数化

设 $\operatorname{char}k\ne2$，$C=Z(x^2+y^2-1)\subset\mathbb A^2$。证明 $C$ 是有理曲线，并写出互逆的有理映射。

### 解

**构造.** 取 $C$ 上的点 $P_0=(-1,0)$。过 $P_0$、斜率为 $t$ 的直线 $y=t(x+1)$ 与 $C$ 还交于另一点。代入：

$$x^2+t^2(x+1)^2-1=(x+1)\big[(x-1)+t^2(x+1)\big]=0.$$

去掉对应 $P_0$ 的根 $x=-1$，得 $x=\frac{1-t^2}{1+t^2}$，$y=t(x+1)=\frac{2t}{1+t^2}$。

**两个有理映射.**

$$\varphi\colon\mathbb A^1\dashrightarrow C,\quad t\mapsto\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right);\qquad\psi\colon C\dashrightarrow\mathbb A^1,\quad(x,y)\mapsto\frac{y}{x+1}.$$

$\varphi$ 在 $1+t^2\ne0$ 处有定义，$\psi$ 在 $x\ne-1$ 处有定义。验证互逆：$\psi(\varphi(t))=\frac{2t/(1+t^2)}{2/(1+t^2)}=t$；反过来 $\varphi(\psi(x,y))$ 是直线 $P_0P$ 与 $C$ 的另一交点，即 $P=(x,y)$ 自己。

所以 $C$ 与 $\mathbb A^1$ 双有理等价，$k(C)=k(t)$，$t=\frac{y}{x+1}$。$C$ 是有理曲线。

**射影化.** 齐次化后 $[s:t]\mapsto[s^2-t^2:2st:s^2+t^2]$ 是从 $\mathbb P^1$ 到射影闭包 $Z_+(x^2+y^2-z^2)$ 的态射：三个二次型没有公共零点（$s^2-t^2=s^2+t^2=0$ 迫使 $s=t=0$），它处处有定义，事实上是同构。取 $s,t$ 为整数，就得到勾股数组的经典公式 $(s^2-t^2,\ 2st,\ s^2+t^2)$。

## 例 2：胀开结点与尖点

把 $\mathbb A^2$ 在原点胀开。分别求结点曲线 $N\colon y^2=x^2(x+1)$ 与尖点曲线 $C\colon y^2=x^3$ 的严格变换，以及它与例外曲线 $E$ 的交点（$\operatorname{char}k\ne2$）。

### 解

在坐标卡 $(x,v)$（$y=xv$，$E=\{x=0\}$）中计算。

**结点.** 代入：$x^2v^2=x^2(x+1)$，即

$$x^2\,(v^2-x-1)=0.$$

因子 $x^2$ 是例外曲线（计两次，因为原点是二重点）；另一个因子给出严格变换

$$\widetilde N\colon\ v^2=x+1.$$

它是 $(x,v)$ 平面里的一条抛物线，光滑。与 $E$ 的交：$x=0$，$v=\pm1$，两个点，对应 $N$ 在原点处的两条切线 $y=\pm x$。在另一张卡 $(u,y)$（$x=uy$）中方程是 $u^2(uy+1)=1$，在 $y=0$ 处 $u=\pm1$，是同样的两个点，没有新的交点。

胀开把在原点自交的两个分支拉开了：$\widetilde N\cong\mathbb A^1$（用 $v$ 作参数，$x=v^2-1$），$\pi\colon\widetilde N\to N$ 把 $v=\pm1$ 两点粘成结点。这顺便给出 $N$ 的有理参数化 $(x,y)=(v^2-1,\ v(v^2-1))$。

**尖点.** 代入：$x^2v^2=x^3$，即 $x^2(v^2-x)=0$。严格变换

$$\widetilde C\colon\ x=v^2,$$

同样光滑。与 $E$ 的交：$x=0$，$v=0$，只有一个点，对应唯一的切线方向 $y=0$；并且 $\widetilde C$ 在这一点与 $E$ **相切**。

两种奇点都在一次胀开后被消解，区别在于严格变换与例外曲线的相交方式：结点是两个横截交点，尖点是一个相切的交点。

## 例 3：$\mathbb A^2$ 去掉原点不是仿射簇

证明 $U=\mathbb A^2\setminus\{(0,0)\}$ 上的正则函数环是 $k[x,y]$，并由此证明 $U$ 不同构于任何仿射簇。

### 解

**正则函数.** $U=D(x)\cup D(y)$。设 $f\in\mathcal O(U)$。限制到 $D(x)$ 上，$f\in k[x,y]\left[\frac1x\right]$，写成 $f=\frac{a}{x^m}$，$m\ge0$ 且 $m>0$ 时 $x\nmid a$。同理 $f=\frac{b}{y^n}$，$n>0$ 时 $y\nmid b$。两者在 $D(xy)$ 上相等，所以在 $k[x,y]$ 中

$$a\,y^n=b\,x^m.$$

若 $m>0$：$x^m$ 整除 $ay^n$，而 $k[x,y]$ 是唯一分解整环，$x$ 与 $y$ 互素，故 $x\mid a$，矛盾。所以 $m=0$，$f=a\in k[x,y]$。因此 $\mathcal O(U)=k[x,y]$：定义在 $U$ 上的正则函数自动延拓到原点。

**不是仿射的.** 假设 $U$ 同构于仿射簇。含入 $i\colon U\hookrightarrow\mathbb A^2$ 是仿射簇之间的态射，对应的 $k$-代数同态

$$i^*\colon k[\mathbb A^2]=k[x,y]\to\mathcal O(U)=k[x,y]$$

是恒等映射，是同构。由态射与代数同态的对应，$i$ 应当是同构；但 $i$ 不是满射。矛盾。

# 易错点

- 认为双射的态射就是同构。$t\mapsto(t^2,t^3)$ 与特征 $p$ 下的 Frobenius 映射 $t\mapsto t^p$ 都是双射而非同构；同构要求逆映射也是态射。
- 把有理映射当成处处有定义的映射。$\dashrightarrow$ 只在某个稠密开集上有定义，复合时要求前一个是支配的。
- 把双有理等价与同构混为一谈。$\mathbb P^1\times\mathbb P^1$ 与 $\mathbb P^2$、射影曲面与它的胀开都双有理等价而不同构；对光滑射影**曲线**，两者是一致的。
- 以为开子集总是仿射的或总不是。$D(f)$ 是仿射的（$\mathbb A^1\setminus\{0\}\cong Z(xy-1)$），$\mathbb A^2\setminus\{0\}$ 不是。
- 计算严格变换时忘了丢掉例外曲线的因子。代入 $y=xv$ 得到的是全变换的方程，要除去 $x$ 的最高次幂。

# 题库

## [tf] 难度1
簇之间的态射如果是双射，就一定是同构。

= 错

### 解析
反例：$\varphi\colon\mathbb A^1\to Z(y^2-x^3)$，$t\mapsto(t^2,t^3)$ 是双射态射，但逆映射 $(x,y)\mapsto\frac yx$ 在原点不正则；对应的环同态 $k[x,y]/(y^2-x^3)\to k[t]$ 的像是 $k[t^2,t^3]\ne k[t]$，不是同构。

## [choice] 难度2
射影直线 $\mathbb P^1$ 上处处正则的函数构成的环 $\mathcal O(\mathbb P^1)$ 是

- (x) $k$
- ( ) $k[t]$
- ( ) $k(t)$
- ( ) $k[s,t]$

### 解析
射影簇上的整体正则函数只有常数。直接验证：在 $U_0$ 上正则函数是 $t=\frac{x_1}{x_0}$ 的多项式，在 $U_1$ 上是 $t^{-1}$ 的多项式，同时是两者的只有常数。$k[t]$ 是仿射直线的坐标环，$k(t)$ 是函数域（有理函数，允许极点），$k[s,t]$ 是齐次坐标环，其元素不是函数。

## [fill] 难度3
设 $k=\C$，$C$ 是平面曲线 $xy(x-y)=x^4+y^4$。把 $\mathbb A^2$ 在原点胀开，$C$ 的严格变换与例外曲线 $E$ 相交于 ____ 个点。

= 3

### 解析
严格变换与 $E$ 的交点对应 $C$ 在原点的切线方向，即最低次齐次部分 $xy(x-y)$ 的三个不同线性因子 $x=0$，$y=0$，$x=y$。验证：在卡 $y=xv$ 中方程化为 $x^3\,[v(1-v)-x(1+v^4)]=0$，严格变换在 $x=0$ 处有 $v=0,1$ 两点；在卡 $x=uy$ 中化为 $y^3\,[u(u-1)-y(u^4+1)]=0$，在 $y=0$ 处有 $u=0,1$，其中 $u=1$ 与 $v=1$ 是同一点，$u=0$（方向 $x=0$）是第一张卡看不到的新点。共 $3$ 个。只算一张卡会漏掉一个点而答 $2$。

## [multi] 难度3
设 $k=\C$。下列簇中与 $\mathbb A^1$ 双有理等价的有

- (x) 尖点曲线 $y^2=x^3$
- (x) 结点曲线 $y^2=x^2(x+1)$
- (x) 圆 $x^2+y^2=1$
- ( ) 平面 $\mathbb A^2$

### 解析
尖点曲线由 $t\mapsto(t^2,t^3)$ 参数化，逆为 $t=\frac yx$。结点曲线由 $t\mapsto(t^2-1,\ t(t^2-1))$ 参数化，逆为 $t=\frac yx$。圆由 $t\mapsto\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$ 参数化，逆为 $t=\frac{y}{x+1}$。三者的函数域都是 $k(t)$。$\mathbb A^2$ 的函数域 $k(x,y)$ 超越次数为 $2$，双有理等价保持维数，所以它不与 $\mathbb A^1$ 双有理等价。

## [choice] 难度3
态射 $\varphi\colon\mathbb A^2\to\mathbb A^2$，$(x,y)\mapsto(x,xy)$ 的像是

- (x) $\{(a,b):\ a\ne0\}\cup\{(0,0)\}$
- ( ) 整个 $\mathbb A^2$
- ( ) $\{(a,b):\ a\ne0\}$
- ( ) 直线 $\{(a,b):\ b=0\}$

### 解析
$a\ne0$ 时 $(a,b)=\varphi\left(a,\frac ba\right)$ 在像中。$a=0$ 时 $\varphi(0,y)=(0,0)$，所以直线 $a=0$ 上只有原点在像中。像是 $\{a\ne0\}\cup\{(0,0)\}$：它不是开集（原点没有含于像的开邻域），也不是闭集（它稠密而不等于全空间）。这个映射正是胀开在一张坐标卡上的表达式：整条直线 $x=0$ 被压成一点。

## [tf] 难度3
拟仿射簇 $\mathbb A^1\setminus\{0\}$ 同构于某个仿射簇。

= 对

### 解析
$t\mapsto(t,t^{-1})$ 给出 $\mathbb A^1\setminus\{0\}\to Z(xy-1)\subset\mathbb A^2$ 的态射，逆是 $(x,y)\mapsto x$，所以二者同构，而双曲线 $Z(xy-1)$ 是仿射簇。一般地 $D(f)\cong Z(yf-1)$ 总是仿射的。对比 $\mathbb A^2\setminus\{0\}$：它不是任何单个 $D(f)$，也不是仿射的。

## [choice] 难度4
关于 Cremona 变换 $\sigma\colon\mathbb P^2\dashrightarrow\mathbb P^2$，$[x:y:z]\mapsto[yz:xz:xy]$，下列说法正确的是

- (x) $\sigma$ 是双有理映射，且 $\sigma\circ\sigma$ 在有定义处是恒等映射
- ( ) $\sigma$ 是 $\mathbb P^2$ 的自同构
- ( ) $\sigma$ 在 $\mathbb P^2$ 的每一点都有定义
- ( ) $\sigma$ 的像含于一条二次曲线内，因而不是支配映射

### 解析
当 $xyz\ne0$ 时，$\sigma(\sigma[x:y:z])=[xz\cdot xy:yz\cdot xy:yz\cdot xz]=[x^2yz:xy^2z:xyz^2]=[x:y:z]$，所以 $\sigma$ 是自己的有理逆，是双有理映射（当然也是支配的）。它在 $[1:0:0]$、$[0:1:0]$、$[0:0:1]$ 处三个分量同时为零，没有定义；它把直线 $x=0$（除去坐标点）整个映到一点 $[1:0:0]$，不是单射，所以不是自同构。

## [open] 难度4
设 $C=Z(y^2-x^3)\subset\mathbb A^2$，$\varphi\colon\mathbb A^1\to C$，$t\mapsto(t^2,t^3)$。证明：(1) $\varphi$ 是双射；(2) $\varphi$ 是双有理映射；(3) $\varphi$ 不是同构。

### 解析
**(1)** 先验证像在 $C$ 中：$(t^3)^2=(t^2)^3$。设 $(a,b)\in C$，即 $b^2=a^3$。

- 若 $a=0$，则 $b=0$，而 $\varphi(t)=(0,0)$ 当且仅当 $t=0$。
- 若 $a\ne0$，令 $t=\frac ba$。则 $t^2=\frac{b^2}{a^2}=\frac{a^3}{a^2}=a$，$t^3=t\cdot t^2=\frac ba\cdot a=b$，所以 $\varphi(t)=(a,b)$。反之若 $\varphi(t)=(a,b)$，则 $t=\frac{t^3}{t^2}=\frac ba$ 被唯一确定。

所以每个点恰有一个原像，$\varphi$ 是双射。

**(2)** 在开集 $C\setminus\{(0,0)\}=C\cap D(x)$ 上，$\psi(x,y)=\frac yx$ 是正则函数，定义了态射 $\psi\colon C\setminus\{(0,0)\}\to\mathbb A^1\setminus\{0\}$。由 (1) 的计算，$\psi\circ\varphi=\mathrm{id}$（在 $t\ne0$ 处）且 $\varphi\circ\psi=\mathrm{id}$。所以 $\varphi$ 把开集 $\mathbb A^1\setminus\{0\}$ 同构地映到开集 $C\setminus\{(0,0)\}$，是双有理映射。等价地，$k(C)=k(t)$，$t=\frac yx$。

**(3)** $\mathbb A^1$ 与 $C$ 都是仿射簇，$\varphi$ 是同构当且仅当

$$\varphi^*\colon k[C]=k[x,y]/(y^2-x^3)\to k[t],\qquad x\mapsto t^2,\ y\mapsto t^3$$

是 $k$-代数同构。$\varphi^*$ 的像是 $k[t^2,t^3]$，它由不含一次项的多项式组成，$t$ 不在其中。所以 $\varphi^*$ 不是满射，$\varphi$ 不是同构。

几何上，逆映射 $\frac yx$ 无法正则地延拓到尖点：$C$ 在原点处有奇点，而 $\mathbb A^1$ 没有。
