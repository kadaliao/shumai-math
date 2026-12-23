---
id: m-num-radical
summary: 掌握二次根式的性质，会化成最简二次根式，进行加减乘除运算和分母有理化。
---

# 直觉

面积为 $8$ 的正方形，边长是 $\sqrt8$；面积为 $2$ 的正方形，边长是 $\sqrt2$。把大正方形横竖各切一刀，正好分成 $4$ 个面积为 $2$ 的小正方形，所以大正方形的边长是小正方形边长的 $2$ 倍：

$$\sqrt8=2\sqrt2.$$

这说明带根号的数也有“化简”一说，就像分数 $\frac48$ 可以化成 $\frac12$。再进一步，$\sqrt8+\sqrt2$ 可以像 $2a+a$ 那样合并成 $3\sqrt2$，而 $\sqrt2+\sqrt3$ 却像 $a+b$ 一样合并不了。

本节要建立的，就是带根号的式子的一整套运算规则。你会发现它和整式的运算非常像：$\sqrt2$、$\sqrt3$ 就像不同的字母，合并同类项、分配律、乘法公式全部照用。

# 讲解

## 二次根式的概念

形如 $\sqrt a\ (a\geqslant0)$ 的式子叫做二次根式。它有**双重非负性**：

- 被开方数 $a\geqslant0$（否则没有意义）；
- 结果 $\sqrt a\geqslant0$（它是算术平方根）。

例如 $\sqrt{x-2}$ 有意义的条件是 $x-2\geqslant0$，即 $x\geqslant2$。

## 两条基本性质

$$\left(\sqrt a\right)^2=a\ (a\geqslant0),\qquad\sqrt{a^2}=|a|=\begin{cases}a, & a\geqslant0\\ -a, & a<0\end{cases}$$

第一条是算术平方根的定义。第二条要小心：先平方再开方，结果一定是非负数，所以 $\sqrt{(-3)^2}=\sqrt9=3=|-3|$，而不是 $-3$。

## 乘除法则

$$\sqrt a\cdot\sqrt b=\sqrt{ab}\ (a\geqslant0,\ b\geqslant0),\qquad\frac{\sqrt a}{\sqrt b}=\sqrt{\frac ab}\ (a\geqslant0,\ b>0).$$

为什么成立？因为 $\left(\sqrt a\cdot\sqrt b\right)^2=\left(\sqrt a\right)^2\left(\sqrt b\right)^2=ab$，而且 $\sqrt a\cdot\sqrt b\geqslant0$，所以它就是 $ab$ 的算术平方根。

把法则反过来用，就能化简：$\sqrt{48}=\sqrt{16\times3}=\sqrt{16}\times\sqrt3=4\sqrt3$。

注意：没有 $\sqrt{a+b}=\sqrt a+\sqrt b$ 这样的法则，例如 $\sqrt{9+16}=5$，而 $\sqrt9+\sqrt{16}=7$。

## 最简二次根式

满足下面两条的二次根式叫做**最简二次根式**：

- 被开方数不含分母；
- 被开方数中不含能开得尽方的因数或因式。

$\sqrt8$（含因数 $4$）、$\sqrt{\frac12}$（含分母）都不是最简的；$\sqrt6$、$\sqrt{10}$ 是最简的。运算的结果都要化成最简二次根式。

## 加减法

先把每个二次根式化成最简二次根式，再把被开方数相同的（叫同类二次根式）合并，方法和合并同类项一样：

$$\sqrt8+\sqrt{18}=2\sqrt2+3\sqrt2=5\sqrt2.$$

被开方数不同的最简二次根式不能合并。

## 分母有理化

把分母中的根号化去，叫做分母有理化。

- 分母是单独的 $\sqrt a$：分子、分母同乘 $\sqrt a$，如 $\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$；
- 分母是 $\sqrt a\pm\sqrt b$：分子、分母同乘 $\sqrt a\mp\sqrt b$，利用平方差公式，如

$$\frac{1}{\sqrt3-\sqrt2}=\frac{\sqrt3+\sqrt2}{\left(\sqrt3-\sqrt2\right)\left(\sqrt3+\sqrt2\right)}=\frac{\sqrt3+\sqrt2}{3-2}=\sqrt3+\sqrt2.$$

# 例题

## 例 1：化简二次根式

化简：（1）$\sqrt{48}$；（2）$\sqrt{\frac23}$；（3）$\sqrt{\left(1-\sqrt2\right)^2}$。

### 解

（1）把被开方数分解出最大的平方因数：$48=16\times3$，所以 $\sqrt{48}=4\sqrt3$。

（2）被开方数含分母，把分子、分母同乘 $3$，使分母成为平方数：

$$\sqrt{\frac23}=\sqrt{\frac{6}{9}}=\frac{\sqrt6}{3}.$$

（3）用 $\sqrt{a^2}=|a|$：$\sqrt{\left(1-\sqrt2\right)^2}=\left|1-\sqrt2\right|$。因为 $\sqrt2>1$，$1-\sqrt2$ 是负数，它的绝对值是它的相反数，所以结果是 $\sqrt2-1$。

## 例 2：二次根式的加减

计算：$\sqrt{27}-\sqrt{12}+\sqrt{\frac13}$。

### 解

**第一步，全部化成最简二次根式。**

$$\sqrt{27}=3\sqrt3,\qquad\sqrt{12}=2\sqrt3,\qquad\sqrt{\frac13}=\sqrt{\frac39}=\frac{\sqrt3}{3}.$$

**第二步，合并同类二次根式。**

$$3\sqrt3-2\sqrt3+\frac{\sqrt3}{3}=\left(3-2+\frac13\right)\sqrt3=\frac{4\sqrt3}{3}.$$

## 例 3：乘法公式与分母有理化

计算：（1）$\left(\sqrt5+\sqrt3\right)\left(\sqrt5-\sqrt3\right)-\left(\sqrt2-1\right)^2$；（2）$\frac{2}{\sqrt3-1}$。

### 解

（1）前一部分用平方差公式，后一部分用完全平方公式：

$$\left(\sqrt5\right)^2-\left(\sqrt3\right)^2=5-3=2,\qquad\left(\sqrt2-1\right)^2=2-2\sqrt2+1=3-2\sqrt2.$$

原式 $=2-\left(3-2\sqrt2\right)=2\sqrt2-1$。

（2）分子、分母同乘 $\sqrt3+1$：

$$\frac{2}{\sqrt3-1}=\frac{2\left(\sqrt3+1\right)}{\left(\sqrt3-1\right)\left(\sqrt3+1\right)}=\frac{2\left(\sqrt3+1\right)}{3-1}=\sqrt3+1.$$

# 易错点

- 认为 $\sqrt{a^2}=a$。只有 $a\geqslant0$ 时才对；一般地 $\sqrt{a^2}=|a|$，如 $\sqrt{(-3)^2}=3$。
- 把根号“分配”到加法上：$\sqrt2+\sqrt3\ne\sqrt5$，$\sqrt{a^2+b^2}\ne a+b$。
- 没有化成最简就判断“不能合并”：$\sqrt8$ 与 $\sqrt2$ 看上去不同，化简后 $\sqrt8=2\sqrt2$，可以合并。
- 合并时把根号部分也算进去：$2\sqrt3-\sqrt3=\sqrt3$，不是 $2$。
- 求取值范围时漏掉等号或漏掉分母的限制：$\sqrt{x-2}$ 要求 $x\geqslant2$；$\frac{1}{\sqrt{x-2}}$ 要求 $x>2$。

# 题库

## [choice] 难度1
若二次根式 $\sqrt{x-2}$ 有意义，则 $x$ 的取值范围是

- (x) $x\geqslant2$
- ( ) $x>2$
- ( ) $x\leqslant2$
- ( ) $x\ne2$

### 解析
被开方数必须是非负数：$x-2\geqslant0$，所以 $x\geqslant2$。被开方数可以等于 $0$（$\sqrt0=0$），所以 $x=2$ 是允许的，选 $x>2$ 是漏了等号。

## [fill] 难度1
计算：$\left(\sqrt7\right)^2=$ ____

= 7

### 解析
$\sqrt7$ 表示平方等于 $7$ 的那个正数，所以它的平方就是 $7$。一般地，$\left(\sqrt a\right)^2=a\ (a\geqslant0)$。

## [tf] 难度2
当 $a<0$ 时，$\sqrt{a^2}=-a$。

= 对

### 解析
一般地 $\sqrt{a^2}=|a|$。当 $a<0$ 时，$|a|=-a$，所以 $\sqrt{a^2}=-a$。这里的 $-a$ 是一个正数，并不违背“算术平方根是非负数”。例如 $a=-3$ 时，$\sqrt{(-3)^2}=\sqrt9=3=-(-3)$。写成 $\sqrt{a^2}=a$ 才是错的。

## [choice] 难度2
下列二次根式中，是最简二次根式的是

- ( ) $\sqrt8$
- ( ) $\sqrt{\frac12}$
- (x) $\sqrt6$
- ( ) $\sqrt{27}$

### 解析
最简二次根式的被开方数不含分母，也不含能开得尽方的因数。$\sqrt8=2\sqrt2$（含因数 $4$），$\sqrt{27}=3\sqrt3$（含因数 $9$），$\sqrt{\frac12}=\frac{\sqrt2}{2}$（含分母），都不是最简的。$6=2\times3$，没有平方因数，$\sqrt6$ 是最简二次根式。

## [choice] 难度3
下列计算正确的是

- ( ) $\sqrt2+\sqrt3=\sqrt5$
- ( ) $2\sqrt3-\sqrt3=2$
- (x) $\sqrt6\div\sqrt2=\sqrt3$
- ( ) $\sqrt8=4\sqrt2$

### 解析
$\sqrt6\div\sqrt2=\sqrt{6\div2}=\sqrt3$，正确。$\sqrt2$ 与 $\sqrt3$ 被开方数不同，不能合并；$2\sqrt3-\sqrt3=(2-1)\sqrt3=\sqrt3$；$\sqrt8=\sqrt{4\times2}=2\sqrt2$，开方出来的是 $\sqrt4=2$ 而不是 $4$。

## [multi] 难度3
下列二次根式中，化简后能与 $\sqrt2$ 合并的有

- (x) $\sqrt8$
- ( ) $\sqrt{12}$
- (x) $\sqrt{\frac12}$
- ( ) $\sqrt{20}$

### 解析
先都化成最简二次根式：$\sqrt8=2\sqrt2$，$\sqrt{12}=2\sqrt3$，$\sqrt{\frac12}=\frac{\sqrt2}{2}$，$\sqrt{20}=2\sqrt5$。被开方数是 $2$ 的才能与 $\sqrt2$ 合并，所以是 $\sqrt8$ 和 $\sqrt{\frac12}$。

## [fill] 难度3
已知 $x=\sqrt3+1$，则 $x^2-2x-3$ 的值是 ____

= -1

### 解析
先配方再代入比较简便：$x^2-2x-3=(x-1)^2-4$。由 $x=\sqrt3+1$ 得 $x-1=\sqrt3$，所以原式 $=\left(\sqrt3\right)^2-4=3-4=-1$。直接代入也可以：$x^2=4+2\sqrt3$，$2x=2\sqrt3+2$，$x^2-2x-3=4+2\sqrt3-2\sqrt3-2-3=-1$。

## [choice] 难度4
已知实数 $a$ 满足 $1<a<2$，则化简 $\sqrt{(a-1)^2}+\sqrt{(a-2)^2}$ 的结果是

- (x) $1$
- ( ) $2a-3$
- ( ) $3-2a$
- ( ) $-1$

### 解析
用 $\sqrt{a^2}=|a|$：原式 $=|a-1|+|a-2|$。因为 $1<a<2$，所以 $a-1>0$，$a-2<0$，于是 $|a-1|=a-1$，$|a-2|=2-a$。原式 $=(a-1)+(2-a)=1$。得 $2a-3$ 是直接把两个根号去掉写成 $(a-1)+(a-2)$，没有考虑 $a-2$ 是负数。

## [open] 难度4
计算：$\sqrt{18}-\frac{2}{\sqrt2}+\left|1-\sqrt2\right|+\left(\frac12\right)^{-1}$。

### 解析
逐项化简：

- $\sqrt{18}=\sqrt{9\times2}=3\sqrt2$；
- $\frac{2}{\sqrt2}=\frac{2\sqrt2}{2}=\sqrt2$（分母有理化）；
- 因为 $\sqrt2>1$，所以 $1-\sqrt2<0$，$\left|1-\sqrt2\right|=\sqrt2-1$；
- $\left(\frac12\right)^{-1}=2$（负指数表示倒数）。

代入原式：

$$3\sqrt2-\sqrt2+\left(\sqrt2-1\right)+2=(3-1+1)\sqrt2+(-1+2)=3\sqrt2+1.$$

## [fill] 难度5
已知 $\frac{1}{\sqrt2+1}=\sqrt2-1$，$\frac{1}{\sqrt3+\sqrt2}=\sqrt3-\sqrt2$，……按这个规律计算：$\frac{1}{\sqrt2+1}+\frac{1}{\sqrt3+\sqrt2}+\frac{1}{\sqrt4+\sqrt3}+\cdots+\frac{1}{\sqrt{100}+\sqrt{99}}=$ ____

= 9

### 解析
每一项分母有理化后都变成两个根式的差：

$$\frac{1}{\sqrt{n+1}+\sqrt n}=\frac{\sqrt{n+1}-\sqrt n}{(n+1)-n}=\sqrt{n+1}-\sqrt n.$$

于是原式等于

$$\left(\sqrt2-1\right)+\left(\sqrt3-\sqrt2\right)+\left(\sqrt4-\sqrt3\right)+\cdots+\left(\sqrt{100}-\sqrt{99}\right).$$

相邻两项中的 $\sqrt2$、$\sqrt3$、……、$\sqrt{99}$ 一正一负全部抵消，只剩下 $\sqrt{100}-1=10-1=9$。
