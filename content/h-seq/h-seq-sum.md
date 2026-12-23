---
id: h-seq-sum
summary: 根据通项的结构选择求和方法：分组求和、裂项相消、错位相减、倒序相加。
---

# 直觉

等差数列、等比数列求和有现成的公式。可是随手换一个数列，公式就用不上了，比如

$$\frac{1}{1\times2}+\frac{1}{2\times3}+\frac{1}{3\times4}+\cdots+\frac{1}{99\times100}.$$

老老实实通分是算不动的。但注意 $\dfrac{1}{1\times2}=1-\dfrac12$，$\dfrac{1}{2\times3}=\dfrac12-\dfrac13$，$\dfrac{1}{3\times4}=\dfrac13-\dfrac14$……把每一项都这样拆开再相加，前一项减掉的正好是后一项加上的，中间全部抵消，只剩下头和尾：$1-\dfrac{1}{100}=\dfrac{99}{100}$。

这个例子体现了数列求和的基本思路：绝大多数数列没有现成的求和公式，办法是**把它变成会求的样子**。要么让中间的项自己消掉，要么拆成几个等差、等比数列，要么乘上公比错开一位再减，要么首尾配对。到底用哪一招，由通项的结构决定，所以拿到求和题的第一件事是看清通项 $a_n$ 长什么样。

# 讲解

## 先看通项，再选方法

| 通项的结构 | 方法 | 例子 |
| --- | --- | --- |
| 等差数列或等比数列 | 公式法 | $a_n=2n-1$，$a_n=3\cdot2^n$ |
| 几个会求和的数列相加减 | 分组求和 | $a_n=2n+3^n$ |
| 分式，能拆成两项之差 | 裂项相消 | $a_n=\dfrac{1}{n(n+1)}$ |
| 等差数列与等比数列对应项的乘积 | 错位相减 | $a_n=n\cdot2^n$ |
| 与首末两端等距的两项之和是定值 | 倒序相加 | $f\left(\dfrac kn\right)$，其中 $f(x)+f(1-x)$ 为常数 |

## 分组求和

如果 $a_n=b_n+c_n$，而 $\{b_n\}$、$\{c_n\}$ 各自会求和，就把和拆成两组分别求，再加起来。最常见的是“等差 $+$ 等比”，见例 1。

通项里带 $(-1)^n$ 时，相邻两项符号相反，常把它们两两结合（也叫并项求和）。例如

$$S_n=-1+2-3+4-\cdots+(-1)^nn.$$

每相邻两项结合：$(-1+2)=1$，$(-3+4)=1$，……当 $n$ 是偶数时正好配成 $\dfrac n2$ 对，$S_n=\dfrac n2$；当 $n$ 是奇数时，前 $n-1$ 项配成 $\dfrac{n-1}{2}$ 对，还剩最后一项 $-n$，$S_n=\dfrac{n-1}{2}-n=-\dfrac{n+1}{2}$。这类题的结果通常要按 $n$ 的奇偶分开写。

## 裂项相消

把通项拆成两项的差，使得求和时前后项相互抵消。基本的例子是

$$\frac{1}{k(k+1)}=\frac1k-\frac{1}{k+1},$$

于是

$$\sum_{k=1}^{n}\frac{1}{k(k+1)}=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac{1}{n+1}\right)=1-\frac{1}{n+1}=\frac{n}{n+1}.$$

这里 $\displaystyle\sum_{k=1}^{n}$ 是“$k$ 从 $1$ 取到 $n$，把各项加起来”的简写。

常用的裂项：

| 通项 | 裂成 |
| --- | --- |
| $\dfrac{1}{n(n+1)}$ | $\dfrac1n-\dfrac{1}{n+1}$ |
| $\dfrac{1}{n(n+k)}$ | $\dfrac1k\left(\dfrac1n-\dfrac{1}{n+k}\right)$ |
| $\dfrac{1}{(2n-1)(2n+1)}$ | $\dfrac12\left(\dfrac{1}{2n-1}-\dfrac{1}{2n+1}\right)$ |
| $\dfrac{1}{\sqrt n+\sqrt{n+1}}$ | $\sqrt{n+1}-\sqrt n$ |
| $\dfrac{1}{a_na_{n+1}}$（$\{a_n\}$ 是公差 $d\ne0$ 的等差数列，各项非零） | $\dfrac1d\left(\dfrac{1}{a_n}-\dfrac{1}{a_{n+1}}\right)$ |

裂项时有两处最容易出错：

- **系数。** 拆完以后通分回去检查。$\dfrac1n-\dfrac{1}{n+2}=\dfrac{2}{n(n+2)}$，多出一个 $2$，所以 $\dfrac{1}{n(n+2)}=\dfrac12\left(\dfrac1n-\dfrac{1}{n+2}\right)$，前面要乘 $\dfrac12$。
- **剩下哪些项。** 相邻型（$n$ 与 $n+1$）抵消后头尾各剩一项；隔一项型（$n$ 与 $n+2$）前面剩两项、后面也剩两项。前面剩几项，后面就剩几项，位置是对称的。拿不准就多写出几项来看（见例 2）。

## 错位相减

适用于通项是“等差 $\times$ 等比”的数列，这正是推导等比数列求和公式时用过的办法。以 $a_n=n\cdot2^n$ 为例：

$$\begin{aligned}S_n&=1\cdot2+2\cdot2^2+3\cdot2^3+\cdots+n\cdot2^n,\\ 2S_n&=\qquad\ \ 1\cdot2^2+2\cdot2^3+\cdots+(n-1)\cdot2^n+n\cdot2^{n+1}.\end{aligned}$$

第二行是第一行乘以公比 $2$，并向右错开一位，让 $2$ 的次数相同的项上下对齐。上式减下式，对齐的每一对系数都相差 $1$：

$$-S_n=2+2^2+2^3+\cdots+2^n-n\cdot2^{n+1}=\left(2^{n+1}-2\right)-n\cdot2^{n+1},$$

所以

$$S_n=(n-1)\cdot2^{n+1}+2.$$

检验：$n=1$ 时得 $2$，$n=2$ 时得 $10=2+8$，都对。

步骤归纳为四步：写出 $S_n$；两边乘公比 $q$ 并错位对齐；相减，得到“首项 $+$ 一个等比数列的和 $-$ 末项”；把等比部分求和，整理后除以 $1-q$。容易出错的地方有三处：相减后最后一项的符号（上例中是 $-n\cdot2^{n+1}$），中间等比数列的项数，以及最后忘了除以 $1-q$。算完务必代 $n=1,2$ 检验。

## 倒序相加

这是推导等差数列求和公式时用过的办法：把和正着写一遍、倒着写一遍，上下相加。只要与首末两端等距的两项之和都等于同一个数，它就能用。

常见的情形是函数值求和。如果 $f(x)+f(1-x)=c$（$c$ 是常数），要求

$$S=f\left(\frac1n\right)+f\left(\frac2n\right)+\cdots+f\left(\frac{n-1}{n}\right),$$

倒序再写一遍，上下对齐的两项自变量之和都是 $1$，函数值之和都是 $c$，一共 $n-1$ 对，所以 $2S=(n-1)c$。看到“自变量首尾相加是定值”，就该想到它。

# 例题

## 例 1：分组求和

求和：$S_n=(1+2)+(3+2^2)+(5+2^3)+\cdots+(2n-1+2^n)$。

### 解

通项是 $a_n=(2n-1)+2^n$，前一部分是等差数列，后一部分是等比数列。把它们分成两组：

$$S_n=\left[1+3+5+\cdots+(2n-1)\right]+\left(2+2^2+2^3+\cdots+2^n\right).$$

第一组是首项为 $1$、末项为 $2n-1$ 的等差数列，共 $n$ 项，和为 $\dfrac{n(1+2n-1)}{2}=n^2$。

第二组是首项为 $2$、公比为 $2$ 的等比数列，共 $n$ 项，和为 $\dfrac{2(2^n-1)}{2-1}=2^{n+1}-2$。

所以 $S_n=n^2+2^{n+1}-2$。

检验：$n=1$ 时得 $1+4-2=3$，正是第一项 $1+2$；$n=2$ 时得 $4+8-2=10=3+7$。

## 例 2：裂项相消（隔一项型）

求数列 $\left\{\dfrac{1}{n(n+2)}\right\}$ 的前 $n$ 项和 $S_n$。

### 解

**裂项。** $\dfrac1k-\dfrac{1}{k+2}=\dfrac{2}{k(k+2)}$，所以 $\dfrac{1}{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac{1}{k+2}\right)$。

**写出几项，看清怎样抵消。**

$$S_n=\frac12\left[\left(1-\frac13\right)+\left(\frac12-\frac14\right)+\left(\frac13-\frac15\right)+\cdots+\left(\frac{1}{n-1}-\frac{1}{n+1}\right)+\left(\frac1n-\frac{1}{n+2}\right)\right].$$

每个括号里减去的数，要隔一个括号才被加回来：$-\dfrac13$ 与第三个括号的 $\dfrac13$ 抵消，$-\dfrac14$ 与第四个括号的 $\dfrac14$ 抵消，依此类推。正的项里，只有最前面两个 $1$ 和 $\dfrac12$ 没有被抵消；负的项里，只有最后面两个 $-\dfrac{1}{n+1}$ 和 $-\dfrac{1}{n+2}$ 没有被抵消。

**整理。**

$$S_n=\frac12\left(1+\frac12-\frac{1}{n+1}-\frac{1}{n+2}\right)=\frac34-\frac{2n+3}{2(n+1)(n+2)}.$$

检验：$n=1$ 时得 $\dfrac34-\dfrac{5}{12}=\dfrac13$，正是第一项 $\dfrac{1}{1\times3}$；$n=2$ 时得 $\dfrac34-\dfrac{7}{24}=\dfrac{11}{24}=\dfrac13+\dfrac18$。

## 例 3：错位相减

求和：$S_n=\dfrac12+\dfrac{3}{2^2}+\dfrac{5}{2^3}+\cdots+\dfrac{2n-1}{2^n}$。

### 解

通项 $\dfrac{2n-1}{2^n}=(2n-1)\cdot\left(\dfrac12\right)^n$ 是等差数列 $\{2n-1\}$ 与公比为 $\dfrac12$ 的等比数列对应项的乘积，用错位相减法。

$$\begin{aligned}S_n&=\frac12+\frac{3}{2^2}+\frac{5}{2^3}+\cdots+\frac{2n-1}{2^n},\\ \frac12S_n&=\qquad\frac{1}{2^2}+\frac{3}{2^3}+\cdots+\frac{2n-3}{2^n}+\frac{2n-1}{2^{n+1}}.\end{aligned}$$

上式减下式，分母相同的两项分子都相差 $2$：

$$\frac12S_n=\frac12+\left(\frac{2}{2^2}+\frac{2}{2^3}+\cdots+\frac{2}{2^n}\right)-\frac{2n-1}{2^{n+1}}.$$

括号里是 $\dfrac12+\dfrac{1}{2^2}+\cdots+\dfrac{1}{2^{n-1}}$，共 $n-1$ 项，是首项为 $\dfrac12$、公比为 $\dfrac12$ 的等比数列，和为 $1-\dfrac{1}{2^{n-1}}$。所以

$$\frac12S_n=\frac12+1-\frac{1}{2^{n-1}}-\frac{2n-1}{2^{n+1}}=\frac32-\frac{4}{2^{n+1}}-\frac{2n-1}{2^{n+1}}=\frac32-\frac{2n+3}{2^{n+1}}.$$

两边乘 $2$：

$$S_n=3-\frac{2n+3}{2^n}.$$

检验：$n=1$ 时得 $3-\dfrac52=\dfrac12$；$n=2$ 时得 $3-\dfrac74=\dfrac54=\dfrac12+\dfrac34$。

## 例 4：倒序相加

已知函数 $f(x)=\dfrac{4^x}{4^x+2}$。

（1）证明 $f(x)+f(1-x)=1$；

（2）求 $S=f\left(\dfrac{1}{11}\right)+f\left(\dfrac{2}{11}\right)+\cdots+f\left(\dfrac{10}{11}\right)$。

### 解

（1）先把 $f(1-x)$ 化简。分子分母同乘 $4^x$：

$$f(1-x)=\frac{4^{1-x}}{4^{1-x}+2}=\frac{4}{4+2\cdot4^x}=\frac{2}{4^x+2}.$$

所以 $f(x)+f(1-x)=\dfrac{4^x}{4^x+2}+\dfrac{2}{4^x+2}=1$。

（2）把 $S$ 正着、倒着各写一遍：

$$\begin{aligned}S&=f\left(\frac{1}{11}\right)+f\left(\frac{2}{11}\right)+\cdots+f\left(\frac{10}{11}\right),\\ S&=f\left(\frac{10}{11}\right)+f\left(\frac{9}{11}\right)+\cdots+f\left(\frac{1}{11}\right).\end{aligned}$$

上下对齐的两项，自变量之和都是 $1$，由（1）知函数值之和都是 $1$。一共 $10$ 对，所以 $2S=10$，$S=5$。

# 易错点

- 裂项时丢了系数，把 $\dfrac{1}{n(n+2)}$ 写成 $\dfrac1n-\dfrac{1}{n+2}$，把 $\dfrac{1}{(2n-1)(2n+1)}$ 写成 $\dfrac{1}{2n-1}-\dfrac{1}{2n+1}$。裂完通分回去一看便知。
- 隔项型裂项只留头尾各一项。$\dfrac{1}{n(n+2)}$ 求和后，前面剩 $1$ 和 $\dfrac12$ 两项，后面剩 $-\dfrac{1}{n+1}$ 和 $-\dfrac{1}{n+2}$ 两项。
- 错位相减时，相减后的末项符号写错、中间等比数列的项数数错，或者最后忘了除以 $1-q$。代 $n=1$、$n=2$ 检验能发现绝大部分这类错误。
- 含 $(-1)^n$ 的数列求和，只按 $n$ 是偶数的情形配对，漏掉 $n$ 是奇数时多出来的那一项。
- 公比含字母时不讨论。求 $1+x+x^2+\cdots+x^{n-1}$ 这样的和，$x=1$ 时不能用等比数列的求和公式，结果是 $n$。

# 题库

## [fill] 难度1
计算：$\dfrac{1}{1\times2}+\dfrac{1}{2\times3}+\dfrac{1}{3\times4}+\cdots+\dfrac{1}{9\times10}=$ ____

= 9/10

### 解析
每一项裂成 $\dfrac{1}{k(k+1)}=\dfrac1k-\dfrac{1}{k+1}$，相加后中间全部抵消，只剩 $1-\dfrac{1}{10}=\dfrac{9}{10}$。

## [choice] 难度1
求数列 $\{n\cdot3^n\}$ 的前 $n$ 项和，最合适的方法是

- ( ) 分组求和
- ( ) 裂项相消
- (x) 错位相减
- ( ) 倒序相加

### 解析
通项 $n\cdot3^n$ 是等差数列 $\{n\}$ 与等比数列 $\{3^n\}$ 对应项的乘积，这是错位相减法的标准结构。它不是两个数列的和，不能分组；也不是能拆成两项之差的分式。

## [tf] 难度1
数列 $\{(-1)^n\}$ 的前 $n$ 项和恒等于 $0$。

= 错

### 解析
数列是 $-1,1,-1,1,\cdots$。$n$ 为偶数时两两抵消，和为 $0$；$n$ 为奇数时还多出一个 $-1$，和为 $-1$。含 $(-1)^n$ 的求和要按奇偶分开讨论。

## [tf] 难度2
对任意正整数 $n$，都有 $\dfrac{1}{n(n+2)}=\dfrac12\left(\dfrac1n-\dfrac{1}{n+2}\right)$。

= 对

### 解析
通分检验：$\dfrac1n-\dfrac{1}{n+2}=\dfrac{(n+2)-n}{n(n+2)}=\dfrac{2}{n(n+2)}$，再乘 $\dfrac12$ 正好是 $\dfrac{1}{n(n+2)}$。系数 $\dfrac12$ 来自两个分母的差 $2$。

## [tf] 难度2
对任意正整数 $n$，都有 $1+2+2^2+\cdots+2^n=2^n-1$。

= 错

### 解析
左边从 $2^0$ 加到 $2^n$，共有 $n+1$ 项，和为 $\dfrac{2^{n+1}-1}{2-1}=2^{n+1}-1$。取 $n=1$ 检验：左边是 $1+2=3$，而 $2^1-1=1$。

## [choice] 难度2
数列 $\{a_n\}$ 的通项公式为 $a_n=n+\dfrac{1}{2^n}$，它的前 $n$ 项和是

- (x) $\dfrac{n(n+1)}{2}+1-\dfrac{1}{2^n}$
- ( ) $\dfrac{n(n+1)}{2}+1-\dfrac{1}{2^{n-1}}$
- ( ) $\dfrac{n(n+1)}{2}+2-\dfrac{1}{2^n}$
- ( ) $\dfrac{n(n+1)}{2}-\dfrac{1}{2^n}$

### 解析
分组求和：$1+2+\cdots+n=\dfrac{n(n+1)}{2}$；$\dfrac12+\dfrac14+\cdots+\dfrac{1}{2^n}=\dfrac{\frac12\left(1-\frac{1}{2^n}\right)}{1-\frac12}=1-\dfrac{1}{2^n}$。两部分相加即得。取 $n=1$ 检验：正确答案给出 $1+1-\dfrac12=\dfrac32$；把后半部分写成 $1-\dfrac{1}{2^{n-1}}$、$2-\dfrac{1}{2^n}$、$-\dfrac{1}{2^n}$ 的三个式子，在 $n=1$ 时依次给出 $1$、$\dfrac52$、$\dfrac12$，都不对。

## [fill] 难度2
计算：$\dfrac{1}{1\times3}+\dfrac{1}{3\times5}+\dfrac{1}{5\times7}+\cdots+\dfrac{1}{19\times21}=$ ____

= 10/21

### 解析
$\dfrac{1}{(2k-1)(2k+1)}=\dfrac12\left(\dfrac{1}{2k-1}-\dfrac{1}{2k+1}\right)$，所以原式 $=\dfrac12\left(1-\dfrac{1}{21}\right)=\dfrac12\times\dfrac{20}{21}=\dfrac{10}{21}$。漏掉系数 $\dfrac12$ 会得到 $\dfrac{20}{21}$。

## [fill] 难度2
计算：$1-2+3-4+\cdots+99-100=$ ____

= -50

### 解析
相邻两项结合：$(1-2)+(3-4)+\cdots+(99-100)$，每一对都是 $-1$，共 $50$ 对，和为 $-50$。

## [fill] 难度3
已知数列 $\{a_n\}$ 的通项公式为 $a_n=(-1)^n(2n-1)$，则它的前 $101$ 项的和 $S_{101}=$ ____

= -101

### 解析
数列是 $-1,3,-5,7,\cdots$。相邻两项结合：$a_{2k-1}+a_{2k}=-(4k-3)+(4k-1)=2$。前 $100$ 项配成 $50$ 对，$S_{100}=100$。第 $101$ 项是 $a_{101}=-(2\times101-1)=-201$，所以 $S_{101}=100-201=-101$。项数是奇数时，别忘了落单的最后一项。

## [choice] 难度3
$1\times3+2\times3^2+3\times3^3+\cdots+n\times3^n$ 等于

- ( ) $\dfrac{(2n+1)\cdot3^{n+1}+3}{4}$
- (x) $\dfrac{(2n-1)\cdot3^{n+1}+3}{4}$
- ( ) $\dfrac{(2n-1)\cdot3^{n+1}-3}{4}$
- ( ) $\dfrac{(2n-1)\cdot3^{n}+3}{4}$

### 解析
设和为 $T_n$。乘以 $3$ 后错位相减：

$$T_n-3T_n=3+3^2+\cdots+3^n-n\cdot3^{n+1}=\frac{3^{n+1}-3}{2}-n\cdot3^{n+1},$$

即 $-2T_n=\dfrac{(1-2n)\cdot3^{n+1}-3}{2}$，所以 $T_n=\dfrac{(2n-1)\cdot3^{n+1}+3}{4}$。取 $n=1$ 检验：正确答案给出 $\dfrac{9+3}{4}=3$；分子写成 $(2n+1)\cdot3^{n+1}+3$ 的给出 $\dfrac{15}{2}$，写成 $(2n-1)\cdot3^{n+1}-3$ 或 $(2n-1)\cdot3^{n}+3$ 的都给出 $\dfrac32$，都不是 $3$。

## [choice] 难度3
若 $\dfrac{1}{\sqrt1+\sqrt2}+\dfrac{1}{\sqrt2+\sqrt3}+\cdots+\dfrac{1}{\sqrt n+\sqrt{n+1}}=10$，则 $n$ 等于

- ( ) $99$
- ( ) $100$
- (x) $120$
- ( ) $121$

### 解析
分母有理化：$\dfrac{1}{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$。相加后中间抵消，左边等于 $\sqrt{n+1}-1$。由 $\sqrt{n+1}-1=10$ 得 $n+1=121$，$n=120$。选 $99$ 是把和当成了 $\sqrt{n+1}$，漏了 $-1$；选 $121$ 是求出 $n+1$ 后忘了减 $1$。

## [fill] 难度3
已知函数 $f(x)=\dfrac{x^2}{1+x^2}$，则 $f\left(\dfrac14\right)+f\left(\dfrac13\right)+f\left(\dfrac12\right)+f(1)+f(2)+f(3)+f(4)=$ ____

= 7/2

### 解析
$f\left(\dfrac1x\right)=\dfrac{\frac{1}{x^2}}{1+\frac{1}{x^2}}=\dfrac{1}{x^2+1}$，所以 $f(x)+f\left(\dfrac1x\right)=\dfrac{x^2+1}{1+x^2}=1$。把 $f(2)$ 与 $f\left(\dfrac12\right)$、$f(3)$ 与 $f\left(\dfrac13\right)$、$f(4)$ 与 $f\left(\dfrac14\right)$ 配对，三对的和是 $3$；剩下 $f(1)=\dfrac12$。总和为 $\dfrac72$。

## [multi] 难度3
下列裂项中，对任意正整数 $n$ 都成立的有

- (x) $\dfrac{1}{n(n+1)}=\dfrac1n-\dfrac{1}{n+1}$
- (x) $\dfrac{1}{(2n-1)(2n+1)}=\dfrac12\left(\dfrac{1}{2n-1}-\dfrac{1}{2n+1}\right)$
- ( ) $\dfrac{1}{n(n+3)}=\dfrac1n-\dfrac{1}{n+3}$
- (x) $\dfrac{1}{\sqrt{n+1}+\sqrt n}=\sqrt{n+1}-\sqrt n$

### 解析
逐个通分或有理化检验。$\dfrac1n-\dfrac{1}{n+1}=\dfrac{1}{n(n+1)}$，成立。$\dfrac{1}{2n-1}-\dfrac{1}{2n+1}=\dfrac{2}{(2n-1)(2n+1)}$，乘 $\dfrac12$ 后成立。$\dfrac1n-\dfrac{1}{n+3}=\dfrac{3}{n(n+3)}$，所以 $\dfrac{1}{n(n+3)}$ 的正确裂项应当带系数 $\dfrac13$，不带系数的写法不成立。$\left(\sqrt{n+1}+\sqrt n\right)\left(\sqrt{n+1}-\sqrt n\right)=1$，所以含根号的那个裂项成立。

## [choice] 难度3
$\dfrac{1}{1\times4}+\dfrac{1}{4\times7}+\dfrac{1}{7\times10}+\cdots+\dfrac{1}{(3n-2)(3n+1)}$ 等于

- (x) $\dfrac{n}{3n+1}$
- ( ) $\dfrac{3n}{3n+1}$
- ( ) $\dfrac{n}{3n-2}$
- ( ) $\dfrac{n}{9n+3}$

### 解析
两个因式相差 $3$，所以 $\dfrac{1}{(3k-2)(3k+1)}=\dfrac13\left(\dfrac{1}{3k-2}-\dfrac{1}{3k+1}\right)$。相加后中间抵消：

$$\frac13\left(1-\frac{1}{3n+1}\right)=\frac13\cdot\frac{3n}{3n+1}=\frac{n}{3n+1}.$$

$\dfrac{3n}{3n+1}$ 是漏了系数 $\dfrac13$。取 $n=1$ 检验，和应为 $\dfrac14$，只有 $\dfrac{n}{3n+1}$ 符合。

## [choice] 难度4
已知函数 $f(x)=\dfrac{1}{2^x+\sqrt2}$，则 $f(-5)+f(-4)+\cdots+f(0)+\cdots+f(5)+f(6)$ 的值是

- ( ) $3$
- ( ) $6$
- (x) $3\sqrt2$
- ( ) $6\sqrt2$

### 解析
自变量 $-5$ 与 $6$、$-4$ 与 $5$、……、$0$ 与 $1$ 的和都是 $1$，先算 $f(x)+f(1-x)$。$f(1-x)=\dfrac{1}{2^{1-x}+\sqrt2}$，分子分母同乘 $2^x$ 得 $\dfrac{2^x}{2+\sqrt2\cdot2^x}=\dfrac{2^x}{\sqrt2\left(\sqrt2+2^x\right)}$。所以

$$f(x)+f(1-x)=\frac{\sqrt2}{\sqrt2\left(2^x+\sqrt2\right)}+\frac{2^x}{\sqrt2\left(2^x+\sqrt2\right)}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}.$$

从 $-5$ 到 $6$ 共 $12$ 个数，配成 $6$ 对，和为 $6\times\dfrac{\sqrt2}{2}=3\sqrt2$。得到 $6\sqrt2$ 是把对数当成了 $12$。

## [choice] 难度4
已知 $b_n=\dfrac{2^n}{(2^n-1)(2^{n+1}-1)}$，则数列 $\{b_n\}$ 的前 $n$ 项和 $T_n$ 等于

- ( ) $1-\dfrac{1}{2^n-1}$
- (x) $1-\dfrac{1}{2^{n+1}-1}$
- ( ) $\dfrac12-\dfrac{1}{2^{n+1}-1}$
- ( ) $2-\dfrac{2}{2^{n+1}-1}$

### 解析
分母两个因式的差是 $(2^{n+1}-1)-(2^n-1)=2^n$，正好等于分子，所以

$$b_n=\frac{1}{2^n-1}-\frac{1}{2^{n+1}-1}.$$

相加后中间抵消：$T_n=\dfrac{1}{2^1-1}-\dfrac{1}{2^{n+1}-1}=1-\dfrac{1}{2^{n+1}-1}$。取 $n=1$ 检验：$b_1=\dfrac{2}{1\times3}=\dfrac23$，只有 $1-\dfrac{1}{2^{n+1}-1}$ 给出 $\dfrac23$。裂项不限于分母是 $n$ 的一次式，只要分子等于分母两个因式之差（或它的常数倍）就可以。

## [open] 难度4
设 $x\ne0$，求和：$S_n=1+2x+3x^2+\cdots+nx^{n-1}$。

### 解析
通项 $kx^{k-1}$ 是等差数列 $\{k\}$ 与等比数列 $\{x^{k-1}\}$ 对应项的乘积，公比是 $x$。公比含字母，先分 $x=1$ 和 $x\ne1$。

**当 $x=1$ 时**，$S_n=1+2+3+\cdots+n=\dfrac{n(n+1)}{2}$。

**当 $x\ne1$ 时**，用错位相减：

$$\begin{aligned}S_n&=1+2x+3x^2+\cdots+nx^{n-1},\\ xS_n&=\quad\ \ x+2x^2+\cdots+(n-1)x^{n-1}+nx^n.\end{aligned}$$

两式相减：

$$(1-x)S_n=1+x+x^2+\cdots+x^{n-1}-nx^n=\frac{1-x^n}{1-x}-nx^n.$$

所以

$$S_n=\frac{1-x^n}{(1-x)^2}-\frac{nx^n}{1-x}.$$

检验：取 $x=2$，$n=2$，直接算得 $1+4=5$；代入公式得 $\dfrac{1-4}{1}-\dfrac{8}{-1}=-3+8=5$，一致。

综上，

$$S_n=\begin{cases}\dfrac{n(n+1)}{2},&x=1,\\ \dfrac{1-x^n}{(1-x)^2}-\dfrac{nx^n}{1-x},&x\ne1.\end{cases}$$

## [open] 难度5
（1）验证：对任意正整数 $k$，$k(k+1)=\dfrac13\left[k(k+1)(k+2)-(k-1)k(k+1)\right]$。

（2）求和：$1\times2+2\times3+3\times4+\cdots+n(n+1)$。

（3）利用（2）的结果，求 $1^2+2^2+3^2+\cdots+n^2$。

### 解析
（1）右边提取公因式 $k(k+1)$：

$$\frac13k(k+1)\left[(k+2)-(k-1)\right]=\frac13k(k+1)\cdot3=k(k+1).$$

（2）记 $c_k=k(k+1)(k+2)$，并约定 $c_0=0$。（1）说的是 $k(k+1)=\dfrac13(c_k-c_{k-1})$。于是

$$\sum_{k=1}^{n}k(k+1)=\frac13\left[(c_1-c_0)+(c_2-c_1)+\cdots+(c_n-c_{n-1})\right]=\frac13(c_n-c_0)=\frac{n(n+1)(n+2)}{3}.$$

检验：$n=2$ 时，$2+6=8$，公式给出 $\dfrac{2\times3\times4}{3}=8$。

（3）因为 $k^2=k(k+1)-k$，所以

$$\sum_{k=1}^{n}k^2=\frac{n(n+1)(n+2)}{3}-\frac{n(n+1)}{2}=\frac{n(n+1)\left[2(n+2)-3\right]}{6}=\frac{n(n+1)(2n+1)}{6}.$$

检验：$n=3$ 时，$1+4+9=14$，公式给出 $\dfrac{3\times4\times7}{6}=14$。

这道题说明裂项相消并不只对分式有效：只要能把通项写成“某个数列相邻两项之差”，求和时中间就会全部抵消。
