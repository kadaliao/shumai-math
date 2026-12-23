---
id: h-trig-induction
summary: 利用单位圆的对称性得到六组诱导公式，把任意角的三角函数化成锐角三角函数来求值和化简。
---

# 直觉

我们已经记住了 $\sin30^\circ=\frac12$。那 $\sin150^\circ$、$\sin210^\circ$、$\sin330^\circ$ 呢？难道每个角都要重新记一遍？

把这四个角画在单位圆上就明白了：它们的终边与单位圆的交点，恰好是同一个矩形的四个顶点。$150^\circ$ 的终边与 $30^\circ$ 的终边关于 $y$ 轴对称，$210^\circ$ 的与它关于原点对称，$330^\circ$ 的与它关于 $x$ 轴对称。对称的点，坐标的绝对值相同，只是正负号不同。而三角函数值就是这些坐标，所以四个角的正弦值只可能是 $\frac12$ 或 $-\frac12$。

```geo
点: O(0,0) P(0.8,0.6) P1(-0.8,0.6) P2(-0.8,-0.6) P3(0.8,-0.6) xa(-1.5,0) xb(1.55,0) ya(0,-1.3) yb(0,1.35)
圆: O 1
箭头: xa-xb ya-yb
线段: O-P
虚线: O-P1 O-P2 O-P3 P-P1-P2-P3-P
文字: (1.42,0.72) α
文字: (-1.5,0.72) π-α
文字: (-1.5,-0.72) π+α
文字: (1.42,-0.72) -α
```

圆是最对称的图形。**诱导公式就是把圆的对称性翻译成三角函数的语言**：关于坐标轴、原点、直线 $y=x$ 的对称，分别对应一组公式。有了它们，任意角的三角函数都能“诱导”到锐角上去，只需要记住 $0\sim\frac{\pi}{2}$ 的函数值就够了。

# 讲解

## 从对称性读出公式

设角 $\alpha$ 的终边与单位圆交于点 $P(x,y)$，即 $\cos\alpha=x$，$\sin\alpha=y$。

| 角 | 终边与 $\alpha$ 终边的关系 | 交点坐标 | 得到的公式 |
| --- | --- | --- | --- |
| $\alpha+2k\pi$ | 重合 | $(x,y)$ | 公式一：函数值都不变 |
| $\pi+\alpha$ | 关于原点对称 | $(-x,-y)$ | 公式二 |
| $-\alpha$ | 关于 $x$ 轴对称 | $(x,-y)$ | 公式三 |
| $\pi-\alpha$ | 关于 $y$ 轴对称 | $(-x,y)$ | 公式四 |
| $\frac{\pi}{2}-\alpha$ | 关于直线 $y=x$ 对称 | $(y,x)$ | 公式五 |

**公式二**：$\sin(\pi+\alpha)=-\sin\alpha$，$\cos(\pi+\alpha)=-\cos\alpha$，$\tan(\pi+\alpha)=\tan\alpha$。

**公式三**：$\sin(-\alpha)=-\sin\alpha$，$\cos(-\alpha)=\cos\alpha$，$\tan(-\alpha)=-\tan\alpha$。

**公式四**：$\sin(\pi-\alpha)=\sin\alpha$，$\cos(\pi-\alpha)=-\cos\alpha$，$\tan(\pi-\alpha)=-\tan\alpha$。

**公式五**：$\sin\left(\frac{\pi}{2}-\alpha\right)=\cos\alpha$，$\cos\left(\frac{\pi}{2}-\alpha\right)=\sin\alpha$。

**公式六**：$\sin\left(\frac{\pi}{2}+\alpha\right)=\cos\alpha$，$\cos\left(\frac{\pi}{2}+\alpha\right)=-\sin\alpha$。

公式六可以由前面的公式推出：$\frac{\pi}{2}+\alpha=\pi-\left(\frac{\pi}{2}-\alpha\right)$，所以 $\sin\left(\frac{\pi}{2}+\alpha\right)=\sin\left(\frac{\pi}{2}-\alpha\right)=\cos\alpha$，$\cos\left(\frac{\pi}{2}+\alpha\right)=-\cos\left(\frac{\pi}{2}-\alpha\right)=-\sin\alpha$。这些公式对使等式两边都有意义的任意角 $\alpha$ 成立，$\alpha$ 不必是锐角。

## 一句口诀：奇变偶不变，符号看象限

所有诱导公式处理的都是形如 $k\cdot\frac{\pi}{2}\pm\alpha\ (k\in\Z)$ 的角。

- **奇变偶不变**：$k$ 是奇数时，函数名要变（正弦变余弦，余弦变正弦）；$k$ 是偶数时，函数名不变。
- **符号看象限**：把 $\alpha$ **当作锐角**，看 $k\cdot\frac{\pi}{2}\pm\alpha$ 落在第几象限，**原来的函数**在那个象限取什么符号，结果前面就写什么符号。

例如 $\cos\left(\frac{3\pi}{2}+\alpha\right)$：$k=3$ 是奇数，余弦变正弦；把 $\alpha$ 当锐角，$\frac{3\pi}{2}+\alpha$ 在第四象限，余弦在第四象限为正，所以 $\cos\left(\frac{3\pi}{2}+\alpha\right)=\sin\alpha$。同理可得

$$\sin\left(\frac{3\pi}{2}-\alpha\right)=-\cos\alpha,\quad\cos\left(\frac{3\pi}{2}-\alpha\right)=-\sin\alpha,\quad\sin\left(\frac{3\pi}{2}+\alpha\right)=-\cos\alpha.$$

注意“把 $\alpha$ 当作锐角”只是定符号的记忆方法，公式本身对任意角成立。

## 求值的一般步骤

任意角 $\to$（公式三或一）正角 $\to$（公式一）$0\sim2\pi$ 的角 $\to$（公式二、四或五、六）锐角。简称“负化正，大化小，化到锐角为终了”。

## 两个常见的应用场景

- **三角形中**：$A+B+C=\pi$，所以 $\sin(A+B)=\sin(\pi-C)=\sin C$，$\cos(A+B)=-\cos C$，$\sin\frac{A+B}{2}=\sin\left(\frac{\pi}{2}-\frac{C}{2}\right)=\cos\frac{C}{2}$。
- **整体看角**：两个角的和或差是 $\frac{\pi}{2}$、$\pi$ 的整数倍时，可以把其中一个角整体看作“$\alpha$”。例如 $\left(\frac{\pi}{3}-\alpha\right)+\left(\frac{\pi}{6}+\alpha\right)=\frac{\pi}{2}$，所以 $\sin\left(\frac{\pi}{3}-\alpha\right)=\cos\left(\frac{\pi}{6}+\alpha\right)$。

# 例题

## 例 1：负化正，大化小

求值：（1）$\cos225^\circ$；（2）$\sin\left(-\frac{10\pi}{3}\right)$。

### 解

（1）$225^\circ=180^\circ+45^\circ$，用公式二：

$$\cos225^\circ=\cos(180^\circ+45^\circ)=-\cos45^\circ=-\frac{\sqrt2}{2}.$$

（2）先用公式三把负角化成正角，再用公式一去掉整圈，最后用公式二化成锐角：

$$\sin\left(-\frac{10\pi}{3}\right)=-\sin\frac{10\pi}{3}=-\sin\left(2\pi+\frac{4\pi}{3}\right)=-\sin\frac{4\pi}{3}=-\sin\left(\pi+\frac{\pi}{3}\right)=\sin\frac{\pi}{3}=\frac{\sqrt3}{2}.$$

检验：$-\frac{10\pi}{3}+4\pi=\frac{2\pi}{3}$，是第二象限角，正弦为正，$\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$，一致。

## 例 2：化简

化简：$\dfrac{\sin(\pi-\alpha)\cos(2\pi-\alpha)\tan(\pi+\alpha)}{\sin\left(\frac{\pi}{2}+\alpha\right)\cos\left(\frac{3\pi}{2}-\alpha\right)}$。

### 解

逐个因式处理，每个都用“奇变偶不变，符号看象限”：

- $\sin(\pi-\alpha)=\sin\alpha$（$k=2$，不变名；第二象限正弦为正）；
- $\cos(2\pi-\alpha)=\cos\alpha$（$k=4$，不变名；第四象限余弦为正）；
- $\tan(\pi+\alpha)=\tan\alpha$（第三象限正切为正）；
- $\sin\left(\frac{\pi}{2}+\alpha\right)=\cos\alpha$（$k=1$，变名；第二象限正弦为正）；
- $\cos\left(\frac{3\pi}{2}-\alpha\right)=-\sin\alpha$（$k=3$，变名；第三象限余弦为负）。

所以

$$\text{原式}=\frac{\sin\alpha\cdot\cos\alpha\cdot\tan\alpha}{\cos\alpha\cdot(-\sin\alpha)}=-\tan\alpha.$$

## 例 3：把一个角看成整体

已知 $\cos\left(\frac{\pi}{6}-\alpha\right)=\frac13$，求 $\cos\left(\frac{5\pi}{6}+\alpha\right)$ 和 $\sin\left(\frac{2\pi}{3}-\alpha\right)$ 的值。

### 解

题目没有给 $\alpha$ 的值，也求不出 $\alpha$，应当观察所求角与已知角 $\frac{\pi}{6}-\alpha$ 的关系。

因为 $\left(\frac{\pi}{6}-\alpha\right)+\left(\frac{5\pi}{6}+\alpha\right)=\pi$，所以

$$\cos\left(\frac{5\pi}{6}+\alpha\right)=\cos\left[\pi-\left(\frac{\pi}{6}-\alpha\right)\right]=-\cos\left(\frac{\pi}{6}-\alpha\right)=-\frac13.$$

因为 $\left(\frac{2\pi}{3}-\alpha\right)-\left(\frac{\pi}{6}-\alpha\right)=\frac{\pi}{2}$，所以

$$\sin\left(\frac{2\pi}{3}-\alpha\right)=\sin\left[\frac{\pi}{2}+\left(\frac{\pi}{6}-\alpha\right)\right]=\cos\left(\frac{\pi}{6}-\alpha\right)=\frac13.$$

# 易错点

- “符号看象限”看的是**原函数**在那个象限的符号，不是变名之后的函数。$\cos\left(\frac{\pi}{2}+\alpha\right)$ 要看余弦在第二象限的符号（负），所以等于 $-\sin\alpha$。
- 把 $\alpha$ 当锐角只是为了定符号。即使题目说 $\alpha$ 是第三象限角，$\sin(\pi-\alpha)=\sin\alpha$ 也照样成立，不要因为 $\alpha$ 的实际象限去改公式里的符号。
- $\pi\pm\alpha$、$2\pi\pm\alpha$ 不变名，$\frac{\pi}{2}\pm\alpha$、$\frac{3\pi}{2}\pm\alpha$ 才变名。常见错误是把 $\sin(\pi-\alpha)$ 写成 $\cos\alpha$。
- 处理 $\sin(\alpha-\pi)$ 这类“角写反了”的式子时直接套公式。应先写成 $\sin[-(\pi-\alpha)]=-\sin(\pi-\alpha)=-\sin\alpha$。
- 在三角形中想当然地写 $\cos(A+B)=\cos C$。正确的是 $\cos(A+B)=-\cos C$。

# 题库

## [choice] 难度1
$\sin210^\circ$ 的值是

- (x) $-\frac12$
- ( ) $\frac12$
- ( ) $-\frac{\sqrt3}{2}$
- ( ) $\frac{\sqrt3}{2}$

### 解析
$\sin210^\circ=\sin(180^\circ+30^\circ)=-\sin30^\circ=-\frac12$。$210^\circ$ 是第三象限角，正弦为负，所以 $\frac12$ 不对；得到 $\pm\frac{\sqrt3}{2}$ 是把函数名错变成了余弦，$180^\circ+\alpha$ 属于“偶不变”。

## [tf] 难度1
对任意角 $\alpha$，都有 $\cos(\pi-\alpha)=\cos\alpha$。

= 错

### 解析
$\pi-\alpha$ 与 $\alpha$ 的终边关于 $y$ 轴对称，交点的横坐标互为相反数，所以 $\cos(\pi-\alpha)=-\cos\alpha$。取 $\alpha=0$ 检验：左边 $=\cos\pi=-1$，右边 $=\cos0=1$。

## [tf] 难度2
对任意角 $\alpha$，都有 $\sin\left(\frac{3\pi}{2}+\alpha\right)=-\cos\alpha$。

= 对

### 解析
$k=3$ 是奇数，正弦变余弦；把 $\alpha$ 看成锐角，$\frac{3\pi}{2}+\alpha$ 在第四象限，正弦在第四象限为负，所以 $\sin\left(\frac{3\pi}{2}+\alpha\right)=-\cos\alpha$。也可以推导：$\sin\left(\frac{3\pi}{2}+\alpha\right)=\sin\left[\pi+\left(\frac{\pi}{2}+\alpha\right)\right]=-\sin\left(\frac{\pi}{2}+\alpha\right)=-\cos\alpha$。

## [choice] 难度2
$\cos\left(-\frac{20\pi}{3}\right)$ 的值是

- (x) $-\frac12$
- ( ) $\frac12$
- ( ) $\frac{\sqrt3}{2}$
- ( ) $-\frac{\sqrt3}{2}$

### 解析
$\cos\left(-\frac{20\pi}{3}\right)=\cos\frac{20\pi}{3}=\cos\left(6\pi+\frac{2\pi}{3}\right)=\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12$。第一步用的是余弦的 $\cos(-\alpha)=\cos\alpha$，不要给它添负号。

## [choice] 难度2
已知 $\sin(\pi+\alpha)=\frac13$，则 $\cos\left(\frac{3\pi}{2}-\alpha\right)$ 的值为

- (x) $\frac13$
- ( ) $-\frac13$
- ( ) $\frac{2\sqrt2}{3}$
- ( ) $-\frac{2\sqrt2}{3}$

### 解析
由 $\sin(\pi+\alpha)=-\sin\alpha=\frac13$ 得 $\sin\alpha=-\frac13$。而 $\cos\left(\frac{3\pi}{2}-\alpha\right)=-\sin\alpha$（奇变，第三象限余弦为负），所以结果是 $-\left(-\frac13\right)=\frac13$。两次负号只处理一次就会得到 $-\frac13$。

## [choice] 难度3
已知 $\cos\left(\frac{\pi}{4}+\alpha\right)=\frac35$，则 $\sin\left(\frac{\pi}{4}-\alpha\right)$ 的值为

- (x) $\frac35$
- ( ) $-\frac35$
- ( ) $\frac45$
- ( ) $-\frac45$

### 解析
注意到 $\left(\frac{\pi}{4}+\alpha\right)+\left(\frac{\pi}{4}-\alpha\right)=\frac{\pi}{2}$，两个角互余，所以 $\sin\left(\frac{\pi}{4}-\alpha\right)=\sin\left[\frac{\pi}{2}-\left(\frac{\pi}{4}+\alpha\right)\right]=\cos\left(\frac{\pi}{4}+\alpha\right)=\frac35$。不需要也无法确定 $\alpha$ 的象限；用平方关系去算才会得到 $\pm\frac45$，那是 $\sin\left(\frac{\pi}{4}+\alpha\right)$ 的可能值。

## [multi] 难度3
在 $\triangle ABC$ 中，下列等式恒成立的有

- (x) $\sin(A+B)=\sin C$
- ( ) $\cos(A+B)=\cos C$
- (x) $\sin\dfrac{A+B}{2}=\cos\dfrac{C}{2}$
- ( ) $\cos\dfrac{A+B}{2}=\cos\dfrac{C}{2}$

### 解析
三角形内角和为 $\pi$，所以 $A+B=\pi-C$，$\frac{A+B}{2}=\frac{\pi}{2}-\frac{C}{2}$。于是 $\sin(A+B)=\sin(\pi-C)=\sin C$，恒成立；$\cos(A+B)=\cos(\pi-C)=-\cos C$，只有 $C=\frac{\pi}{2}$ 时才等于 $\cos C$，所以 $\cos(A+B)=\cos C$ 不恒成立；$\sin\frac{A+B}{2}=\sin\left(\frac{\pi}{2}-\frac{C}{2}\right)=\cos\frac{C}{2}$，恒成立；$\cos\frac{A+B}{2}=\sin\frac{C}{2}$，只有 $C=\frac{\pi}{2}$ 时才等于 $\cos\frac{C}{2}$，所以 $\cos\frac{A+B}{2}=\cos\frac{C}{2}$ 不恒成立。

## [fill] 难度4
计算：$\sin^21^\circ+\sin^22^\circ+\sin^23^\circ+\cdots+\sin^289^\circ=$ ____

= 89/2
= 44.5

### 解析
利用 $\sin(90^\circ-\alpha)=\cos\alpha$ 配对：$\sin^289^\circ=\cos^21^\circ$，所以 $\sin^21^\circ+\sin^289^\circ=\sin^21^\circ+\cos^21^\circ=1$。同理 $\sin^22^\circ+\sin^288^\circ=1$，……，$\sin^244^\circ+\sin^246^\circ=1$，共 $44$ 对。中间剩下 $\sin^245^\circ=\frac12$。所以原式 $=44+\frac12=\frac{89}{2}$。

## [open] 难度4
已知 $f(\alpha)=\dfrac{\sin\left(\alpha-\frac{\pi}{2}\right)\cos\left(\frac{3\pi}{2}+\alpha\right)\tan(\pi-\alpha)}{\tan(-\alpha-\pi)\sin(-\pi-\alpha)}$。

（1）化简 $f(\alpha)$；

（2）若 $\alpha$ 是第三象限角，且 $\cos\left(\alpha-\frac{3\pi}{2}\right)=\frac15$，求 $f(\alpha)$ 的值。

### 解析
（1）逐个化简：

- $\sin\left(\alpha-\frac{\pi}{2}\right)=-\sin\left(\frac{\pi}{2}-\alpha\right)=-\cos\alpha$；
- $\cos\left(\frac{3\pi}{2}+\alpha\right)=\sin\alpha$；
- $\tan(\pi-\alpha)=-\tan\alpha$；
- $\tan(-\alpha-\pi)=-\tan(\pi+\alpha)=-\tan\alpha$；
- $\sin(-\pi-\alpha)=-\sin(\pi+\alpha)=\sin\alpha$。

所以

$$f(\alpha)=\frac{(-\cos\alpha)\cdot\sin\alpha\cdot(-\tan\alpha)}{(-\tan\alpha)\cdot\sin\alpha}=-\cos\alpha.$$

（2）$\cos\left(\alpha-\frac{3\pi}{2}\right)=\cos\left(\frac{3\pi}{2}-\alpha\right)=-\sin\alpha$，由已知得 $-\sin\alpha=\frac15$，即 $\sin\alpha=-\frac15$。

$\alpha$ 是第三象限角，余弦为负：$\cos\alpha=-\sqrt{1-\frac{1}{25}}=-\frac{2\sqrt6}{5}$。

所以 $f(\alpha)=-\cos\alpha=\frac{2\sqrt6}{5}$。

## [open] 难度5
已知 $\sin(3\pi-\alpha)=\sqrt2\cos\left(\frac{3\pi}{2}+\beta\right)$，$\sqrt3\cos(-\alpha)=-\sqrt2\cos(\pi+\beta)$，且 $0<\alpha<\pi$，$0<\beta<\pi$，求 $\alpha$ 和 $\beta$ 的值。

### 解析
**第一步，用诱导公式化简两个条件。** $\sin(3\pi-\alpha)=\sin(\pi-\alpha)=\sin\alpha$，$\cos\left(\frac{3\pi}{2}+\beta\right)=\sin\beta$，$\cos(-\alpha)=\cos\alpha$，$\cos(\pi+\beta)=-\cos\beta$。于是

$$\sin\alpha=\sqrt2\sin\beta,\qquad\sqrt3\cos\alpha=\sqrt2\cos\beta.$$

**第二步，平方相加消去 $\beta$。** 两式平方后相加，右边是 $2(\sin^2\beta+\cos^2\beta)=2$：

$$\sin^2\alpha+3\cos^2\alpha=2.$$

把 $\sin^2\alpha$ 换成 $1-\cos^2\alpha$，得 $1+2\cos^2\alpha=2$，所以 $\cos^2\alpha=\frac12$，$\cos\alpha=\pm\frac{\sqrt2}{2}$。

**第三步，结合范围分别求解并检验。** 因为 $0<\alpha<\pi$，所以 $\alpha=\frac{\pi}{4}$ 或 $\alpha=\frac{3\pi}{4}$。

- 当 $\alpha=\frac{\pi}{4}$ 时，由第二个式子得 $\cos\beta=\frac{\sqrt3}{\sqrt2}\cdot\frac{\sqrt2}{2}=\frac{\sqrt3}{2}$，又 $0<\beta<\pi$，所以 $\beta=\frac{\pi}{6}$。检验第一个式子：$\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$，$\sqrt2\sin\frac{\pi}{6}=\frac{\sqrt2}{2}$，成立。
- 当 $\alpha=\frac{3\pi}{4}$ 时，$\cos\beta=\frac{\sqrt3}{\sqrt2}\cdot\left(-\frac{\sqrt2}{2}\right)=-\frac{\sqrt3}{2}$，所以 $\beta=\frac{5\pi}{6}$。检验：$\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$，$\sqrt2\sin\frac{5\pi}{6}=\frac{\sqrt2}{2}$，成立。

综上，$\alpha=\frac{\pi}{4}$，$\beta=\frac{\pi}{6}$；或 $\alpha=\frac{3\pi}{4}$，$\beta=\frac{5\pi}{6}$。平方相加是不等价变形，所以每组解都要代回原式检验，并且不要漏掉 $\cos\alpha$ 为负的那一组。
