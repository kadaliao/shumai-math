---
id: u-alg-hom
summary: 同态是保持运算的映射，它的核是正规子群；对正规子群可以作商群，三个同构定理描述商群的结构。
---

# 直觉

行列式有一条漂亮的性质：$\det(AB)=\det(A)\det(B)$。它把“矩阵相乘”翻译成“数相乘”。翻译当然会丢失信息——许多不同的矩阵有相同的行列式——但运算的结构被原样保留了。这种保持运算的映射叫做**同态**。取模 $n$ 的映射 $\Z\to\Z/n$、置换的符号 $\operatorname{sgn}:S_n\to\{\pm1\}$ 都是同态。

同态丢掉了什么？恰好是被映到单位元的那些元素，即它的**核**。对行列式来说，核是行列式为 $1$ 的矩阵 $\mathrm{SL}_n$；对取模来说，核是 $n\Z$。而且，两个元素有相同的像，当且仅当它们属于核的同一个陪集。所以同态的像，可以看成“把核的每个陪集捏成一个点”之后得到的群。

反过来问：给定一个子群 $N$，能不能直接把它的陪集当成元素，定义 $(aN)(bN)=abN$ 而得到一个群？回想 $\Z/n$ 就是这样造出来的。但对一般的子群，这个乘法可能不是良定义的——只有当 $N$ 的左陪集与右陪集一致时才行。这样的子群叫**正规子群**，得到的群叫**商群**。“同态—核—商群”三位一体，是整个代数学里最基本的构造。

# 讲解

## 群同态

设 $G,H$ 是群。映射 $\varphi:G\to H$ 若满足

$$\varphi(ab)=\varphi(a)\varphi(b)\qquad(\forall a,b\in G),$$

称为**群同态**。单射的同态称为单同态，满射的称为满同态，双射的称为**同构**，记 $G\cong H$。

同态自动满足：$\varphi(e_G)=e_H$；$\varphi(a^{-1})=\varphi(a)^{-1}$；$\varphi(a^n)=\varphi(a)^n$。因此 $\operatorname{ord}(\varphi(a))$ 整除 $\operatorname{ord}(a)$——**同态下元素的阶只会变小（整除原来的阶），不会变大**。

| 同态 | 定义 | 核 | 像 |
| --- | --- | --- | --- |
| $\det:\mathrm{GL}_n(\R)\to\R^\times$ | 行列式 | $\mathrm{SL}_n(\R)$ | $\R^\times$ |
| $\operatorname{sgn}:S_n\to\{\pm1\}$ | 置换的符号 | $A_n$ | $\{\pm1\}$（$n\ge2$） |
| $\Z\to\Z/n$ | $k\mapsto\overline k$ | $n\Z$ | $\Z/n$ |
| $\exp:(\R,+)\to(\R^\times,\cdot)$ | $x\mapsto e^x$ | $\{0\}$ | $\R_{>0}$ |
| $(\R,+)\to(\C^\times,\cdot)$ | $t\mapsto e^{2\pi\mathrm it}$ | $\Z$ | 单位圆 $S^1$ |

## 核与像

$$\ker\varphi=\{a\in G\mid\varphi(a)=e_H\},\qquad\operatorname{im}\varphi=\{\varphi(a)\mid a\in G\}.$$

- $\ker\varphi\le G$，$\operatorname{im}\varphi\le H$。
- $\varphi(a)=\varphi(b)\iff a^{-1}b\in\ker\varphi\iff a\ker\varphi=b\ker\varphi$。所以每个像点的原像恰是核的一个陪集。
- **$\varphi$ 是单射 $\iff\ker\varphi=\{e\}$。**

## 正规子群

设 $N\le G$。若对任意 $g\in G$ 都有

$$gNg^{-1}=N\qquad(\text{等价地 }gN=Ng),$$

称 $N$ 是 $G$ 的**正规子群**，记作 $N\trianglelefteq G$。验证时只需证 $gng^{-1}\in N$ 对所有 $g\in G$，$n\in N$ 成立。

注意 $gN=Ng$ 是集合相等，并不要求 $gn=ng$。

**核总是正规子群**：若 $n\in\ker\varphi$，则 $\varphi(gng^{-1})=\varphi(g)e\varphi(g)^{-1}=e$。

常见的正规子群：

- 阿贝尔群的任何子群；
- 中心 $Z(G)$；
- **指数为 $2$ 的子群**（左、右陪集都只能是 $N$ 和 $G\setminus N$）；
- $A_n\trianglelefteq S_n$，$\mathrm{SL}_n(\R)\trianglelefteq\mathrm{GL}_n(\R)$（都是同态的核）；
- $D_n$ 的旋转子群 $\langle r\rangle$。

不正规的例子：$D_3$ 中 $H=\{e,s\}$，$rsr^{-1}=sr\notin H$。

## 商群

设 $N\trianglelefteq G$。在陪集的集合 $G/N=\{aN\mid a\in G\}$ 上定义

$$(aN)(bN)=abN.$$

**良定义性**：若 $aN=a'N$，$bN=b'N$，即 $a'=an_1$，$b'=bn_2$，则

$$a'b'=an_1bn_2=ab\,(b^{-1}n_1b)\,n_2\in abN,$$

其中用到 $b^{-1}n_1b\in N$——这正是正规性。反过来，若这个乘法良定义，则 $N$ 必正规。

于是 $G/N$ 成为群，称为 $G$ 关于 $N$ 的**商群**：单位元是 $N$，$(aN)^{-1}=a^{-1}N$，阶为 $[G:N]$。**自然同态** $\pi:G\to G/N$，$a\mapsto aN$ 是满同态，核恰为 $N$。

所以：**正规子群 $=$ 某个同态的核**。

## 第一同构定理

**定理.** 设 $\varphi:G\to H$ 是群同态，则

$$G/\ker\varphi\cong\operatorname{im}\varphi,\qquad a\ker\varphi\mapsto\varphi(a).$$

证明要点：记 $K=\ker\varphi$。映射 $\overline\varphi(aK)=\varphi(a)$ 良定义且为单射（因为 $aK=bK\iff\varphi(a)=\varphi(b)$），保持运算，像为 $\operatorname{im}\varphi$。

典型应用——要证明 $G/N\cong H$，就构造一个满同态 $G\to H$ 使核为 $N$：

$$\mathrm{GL}_n(\R)/\mathrm{SL}_n(\R)\cong\R^\times,\qquad S_n/A_n\cong\Z/2\ (n\ge2),\qquad\Z/n\Z\cong\Z/n,\qquad\R/\Z\cong S^1.$$

对有限群，$|G|=|\ker\varphi|\cdot|\operatorname{im}\varphi|$；因此 $|\operatorname{im}\varphi|$ 同时整除 $|G|$ 和 $|H|$。

## 第二、第三同构定理与对应定理

**第二同构定理.** 设 $H\le G$，$N\trianglelefteq G$。则 $HN\le G$，$H\cap N\trianglelefteq H$，且

$$HN/N\cong H/(H\cap N).$$

（把 $H\to G/N$，$h\mapsto hN$ 套进第一同构定理：核是 $H\cap N$，像是 $HN/N$。）

**第三同构定理.** 设 $N\subseteq K$ 都是 $G$ 的正规子群，则 $K/N\trianglelefteq G/N$，且

$$(G/N)/(K/N)\cong G/K.$$

**对应定理.** $H\mapsto H/N$ 给出“$G$ 中包含 $N$ 的子群”与“$G/N$ 的子群”之间的一一对应，它保持包含关系、指数和正规性。

例如在 $\Z$ 中，包含 $12\Z$ 的子群是 $d\Z$（$d\mid12$），对应于 $\Z/12$ 的 $6$ 个子群。

## 单群

只有 $\{e\}$ 和自身两个正规子群的非平凡群称为**单群**，例如素数阶循环群 $\Z/p$。单群不能再通过“取商”分解，是搭建有限群的“原子”。

# 例题

## 例 1：数出所有同态

求从 $\Z/12$ 到 $\Z/8$ 的全部群同态。

### 解

$\Z/12$ 由 $1$ 生成，同态 $\varphi$ 由 $a=\varphi(1)\in\Z/8$ 完全决定：$\varphi(k)=ka$。

但 $a$ 不能任取。在 $\Z/12$ 中 $12\cdot1=0$，所以必须 $12a=\varphi(12\cdot1)=\varphi(0)=0$，即 $12a\equiv0\pmod8$，化简为 $4a\equiv0\pmod8$，$a$ 为偶数：$a\in\{0,2,4,6\}$。

反过来，对这样的 $a$，$k\mapsto ka$ 是良定义的（$k$ 改变 $12$ 的倍数时 $ka$ 不变）并且保持加法。

所以共有 $4$ 个同态。一般地，$\Z/m\to\Z/n$ 的同态恰有 $\gcd(m,n)$ 个。这里也能看到“阶只会变小”：$\varphi(1)$ 的阶必须整除 $12$ 和 $8$，即整除 $4$。

## 例 2：一个具体的商群

求 $D_4$ 的中心 $Z$，并判断商群 $D_4/Z$ 与 $\Z/4$ 和 Klein 四元群中的哪一个同构。

### 解

**中心.** $r^2$ 与 $r$ 可交换；又 $sr^2=r^{-2}s=r^2s$，所以 $r^2$ 与 $s$ 也可交换，从而与所有元素可交换。而 $r$、$r^3$ 不与 $s$ 交换（$rs=sr^{-1}\ne sr$），反射 $sr^i$ 不与 $r$ 交换。所以 $Z=\{e,r^2\}$。

**商群.** $|D_4/Z|=\frac82=4$，四个陪集为

$$Z=\{e,r^2\},\quad rZ=\{r,r^3\},\quad sZ=\{s,sr^2\},\quad srZ=\{sr,sr^3\}.$$

计算每个元素的平方：$(rZ)^2=r^2Z=Z$；$(sZ)^2=s^2Z=Z$；$(srZ)^2=(sr)^2Z=Z$。每个非单位元的阶都是 $2$，没有 $4$ 阶元。所以 $D_4/Z$ 不是循环群，它同构于 Klein 四元群。

注意 $rZ$ 的阶是 $2$，而 $r$ 的阶是 $4$：在商群中阶变小了。

## 例 3：用第一同构定理识别商群

证明 $\C^\times/S^1\cong\R_{>0}$，其中 $S^1=\{z\in\C\mid|z|=1\}$，$\R_{>0}$ 是正实数乘法群。

### 解

考虑映射 $\varphi:\C^\times\to\R_{>0}$，$\varphi(z)=|z|$。

- 同态：$|zw|=|z|\,|w|$。
- 满射：对任意 $t>0$，$\varphi(t)=t$。
- 核：$\ker\varphi=\{z\mid|z|=1\}=S^1$。

由第一同构定理，$\C^\times/S^1=\C^\times/\ker\varphi\cong\operatorname{im}\varphi=\R_{>0}$。

几何上，$S^1$ 的陪集 $zS^1$ 是以原点为圆心、半径为 $|z|$ 的圆；商群的元素是这些同心圆，它们由半径唯一确定。

# 易错点

- **以为正规性可传递。** $K\trianglelefteq N$，$N\trianglelefteq G$ 不能推出 $K\trianglelefteq G$。在 $D_4$ 中，$\{e,s\}\trianglelefteq\{e,s,r^2,sr^2\}\trianglelefteq D_4$，但 $\{e,s\}$ 在 $D_4$ 中不正规。
- **把 $gN=Ng$ 理解成逐元素交换。** 它只说集合相等：对每个 $n$ 存在 $n'$ 使 $gn=n'g$，$n'$ 未必等于 $n$。
- **对不正规的子群作“商群”。** 陪集集合 $G/H$ 总可以写，但只有 $H$ 正规时陪集乘法才良定义。
- **以为商群是子群。** $G/N$ 的元素是陪集，不是 $G$ 的元素。
- **以为由 $N$ 和 $G/N$ 能确定 $G$。** $\Z/4$ 与 Klein 四元群都有 $2$ 阶正规子群，商群也都是 $2$ 阶群，但二者不同构。

# 题库

## [tf] 难度1
阿贝尔群的每个子群都是正规子群。

= 对

### 解析
设 $N$ 是阿贝尔群 $G$ 的子群。对任意 $g\in G$，$n\in N$，$gng^{-1}=ngg^{-1}=n\in N$。所以 $gNg^{-1}=N$。

## [choice] 难度2
下列映射中，是群同态的是

- (x) $\det:\mathrm{GL}_2(\R)\to\R^\times$（$\R^\times$ 为非零实数乘法群）
- ( ) $f:(\R,+)\to(\R,+)$，$f(x)=x+1$
- ( ) $f:(\Z,+)\to(\Z,+)$，$f(n)=n^2$
- ( ) $f:(\R^\times,\cdot)\to(\R^\times,\cdot)$，$f(x)=2x$

### 解析
$\det(AB)=\det A\det B$，是同态。其余三个都不保持运算，也可以用“同态把单位元映到单位元”快速排除：$x\mapsto x+1$ 把 $0$ 映到 $1$；$x\mapsto2x$ 把 $1$ 映到 $2$。而 $n\mapsto n^2$ 虽然把 $0$ 映到 $0$，但 $(1+1)^2=4\ne1^2+1^2$。

## [fill] 难度2
从 $\Z/12$ 到 $\Z/18$ 的群同态共有 ____ 个。

= 6

### 解析
同态由 $a=\varphi(1)$ 决定，条件是 $12a\equiv0\pmod{18}$，即 $2a\equiv0\pmod3$，$3\mid a$。$a\in\{0,3,6,9,12,15\}$，共 $6=\gcd(12,18)$ 个。

## [multi] 难度3
下列子群中，是所在群的正规子群的有

- (x) $D_4$ 的旋转子群 $\langle r\rangle$
- (x) 任意群 $G$ 的中心 $Z(G)$
- ( ) $D_3$ 的子群 $\{e,s\}$（$s$ 是一个反射）
- (x) $\mathrm{SL}_2(\R)\le\mathrm{GL}_2(\R)$

### 解析
$\langle r\rangle$ 在 $D_4$ 中指数为 $2$，正规。中心的元素与一切元素交换，$gzg^{-1}=z$。$\mathrm{SL}_2(\R)$ 是同态 $\det$ 的核。$D_3$ 中 $rsr^{-1}=rs\cdot r^2=sr^2\cdot r^2=sr\notin\{e,s\}$，不正规。

## [choice] 难度3
商群 $(\Z/12)/\langle4\rangle$ 同构于

- ( ) $\Z/3$
- (x) $\Z/4$
- ( ) Klein 四元群
- ( ) $\Z/8$

### 解析
$\langle4\rangle=\{0,4,8\}$ 是 $3$ 阶子群，商群的阶为 $\frac{12}{3}=4$。循环群的商群仍是循环群（由生成元的陪集 $1+\langle4\rangle$ 生成），所以是 $\Z/4$ 而不是 Klein 四元群。选 $\Z/3$ 是把子群的阶当成了商群的阶。

## [tf] 难度3
设 $K\le N\le G$。若 $K\trianglelefteq N$ 且 $N\trianglelefteq G$，则 $K\trianglelefteq G$。

= 错

### 解析
反例：$G=D_4$，$N=\{e,s,r^2,sr^2\}$，$K=\{e,s\}$。$N$ 的指数为 $2$，在 $G$ 中正规；$N$ 是阿贝尔群，$K$ 在 $N$ 中正规。但 $rsr^{-1}=rs\cdot r^3=sr^{-1}r^3=sr^2\notin K$，$K$ 在 $G$ 中不正规。

## [choice] 难度4
设 $D_3$ 是 $6$ 阶二面体群。下列群中，**不可能**同构于 $D_3$ 的某个同态像的是

- ( ) 平凡群 $\{e\}$
- ( ) $\Z/2$
- (x) $\Z/3$
- ( ) $D_3$

### 解析
由第一同构定理，同态像同构于 $D_3/N$，$N$ 是正规子群。$D_3$ 的正规子群只有 $\{e\}$、$\langle r\rangle$、$D_3$（三个 $2$ 阶子群 $\{e,s\},\{e,sr\},\{e,sr^2\}$ 互相共轭，都不正规）。对应的商群为 $D_3$、$\Z/2$、$\{e\}$。要得到 $\Z/3$ 需要一个 $2$ 阶正规子群，但不存在。“$3$ 整除 $6$”并不够。

## [open] 难度3
证明：若 $H$ 是群 $G$ 的指数为 $2$ 的子群，则 $H$ 是 $G$ 的正规子群。

### 解析
$[G:H]=2$ 说明 $H$ 在 $G$ 中恰有两个左陪集，它们构成 $G$ 的划分。其中一个是 $H$ 本身，所以另一个只能是补集 $G\setminus H$。同理，右陪集也恰有两个：$H$ 和 $G\setminus H$。

任取 $g\in G$。

- 若 $g\in H$：$gH=H=Hg$。
- 若 $g\notin H$：$gH$ 是不同于 $H$ 的左陪集（因为 $g\in gH$ 而 $g\notin H$），所以 $gH=G\setminus H$；同理 $Hg=G\setminus H$。于是 $gH=Hg$。

两种情形都有 $gH=Hg$，所以 $H\trianglelefteq G$。

## [open] 难度4
设 $Z(G)$ 是群 $G$ 的中心。证明：若商群 $G/Z(G)$ 是循环群，则 $G$ 是阿贝尔群。

### 解析
记 $Z=Z(G)$。设 $G/Z$ 由陪集 $gZ$ 生成，即 $G/Z=\{g^kZ\mid k\in\Z\}$。

任取 $x,y\in G$。$xZ=g^iZ$、$yZ=g^jZ$ 对某些整数 $i,j$ 成立，所以存在 $z,w\in Z$ 使

$$x=g^iz,\qquad y=g^jw.$$

因为 $z,w$ 属于中心，可以与任何元素交换；而 $g$ 的幂之间也可交换。于是

$$xy=g^iz\,g^jw=g^ig^j\,zw=g^{i+j}zw,\qquad yx=g^jw\,g^iz=g^jg^i\,wz=g^{i+j}zw.$$

所以 $xy=yx$，$G$ 是阿贝尔群。

（此时 $Z=G$，$G/Z$ 实际上是平凡群。这个结论常以逆否形式使用：非阿贝尔群 $G$ 的 $G/Z(G)$ 不可能是循环群，特别地 $[G:Z(G)]$ 不可能是素数。）
