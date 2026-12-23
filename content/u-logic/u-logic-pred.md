---
id: u-logic-pred
summary: 一阶逻辑用变元、谓词和量词描述结构：先定语言，再谈解释与真假，并学会把公式化成前束范式。
---

# 直觉

“所有人都会死；苏格拉底是人；所以苏格拉底会死。”这个推理显然有效，命题逻辑却看不出来：它只能把三句话记成互不相干的 $p$、$q$、$r$，而 $p\land q\to r$ 不是重言式。推理的力量藏在句子**内部**：“所有”“是人”“会死”这些成分，以及同一个对象“苏格拉底”在两句话里的重复出现。要分析这样的推理，得把句子拆开，引入代表个体的变元、表示性质和关系的谓词，以及“所有”“存在”两个量词。

数学里量词无处不在，而且次序很要紧。“对每个 $x$ 都存在 $y$ 使 $y>x$”说的是没有最大的数；“存在 $y$，对每个 $x$ 都有 $y>x$”说的是有一个数比所有数都大。两句话只差了量词的先后，一真一假。

一阶逻辑还带来一个新的观念：一个句子本身无所谓真假，要放进具体的**结构**里才有真假。“每个数都有比它小的数”在整数里为真，在自然数里为假。把“符号”和“符号的含义”分开，是现代逻辑的出发点，也是后面讨论证明、模型和不完备性的共同舞台。

# 讲解

## 一阶语言

一个**一阶语言**由两部分符号组成。

- **逻辑符号**（所有语言共有）：变元 $x,y,z,\dots$；联结词 $\neg,\land,\lor,\to,\leftrightarrow$；量词 $\forall,\exists$；等号 $=$；括号。
- **非逻辑符号**（随研究对象而定）：常量符号、函数符号、关系符号（谓词符号），每个函数符号、关系符号都带有确定的元数。

| 语言 | 非逻辑符号 | 用来描述 |
| --- | --- | --- |
| 序的语言 | 二元关系 $<$ | 各种有序集 |
| 算术语言 | 常量 $0,1$；二元函数 $+,\cdot$ | 自然数、整数、域 |
| 集合论语言 | 二元关系 $\in$ | 集合 |

## 项、公式与自由变元

**项**是用来指称个体的表达式：变元和常量是项；若 $f$ 是 $n$ 元函数符号，$t_1,\dots,t_n$ 是项，则 $f(t_1,\dots,t_n)$ 是项。算术语言中 $(x+1)\cdot y$ 是项。

**公式**是用来陈述事实的表达式：

- 原子公式：$t_1=t_2$，以及 $R(t_1,\dots,t_n)$（$R$ 是 $n$ 元关系符号）；
- 若 $\varphi,\psi$ 是公式，则 $\neg\varphi$、$\varphi\land\psi$、$\varphi\lor\psi$、$\varphi\to\psi$、$\varphi\leftrightarrow\psi$ 是公式；
- 若 $\varphi$ 是公式，$x$ 是变元，则 $\forall x\,\varphi$、$\exists x\,\varphi$ 是公式。

项与公式不能混：$x+1$ 是项，谈不上真假；$x+1=y$ 才是公式。

量词 $\forall x$、$\exists x$ 只管紧跟其后的那个公式，这个范围叫它的**辖域**（和 $\neg$ 一样结合得最紧，管得更远要加括号）。变元 $x$ 的一次出现如果落在某个 $\forall x$ 或 $\exists x$ 的辖域内，叫**约束出现**，否则叫**自由出现**。例如在

$$\exists y\,(x<y)\ \land\ y=0$$

中，$x$ 的出现是自由的；$y$ 在括号内的出现是约束的，在 $y=0$ 中的出现是自由的。没有自由出现的变元的公式叫**句子**（闭公式）。带自由变元的公式像一个“条件”，要给变元指定对象才有真假；句子则是一个完整的断言。

## 结构与解释

符号的含义由结构给出。语言 $L$ 的一个**结构** $\mathcal M$ 包括：

- 一个**非空**集合 $M$，叫**论域**，量词就在它上面取值；
- 每个常量符号 $c$ 解释为 $M$ 中的一个元素 $c^{\mathcal M}$；
- 每个 $n$ 元函数符号 $f$ 解释为一个函数 $f^{\mathcal M}:M^n\to M$；
- 每个 $n$ 元关系符号 $R$ 解释为一个 $n$ 元关系 $R^{\mathcal M}\subseteq M^n$。

等号永远解释为“是同一个元素”。例如 $(\N,<)$、$(\Z,<)$、$(\Q,<)$ 都是序的语言的结构；论域取 $\{a,b,c\}$、把 $<$ 解释为 $\{(a,b),(b,c),(c,a)\}$ 也是一个结构，尽管这个关系根本不是序。语言对解释没有任何限制。

公式中可能有自由变元，所以还需要一个**指派** $s$，给每个变元指定论域中的一个元素。“$\mathcal M$ 在指派 $s$ 下满足 $\varphi$”记作 $\mathcal M\models\varphi[s]$，按公式的构造递归定义（Tarski）：

- 原子公式：先算出各个项在 $s$ 下的值，$t_1=t_2$ 成立当且仅当两个值相同；$R(t_1,\dots,t_n)$ 成立当且仅当这些值构成的 $n$ 元组属于 $R^{\mathcal M}$；
- 联结词：按命题逻辑的真值表；
- $\mathcal M\models\forall x\,\varphi[s]$ 当且仅当对**每个** $a\in M$，把 $s$ 中 $x$ 的值改成 $a$ 后 $\varphi$ 仍被满足；
- $\mathcal M\models\exists x\,\varphi[s]$ 当且仅当**存在** $a\in M$，把 $s$ 中 $x$ 的值改成 $a$ 后 $\varphi$ 被满足。

公式的真假只依赖于指派在它的自由变元上的值。句子没有自由变元，所以它在 $\mathcal M$ 中非真即假，与指派无关。句子 $\sigma$ 在 $\mathcal M$ 中为真记作 $\mathcal M\models\sigma$，并说 $\mathcal M$ 是 $\sigma$ 的一个**模型**。

## 有效式与逻辑推出

> **定义** 公式 $\varphi$ 若在**每个**结构的每个指派下都被满足，叫**有效式**（普遍有效）；若在某个结构的某个指派下被满足，叫**可满足的**。若使句子集 $\Gamma$ 全部为真的结构都使 $\sigma$ 为真，称 $\Gamma$ **逻辑推出** $\sigma$，记作 $\Gamma\models\sigma$。两个公式在所有结构、所有指派下真假相同，称为**逻辑等价**，记作 $\equiv$。

有效式是重言式在一阶逻辑中的对应物，但有一个本质差别：真值表只有有限行，而“所有结构”多得无法逐一检查。判断有效性没有机械的穷举办法，这正是后面需要形式证明的原因。

要说明一个公式**不是**有效式，只需造一个使它为假的结构（反模型）。

## 量词的运算规律

**否定。** 与高中学的一致：

$$\neg\forall x\,\varphi\equiv\exists x\,\neg\varphi,\qquad\neg\exists x\,\varphi\equiv\forall x\,\neg\varphi.$$

**分配。** $\forall$ 与 $\land$ 相容，$\exists$ 与 $\lor$ 相容：

$$\forall x\,(\varphi\land\psi)\equiv\forall x\,\varphi\land\forall x\,\psi,\qquad\exists x\,(\varphi\lor\psi)\equiv\exists x\,\varphi\lor\exists x\,\psi.$$

交叉搭配只有单向的推出：$\forall x\,\varphi\lor\forall x\,\psi\models\forall x\,(\varphi\lor\psi)$，$\exists x\,(\varphi\land\psi)\models\exists x\,\varphi\land\exists x\,\psi$，反过来都不成立。在 $\N$ 中，“每个数是偶数或奇数”为真，“每个数都是偶数，或者每个数都是奇数”为假。

**交换。** 同种量词可以交换。不同种的只有一个方向：

$$\exists y\,\forall x\,\varphi\models\forall x\,\exists y\,\varphi,$$

反过来不成立。左边要求一个 $y$ 应付所有 $x$，右边允许 $y$ 随 $x$ 而变。

**量词的进出。** 设 $x$ **不在 $\psi$ 中自由出现**，则

$$\begin{aligned}
\forall x\,\varphi\land\psi&\equiv\forall x\,(\varphi\land\psi), &\exists x\,\varphi\land\psi&\equiv\exists x\,(\varphi\land\psi),\\
\forall x\,\varphi\lor\psi&\equiv\forall x\,(\varphi\lor\psi), &\exists x\,\varphi\lor\psi&\equiv\exists x\,(\varphi\lor\psi),\\
\psi\to\forall x\,\varphi&\equiv\forall x\,(\psi\to\varphi), &\psi\to\exists x\,\varphi&\equiv\exists x\,(\psi\to\varphi),\\
\forall x\,\varphi\to\psi&\equiv\exists x\,(\varphi\to\psi), &\exists x\,\varphi\to\psi&\equiv\forall x\,(\varphi\to\psi).
\end{aligned}$$

最后一行要小心：量词从蕴涵式的**前件**提出来时要变号，因为前件实际上处在一个否定之下（$\alpha\to\psi\equiv\neg\alpha\lor\psi$）。这些等价式用到了论域非空。

**改名。** 约束变元可以换成没用过的新变元：$\forall x\,P(x)\equiv\forall z\,P(z)$。

## 前束范式

形如

$$Q_1x_1\,Q_2x_2\cdots Q_nx_n\ \theta$$

的公式叫**前束范式**，其中每个 $Q_i$ 是 $\forall$ 或 $\exists$，$\theta$ 不含量词。

> **定理** 每个公式都逻辑等价于一个前束范式。

化法分三步：

1. 用 $\alpha\leftrightarrow\beta\equiv(\alpha\to\beta)\land(\beta\to\alpha)$ 消去 $\leftrightarrow$；
2. 给约束变元改名，使不同的量词用不同的变元，且都不同于自由变元；
3. 用上面的规律把量词逐个提到最前面（遇到 $\neg$ 用否定律，遇到蕴涵的前件要变号）。

前束范式不唯一，量词提出的先后不同会得到不同的结果。量词前缀中 $\forall$、$\exists$ 交替的次数，大致衡量了一个命题的逻辑复杂程度：数列极限的定义“$\forall\varepsilon\,\exists N\,\forall n$”就比“有界”的定义“$\exists M\,\forall n$”多一层。

所谓“一阶”，是指量词只作用在论域的**元素**上，不能说“对所有子集”“存在一个函数”。这个限制让一阶逻辑有很好的整体性质，也带来表达能力上的局限，这些会在形式证明与完备性定理中看到。

# 例题

## 例 1：同一个句子，不同的结构

在序的语言中考虑两个句子：

$$\sigma_1=\forall x\,\exists y\,(y<x),\qquad\sigma_2=\forall x\,\forall y\,\bigl(x<y\to\exists z\,(x<z\land z<y)\bigr).$$

分别判断它们在 $(\N,<)$、$(\Z,<)$、$(\Q,<)$ 以及结构 $\mathcal C$（论域 $\{a,b,c\}$，$<$ 解释为 $\{(a,b),(b,c),(c,a)\}$）中的真假。

### 解

$\sigma_1$ 说“每个元素都有在它前面的元素”，$\sigma_2$ 说“任何有先后的两个元素之间还夹着一个元素”。

- $(\N,<)$：$x=0$ 时没有 $y<0$，$\sigma_1$ 假。$x=0,y=1$ 时没有 $z$ 夹在中间，$\sigma_2$ 假。
- $(\Z,<)$：取 $y=x-1$，$\sigma_1$ 真。$x=0,y=1$ 之间没有整数，$\sigma_2$ 假。
- $(\Q,<)$：取 $y=x-1$，$\sigma_1$ 真。取 $z=\frac{x+y}2$，$\sigma_2$ 真。
- $\mathcal C$：按解释逐个验证。$c<a$、$a<b$、$b<c$，每个元素前面都有一个元素，$\sigma_1$ 真。对 $x=a,y=b$，满足 $a<z$ 的只有 $z=b$，而 $b<b$ 不成立，所以 $\sigma_2$ 假。

| 结构 | $\sigma_1$ | $\sigma_2$ |
| --- | --- | --- |
| $(\N,<)$ | 假 | 假 |
| $(\Z,<)$ | 真 | 假 |
| $(\Q,<)$ | 真 | 真 |
| $\mathcal C$ | 真 | 假 |

这也说明 $\sigma_1$、$\sigma_2$ 都不是有效式，也都不是矛盾的；而且 $\sigma_1\not\models\sigma_2$，因为 $(\Z,<)$ 使 $\sigma_1$ 真而 $\sigma_2$ 假。

## 例 2：化前束范式

把公式 $\forall x\,P(x)\to\exists y\,\forall x\,R(x,y)$ 化成前束范式。

### 解

**第一步：改名。** 变元 $x$ 被两个不同的量词使用。把后一个改成 $z$：

$$\forall x\,P(x)\to\exists y\,\forall z\,R(z,y).$$

**第二步：提出前件的量词。** $x$ 不在后件中自由出现，前件的 $\forall x$ 提出来要变成 $\exists x$：

$$\exists x\,\bigl(P(x)\to\exists y\,\forall z\,R(z,y)\bigr).$$

**第三步：提出后件的量词。** $y$、$z$ 都不在 $P(x)$ 中出现，后件的量词提出来不变号：

$$\exists x\,\exists y\,\forall z\,\bigl(P(x)\to R(z,y)\bigr).$$

**检查。** 也可以先写成 $\neg\forall x\,P(x)\lor\exists y\,\forall z\,R(z,y)\equiv\exists x\,\neg P(x)\lor\exists y\,\forall z\,R(z,y)$，再把量词提出，得到 $\exists x\,\exists y\,\forall z\,(\neg P(x)\lor R(z,y))$，与上面一致。如果第一步不改名，直接写成 $\exists y\,\forall x\,(P(x)\to R(x,y))$ 就错了：两个原本无关的 $x$ 被绑到了同一个量词上。

## 例 3：用算术语言说话

在结构 $(\N,0,1,+,\cdot)$ 中，用算术语言的公式表达：(1) $x<y$；(2) $x$ 是素数；(3) 素数有无穷多个。

### 解

算术语言里没有 $<$、没有“整除”，要用已有的符号把它们**定义**出来。

**(1)** 在 $\N$ 中，$x<y$ 当且仅当 $y$ 等于 $x$ 加上一个非零的数：

$$x<y\ :\ \exists z\,(\neg(z=0)\land x+z=y).$$

**(2)** 素数是不等于 $1$、且不能写成两个都不是 $1$ 的数之积的数：

$$\mathrm{Prime}(x)\ :\ \neg(x=1)\land\forall y\,\forall z\,\bigl(x=y\cdot z\to(y=1\lor z=1)\bigr).$$

验证边界情形：$x=0$ 时取 $y=z=0$，有 $0=0\cdot0$ 而 $y,z$ 都不是 $1$，公式为假，$0$ 不是素数；$x=1$ 被第一个合取项排除；$x=4$ 时取 $y=z=2$，公式为假。

**(3)** “无穷多”不能直接说，但在 $\N$ 中它等价于“任何数后面都还有素数”：

$$\forall x\,\exists y\,(x<y\land\mathrm{Prime}(y)),$$

其中 $x<y$ 和 $\mathrm{Prime}(y)$ 是 (1)(2) 中公式的缩写。这是一个句子，它在 $\N$ 中为真（Euclid 的定理）。

把 $\mathrm{Prime}(y)$ 换成 $\mathrm{Prime}(y)\land\mathrm{Prime}(y+1+1)$，得到的句子表达的是孪生素数猜想。它在 $\N$ 中非真即假，这是由满足关系的定义保证的；但到底是真是假，目前没有人知道。“有确定的真值”与“我们能判定它”是两回事。

# 易错点

- 交换不同种的量词。$\forall x\,\exists y$ 与 $\exists y\,\forall x$ 不等价，后者强得多。
- 混淆项与公式。$x+y$、$f(x)$ 是项，指称对象；$x+y=0$、$R(x,y)$ 才是公式，能谈真假。
- 认为句子“本身”有真假。句子的真假相对于结构而言；只有有效式才在所有结构中为真。
- 从蕴涵式的前件提出量词时忘记变号：$\forall x\,\varphi\to\psi$ 等价于 $\exists x\,(\varphi\to\psi)$，不是 $\forall x\,(\varphi\to\psi)$。
- 化前束范式时不改名就把量词提出来，使原本无关的同名变元被同一个量词约束。

# 题库

## [tf] 难度1
在序的语言中，公式 $\forall x\,(x<y)$ 是一个句子。

= 错

### 解析
变元 $y$ 没有被任何量词约束，是自由出现的，所以这个公式不是句子。它表达的是关于 $y$ 的一个条件（“$y$ 比所有元素都大”），要给 $y$ 指定对象才有真假。

## [fill] 难度2
公式 $\forall x\,\bigl(R(x,y)\to\exists y\,R(y,x)\bigr)\land P(x)$ 中，变元的自由出现共有 ____ 处（紧跟在量词符号后面的那个变元不计）。

= 2

### 解析
$\forall x$ 的辖域是紧跟其后的括号。括号内：$R(x,y)$ 中的 $x$ 被 $\forall x$ 约束，$y$ 不在任何 $y$ 的量词辖域内，是自由的；$\exists y\,R(y,x)$ 中的 $y$ 被 $\exists y$ 约束，$x$ 被 $\forall x$ 约束。括号外的 $P(x)$ 不在 $\forall x$ 的辖域内，其中的 $x$ 是自由的。所以自由出现有 $2$ 处：$R(x,y)$ 里的 $y$ 和 $P(x)$ 里的 $x$。同一个变元可以在一处约束、在另一处自由。

## [choice] 难度2
句子 $\forall x\,\exists y\,(y+y=x)$ 在下列哪个结构中为真？

- ( ) $(\N,+)$
- ( ) $(\Z,+)$
- (x) $(\Q,+)$
- ( ) $(\Z^+,+)$

### 解析
句子说“每个元素都是某个元素的两倍”。在 $\Q$ 中取 $y=\frac x2$ 即可。在 $\N$、$\Z$、$\Z^+$ 中，$x=1$ 时没有 $y$ 满足 $y+y=1$。量词只在论域内取值，$\frac12$ 不在这三个论域里。

## [choice] 难度2
与 $\neg\forall x\,\exists y\,R(x,y)$ 逻辑等价的公式是

- ( ) $\forall x\,\exists y\,\neg R(x,y)$
- (x) $\exists x\,\forall y\,\neg R(x,y)$
- ( ) $\exists x\,\exists y\,\neg R(x,y)$
- ( ) $\forall y\,\exists x\,\neg R(x,y)$

### 解析
否定号每越过一个量词，就把它变成另一种量词：$\neg\forall x\,\exists y\,R\equiv\exists x\,\neg\exists y\,R\equiv\exists x\,\forall y\,\neg R$。量词的顺序不变，两个量词都要变。

## [choice] 难度2
在结构 $(\N,0,1,+,\cdot)$ 中，表达“$x$ 是偶数”的公式是

- (x) $\exists y\,(x=y+y)$
- ( ) $\forall y\,(x=y+y)$
- ( ) $\exists y\,(y=x+x)$
- ( ) $\exists x\,(x=y+y)$

### 解析
“$x$ 是偶数”即存在 $y$ 使 $x=y+y$，公式中 $x$ 必须自由出现。$\forall y\,(x=y+y)$ 要求 $x$ 等于所有数的两倍，没有 $x$ 满足。$\exists y\,(y=x+x)$ 对每个 $x$ 都成立。$\exists x\,(x=y+y)$ 里 $x$ 被约束了，自由变元是 $y$，它说的是关于 $y$ 的事（而且对每个 $y$ 都成立）。

## [tf] 难度2
$\forall x\,(P(x)\land Q(x))$ 与 $\forall x\,P(x)\land\forall x\,Q(x)$ 逻辑等价。

= 对

### 解析
“每个元素都同时具有性质 $P$ 和 $Q$”与“每个元素都有性质 $P$，并且每个元素都有性质 $Q$”在任何结构中真假相同。全称量词对合取可以分配；对析取则不行。

## [multi] 难度3
下列公式中，是有效式的有

- (x) $\exists y\,\forall x\,R(x,y)\to\forall x\,\exists y\,R(x,y)$
- (x) $\forall x\,P(x)\to\exists x\,P(x)$
- ( ) $\forall x\,(P(x)\lor Q(x))\to(\forall x\,P(x)\lor\forall x\,Q(x))$
- ( ) $(\exists x\,P(x)\land\exists x\,Q(x))\to\exists x\,(P(x)\land Q(x))$

### 解析
$\exists y\,\forall x\,R(x,y)\to\forall x\,\exists y\,R(x,y)$ 有效：若有一个 $y_0$ 使所有 $x$ 都满足 $R(x,y_0)$，那么对每个 $x$，取 $y=y_0$ 即可。$\forall x\,P(x)\to\exists x\,P(x)$ 有效：论域非空，取其中任一元素 $a$，由 $\forall x\,P(x)$ 得 $P(a)$，于是 $\exists x\,P(x)$。含 $P$、$Q$ 的两个公式在论域 $\N$、$P$ 解释为“偶数”、$Q$ 解释为“奇数”的结构中都为假：每个数是偶数或奇数，但并非全是偶数或全是奇数；有偶数也有奇数，但没有既偶又奇的数。

## [tf] 难度3
在结构 $(\Q,\cdot,1)$ 中，句子 $\forall x\,\exists y\,(x\cdot y=1)$ 为真。

= 错

### 解析
全称量词管到论域中的每个元素，包括 $0$。$x=0$ 时，对任何 $y$ 都有 $0\cdot y=0\ne1$。把句子改成 $\forall x\,(\neg(x=0)\to\exists y\,(x\cdot y=1))$ 才为真。

## [choice] 难度3
下列公式中，是 $\forall x\,P(x)\to\forall x\,Q(x)$ 的前束范式的是

- ( ) $\forall x\,(P(x)\to Q(x))$
- ( ) $\forall x\,\forall y\,(P(x)\to Q(y))$
- ( ) $\exists x\,\exists y\,(P(x)\to Q(y))$
- (x) $\exists x\,\forall y\,(P(x)\to Q(y))$

### 解析
先改名为 $\forall x\,P(x)\to\forall y\,Q(y)$。前件的 $\forall x$ 提出来变成 $\exists x$，后件的 $\forall y$ 提出来不变，得 $\exists x\,\forall y\,(P(x)\to Q(y))$。其余三个都不等价：取论域 $\{a,b\}$，$P$ 只对 $a$ 成立、$Q$ 处处不成立，则原式为真（前件假），而 $\forall x\,(P(x)\to Q(x))$ 与 $\forall x\,\forall y\,(P(x)\to Q(y))$ 在 $x=a$ 处为假；取 $P$ 处处成立、$Q$ 只对 $a$ 成立，则原式为假，而 $\exists x\,\exists y\,(P(x)\to Q(y))$ 为真（取 $y=a$）。

## [fill] 难度3
某语言只有一个非逻辑符号：二元关系符号 $R$。以 $\{1,2\}$ 为论域的结构共有 ____ 个（解释不同就算不同的结构）。

= 16

### 解析
结构由 $R$ 的解释 $R^{\mathcal M}\subseteq\{1,2\}\times\{1,2\}$ 完全决定。$\{1,2\}\times\{1,2\}$ 有 $4$ 个有序对，子集有 $2^4=16$ 个。论域只有两个元素时已经有这么多结构，可见“在所有结构中为真”是很强的要求。

## [choice] 难度4
下列句子中，在 $(\Z,<)$ 中为真、而在 $(\Q,<)$ 中为假的是

- ( ) $\forall x\,\exists y\,(x<y)$
- ( ) $\exists x\,\forall y\,\neg(y<x)$
- (x) $\forall x\,\exists y\,\bigl(x<y\land\neg\exists z\,(x<z\land z<y)\bigr)$
- ( ) $\forall x\,\forall y\,\bigl(x<y\to\exists z\,(x<z\land z<y)\bigr)$

### 解析
$\forall x\,\exists y\,\bigl(x<y\land\neg\exists z\,(x<z\land z<y)\bigr)$ 说“每个元素都有紧挨着它的后继”：在 $\Z$ 中取 $y=x+1$，为真；在 $\Q$ 中任何 $x<y$ 之间都有 $\frac{x+y}2$，为假。$\forall x\,\exists y\,(x<y)$（没有最大元）在两个结构中都为真。$\exists x\,\forall y\,\neg(y<x)$（有最小元）在两个结构中都为假。说“任何 $x<y$ 之间还有元素”的那个句子（稠密性）正好反过来，在 $\Q$ 中真、在 $\Z$ 中假。

## [open] 难度4
(1) 证明：对任意公式 $\varphi$，$\exists y\,\forall x\,\varphi\models\forall x\,\exists y\,\varphi$。

(2) 给出一个结构，说明 $\forall x\,\exists y\,R(x,y)\not\models\exists y\,\forall x\,R(x,y)$。

### 解析
**(1)** 设结构 $\mathcal M$ 和指派 $s$ 满足 $\exists y\,\forall x\,\varphi$。按满足关系的定义，存在 $b\in M$，把 $y$ 的值改成 $b$ 后 $\forall x\,\varphi$ 被满足；也就是说，对每个 $a\in M$，在“$y$ 取 $b$、$x$ 取 $a$”的指派下 $\varphi$ 被满足。

现在验证 $\forall x\,\exists y\,\varphi$：任取 $a\in M$ 作为 $x$ 的值，需要找一个 $y$ 的值使 $\varphi$ 被满足，取同一个 $b$ 即可。所以 $\mathcal M\models\forall x\,\exists y\,\varphi[s]$。

**(2)** 取 $\mathcal M=(\N,R^{\mathcal M})$，$R^{\mathcal M}=\{(m,n):m<n\}$。

- $\forall x\,\exists y\,R(x,y)$ 为真：对每个 $m$ 取 $n=m+1$。
- $\exists y\,\forall x\,R(x,y)$ 为假：它要求有一个 $n$ 大于所有自然数（包括 $n$ 自己）。

也可以用只有两个元素的结构：论域 $\{1,2\}$，$R^{\mathcal M}=\{(1,1),(2,2)\}$（即相等）。每个 $x$ 都与自己相关，但没有一个 $y$ 与所有 $x$ 相关。

区别在于：在 $\forall x\,\exists y$ 中，$y$ 可以依赖于 $x$；在 $\exists y\,\forall x$ 中，$y$ 必须先选定、对所有 $x$ 通用。

## [open] 难度5
在序的语言中写出一个句子 $\varphi$，使它有模型，但没有论域有限的模型。证明你的结论。

### 解析
取 $\varphi$ 为下面三个句子的合取：

$$\begin{aligned}
&\text{(i)}\ \ \forall x\,\neg(x<x),\\
&\text{(ii)}\ \ \forall x\,\forall y\,\forall z\,\bigl((x<y\land y<z)\to x<z\bigr),\\
&\text{(iii)}\ \ \forall x\,\exists y\,(x<y).
\end{aligned}$$

**有模型。** $(\N,<)$ 满足这三条：没有数小于自己；小于关系传递；每个 $n$ 都有 $n<n+1$。

**没有有限模型。** 设 $\mathcal M\models\varphi$，把 $<$ 在 $\mathcal M$ 中的解释仍记作 $<$。论域非空，取 $a_0\in M$。由 (iii)，存在 $a_1$ 使 $a_0<a_1$；再由 (iii)，存在 $a_2$ 使 $a_1<a_2$；如此继续，得到一列元素

$$a_0<a_1<a_2<\cdots.$$

由 (ii) 对 $j-i$ 归纳可知，只要 $i<j$ 就有 $a_i<a_j$。如果有 $i<j$ 使 $a_i=a_j$，那么 $a_i<a_i$，与 (i) 矛盾。所以这些 $a_i$ 两两不同，$M$ 含有无穷多个元素。

**说明** 三条缺一不可：去掉 (i)，单点论域配上 $<$ 解释为 $\{(a,a)\}$ 就是模型；去掉 (ii)，例 1 中的三元循环结构 $\mathcal C$ 是模型；去掉 (iii)，任何有限的严格全序都是模型。这个例子说明一阶句子可以“强迫”论域无限。反过来，是否有句子恰好刻画“论域有限”？答案是否定的，这要用到紧致性定理。
