---
id: g-hom-abelian
summary: 阿贝尔范畴是能谈核、余核与正合列的范畴；函子是否保持正合性是同调代数的出发点。
---

# 直觉

模范畴里有一整套顺手的工具：核、像、商、同构定理，以及用**正合列**记录信息的习惯。短正合列 $0\to A\to B\to C\to0$ 的意思是“$B$ 由子对象 $A$ 和商对象 $C$ 拼成”；长一些的正合列则像一条流水线，每一步的“产出”恰好是下一步的“损耗”。同调代数的全部内容，可以说就是研究各种构造如何对待正合列。

这套工具并不专属于模。阿贝尔群层、链复形、箭图的表示都能做同样的事。Grothendieck 等人把所需性质提炼成**阿贝尔范畴**的公理：态射可以相加，有核与余核，并且“第一同构定理”成立。在这样的范畴里，正合性是一个纯粹用箭头表达的概念。

有了正合列，自然要问：一个函子 $F$ 作用上去之后还正合吗？答案通常是“只剩一半”。例如把 $0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$ 张量上 $\Z/2$，单射 $\Z\xrightarrow{2}\Z$ 变成了零映射 $\Z/2\xrightarrow{0}\Z/2$。张量积只保住了右半边，$\operatorname{Hom}$ 只保住左半边。丢掉的那一半信息并没有消失，下一步将用导出函子 $\operatorname{Tor}$、$\operatorname{Ext}$ 把它找回来。

# 讲解

## 加性范畴

范畴 $\mathcal{A}$ 称为**加性范畴**，若

1. 每个 $\operatorname{Hom}(A,B)$ 是阿贝尔群，且复合是双线性的：$h(f+g)=hf+hg$，$(f+g)k=fk+gk$；
2. 有零对象 $0$；
3. 任意两个对象有积。

在加性范畴中，有限积同时是余积，称为**直和** $A\oplus B$（带含入 $i_A,i_B$ 与投影 $p_A,p_B$，满足 $p_Ai_A=\mathrm{id}$、$p_Bi_B=\mathrm{id}$、$i_Ap_A+i_Bp_B=\mathrm{id}$）。加性范畴之间的函子 $F$ 称为**加性函子**，若 $F(f+g)=F(f)+F(g)$；加性函子保持零对象与有限直和。

## 核与余核

态射 $f\colon A\to B$ 的**核**是态射 $k\colon K\to A$，满足 $fk=0$，并且是泛的：任何满足 $fu=0$ 的 $u\colon X\to A$ 都唯一地经 $k$ 分解。它是 $f$ 与零态射的等化子。对偶地，**余核**是泛的 $c\colon B\to C$ 使 $cf=0$。在 $R\text{-}\mathbf{Mod}$ 中，它们就是通常的 $\ker f\hookrightarrow A$ 与 $B\twoheadrightarrow B/\operatorname{im}f$。

核一定是单态射，余核一定是满态射。在加性范畴中，$f$ 是单态射当且仅当 $\ker f=0$。定义

$$\operatorname{im}f=\ker(\operatorname{coker}f),\qquad\operatorname{coim}f=\operatorname{coker}(\ker f).$$

由泛性质，$f$ 总可以分解为 $A\to\operatorname{coim}f\xrightarrow{\ \bar f\ }\operatorname{im}f\to B$。

## 阿贝尔范畴

**定义.** 加性范畴 $\mathcal{A}$ 称为**阿贝尔范畴**，若每个态射都有核与余核，并且对每个态射 $f$，典范态射 $\bar f\colon\operatorname{coim}f\to\operatorname{im}f$ 是同构。

最后一条就是“第一同构定理” $A/\ker f\cong\operatorname{im}f$。它等价于：每个单态射都是其余核的核，每个满态射都是其核的余核。由此推出阿贝尔范畴里**既单又满的态射是同构**（此时 $\ker f=0$、$\operatorname{coker}f=0$，所以 $\operatorname{coim}f=A$、$\operatorname{im}f=B$，$f=\bar f$）。

| 范畴 | 是否阿贝尔 | 说明 |
| --- | --- | --- |
| $R\text{-}\mathbf{Mod}$、$\mathbf{Ab}$ | 是 | 原型 |
| Noether 环上的有限生成模 | 是 | 子模仍有限生成，所以核还在范畴内 |
| 有限阿贝尔群 | 是 | 对子群、商群、有限直和封闭 |
| 阿贝尔范畴上的链复形 | 是 | 核与余核逐次数计算 |
| 有限生成自由阿贝尔群 | 否 | $\Z\xrightarrow{2}\Z$ 既单又满却不是同构（例 3） |
| Hausdorff 拓扑阿贝尔群 | 否 | $\Q\hookrightarrow\R$ 的像稠密，既单又满却不是同构 |

**Freyd–Mitchell 嵌入定理.** 每个小阿贝尔范畴都可以全忠实且正合地嵌入某个模范畴 $R\text{-}\mathbf{Mod}$。因此涉及有限个对象与态射的图表论证（“追图”）可以放心地当作在模范畴中用元素来做。

## 正合列

阿贝尔范畴中的序列 $A\xrightarrow{f}B\xrightarrow{g}C$ 称为在 $B$ 处**正合**，若 $\operatorname{im}f=\ker g$（特别地 $gf=0$）。于是

- $0\to A\xrightarrow{f}B$ 正合 $\iff f$ 单；$B\xrightarrow{g}C\to0$ 正合 $\iff g$ 满；
- **短正合列** $0\to A\xrightarrow{i}B\xrightarrow{p}C\to0$ 正合 $\iff i$ 单、$p$ 满、$\operatorname{im}i=\ker p$，即 $A\cong\ker p$ 且 $C\cong\operatorname{coker}i$。

**分裂引理.** 对短正合列 $0\to A\xrightarrow{i}B\xrightarrow{p}C\to0$，下列条件等价，满足时称该序列**分裂**：

1. 存在 $s\colon C\to B$ 使 $ps=\mathrm{id}_C$（截面）；
2. 存在 $r\colon B\to A$ 使 $ri=\mathrm{id}_A$（收缩）；
3. 存在同构 $B\cong A\oplus C$，在此同构下 $i$ 是含入、$p$ 是投影。

**五引理.** 设两行正合的交换图 $A_1\to A_2\to A_3\to A_4\to A_5$ 与 $B_1\to B_2\to B_3\to B_4\to B_5$ 由竖直态射 $f_j\colon A_j\to B_j$ 连接。若 $f_2,f_4$ 是同构，$f_1$ 满，$f_5$ 单，则 $f_3$ 是同构。它的特例（$A_1=A_5=B_1=B_5=0$）称为短五引理。

## 正合函子

设 $F\colon\mathcal{A}\to\mathcal{B}$ 是阿贝尔范畴之间的加性函子。

- $F$ **左正合**：$0\to A\to B\to C$ 正合 $\Rightarrow$ $0\to FA\to FB\to FC$ 正合（等价于保持核）；
- $F$ **右正合**：$A\to B\to C\to0$ 正合 $\Rightarrow$ $FA\to FB\to FC\to0$ 正合（等价于保持余核）；
- $F$ **正合**：既左正合又右正合，等价于把短正合列变成短正合列。

反变函子 $F$ 称为左正合，若它把 $A\to B\to C\to0$ 变成正合列 $0\to FC\to FB\to FA$。

**定理.** 设 $M$ 是 $R$-模。

1. $\operatorname{Hom}_R(M,-)$ 是左正合的协变函子；
2. $\operatorname{Hom}_R(-,M)$ 是左正合的反变函子；
3. $M\otimes_R-$ 是右正合函子。

**证明梗概（1）.** 设 $0\to A\xrightarrow{i}B\xrightarrow{p}C$ 正合。$i_*\colon\operatorname{Hom}(M,A)\to\operatorname{Hom}(M,B)$ 单，因为 $i$ 是单态射。若 $g\colon M\to B$ 满足 $pg=0$，由核的泛性质 $g$ 唯一地经 $A=\ker p$ 分解，即 $g\in\operatorname{im}i_*$。整个证明只是核的泛性质的翻译；（2）对偶。（3）可由伴随 $M\otimes_R-\dashv\operatorname{Hom}_R(M,-)$ 得到：左伴随保持余极限，余核是余极限。一般地，**左伴随右正合，右伴随左正合**。

这三个函子一般都不正合（例 1）。使它们正合的模有专门的名字：

| 名称 | 定义 | $\Z$-模（更一般地，主理想整环上的模）中的刻画 |
| --- | --- | --- |
| 投射模 $P$ | $\operatorname{Hom}(P,-)$ 正合；等价于每个满射 $B\twoheadrightarrow P$ 分裂；等价于 $P$ 是自由模的直和项 | 自由模 |
| 内射模 $I$ | $\operatorname{Hom}(-,I)$ 正合；等价于每个单射 $I\hookrightarrow B$ 分裂 | 可除模，如 $\Q$、$\Q/\Z$ |
| 平坦模 $F$ | $F\otimes-$ 正合 | 无挠模，如 $\Q$ |

投射模一定平坦（自由模平坦，直和项继承平坦性）。

# 例题

## 例 1：三个函子怎样破坏正合性

对 $\Z$-模短正合列 $0\to\Z\xrightarrow{\ 2\ }\Z\xrightarrow{\ \pi\ }\Z/2\to0$ 分别作用 $-\otimes\Z/2$、$\operatorname{Hom}(\Z/2,-)$、$\operatorname{Hom}(-,\Z/2)$，写出所得序列并指出哪里不正合。

### 解

**（a）$-\otimes\Z/2$。** $\Z\otimes\Z/2\cong\Z/2$，$\Z/2\otimes\Z/2\cong\Z/2$。乘 $2$ 变成 $\Z/2$ 上的乘 $2$，即零映射。得到

$$\Z/2\xrightarrow{\ 0\ }\Z/2\xrightarrow{\ \cong\ }\Z/2\to0 .$$

它在右边两处正合（右正合），但最左边的映射不是单射。

**（b）$\operatorname{Hom}(\Z/2,-)$。** $\operatorname{Hom}(\Z/2,\Z)=0$（$\Z$ 无非零的 $2$ 阶元），$\operatorname{Hom}(\Z/2,\Z/2)\cong\Z/2$。得到

$$0\to0\to0\to\Z/2 .$$

它在左边正合（左正合），但最后一个映射 $0\to\Z/2$ 不是满射：恒等映射 $\Z/2\to\Z/2$ 无法提升为 $\Z/2\to\Z$。

**（c）$\operatorname{Hom}(-,\Z/2)$。** 反变函子把箭头反向。$\operatorname{Hom}(\Z,\Z/2)\cong\Z/2$，乘 $2$ 诱导零映射。得到

$$0\to\operatorname{Hom}(\Z/2,\Z/2)\xrightarrow{\ \pi^*\ }\operatorname{Hom}(\Z,\Z/2)\xrightarrow{\ 2^*=0\ }\operatorname{Hom}(\Z,\Z/2),\quad\text{即}\quad0\to\Z/2\xrightarrow{\ \cong\ }\Z/2\xrightarrow{\ 0\ }\Z/2 .$$

前两处正合，但最后的映射不是满射：$\pi\colon\Z\to\Z/2$ 不能沿 $\Z\xrightarrow{2}\Z$ 延拓。

三种情形里“缺口”的大小都是 $\Z/2$。这不是巧合，它们分别是 $\operatorname{Tor}_1(\Z/2,\Z/2)$、$\operatorname{Ext}^1(\Z/2,\Z)$ 与 $\operatorname{Ext}^1(\Z/2,\Z/2)$。

## 例 2：分裂与不分裂

判断下列短正合列是否分裂：（1）$0\to\Z/2\xrightarrow{1\mapsto3}\Z/6\xrightarrow{\bmod 3}\Z/3\to0$；（2）$0\to\Z/2\xrightarrow{1\mapsto2}\Z/4\xrightarrow{\bmod2}\Z/2\to0$。

### 解

**（1）分裂。** 找截面 $s\colon\Z/3\to\Z/6$：需要一个 $3$ 阶元且模 $3$ 余 $1$，取 $s(1)=4$。$4$ 在 $\Z/6$ 中的阶是 $3$，所以 $s$ 是良定义的同态，且 $4\bmod3=1$，即 $ps=\mathrm{id}$。于是 $\Z/6=\{0,3\}\oplus\{0,2,4\}\cong\Z/2\oplus\Z/3$，这正是中国剩余定理。

**（2）不分裂。** 若分裂，则 $\Z/4\cong\Z/2\oplus\Z/2$，但后者没有 $4$ 阶元。也可以直接看截面：$s(1)$ 必须是 $\Z/4$ 中满足 $2s(1)=0$ 且为奇数的元素，而 $2\cdot1=2\cdot3=2\ne0$，不存在。

## 例 3：一个不是阿贝尔范畴的加性范畴

设 $\mathcal{F}$ 是有限生成自由阿贝尔群及群同态构成的范畴。说明 $\mathcal{F}$ 是加性范畴，每个态射都有核与余核，但 $\mathcal{F}$ 不是阿贝尔范畴。

### 解

Hom 集是阿贝尔群，复合双线性，零群与有限直和都在 $\mathcal{F}$ 中，所以 $\mathcal{F}$ 加性。

**核。** 对 $f\colon\Z^m\to\Z^n$，通常的核是自由群的子群，仍有限生成自由，它在 $\mathcal{F}$ 中也满足核的泛性质。

**余核。** 通常的余核 $C=\Z^n/\operatorname{im}f$ 可能有挠。令 $\bar C=C/C_{\mathrm{tors}}$（自由）。任何到自由群 $X$ 的同态 $\Z^n\to X$ 若在 $\operatorname{im}f$ 上为零，就经 $C$ 分解，又因 $X$ 无挠，进一步经 $\bar C$ 分解。所以 $\mathcal{F}$ 中的余核是 $\Z^n\to\bar C$。

**不是阿贝尔范畴。** 取 $f=2\colon\Z\to\Z$。核为 $0$，所以 $f$ 单；$\mathcal{F}$ 中的余核是 $\Z\to\overline{\Z/2}=0$，所以 $f$ 满。但 $f$ 不是同构。等价地说：$\operatorname{coim}f=\Z$，$\operatorname{im}f=\ker(\Z\to0)=\Z$，而典范态射 $\bar f$ 是乘 $2$，不是同构。“第一同构定理”在 $\mathcal{F}$ 中失效。

# 易错点

- 以为 $B\cong A\oplus C$（抽象同构）就说明 $0\to A\to B\to C\to0$ 分裂。分裂要求同构与 $i,p$ 相容。反例：$A=\Z$，$C=\bigoplus_{n\ge1}\Z/2$，$B=\Z\oplus C$，$i(n)=(2n,0)$。商 $B/i(A)\cong\Z/2\oplus C\cong C$，所以这是短正合列且 $B\cong A\oplus C$，但若有收缩 $r$ 则 $2r(1,0)=r(2,0)=1$，在 $\Z$ 中无解。
- 记反左右正合。$\operatorname{Hom}$ 的两个变量都是**左**正合（保住以 $0$ 开头的那一半），$\otimes$ 是**右**正合。
- 认为“有核有余核的加性范畴就是阿贝尔范畴”。还需要 $\operatorname{coim}f\cong\operatorname{im}f$；有限生成自由阿贝尔群范畴是反例。
- 把非阿贝尔群的情形与阿贝尔范畴混为一谈。群的短正合列 $1\to N\to G\to Q\to1$ 有截面只说明 $G$ 是半直积 $N\rtimes Q$，不一定是直积；有收缩才是直积。分裂引理的三条等价依赖于加法结构。
- 验证正合性时只检查 $gf=0$。$gf=0$ 只说明 $\operatorname{im}f\subseteq\ker g$，正合还需要反向包含。

# 题库

## [tf] 难度2
在阿贝尔范畴中，既是单态射又是满态射的态射一定是同构。

= 对

### 解析
设 $f\colon A\to B$ 既单又满，则 $\ker f=0$、$\operatorname{coker}f=0$，于是 $\operatorname{coim}f=\operatorname{coker}(0\to A)=A$，$\operatorname{im}f=\ker(B\to0)=B$。阿贝尔范畴的公理要求典范态射 $\operatorname{coim}f\to\operatorname{im}f$ 是同构，而它此时就是 $f$。这一点与一般范畴（如环范畴中的 $\Z\hookrightarrow\Q$）不同。

## [fill] 难度2
阿贝尔群 $\operatorname{Hom}_{\Z}(\Z/4,\Z/6)$ 的阶是 ____。

= 2

### 解析
同态 $\varphi\colon\Z/4\to\Z/6$ 由 $x=\varphi(1)$ 决定，条件是 $4x=0$（在 $\Z/6$ 中）。解为 $x\in\{0,3\}$，所以共 $2$ 个同态。一般地 $\operatorname{Hom}(\Z/m,\Z/n)\cong\Z/\gcd(m,n)$。答成 $4$ 或 $6$ 是忽略了“$1$ 的像的阶必须整除 $4$”这一限制。

## [tf] 难度3
函子 $\operatorname{Hom}_{\Z}(\Z/2,-)\colon\mathbf{Ab}\to\mathbf{Ab}$ 是正合函子。

= 错

### 解析
它只是左正合的。对满射 $\pi\colon\Z\to\Z/2$ 作用后得到 $\operatorname{Hom}(\Z/2,\Z)=0\to\operatorname{Hom}(\Z/2,\Z/2)=\Z/2$，不是满射。$\operatorname{Hom}(P,-)$ 正合当且仅当 $P$ 是投射模；$\Z/2$ 不是自由 $\Z$-模，所以不是投射的。

## [choice] 难度3
下列范畴（态射都取群同态或线性映射）中，哪一个**不是**阿贝尔范畴？

- ( ) 有限阿贝尔群
- ( ) 域 $k$ 上的有限维向量空间
- (x) 有限生成自由阿贝尔群
- ( ) 有限生成阿贝尔群

### 解析
在有限生成自由阿贝尔群的范畴里，$2\colon\Z\to\Z$ 的核是 $0$，余核（必须在范畴内取）也是 $0$，所以它既单又满，却不是同构，违反阿贝尔范畴的性质。其余三个范畴都是 $\mathbf{Ab}$ 或 $\mathbf{Vect}_k$ 中对子对象、商对象和有限直和封闭的全子范畴，核与余核就是通常的核与余核，因而是阿贝尔范畴。

## [multi] 难度3
下列 $\Z$-模短正合列中，分裂的有

- (x) $0\to\Z/2\to\Z/6\to\Z/3\to0$
- ( ) $0\to\Z/2\to\Z/4\to\Z/2\to0$
- ( ) $0\to\Z\xrightarrow{\ 2\ }\Z\to\Z/2\to0$
- (x) $0\to\Q\to\R\to\R/\Q\to0$

### 解析
中间项为 $\Z/6$ 的序列分裂：$\Z/6\cong\Z/2\oplus\Z/3$，截面可取 $1\mapsto4$。中间项为 $\Z/4$ 的序列不分裂：$\Z/4$ 没有与 $\Z/2\oplus\Z/2$ 相容的分解，它根本不同构于 $\Z/2\oplus\Z/2$。$0\to\Z\xrightarrow{2}\Z\to\Z/2\to0$ 不分裂：截面 $\Z/2\to\Z$ 只能是零映射，不可能满足 $ps=\mathrm{id}$。$0\to\Q\to\R\to\R/\Q\to0$ 分裂：$\Q$ 是可除群，因而是内射 $\Z$-模，任何以它为子模的短正合列都分裂；也可以把 $\R$ 看成 $\Q$-向量空间，取 $\Q$ 的补空间。

## [choice] 难度4
对短正合列 $0\to\Z\xrightarrow{\ 3\ }\Z\to\Z/3\to0$ 作用反变函子 $\operatorname{Hom}_{\Z}(-,\Z)$，得到左正合列

$$0\to\operatorname{Hom}(\Z/3,\Z)\to\operatorname{Hom}(\Z,\Z)\xrightarrow{\ 3^*\ }\operatorname{Hom}(\Z,\Z).$$

最后一个映射 $3^*$ 的余核同构于

- ( ) $0$
- (x) $\Z/3$
- ( ) $\Z$
- ( ) $\Z/9$

### 解析
$\operatorname{Hom}(\Z,\Z)\cong\Z$（由 $1$ 的像决定），$3^*$ 把 $\varphi$ 送到 $\varphi\circ3$，在这个同构下就是乘 $3$。所以余核是 $\Z/3\Z\cong\Z/3$，不为零，说明 $\operatorname{Hom}(-,\Z)$ 不是正合的。（同时 $\operatorname{Hom}(\Z/3,\Z)=0$，与乘 $3$ 是单射一致。）这个余核正是后面要定义的 $\operatorname{Ext}^1_{\Z}(\Z/3,\Z)$。

## [open] 难度3
设 $0\to A\xrightarrow{i}B\xrightarrow{p}C\to0$ 是 $R$-模的短正合列，且存在同态 $s\colon C\to B$ 使 $ps=\mathrm{id}_C$。证明 $B=i(A)\oplus s(C)$，从而 $B\cong A\oplus C$。

### 解析
**$i(A)+s(C)=B$。** 任取 $b\in B$，令 $b'=b-s(p(b))$。则 $p(b')=p(b)-ps(p(b))=p(b)-p(b)=0$，所以 $b'\in\ker p=\operatorname{im}i$。于是 $b=b'+s(p(b))\in i(A)+s(C)$。

**$i(A)\cap s(C)=0$。** 设 $x=i(a)=s(c)$。作用 $p$：$0=p(i(a))=p(s(c))=c$，所以 $x=s(0)=0$。

因此 $B=i(A)\oplus s(C)$。又 $i$ 是单射，$A\cong i(A)$；$s$ 是单射（因为 $ps=\mathrm{id}$），$C\cong s(C)$。故 $B\cong A\oplus C$，并且在这个同构下 $i$ 是到第一个分量的含入，$p$ 是到第二个分量的投影。

## [open] 难度4
（短五引理）设 $R$-模的交换图有两行短正合列 $0\to A\xrightarrow{i}B\xrightarrow{p}C\to0$ 与 $0\to A'\xrightarrow{i'}B'\xrightarrow{p'}C'\to0$，竖直同态 $\alpha\colon A\to A'$、$\beta\colon B\to B'$、$\gamma\colon C\to C'$ 满足 $\beta i=i'\alpha$、$p'\beta=\gamma p$。证明：若 $\alpha$ 与 $\gamma$ 是同构，则 $\beta$ 是同构。

### 解析
**$\beta$ 单。** 设 $\beta(b)=0$。则 $\gamma(p(b))=p'(\beta(b))=0$，$\gamma$ 单，故 $p(b)=0$，由正合性 $b=i(a)$。于是 $i'(\alpha(a))=\beta(i(a))=\beta(b)=0$，$i'$ 单故 $\alpha(a)=0$，$\alpha$ 单故 $a=0$，从而 $b=0$。

**$\beta$ 满。** 任取 $b'\in B'$。$\gamma$ 满，存在 $c$ 使 $\gamma(c)=p'(b')$；$p$ 满，存在 $b$ 使 $p(b)=c$。于是

$$p'(b'-\beta(b))=p'(b')-\gamma(p(b))=p'(b')-\gamma(c)=0,$$

由下行正合性 $b'-\beta(b)=i'(a')$。$\alpha$ 满，$a'=\alpha(a)$，故 $i'(a')=i'(\alpha(a))=\beta(i(a))$。于是 $b'=\beta(b+i(a))$。

所以 $\beta$ 是双射同态，即同构。注意证明中单性只用到 $\alpha,\gamma$ 单，满性只用到 $\alpha,\gamma$ 满。由 Freyd–Mitchell 嵌入定理，同样的结论在任何阿贝尔范畴中成立。
