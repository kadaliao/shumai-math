---
id: u-alg-quotring
summary: 用理想构造商环，用同构定理识别商环；掌握环论的中国剩余定理和整环的分式域。
---

# 直觉

$\Z/n$ 可以这样理解：在 $\Z$ 里强行规定 $n=0$，其余运算规则照旧。同样的手法能用到任何环上。在 $\R[x]$ 里强行规定 $x^2+1=0$，$x$ 就成了一个平方等于 $-1$ 的东西，每个多项式都能化简成 $a+bx$ 的样子，这正是复数。“规定某些元素为零”的严格说法是对理想作**商环**；得到的环是不是某个熟悉的环，则由**同构定理**来回答。

数论里的中国剩余定理说：一个数模 $15$ 是多少，等价于它模 $3$、模 $5$ 的一对余数是多少。用环的语言写就是 $\Z/15\cong\Z/3\times\Z/5$。这个结论对一般的交换环和“互素”的理想同样成立，是把一个环拆成小块的基本工具。

商环把环变小，分式域则把环变大：$\Z$ 里不能除，但用一对整数 $(a,b)$ 表示 $\frac ab$，就造出了能除的 $\Q$。这套办法对任何整环都行得通。

# 讲解

## 商环

设 $I$ 是环 $R$ 的（双边）理想。$I$ 是加法群 $(R,+)$ 的子群，加法可交换，所以它自动是正规子群，商群 $R/I$ 由陪集 $a+I$ 组成，并且 $a+I=b+I\iff a-b\in I$。在陪集上再定义乘法

$$(a+I)(b+I)=ab+I.$$

要检查结果与代表元的选取无关。把 $a,b$ 换成 $a+i$、$b+j$（$i,j\in I$）：

$$(a+i)(b+j)=ab+(aj+ib+ij),$$

括号里的三项都在 $I$ 中，靠的正是理想的吸收性。所以**理想之于环，相当于正规子群之于群**：只有对理想才能作商。$R/I$ 称为 $R$ 模 $I$ 的**商环**，零元是 $I=0+I$，单位元是 $1+I$。陪集 $a+I$ 常简记为 $\overline a$。

## 环同态

设 $R,S$ 是环。映射 $f:R\to S$ 若满足

$$f(a+b)=f(a)+f(b),\qquad f(ab)=f(a)f(b),\qquad f(1_R)=1_S,$$

称为**环同态**；双射的环同态称为**环同构**，记 $R\cong S$。

- 核 $\ker f=\{a\in R\mid f(a)=0\}$ 是 $R$ 的理想：若 $a\in\ker f$，则 $f(ra)=f(r)f(a)=0$，$f(ar)=0$。
- 像 $\operatorname{im}f$ 是 $S$ 的子环。
- $f$ 是单射 $\iff\ker f=\{0\}$。
- 自然映射 $\pi:R\to R/I$，$a\mapsto a+I$ 是满同态，核恰为 $I$。所以“理想”与“环同态的核”是一回事。
- 域 $F$ 到非零环 $S$ 的同态一定是单射：$\ker f$ 是 $F$ 的理想，又因为 $f(1)=1\ne0$ 而不含 $1$，只能是 $\{0\}$。

| 同态 | 定义 | 核 |
| --- | --- | --- |
| $\Z\to\Z/n$ | $a\mapsto\overline a$ | $(n)$ |
| 赋值同态 $\R[x]\to\R$ | $f\mapsto f(c)$ | $(x-c)$ |
| $\R[x]\to\C$ | $f\mapsto f(\mathrm i)$ | $(x^2+1)$ |
| $\Z[x]\to(\Z/p)[x]$ | 各项系数模 $p$ | $(p)$ |

## 同构定理

**第一同构定理（同态基本定理）** 设 $f:R\to S$ 是环同态，则

$$R/\ker f\cong\operatorname{im}f,\qquad a+\ker f\mapsto f(a).$$

群的第一同构定理已经保证这是加法群的同构，只需再看它保持乘法和单位元，而这由 $f(ab)=f(a)f(b)$、$f(1)=1$ 立得。

用法很固定：要证明 $R/I\cong S$，就去找一个满同态 $R\to S$，再证明它的核恰好是 $I$。

- $\R[x]/(x-c)\cong\R$：赋值同态 $f\mapsto f(c)$ 是满的；由余数定理，$f(c)=0\iff(x-c)\mid f$，所以核是 $(x-c)$。
- $\R[x]/(x^2+1)\cong\C$：$f\mapsto f(\mathrm i)$ 是满的（$a+bx\mapsto a+b\mathrm i$）。用 $x^2+1$ 去除 $f$，得 $f=(x^2+1)q+(a+bx)$，于是 $f(\mathrm i)=a+b\mathrm i$，它等于 $0$ 当且仅当 $a=b=0$，即 $(x^2+1)\mid f$。

**对应定理** 设 $I$ 是 $R$ 的理想。$J\mapsto J/I$ 给出“$R$ 中包含 $I$ 的理想”与“$R/I$ 的理想”之间的一一对应，并且保持包含关系。

**第三同构定理** 设 $I\subseteq J$ 都是 $R$ 的理想，则 $(R/I)/(J/I)\cong R/J$。也就是说，分两步作商与一步作商结果相同。

**第二同构定理** 设 $S$ 是 $R$ 的子环，$I$ 是 $R$ 的理想，则 $S+I$ 是 $R$ 的子环，$S\cap I$ 是 $S$ 的理想，并且 $(S+I)/I\cong S/(S\cap I)$。

这些定理的证明都是在群的相应定理上补一句“映射还保持乘法”。

## 用商环判别素理想与极大理想

**定理** 设 $R$ 是交换环，$I\ne R$ 是理想。

1. $I$ 是素理想 $\iff R/I$ 是整环；
2. $I$ 是极大理想 $\iff R/I$ 是域。

证明：(1) 在 $R/I$ 中，$\overline a\,\overline b=\overline0$ 就是 $ab\in I$，$\overline a=\overline0$ 就是 $a\in I$。所以“$R/I$ 没有零因子”逐字翻译过来就是“$ab\in I$ 推出 $a\in I$ 或 $b\in I$”。

(2) 由对应定理，$R/I$ 的理想对应 $R$ 中包含 $I$ 的理想。$I$ 极大 $\iff$ 包含 $I$ 的理想只有 $I$ 和 $R$ $\iff$ $R/I$ 只有零理想和它自身两个理想 $\iff$ $R/I$ 是域（上一篇的结论）。

域都是整环，所以“极大理想是素理想”也随之重新得到。几个例子：

| 理想 | 商环 | 结论 |
| --- | --- | --- |
| $(p)\subseteq\Z$，$p$ 为素数 | $\Z/p$，域 | 极大 |
| $(x)\subseteq\Z[x]$ | $\Z$，整环而非域 | 素而不极大 |
| $(2,x)\subseteq\Z[x]$ | $\Z/2$，域 | 极大 |
| $(x^2+1)\subseteq\R[x]$ | $\C$，域 | 极大 |
| $(x^2-1)\subseteq\R[x]$ | 有零因子 $\overline{x-1}\cdot\overline{x+1}=\overline0$ | 不是素理想 |

## 直积与中国剩余定理

环 $R_1$、$R_2$ 的**直积** $R_1\times R_2$ 是全体有序对 $(a_1,a_2)$，加法和乘法都按分量进行，单位元是 $(1,1)$。只要 $R_1,R_2$ 都不是零环，直积就不是整环：$(1,0)\cdot(0,1)=(0,0)$。

设 $R$ 是交换环。理想 $I,J$ 如果满足 $I+J=R$，即存在 $u\in I$、$v\in J$ 使 $u+v=1$，就称 $I$ 与 $J$ **互素**。在 $\Z$ 中 $(m)+(n)=(\gcd(m,n))$，所以这正是 $\gcd(m,n)=1$。

**中国剩余定理** 设 $I,J$ 是交换环 $R$ 的互素理想，则

1. $I\cap J=IJ$；
2. $a+IJ\mapsto(a+I,\ a+J)$ 是环同构 $R/IJ\cong R/I\times R/J$。

证明：考虑环同态 $\varphi:R\to R/I\times R/J$，$\varphi(a)=(a+I,\ a+J)$，它的核是 $I\cap J$。取 $u\in I$、$v\in J$ 使 $u+v=1$。

- $\varphi$ 是满射：对任意 $(a+I,\ b+J)$，令 $x=av+bu$。模 $I$ 时 $u\equiv0$、$v\equiv1$，所以 $x\equiv a$；模 $J$ 时 $v\equiv0$、$u\equiv1$，所以 $x\equiv b$。
- $I\cap J\subseteq IJ$：若 $x\in I\cap J$，则 $x=xu+xv$，其中 $xu$（$x\in J$，$u\in I$）与 $xv$（$x\in I$，$v\in J$）都在 $IJ$ 中。反向的包含 $IJ\subseteq I\cap J$ 总是成立的。

由第一同构定理即得结论。对两两互素的理想 $I_1,\dots,I_n$，归纳可得 $R/(I_1\cdots I_n)\cong R/I_1\times\cdots\times R/I_n$。

取 $R=\Z$：当 $\gcd(m,n)=1$ 时

$$\Z/mn\cong\Z/m\times\Z/n,\qquad a\mapsto(a\bmod m,\ a\bmod n).$$

“满射”就是同余方程组 $x\equiv a\pmod m$、$x\equiv b\pmod n$ 有解，“单射”就是解模 $mn$ 唯一。直积中一个元素可逆当且仅当每个分量可逆，所以两边的单位群也同构：$(\Z/mn)^\times\cong(\Z/m)^\times\times(\Z/n)^\times$，数一数元素个数便得到 $\varphi(mn)=\varphi(m)\varphi(n)$。

## 分式域

设 $R$ 是整环。在集合 $\{(a,b)\mid a,b\in R,\ b\ne0\}$ 上规定

$$(a,b)\sim(c,d)\iff ad=bc.$$

这是一个等价关系。传递性要用到整环的消去律：若 $ad=bc$、$cf=de$，则 $adf=bcf=bde$，即 $d(af-be)=0$，而 $d\ne0$，所以 $af=be$。$(a,b)$ 所在的等价类记作 $\frac ab$，并定义

$$\frac ab+\frac cd=\frac{ad+bc}{bd},\qquad\frac ab\cdot\frac cd=\frac{ac}{bd}.$$

因为 $R$ 是整环，$bd\ne0$。可以验证这两个运算与代表元的选取无关，全体等价类构成一个域：零元是 $\frac01$，单位元是 $\frac11$，非零元 $\frac ab$（$a\ne0$）的逆是 $\frac ba$。它称为 $R$ 的**分式域**，记作 $\operatorname{Frac}(R)$。

- $a\mapsto\frac a1$ 是单同态，于是可以把 $R$ 看成 $\operatorname{Frac}(R)$ 的子环。
- **最小性**：若 $f:R\to F$ 是到某个域 $F$ 的单同态，那么 $\frac ab\mapsto f(a)f(b)^{-1}$ 是唯一一个把 $f$ 扩充到 $\operatorname{Frac}(R)$ 上的域同态。所以任何包含 $R$ 的域都包含 $\operatorname{Frac}(R)$ 的一个副本，分式域是包含 $R$ 的最小的域。

| 整环 $R$ | $\operatorname{Frac}(R)$ |
| --- | --- |
| $\Z$ | $\Q$ |
| 域 $F$ | $F$ 自身 |
| $F[x]$（$F$ 为域） | 有理函数域 $F(x)$，元素为 $\frac{f(x)}{g(x)}$，$g\ne0$ |
| $\Z[\mathrm i]$ | $\Q(\mathrm i)=\{a+b\mathrm i\mid a,b\in\Q\}$ |

“整环”这个条件去不掉：如果 $ab=0$ 而 $a,b\ne0$，并且 $a$ 在某个更大的环里可逆，那么 $b=a^{-1}ab=0$，矛盾。有零因子的环不可能嵌入任何域。

# 例题

## 例 1：$\Z[\mathrm i]/(2+\mathrm i)\cong\Z/5$

证明 $\Z[\mathrm i]/(2+\mathrm i)\cong\Z/5$，从而 $(2+\mathrm i)$ 是 $\Z[\mathrm i]$ 的极大理想。

### 解

**先猜。** 在商环里 $2+\mathrm i=0$，即 $\mathrm i=-2$；而 $\mathrm i^2=-1$ 要求 $4=-1$，即 $5=0$。所以商环应当是 $\Z/5$，其中 $\mathrm i$ 对应 $-2$。

**构造同态。** 定义 $\varphi:\Z[\mathrm i]\to\Z/5$，$\varphi(a+b\mathrm i)=\overline{a-2b}$。它保持加法，$\varphi(1)=\overline1$。验证乘法：$(a+b\mathrm i)(c+d\mathrm i)=(ac-bd)+(ad+bc)\mathrm i$，它的像是 $\overline{ac-bd-2ad-2bc}$；另一方面

$$(a-2b)(c-2d)=ac-2ad-2bc+4bd,$$

两者相差 $5bd$，在 $\Z/5$ 中相等。所以 $\varphi$ 是环同态。它是满射，因为 $\varphi(a)=\overline a$ 对每个整数 $a$ 成立。

**求核。** $\varphi(2+\mathrm i)=\overline{2-2}=\overline0$，所以 $(2+\mathrm i)\subseteq\ker\varphi$。反过来，设 $a+b\mathrm i\in\ker\varphi$，即 $a-2b=5k$。那么

$$a+b\mathrm i=b(2+\mathrm i)+5k=b(2+\mathrm i)+k(2+\mathrm i)(2-\mathrm i)\in(2+\mathrm i).$$

所以 $\ker\varphi=(2+\mathrm i)$。

**结论。** 由第一同构定理，$\Z[\mathrm i]/(2+\mathrm i)\cong\Z/5$。$\Z/5$ 是域，所以 $(2+\mathrm i)$ 是极大理想。

## 例 2：三个二维的商环

证明 $\R[x]/(x^2-1)\cong\R\times\R$，写出与 $(1,0)$、$(0,1)$ 对应的元素；并把它与 $\R[x]/(x^2+1)$、$\R[x]/(x^2)$ 作比较。

### 解

理想 $(x-1)$ 与 $(x+1)$ 互素，因为 $\frac12(x+1)-\frac12(x-1)=1$；它们的积是 $(x^2-1)$。由中国剩余定理和 $\R[x]/(x\mp1)\cong\R$，

$$\R[x]/(x^2-1)\cong\R[x]/(x-1)\times\R[x]/(x+1)\cong\R\times\R,\qquad\overline f\mapsto(f(1),\ f(-1)).$$

与 $(1,0)$ 对应的元素要满足 $f(1)=1$、$f(-1)=0$，可取 $e_1=\overline{\tfrac12(x+1)}$；与 $(0,1)$ 对应的是 $e_2=\overline{\tfrac12(1-x)}$。在商环里 $\overline x^2=\overline1$，直接验证：

$$e_1+e_2=\overline1,\qquad e_1e_2=\overline{\tfrac14(1-x^2)}=\overline0,\qquad e_1^2=\overline{\tfrac14(x^2+2x+1)}=\overline{\tfrac14(2x+2)}=e_1.$$

三个商环作为实向量空间都是二维的（基为 $\overline1,\overline x$），环结构却各不相同：

| 商环 | $\overline x$ 满足 | 性质 |
| --- | --- | --- |
| $\R[x]/(x^2+1)$ | $\overline x^2=-1$ | 同构于 $\C$，是域 |
| $\R[x]/(x^2-1)$ | $\overline x^2=1$ | 同构于 $\R\times\R$，有零因子 $e_1e_2=0$，但没有非零的幂零元 |
| $\R[x]/(x^2)$ | $\overline x^2=0$ | $\overline x\ne0$ 而 $\overline x^2=0$，有非零的幂零元 |

差别来自模掉的多项式的分解方式：不可约、两个不同的一次因式、一个重因式。

## 例 3：分两步作商

求商环 $\Z[x]/(3,\ x^2+1)$ 的元素个数，并判断它是不是域。

### 解

**第一步，先模掉 $3$。** “各项系数模 $3$”是 $\Z[x]\to(\Z/3)[x]$ 的满同态，核是 $(3)$，所以 $\Z[x]/(3)\cong(\Z/3)[x]$。理想 $(3,x^2+1)$ 包含 $(3)$，它在 $(\Z/3)[x]$ 中对应的理想是 $(x^2+1)$。由第三同构定理，

$$\Z[x]/(3,\ x^2+1)\cong(\Z/3)[x]/(x^2+1).$$

**第二步，数元素。** $x^2+1$ 的首项系数是 $1$，可以用它作带余除法，所以右边每个元素唯一地写成 $a+b\overline x$，$a,b\in\Z/3$，共 $9$ 个元素。

**第三步，判断是否为域。** 设 $(a,b)\ne(0,0)$。利用 $\overline x^2=-1$，

$$(a+b\overline x)(a-b\overline x)=a^2-b^2\overline x^2=a^2+b^2.$$

在 $\Z/3$ 中平方数只有 $0$ 和 $1$，$a,b$ 不全为零时 $a^2+b^2$ 等于 $1$ 或 $2$，是 $\Z/3$ 的单位。于是 $(a+b\overline x)^{-1}=(a^2+b^2)^{-1}(a-b\overline x)$，每个非零元可逆。

结论：$\Z[x]/(3,x^2+1)$ 是一个有 $9$ 个元素的域，$(3,x^2+1)$ 是 $\Z[x]$ 的极大理想。

对比：把 $3$ 换成 $5$，在 $\Z/5$ 中 $x^2+1=(x-2)(x+2)$，两个因式互素，由中国剩余定理 $(\Z/5)[x]/(x^2+1)\cong\Z/5\times\Z/5$，不是域。

# 易错点

- **对子环作商。** 商环只能对理想作。$\Z$ 是 $\Q$ 的子环而不是理想，陪集的乘法没有意义：$\frac12$ 与 $\frac32$ 在同一个陪集里，但 $\frac12\cdot\frac12=\frac14$ 与 $\frac32\cdot\frac12=\frac34$ 不在同一个陪集里。
- **忘记检查 $f(1)=1$。** $\Z\to\Z\times\Z$，$a\mapsto(a,0)$ 保持加法和乘法，但把 $1$ 送到 $(1,0)\ne(1,1)$，按本课程的约定不是环同态。
- **用中国剩余定理时漏掉“互素”。** $\Z/4\not\cong\Z/2\times\Z/2$；$I\cap J=IJ$ 也需要互素，例如 $(2)\cap(2)=(2)\ne(4)$。
- **把素理想与极大理想的判别记反。** 商环是整环对应素理想，商环是域对应极大理想。$\Z[x]/(x)\cong\Z$ 是整环而不是域，所以 $(x)$ 只是素理想。
- **对非整环构造“分式域”。** $\Z/6$ 有零因子，不能嵌入任何域。
- **忽略分式写法不唯一。** $\frac ab=\frac cd$ 的含义是 $ad=bc$；在分式上定义运算或映射时，都要检查与写法无关。

# 题库

## [tf] 难度1
设 $f:R\to S$ 是环同态，则 $\ker f$ 是 $R$ 的理想。

= 对

### 解析
$\ker f$ 是加法群同态的核，对减法封闭。再看吸收性：若 $a\in\ker f$，$r\in R$，则 $f(ra)=f(r)f(a)=f(r)\cdot0=0$，同理 $f(ar)=0$，所以 $ra,ar\in\ker f$。

## [choice] 难度1
赋值同态 $\R[x]\to\R$，$f\mapsto f(2)$ 的核是

- (x) $(x-2)$
- ( ) $(x+2)$
- ( ) $(2)$
- ( ) $\{0\}$

### 解析
核由满足 $f(2)=0$ 的多项式组成。由余数定理，$f(2)=0$ 当且仅当 $(x-2)\mid f$，所以核是主理想 $(x-2)$。$(x+2)$ 是在 $-2$ 处取值为零的多项式；$(2)$ 在 $\R[x]$ 中含有单位 $2$，等于整个环；核不是 $\{0\}$，因为 $x-2$ 就在核里。

## [choice] 难度2
商环 $\R[x]/(x^2+1)$ 同构于

- (x) $\C$
- ( ) $\R\times\R$
- ( ) $\R$
- ( ) $\R[x]$

### 解析
同态 $f\mapsto f(\mathrm i)$ 把 $\R[x]$ 满射到 $\C$，核是 $(x^2+1)$，由第一同构定理商环同构于 $\C$。$\R\times\R$ 是 $\R[x]/(x^2-1)$（那里 $x^2-1$ 能分解成两个互素的因式）；$\R$ 是模掉一次多项式的结果。

## [fill] 难度2
商环 $\Z[\mathrm i]/(3)$ 的元素个数是 ____。

= 9

### 解析
理想 $(3)=\{3c+3d\mathrm i\mid c,d\in\Z\}$，所以 $a+b\mathrm i$ 与 $a'+b'\mathrm i$ 在同一个陪集里当且仅当 $3\mid a-a'$ 且 $3\mid b-b'$。陪集由 $(a\bmod3,\ b\bmod3)$ 决定，共 $3\times3=9$ 个。

## [choice] 难度2
在环同构 $\Z/6\cong\Z/2\times\Z/3$，$a\mapsto(a\bmod2,\ a\bmod3)$ 之下，元素 $5$ 对应

- (x) $(1,2)$
- ( ) $(2,1)$
- ( ) $(1,1)$
- ( ) $(0,2)$

### 解析
$5$ 除以 $2$ 余 $1$，除以 $3$ 余 $2$，所以对应 $(1,2)$。也可以看成 $5=-1$，对应 $(-1,-1)=(1,2)$。$(2,1)$ 是把两个分量的顺序弄反了。

## [tf] 难度2
作为环，$\Z/4\cong\Z/2\times\Z/2$。

= 错

### 解析
中国剩余定理要求两个模互素，$2$ 与 $2$ 不互素。事实上两者连加法群都不同构：$\Z/4$ 中 $1$ 的加法阶是 $4$，而 $\Z/2\times\Z/2$ 中每个元素加两次都得零。也可以看幂零元：$\Z/4$ 中 $2\ne0$ 而 $2^2=0$，$\Z/2\times\Z/2$ 中没有非零的幂零元。

## [multi] 难度3
下列商环中是域的有

- (x) $\Z/(7)$
- (x) $\R[x]/(x^2+1)$
- ( ) $\Z[x]/(x)$
- ( ) $\R[x]/(x^2-1)$

### 解析
$7$ 是素数，$\Z/7$ 是域。$\R[x]/(x^2+1)\cong\C$ 是域。$\Z[x]/(x)\cong\Z$（赋值 $f\mapsto f(0)$），是整环而不是域。$\R[x]/(x^2-1)$ 中 $\overline{x-1}\cdot\overline{x+1}=\overline0$ 而两个因子都非零，有零因子，连整环都不是。

## [tf] 难度3
设 $R$ 是交换环，$I\ne R$ 是 $R$ 的理想。若 $R/I$ 是整环，则 $I$ 是极大理想。

= 错

### 解析
$R/I$ 是整环只说明 $I$ 是素理想；$I$ 极大需要 $R/I$ 是域。反例：$R=\Z[x]$，$I=(x)$，$R/I\cong\Z$ 是整环，但 $(x)\subsetneq(2,x)\subsetneq\Z[x]$，$(x)$ 不是极大理想。

## [fill] 难度3
在环同构 $\Z/35\cong\Z/5\times\Z/7$，$a\mapsto(a\bmod5,\ a\bmod7)$ 之下，与 $(1,0)$ 对应的元素是 ____（写成 $0$ 到 $34$ 之间的整数）。

= 21

### 解析
要找 $a$ 满足 $a\equiv1\pmod5$、$a\equiv0\pmod7$。$7$ 的倍数 $0,7,14,21,28$ 模 $5$ 依次余 $0,2,4,1,3$，所以 $a=21$。照搬定理证明里的构造也行：$1=15-14$，$u=15\in(5)$，$v=-14\in(7)$，$x=1\cdot v+0\cdot u=-14\equiv21\pmod{35}$。

## [choice] 难度3
整环 $\Z[x]$ 的分式域是

- (x) 有理系数的有理函数域 $\Q(x)$
- ( ) 有理系数的多项式环 $\Q[x]$
- ( ) $\Z[x]$ 自身
- ( ) 实系数的有理函数域 $\R(x)$

### 解析
$\Z[x]$ 的分式是 $\frac fg$（$f,g\in\Z[x]$，$g\ne0$），它们都在 $\Q(x)$ 中；反过来 $\Q(x)$ 的任何元素 $\frac fg$（$f,g\in\Q[x]$）分子分母同乘一个公分母整数后就成了整系数多项式之比。所以分式域是 $\Q(x)$。$\Q[x]$ 和 $\Z[x]$ 都不是域（$x$ 没有逆）。$\R(x)$ 虽然是包含 $\Z[x]$ 的域，但太大了：分式域只含整系数多项式之比，其中没有 $\sqrt2$ 这样的常数。

## [choice] 难度4
商环 $\Z[x]/(2,\ x^2+x+1)$ 是

- (x) 有 $4$ 个元素的域
- ( ) 与 $\Z/4$ 同构的环
- ( ) 与 $\Z/2\times\Z/2$ 同构的环
- ( ) 有 $2$ 个元素的域

### 解析
先模 $2$ 再模 $x^2+x+1$：由第三同构定理，商环同构于 $(\Z/2)[x]/(x^2+x+1)$，元素是 $0,\ 1,\ \overline x,\ \overline x+1$，共 $4$ 个。由 $\overline x^2+\overline x+1=0$ 得 $\overline x(\overline x+1)=-1=1$，所以 $\overline x$ 与 $\overline x+1$ 互为逆元，每个非零元可逆，这是一个 $4$ 元域。它不同构于 $\Z/4$（那里 $1+1\ne0$，且 $2$ 是零因子），也不同构于 $\Z/2\times\Z/2$（那里 $(1,0)(0,1)=0$，有零因子）。

## [fill] 难度4
环 $\Z/30$ 中满足 $e^2=e$ 的元素 $e$ 共有 ____ 个。

= 8

### 解析
由中国剩余定理 $\Z/30\cong\Z/2\times\Z/3\times\Z/5$，$e^2=e$ 等价于每个分量都满足 $e_i^2=e_i$。三个分量所在的环都是域，在域中 $e_i(e_i-1)=0$ 只有 $e_i=0$ 或 $1$ 两个解，所以共有 $2\times2\times2=8$ 个。它们是 $0,1,6,10,15,16,21,25$，例如 $6^2=36=6$，$16^2=256=8\times30+16$。只想到 $0$ 和 $1$ 是把 $\Z/30$ 当成了整环。

## [open] 难度3
证明 $\Z[x]/(x^2+1)\cong\Z[\mathrm i]$，并由此说明 $(x^2+1)$ 是 $\Z[x]$ 的素理想，但不是极大理想。

### 解析
定义 $\varphi:\Z[x]\to\Z[\mathrm i]$，$\varphi(f)=f(\mathrm i)$。赋值保持加法、乘法和 $1$，是环同态；$\varphi(a+bx)=a+b\mathrm i$，所以是满射。

求核。显然 $x^2+1\in\ker\varphi$，故 $(x^2+1)\subseteq\ker\varphi$。反过来设 $f(\mathrm i)=0$。$x^2+1$ 的首项系数是 $1$，在 $\Z[x]$ 中可以用它作带余除法：$f=(x^2+1)q+(a+bx)$，$q\in\Z[x]$，$a,b\in\Z$。代入 $\mathrm i$ 得 $0=f(\mathrm i)=a+b\mathrm i$，所以 $a=b=0$，$f\in(x^2+1)$。于是 $\ker\varphi=(x^2+1)$。

由第一同构定理，$\Z[x]/(x^2+1)\cong\Z[\mathrm i]$。

$\Z[\mathrm i]$ 是 $\C$ 的子环，没有零因子，是整环，所以 $(x^2+1)$ 是素理想。$\Z[\mathrm i]$ 不是域：$2$ 的逆 $\frac12$ 不在 $\Z[\mathrm i]$ 中。所以 $(x^2+1)$ 不是极大理想。（例 3 给出了一个包含它的极大理想 $(3,x^2+1)$。）

## [open] 难度4
设 $R$ 是交换环，$e\in R$ 满足 $e^2=e$。证明：(1) $Re=\{re\mid r\in R\}$ 关于 $R$ 的加法和乘法构成一个以 $e$ 为单位元的环；(2) $R\cong Re\times R(1-e)$。

### 解析
(1) $re-se=(r-s)e$，$(re)(se)=rse^2=(rs)e$，所以 $Re$ 对减法和乘法封闭；结合律、交换律、分配律从 $R$ 继承。$e=1\cdot e\in Re$，并且 $e\cdot(re)=re^2=re$，所以 $e$ 是 $Re$ 的乘法单位元。

(2) 先注意 $1-e$ 也满足 $(1-e)^2=1-2e+e^2=1-e$，并且 $e(1-e)=e-e^2=0$。由 (1)，$Re$ 与 $R(1-e)$ 分别是以 $e$、$1-e$ 为单位元的环。

定义 $\varphi:R\to Re\times R(1-e)$，$\varphi(a)=(ae,\ a(1-e))$。

- 同态：加法显然保持。乘法：$(ab)e=abe^2=(ae)(be)$，同理 $(ab)(1-e)=(a(1-e))(b(1-e))$。单位元：$\varphi(1)=(e,\ 1-e)$，正是直积的单位元。
- 单射：若 $ae=0$ 且 $a(1-e)=0$，则 $a=ae+a(1-e)=0$。
- 满射：任给 $(xe,\ y(1-e))$，取 $a=xe+y(1-e)$。则 $ae=xe^2+y(1-e)e=xe$，$a(1-e)=xe(1-e)+y(1-e)^2=y(1-e)$，所以 $\varphi(a)=(xe,\ y(1-e))$。

因此 $\varphi$ 是环同构。例 2 中的 $e_1$ 与 $e_2=1-e_1$ 就是这样一对元素，它们把 $\R[x]/(x^2-1)$ 拆成了 $\R\times\R$。
