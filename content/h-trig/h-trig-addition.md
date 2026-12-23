---
id: h-trig-addition
summary: 用两角和与差的正弦、余弦、正切公式，把“拼出来的角”拆成已知角来算。
---

# 直觉

很多同学第一次见到 $\sin(\alpha+\beta)$，会想当然地写成 $\sin\alpha+\sin\beta$。试一试就知道不对：$\sin(30^\circ+60^\circ)=\sin 90^\circ=1$，而 $\sin 30^\circ+\sin 60^\circ=\frac12+\frac{\sqrt3}{2}\approx 1.37$。三角函数不是“可以把括号拆开”的运算。

```plot
y = sin(x + pi/3)
y = sin(x) + sin(pi/3)
x: -6.3, 6.3
y: -2, 2
```

上图两条曲线并不重合，$\sin\left(x+\frac{\pi}{3}\right)\ne\sin x+\sin\frac{\pi}{3}$。那么两个角相加以后，三角函数值和原来两个角到底是什么关系？和差角公式回答的就是这个问题。有了它，$15^\circ$、$75^\circ$、$105^\circ$ 这些“拼出来的角”都能精确求值；后面的倍角公式、辅助角公式、复数乘法的几何意义，全都从这里长出来。

# 讲解

## 五组公式

$$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$$

$$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$$

$$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$$

$$\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$$

$$\tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}$$

记忆口诀：余弦是“余余、正正，符号相反”；正弦是“正余、余正，符号相同”。

## 公式从哪里来

在单位圆上取角 $\alpha$、$\beta$ 的终边与圆的交点 $A(\cos\alpha,\sin\alpha)$、$B(\cos\beta,\sin\beta)$。向量 $\overrightarrow{OA}$ 与 $\overrightarrow{OB}$ 的模都是 $1$，它们的夹角 $\theta$ 满足 $\cos\theta=\cos(\alpha-\beta)$，所以

$$\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos(\alpha-\beta).$$

另一方面，用坐标计算数量积得 $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\alpha\cos\beta+\sin\alpha\sin\beta$。两种算法结果相等，就得到 $\cos(\alpha-\beta)$ 的公式。其余公式都由它推出：

- 把 $\beta$ 换成 $-\beta$，得到 $\cos(\alpha+\beta)$；
- 利用诱导公式 $\sin\theta=\cos\left(\frac{\pi}{2}-\theta\right)$，得到 $\sin(\alpha\pm\beta)$；
- 正弦除以余弦，分子分母同除以 $\cos\alpha\cos\beta$，得到 $\tan(\alpha\pm\beta)$。

## 三种用法

| 用法 | 做什么 | 例子 |
| --- | --- | --- |
| 正用 | 把角拆成特殊角的和差 | $75^\circ=45^\circ+30^\circ$ |
| 逆用 | 把展开式合并成一个角 | $\sin\alpha\cos\beta+\cos\alpha\sin\beta=\sin(\alpha+\beta)$ |
| 变用 | 把所求角配凑成已知角的和差 | $\beta=(\alpha+\beta)-\alpha$ |

正切公式还有一个常用变形：$\tan\alpha+\tan\beta=\tan(\alpha+\beta)\,(1-\tan\alpha\tan\beta)$。

# 例题

## 例 1：给“拼出来的角”求值

求 $\cos 75^\circ$ 的值。

### 解

因为 $75^\circ=45^\circ+30^\circ$，所以

$$\cos 75^\circ=\cos45^\circ\cos30^\circ-\sin45^\circ\sin30^\circ=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}-\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6-\sqrt2}{4}.$$

## 例 2：角的配凑

已知 $\alpha$、$\beta$ 都是锐角，$\cos\alpha=\frac35$，$\cos(\alpha+\beta)=-\frac{5}{13}$，求 $\cos\beta$。

### 解

**第一步，补全需要的三角函数值。** $\alpha$ 是锐角，所以 $\sin\alpha=\sqrt{1-\frac{9}{25}}=\frac45$。又 $0<\alpha+\beta<\pi$，在这个范围内正弦为正，所以 $\sin(\alpha+\beta)=\sqrt{1-\frac{25}{169}}=\frac{12}{13}$。

**第二步，配凑角。** $\beta=(\alpha+\beta)-\alpha$，于是

$$\cos\beta=\cos(\alpha+\beta)\cos\alpha+\sin(\alpha+\beta)\sin\alpha=-\frac{5}{13}\cdot\frac35+\frac{12}{13}\cdot\frac45=\frac{33}{65}.$$

## 例 3：逆用公式

求 $\sin 20^\circ\cos 40^\circ+\cos 20^\circ\sin 40^\circ$ 的值。

### 解

这正是 $\sin(\alpha+\beta)$ 展开式的形状，其中 $\alpha=20^\circ$，$\beta=40^\circ$，所以原式 $=\sin 60^\circ=\frac{\sqrt3}{2}$。

# 易错点

- 把 $\sin(\alpha+\beta)$ 写成 $\sin\alpha+\sin\beta$。三角函数对加法没有“分配律”。
- 余弦公式的符号记反：$\cos(\alpha+\beta)$ 中间是**减号**，$\cos(\alpha-\beta)$ 中间是**加号**。
- 配凑角时不看范围就开方。由 $\cos(\alpha+\beta)$ 求 $\sin(\alpha+\beta)$ 之前，必须先确定 $\alpha+\beta$ 的范围来决定正负。
- 正切公式要求 $\alpha$、$\beta$、$\alpha\pm\beta$ 的正切都有意义，例如 $\alpha+\beta=\frac{\pi}{2}$ 时不能用。

# 题库

## [choice] 难度1
$\sin 15^\circ$ 的值是

- ( ) $\frac{\sqrt6+\sqrt2}{4}$
- (x) $\frac{\sqrt6-\sqrt2}{4}$
- ( ) $\frac{\sqrt3-1}{2}$
- ( ) $\frac{\sqrt2-1}{2}$

### 解析
$\sin15^\circ=\sin(45^\circ-30^\circ)=\sin45^\circ\cos30^\circ-\cos45^\circ\sin30^\circ=\frac{\sqrt6-\sqrt2}{4}$。选成 $\frac{\sqrt6+\sqrt2}{4}$ 是把差角公式的减号写成了加号，那其实是 $\sin 75^\circ$。

## [tf] 难度1
对任意角 $\alpha$、$\beta$，都有 $\cos(\alpha+\beta)=\cos\alpha+\cos\beta$。

= 错

### 解析
取 $\alpha=\beta=0$：左边 $=\cos 0=1$，右边 $=1+1=2$，不相等。正确的公式是 $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$。

## [fill] 难度1
计算：$\sin 20^\circ\cos 10^\circ+\cos 20^\circ\sin 10^\circ=$ ____

= 1/2

### 解析
逆用和角公式，原式 $=\sin(20^\circ+10^\circ)=\sin 30^\circ=\frac12$。

## [choice] 难度2
已知 $\tan\alpha=2$，$\tan\beta=3$，则 $\tan(\alpha+\beta)$ 等于

- (x) $-1$
- ( ) $1$
- ( ) $\frac57$
- ( ) $-\frac57$

### 解析
$\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}=\frac{2+3}{1-6}=-1$。分母写成 $1+\tan\alpha\tan\beta$ 就会得到错误答案 $\frac57$。

## [choice] 难度3
已知 $\alpha$ 是锐角，$\sin\alpha=\frac35$，则 $\sin\left(\alpha+\frac{\pi}{4}\right)$ 等于

- ( ) $\frac{\sqrt2}{10}$
- ( ) $-\frac{\sqrt2}{10}$
- (x) $\frac{7\sqrt2}{10}$
- ( ) $\frac{7}{10}$

### 解析
$\alpha$ 是锐角，所以 $\cos\alpha=\frac45$。于是 $\sin\left(\alpha+\frac{\pi}{4}\right)=\sin\alpha\cos\frac{\pi}{4}+\cos\alpha\sin\frac{\pi}{4}=\frac{\sqrt2}{2}\left(\frac35+\frac45\right)=\frac{7\sqrt2}{10}$。

## [multi] 难度3
下列各式中，值等于 $\frac12$ 的有

- (x) $\cos 72^\circ\cos 12^\circ+\sin 72^\circ\sin 12^\circ$
- (x) $\sin 50^\circ\cos 20^\circ-\cos 50^\circ\sin 20^\circ$
- (x) $\cos 40^\circ\cos 20^\circ-\sin 40^\circ\sin 20^\circ$
- ( ) $\sin 70^\circ\cos 20^\circ+\cos 70^\circ\sin 20^\circ$

### 解析
逐个逆用公式：$\cos 72^\circ\cos 12^\circ+\sin 72^\circ\sin 12^\circ=\cos(72^\circ-12^\circ)=\cos60^\circ=\frac12$；$\sin 50^\circ\cos 20^\circ-\cos 50^\circ\sin 20^\circ=\sin(50^\circ-20^\circ)=\sin30^\circ=\frac12$；$\cos 40^\circ\cos 20^\circ-\sin 40^\circ\sin 20^\circ=\cos(40^\circ+20^\circ)=\cos60^\circ=\frac12$；而 $\sin 70^\circ\cos 20^\circ+\cos 70^\circ\sin 20^\circ=\sin(70^\circ+20^\circ)=\sin90^\circ=1$，不等于 $\frac12$。

## [fill] 难度3
若 $\tan\alpha$、$\tan\beta$ 是方程 $x^2-5x+6=0$ 的两个根，则 $\tan(\alpha+\beta)=$ ____

= -1

### 解析
由韦达定理，$\tan\alpha+\tan\beta=5$，$\tan\alpha\tan\beta=6$，所以 $\tan(\alpha+\beta)=\frac{5}{1-6}=-1$。不必解出两个根。

## [choice] 难度4
已知 $\alpha$、$\beta$ 都是锐角，且 $\tan\alpha=\frac12$，$\tan\beta=\frac13$，则 $\alpha+\beta$ 等于

- ( ) $\frac{\pi}{6}$
- (x) $\frac{\pi}{4}$
- ( ) $\frac{\pi}{3}$
- ( ) $\frac{3\pi}{4}$

### 解析
$\tan(\alpha+\beta)=\frac{\frac12+\frac13}{1-\frac12\cdot\frac13}=\frac{5/6}{5/6}=1$。两个角都是锐角，所以 $0<\alpha+\beta<\pi$，在这个范围内正切等于 $1$ 的角只有 $\frac{\pi}{4}$。只算出正切值、不讨论范围，是这类题最常见的失分点。

## [open] 难度4
证明：$\tan 20^\circ+\tan 40^\circ+\sqrt3\tan 20^\circ\tan 40^\circ=\sqrt3$。

### 解析
因为 $20^\circ+40^\circ=60^\circ$，由正切的和角公式

$$\sqrt3=\tan 60^\circ=\frac{\tan20^\circ+\tan40^\circ}{1-\tan20^\circ\tan40^\circ}.$$

去分母得 $\tan20^\circ+\tan40^\circ=\sqrt3-\sqrt3\tan20^\circ\tan40^\circ$，移项即得所证等式。这就是“变形公式” $\tan\alpha+\tan\beta=\tan(\alpha+\beta)(1-\tan\alpha\tan\beta)$ 的典型应用。

## [open] 难度5
在非直角三角形 $ABC$ 中，证明：$\tan A+\tan B+\tan C=\tan A\tan B\tan C$。

### 解析
由 $A+B+C=\pi$ 得 $A+B=\pi-C$，所以 $\tan(A+B)=\tan(\pi-C)=-\tan C$。三角形不是直角三角形，三个角的正切都有意义，且 $A+B\ne\frac{\pi}{2}$，可以用和角公式：

$$\frac{\tan A+\tan B}{1-\tan A\tan B}=-\tan C.$$

去分母：$\tan A+\tan B=-\tan C+\tan A\tan B\tan C$，移项即得 $\tan A+\tan B+\tan C=\tan A\tan B\tan C$。
