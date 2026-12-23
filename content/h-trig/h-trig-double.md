---
id: h-trig-double
summary: 由和角公式推出二倍角、降幂、半角与辅助角公式，把复杂的三角式化成“一个角的一个三角函数”来求值和求最值。
---

# 直觉

$\sin2\alpha$ 等于 $2\sin\alpha$ 吗？取 $\alpha=30^\circ$：$\sin60^\circ=\frac{\sqrt3}{2}$，而 $2\sin30^\circ=1$，不相等。其实答案就藏在和角公式里——把 $\sin(\alpha+\beta)$ 中的 $\beta$ 换成 $\alpha$，立刻得到 $\sin2\alpha=2\sin\alpha\cos\alpha$。二倍角公式不是新东西，只是和角公式在“两个角相等”时的特例。

这组公式真正的威力在于**改变次数**和**合并项数**。$\sin x\cos x$、$\cos^2x$ 这些二次式，可以降成 $\sin2x$、$\cos2x$ 的一次式；而形如 $\sin x+\sqrt3\cos x$ 的两项之和，可以合并成一项。

```plot
y = sin(x)
y = sqrt(3)cos(x)
y = sin(x) + sqrt(3)cos(x)
x: -6.3, 6.3
y: -2.4, 2.4
```

图中振幅为 $1$ 的正弦波和振幅为 $\sqrt3$ 的余弦波叠加之后，得到的仍然是一条规整的正弦型曲线，振幅恰好是 $2=\sqrt{1^2+(\sqrt3)^2}$。物理上这叫“同频率的振动叠加后仍是同频率的振动”，数学上这就是辅助角公式。一旦化成“一个角的一个三角函数”，最大值、最小值就一目了然。

# 讲解

## 二倍角公式

在和角公式中令 $\beta=\alpha$：

$$\sin2\alpha=2\sin\alpha\cos\alpha,$$

$$\cos2\alpha=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha,$$

$$\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}.$$

余弦的后两种形式是用 $\sin^2\alpha+\cos^2\alpha=1$ 把其中一个平方换掉得到的。正切公式要求 $\tan\alpha$、$\tan2\alpha$ 都有意义。

“二倍”是相对的：$4\alpha$ 是 $2\alpha$ 的二倍，$\alpha$ 是 $\frac{\alpha}{2}$ 的二倍，$\frac{\pi}{2}-2x$ 是 $\frac{\pi}{4}-x$ 的二倍。例如 $\sin\alpha=2\sin\frac{\alpha}{2}\cos\frac{\alpha}{2}$。

## 降幂与升幂

把余弦的二倍角公式反过来解出平方项，得到**降幂公式**：

$$\cos^2\alpha=\frac{1+\cos2\alpha}{2},\qquad\sin^2\alpha=\frac{1-\cos2\alpha}{2},\qquad\sin\alpha\cos\alpha=\frac12\sin2\alpha.$$

降幂的代价是角变成二倍；反过来用就是**升幂**，可以用来去根号：

$$1+\cos2\alpha=2\cos^2\alpha,\qquad1-\cos2\alpha=2\sin^2\alpha,\qquad1\pm\sin2\alpha=(\sin\alpha\pm\cos\alpha)^2.$$

## 半角公式

在降幂公式里把 $\alpha$ 换成 $\frac{\alpha}{2}$：

$$\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2},\qquad\cos^2\frac{\alpha}{2}=\frac{1+\cos\alpha}{2}.$$

开方时的正负号由 $\frac{\alpha}{2}$ 所在的象限决定。正切的半角公式有不带根号的形式：

$$\tan\frac{\alpha}{2}=\frac{\sin\alpha}{1+\cos\alpha}=\frac{1-\cos\alpha}{\sin\alpha}.$$

第一个等号的来历：$\frac{\sin\alpha}{1+\cos\alpha}=\frac{2\sin\frac{\alpha}{2}\cos\frac{\alpha}{2}}{2\cos^2\frac{\alpha}{2}}=\tan\frac{\alpha}{2}$。

## 辅助角公式

对不同时为零的实数 $a$、$b$，

$$a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi),\quad\text{其中}\ \cos\varphi=\frac{a}{\sqrt{a^2+b^2}},\ \sin\varphi=\frac{b}{\sqrt{a^2+b^2}}.$$

推导：提出 $\sqrt{a^2+b^2}$ 之后，两个系数 $\frac{a}{\sqrt{a^2+b^2}}$ 与 $\frac{b}{\sqrt{a^2+b^2}}$ 的平方和为 $1$，所以点 $\left(\frac{a}{\sqrt{a^2+b^2}},\frac{b}{\sqrt{a^2+b^2}}\right)$ 在单位圆上，可以分别写成某个角 $\varphi$ 的余弦和正弦。于是

$$a\sin x+b\cos x=\sqrt{a^2+b^2}\,(\sin x\cos\varphi+\cos x\sin\varphi)=\sqrt{a^2+b^2}\,\sin(x+\varphi).$$

$\varphi$ 就是以点 $(a,b)$ 所在射线为终边的角，满足 $\tan\varphi=\frac{b}{a}$（$a\ne0$ 时），象限由 $a$、$b$ 的符号决定。最常用的几个：

| 原式 | 化简结果 |
| --- | --- |
| $\sin x\pm\cos x$ | $\sqrt2\sin\left(x\pm\frac{\pi}{4}\right)$ |
| $\sin x\pm\sqrt3\cos x$ | $2\sin\left(x\pm\frac{\pi}{3}\right)$ |
| $\sqrt3\sin x\pm\cos x$ | $2\sin\left(x\pm\frac{\pi}{6}\right)$ |

因为 $-1\le\sin(x+\varphi)\le1$，所以当 $x$ 取遍全体实数时，$a\sin x+b\cos x$ 的最大值是 $\sqrt{a^2+b^2}$，最小值是 $-\sqrt{a^2+b^2}$。

## 化简的通法：降幂—合并—辅助角

遇到 $f(x)=a\sin^2x+b\sin x\cos x+c\cos^2x$ 这类二次式：

1. 用降幂公式把每一项化成 $\sin2x$、$\cos2x$ 的一次式；
2. 合并同类项；
3. 用辅助角公式化成 $A\sin(2x+\varphi)+B$。

化成这个形式之后，最值可以直接读出，周期、单调区间等性质也都归结为正弦型函数的问题。另一类常见结构是只含 $\sin x$（或 $\cos x$）和 $\cos2x$ 的式子，这时用 $\cos2x=1-2\sin^2x$ 统一成 $\sin x$ 的二次函数，换元后求最值，但要注意 $\sin x\in[-1,1]$。

# 例题

## 例 1：给值求二倍角

已知 $\sin\alpha=\frac{5}{13}$，$\alpha\in\left(\frac{\pi}{2},\pi\right)$，求 $\sin2\alpha$、$\cos2\alpha$、$\tan2\alpha$ 的值。

### 解

**先补全 $\cos\alpha$。** $\alpha$ 是第二象限角，余弦为负：$\cos\alpha=-\sqrt{1-\frac{25}{169}}=-\frac{12}{13}$。

**再代入公式。**

$$\sin2\alpha=2\sin\alpha\cos\alpha=2\times\frac{5}{13}\times\left(-\frac{12}{13}\right)=-\frac{120}{169},$$

$$\cos2\alpha=1-2\sin^2\alpha=1-2\times\frac{25}{169}=\frac{119}{169},$$

$$\tan2\alpha=\frac{\sin2\alpha}{\cos2\alpha}=-\frac{120}{119}.$$

求 $\cos2\alpha$ 时选了只含 $\sin\alpha$ 的形式，直接用已知条件，可以避免符号带来的错误。

## 例 2：降幂、合并、辅助角

求函数 $f(x)=\sin^2x+\sqrt3\sin x\cos x+2\cos^2x\ (x\in\R)$ 的最大值和最小值。

### 解

**降幂。** $\sin^2x=\frac{1-\cos2x}{2}$，$\sin x\cos x=\frac12\sin2x$，$2\cos^2x=1+\cos2x$。

**合并。**

$$f(x)=\frac{1-\cos2x}{2}+\frac{\sqrt3}{2}\sin2x+1+\cos2x=\frac{\sqrt3}{2}\sin2x+\frac12\cos2x+\frac32.$$

**辅助角。** $\frac{\sqrt3}{2}=\cos\frac{\pi}{6}$，$\frac12=\sin\frac{\pi}{6}$，所以

$$f(x)=\sin2x\cos\frac{\pi}{6}+\cos2x\sin\frac{\pi}{6}+\frac32=\sin\left(2x+\frac{\pi}{6}\right)+\frac32.$$

因为 $-1\le\sin\left(2x+\frac{\pi}{6}\right)\le1$，且 $x\in\R$ 时两端都能取到，所以 $f(x)$ 的最大值是 $\frac52$，最小值是 $\frac12$。

## 例 3：把已知角整体加倍

已知 $\sin\left(\alpha+\frac{\pi}{6}\right)=\frac13$，求 $\cos\left(2\alpha+\frac{\pi}{3}\right)$ 和 $\sin\left(2\alpha-\frac{\pi}{6}\right)$ 的值。

### 解

不要把 $\sin\left(\alpha+\frac{\pi}{6}\right)$ 展开去求 $\sin\alpha$、$\cos\alpha$。观察角的关系：$2\alpha+\frac{\pi}{3}=2\left(\alpha+\frac{\pi}{6}\right)$，正好是已知角的二倍。

$$\cos\left(2\alpha+\frac{\pi}{3}\right)=1-2\sin^2\left(\alpha+\frac{\pi}{6}\right)=1-2\times\frac19=\frac79.$$

再看第二个角：$2\alpha-\frac{\pi}{6}=\left(2\alpha+\frac{\pi}{3}\right)-\frac{\pi}{2}$，用诱导公式

$$\sin\left(2\alpha-\frac{\pi}{6}\right)=\sin\left[\left(2\alpha+\frac{\pi}{3}\right)-\frac{\pi}{2}\right]=-\cos\left(2\alpha+\frac{\pi}{3}\right)=-\frac79.$$

这里只知道一个正弦值，不知道 $\alpha$ 的范围，所以特意选用了 $\cos2\theta=1-2\sin^2\theta$，整个过程不需要开方。

# 易错点

- 把 $\sin2\alpha$ 写成 $2\sin\alpha$，或把 $\cos2\alpha$ 写成 $2\cos\alpha$。倍角不能直接把 $2$ 提到函数外面。
- $\cos2\alpha$ 的三种形式符号记混，尤其是 $2\cos^2\alpha-1$ 与 $1-2\sin^2\alpha$；降幂公式里 $\sin^2\alpha$ 对应的是**减号** $\frac{1-\cos2\alpha}{2}$。
- 用辅助角公式时把角配错：$\sin x+\sqrt3\cos x$ 应提出 $2$ 后配成 $2\sin\left(x+\frac{\pi}{3}\right)$，不是 $2\sin\left(x+\frac{\pi}{6}\right)$。检验办法是把结果展开看是否还原。
- 用半角公式开方时不判断 $\frac{\alpha}{2}$ 的象限就取正号。
- 把含 $\sin x$ 的二次式换元成二次函数求最值时，忘记 $t=\sin x$ 只能在 $[-1,1]$ 内取值，直接用抛物线的顶点。

# 题库

## [fill] 难度1
计算：$2\sin15^\circ\cos15^\circ=$ ____

= 1/2

### 解析
逆用正弦的二倍角公式：$2\sin15^\circ\cos15^\circ=\sin30^\circ=\frac12$。

## [tf] 难度1
对任意角 $\alpha$，都有 $\cos2\alpha=2\sin^2\alpha-1$。

= 错

### 解析
正确的公式是 $\cos2\alpha=1-2\sin^2\alpha$（或 $2\cos^2\alpha-1$），题中把符号写反了。取 $\alpha=0$ 检验：$\cos0=1$，而 $2\sin^20-1=-1$。

## [tf] 难度2
对任意角 $\alpha$，都有 $(\sin\alpha-\cos\alpha)^2=1-\sin2\alpha$。

= 对

### 解析
展开：$(\sin\alpha-\cos\alpha)^2=\sin^2\alpha-2\sin\alpha\cos\alpha+\cos^2\alpha=1-\sin2\alpha$。这个“升幂”关系常用来在 $\sin\alpha\pm\cos\alpha$ 与 $\sin2\alpha$ 之间互化。

## [choice] 难度2
$\sin x-\sqrt3\cos x$ 可以化为

- (x) $2\sin\left(x-\frac{\pi}{3}\right)$
- ( ) $2\sin\left(x+\frac{\pi}{3}\right)$
- ( ) $2\sin\left(x-\frac{\pi}{6}\right)$
- ( ) $2\cos\left(x-\frac{\pi}{3}\right)$

### 解析
提出 $\sqrt{1^2+(\sqrt3)^2}=2$：$\sin x-\sqrt3\cos x=2\left(\frac12\sin x-\frac{\sqrt3}{2}\cos x\right)=2\left(\sin x\cos\frac{\pi}{3}-\cos x\sin\frac{\pi}{3}\right)=2\sin\left(x-\frac{\pi}{3}\right)$。把 $2\sin\left(x-\frac{\pi}{6}\right)$ 展开得到的是 $\sqrt3\sin x-\cos x$，系数的位置反了；$2\cos\left(x-\frac{\pi}{3}\right)$ 展开是 $\cos x+\sqrt3\sin x$。

## [fill] 难度2
已知 $\sin\alpha+\cos\alpha=\frac13$，则 $\sin2\alpha=$ ____

= -8/9

### 解析
两边平方：$\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=\frac19$，即 $1+\sin2\alpha=\frac19$，所以 $\sin2\alpha=-\frac89$。

## [fill] 难度3
已知 $\cos\alpha=-\frac35$，$\alpha\in\left(\pi,\frac{3\pi}{2}\right)$，则 $\tan\frac{\alpha}{2}=$ ____

= -2

### 解析
$\alpha$ 是第三象限角，$\sin\alpha=-\sqrt{1-\frac{9}{25}}=-\frac45$。用不带根号的半角公式：$\tan\frac{\alpha}{2}=\frac{\sin\alpha}{1+\cos\alpha}=\frac{-\frac45}{1-\frac35}=\frac{-\frac45}{\frac25}=-2$。检验符号：$\frac{\alpha}{2}\in\left(\frac{\pi}{2},\frac{3\pi}{4}\right)$ 是第二象限角，正切为负，一致。

## [choice] 难度3
已知 $\sin\left(\frac{\pi}{4}-x\right)=\frac35$，则 $\sin2x$ 的值为

- (x) $\frac{7}{25}$
- ( ) $-\frac{7}{25}$
- ( ) $\frac{24}{25}$
- ( ) $\frac{18}{25}$

### 解析
注意 $2\left(\frac{\pi}{4}-x\right)=\frac{\pi}{2}-2x$，所以 $\sin2x=\cos\left(\frac{\pi}{2}-2x\right)=\cos2\left(\frac{\pi}{4}-x\right)=1-2\sin^2\left(\frac{\pi}{4}-x\right)=1-2\times\frac{9}{25}=\frac{7}{25}$。$\frac{24}{25}$ 是误用 $2\sin\theta\cos\theta$ 算出的 $\sin2\left(\frac{\pi}{4}-x\right)$，那其实是 $\cos2x$ 的可能值；$\frac{18}{25}$ 是忘了用 $1$ 去减。

## [multi] 难度3
下列各式中，值等于 $\frac12$ 的有

- (x) $\dfrac{\tan22.5^\circ}{1-\tan^222.5^\circ}$
- (x) $2\sin75^\circ\cos75^\circ$
- ( ) $\cos^215^\circ-\sin^215^\circ$
- ( ) $1-2\sin^275^\circ$

### 解析
逐个逆用倍角公式：$\frac{\tan22.5^\circ}{1-\tan^222.5^\circ}=\frac12\cdot\frac{2\tan22.5^\circ}{1-\tan^222.5^\circ}=\frac12\tan45^\circ=\frac12$；$2\sin75^\circ\cos75^\circ=\sin150^\circ=\frac12$；$\cos^215^\circ-\sin^215^\circ=\cos30^\circ=\frac{\sqrt3}{2}$；$1-2\sin^275^\circ=\cos150^\circ=-\frac{\sqrt3}{2}$。所以只有含 $\tan22.5^\circ$ 的式子和 $2\sin75^\circ\cos75^\circ$ 的值等于 $\frac12$。

## [fill] 难度4
函数 $f(x)=\cos2x+6\cos\left(\frac{\pi}{2}-x\right)\ (x\in\R)$ 的最大值是 ____

= 5

### 解析
先统一成 $\sin x$：$\cos\left(\frac{\pi}{2}-x\right)=\sin x$，$\cos2x=1-2\sin^2x$，所以 $f(x)=-2\sin^2x+6\sin x+1$。令 $t=\sin x\in[-1,1]$，$g(t)=-2t^2+6t+1=-2\left(t-\frac32\right)^2+\frac{11}{2}$。对称轴 $t=\frac32$ 不在 $[-1,1]$ 内，$g(t)$ 在 $[-1,1]$ 上单调递增，所以最大值是 $g(1)=-2+6+1=5$。直接取顶点会得到错误答案 $\frac{11}{2}$，因为 $\sin x$ 取不到 $\frac32$。

## [open] 难度4
已知函数 $f(x)=2\sin x\cos x+2\sqrt3\cos^2x-\sqrt3$。

（1）把 $f(x)$ 化成 $A\sin(\omega x+\varphi)$ 的形式；

（2）求 $f(x)$ 的最大值，并写出取得最大值时 $x$ 的集合；

（3）若 $f\left(\frac{\alpha}{2}\right)=\frac65$，且 $\alpha\in\left(\frac{\pi}{6},\frac{2\pi}{3}\right)$，求 $\sin\alpha$ 的值。

### 解析
（1）$2\sin x\cos x=\sin2x$，$2\sqrt3\cos^2x-\sqrt3=\sqrt3(2\cos^2x-1)=\sqrt3\cos2x$，所以

$$f(x)=\sin2x+\sqrt3\cos2x=2\left(\frac12\sin2x+\frac{\sqrt3}{2}\cos2x\right)=2\sin\left(2x+\frac{\pi}{3}\right).$$

（2）$f(x)$ 的最大值是 $2$，此时 $\sin\left(2x+\frac{\pi}{3}\right)=1$，即 $2x+\frac{\pi}{3}=\frac{\pi}{2}+2k\pi$，$x=\frac{\pi}{12}+k\pi$。所以取得最大值时 $x$ 的集合是 $\left\{x\mid x=\frac{\pi}{12}+k\pi,\ k\in\Z\right\}$。

（3）$f\left(\frac{\alpha}{2}\right)=2\sin\left(\alpha+\frac{\pi}{3}\right)=\frac65$，所以 $\sin\left(\alpha+\frac{\pi}{3}\right)=\frac35$。

由 $\alpha\in\left(\frac{\pi}{6},\frac{2\pi}{3}\right)$ 得 $\alpha+\frac{\pi}{3}\in\left(\frac{\pi}{2},\pi\right)$，在这个范围内余弦为负，所以 $\cos\left(\alpha+\frac{\pi}{3}\right)=-\frac45$。

配凑角 $\alpha=\left(\alpha+\frac{\pi}{3}\right)-\frac{\pi}{3}$：

$$\sin\alpha=\sin\left(\alpha+\frac{\pi}{3}\right)\cos\frac{\pi}{3}-\cos\left(\alpha+\frac{\pi}{3}\right)\sin\frac{\pi}{3}=\frac35\times\frac12-\left(-\frac45\right)\times\frac{\sqrt3}{2}=\frac{3+4\sqrt3}{10}.$$

## [open] 难度5
（1）证明三倍角公式：$\cos3\alpha=4\cos^3\alpha-3\cos\alpha$；

（2）利用 $36^\circ+54^\circ=90^\circ$，求 $\sin18^\circ$ 的精确值。

### 解析
（1）把 $3\alpha$ 拆成 $2\alpha+\alpha$，用和角公式和二倍角公式：

$$\begin{aligned}\cos3\alpha&=\cos2\alpha\cos\alpha-\sin2\alpha\sin\alpha\\&=(2\cos^2\alpha-1)\cos\alpha-2\sin^2\alpha\cos\alpha\\&=2\cos^3\alpha-\cos\alpha-2(1-\cos^2\alpha)\cos\alpha\\&=4\cos^3\alpha-3\cos\alpha.\end{aligned}$$

（2）设 $\alpha=18^\circ$，则 $2\alpha=36^\circ$，$3\alpha=54^\circ$。因为 $36^\circ+54^\circ=90^\circ$，所以 $\sin36^\circ=\cos54^\circ$，即 $\sin2\alpha=\cos3\alpha$。

左边用二倍角公式，右边用（1）的结论：

$$2\sin\alpha\cos\alpha=4\cos^3\alpha-3\cos\alpha.$$

$\cos18^\circ\ne0$，两边同除以 $\cos\alpha$：

$$2\sin\alpha=4\cos^2\alpha-3=4(1-\sin^2\alpha)-3=1-4\sin^2\alpha.$$

记 $s=\sin18^\circ$，得到一元二次方程 $4s^2+2s-1=0$，解得 $s=\frac{-1\pm\sqrt5}{4}$。

因为 $\sin18^\circ>0$，所以 $\sin18^\circ=\frac{\sqrt5-1}{4}$。

（数值检验：$\frac{\sqrt5-1}{4}\approx\frac{2.236-1}{4}=0.309$，与 $\sin18^\circ\approx0.309$ 吻合。）这道题的想法是：找到一个把 $\alpha$ 的二倍角与三倍角联系起来的等式，再用倍角公式把它变成关于 $\sin\alpha$ 的代数方程。
