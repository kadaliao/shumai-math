---
id: h-vec-concept
summary: 认识既有大小又有方向的量——向量，掌握加法、减法、数乘的几何意义与运算律，以及共线向量定理。
---

# 直觉

小明从家出发，先向东走 $3\ \text{km}$，再向北走 $4\ \text{km}$。他一共走了 $7\ \text{km}$ 的路，可是他现在离家只有 $5\ \text{km}$。同样是“$3$ 和 $4$ 合在一起”，路程给出 $7$，位置的变化却给出 $5$，差别在哪里？在于“位置的变化”不只有大小，还有**方向**。两段方向不同的位移，不能把长度直接相加。

物理里这样的量比比皆是：两个人一左一右斜着拉一只箱子，箱子并不会朝其中任何一个人的方向走，而是朝“合力”的方向走；船头正对着对岸划，却被水流带着斜向下游。位移、速度、力——它们都同时带着大小和方向，数学上把这类量统一叫做**向量**。相对地，只有大小的量（长度、质量、温度）叫数量。

既然向量不是数，它的“加”“减”“乘以一个数”就得重新规定。这些规定并不是凭空想出来的，而是照着位移和力的实际合成方式抄下来的：位移首尾相接，就是三角形法则；两个力共同作用，就是平行四边形法则。

# 讲解

## 基本概念

- **向量**：既有大小又有方向的量。用有向线段 $\overrightarrow{AB}$ 表示（$A$ 是起点，$B$ 是终点），也用黑体小写字母 $\boldsymbol a$、$\boldsymbol b$ 表示。
- **模**：向量的大小（有向线段的长度），记作 $|\overrightarrow{AB}|$ 或 $|\boldsymbol a|$。模是数量，可以比较大小；**向量本身不能比较大小**。
- **零向量**：模为 $0$ 的向量，记作 $\boldsymbol 0$，它的方向是任意的。
- **单位向量**：模为 $1$ 的向量。与非零向量 $\boldsymbol a$ 同方向的单位向量是 $\frac{\boldsymbol a}{|\boldsymbol a|}$。
- **相等向量**：模相等且方向相同的向量。向量只由大小和方向决定，与起点的位置无关，可以任意平移。
- **相反向量**：模相等、方向相反的向量，$\boldsymbol a$ 的相反向量记作 $-\boldsymbol a$。$\overrightarrow{BA}=-\overrightarrow{AB}$。
- **平行向量（共线向量）**：方向相同或相反的非零向量。规定零向量与任意向量平行。“共线向量”只要求方向相同或相反，它们所在的直线可以平行，也可以重合。

## 加法

**三角形法则**（首尾相接）：$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$。第一个向量的终点接第二个向量的起点，和向量从最初的起点指向最后的终点。

```geo
点: A(0,0) B(4,0) C(5.5,2.6)
箭头: A-B B-C A-C
文字: (2,-0.35) a
文字: (5.15,1.1) b
文字: (2.3,1.7) a + b
```

**平行四边形法则**（共起点）：以 $\overrightarrow{OA}=\boldsymbol a$、$\overrightarrow{OB}=\boldsymbol b$ 为邻边作平行四边形 $OACB$，则对角线 $\overrightarrow{OC}=\boldsymbol a+\boldsymbol b$。

两种法则是一回事：平行四边形中 $\overrightarrow{AC}=\overrightarrow{OB}$，所以 $\overrightarrow{OA}+\overrightarrow{OB}=\overrightarrow{OA}+\overrightarrow{AC}=\overrightarrow{OC}$。

加法满足交换律 $\boldsymbol a+\boldsymbol b=\boldsymbol b+\boldsymbol a$ 和结合律 $(\boldsymbol a+\boldsymbol b)+\boldsymbol c=\boldsymbol a+(\boldsymbol b+\boldsymbol c)$。多个向量首尾相接时，$\overrightarrow{A_1A_2}+\overrightarrow{A_2A_3}+\cdots+\overrightarrow{A_{n-1}A_n}=\overrightarrow{A_1A_n}$。

因为三角形两边之和大于第三边、两边之差小于第三边，所以

$$\big||\boldsymbol a|-|\boldsymbol b|\big|\le|\boldsymbol a+\boldsymbol b|\le|\boldsymbol a|+|\boldsymbol b|.$$

右边的等号在 $\boldsymbol a$、$\boldsymbol b$ 同向（或其中有零向量）时成立，左边的等号在它们反向（或其中有零向量）时成立。

## 减法

减去一个向量等于加上它的相反向量：$\boldsymbol a-\boldsymbol b=\boldsymbol a+(-\boldsymbol b)$。几何作法是**共起点，连终点，指向被减向量**：

$$\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}.$$

```geo
点: O(0,0) A(4,0) B(1.5,2.6) C(5.5,2.6)
箭头: O-A O-B O-C B-A
虚线: A-C B-C
文字: (2,-0.35) a
文字: (0.4,1.5) b
文字: (4.75,1.8) a + b
文字: (3.85,0.8) a - b
```

在以 $\boldsymbol a$、$\boldsymbol b$ 为邻边的平行四边形中，一条对角线是 $\boldsymbol a+\boldsymbol b$，另一条对角线是 $\boldsymbol a-\boldsymbol b$。反过来，任何一个向量都可以“插入一个点”拆成差：$\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$（终点向量减起点向量）。

## 数乘

实数 $\lambda$ 与向量 $\boldsymbol a$ 的积 $\lambda\boldsymbol a$ 仍是一个向量：

- 模：$|\lambda\boldsymbol a|=|\lambda||\boldsymbol a|$；
- 方向：$\lambda>0$ 时与 $\boldsymbol a$ 同向，$\lambda<0$ 时与 $\boldsymbol a$ 反向，$\lambda=0$ 时 $\lambda\boldsymbol a=\boldsymbol 0$。

运算律：$\lambda(\mu\boldsymbol a)=(\lambda\mu)\boldsymbol a$，$(\lambda+\mu)\boldsymbol a=\lambda\boldsymbol a+\mu\boldsymbol a$，$\lambda(\boldsymbol a+\boldsymbol b)=\lambda\boldsymbol a+\lambda\boldsymbol b$。

加法、减法、数乘统称向量的**线性运算**，它们的结果都是向量，运算规则与多项式的“合并同类项”完全一样。

## 共线向量定理

**向量 $\boldsymbol a\ (\boldsymbol a\ne\boldsymbol 0)$ 与 $\boldsymbol b$ 共线，当且仅当存在唯一的实数 $\lambda$，使 $\boldsymbol b=\lambda\boldsymbol a$。**

条件 $\boldsymbol a\ne\boldsymbol 0$ 不能少：若 $\boldsymbol a=\boldsymbol 0$ 而 $\boldsymbol b\ne\boldsymbol 0$，它们共线，但找不到 $\lambda$。

这个定理把“平行”这种位置关系变成了一个等式，由此得到几个常用结论：

- **证三点共线**：若 $\overrightarrow{AB}=\lambda\overrightarrow{AC}$，则 $\overrightarrow{AB}$ 与 $\overrightarrow{AC}$ 共线，又它们有公共点 $A$，所以 $A$、$B$、$C$ 三点共线。
- **系数唯一**：若 $\boldsymbol e_1$、$\boldsymbol e_2$ 不共线，且 $x\boldsymbol e_1+y\boldsymbol e_2=\boldsymbol 0$，则 $x=y=0$（否则例如 $x\ne0$ 时 $\boldsymbol e_1=-\frac{y}{x}\boldsymbol e_2$，两向量共线，矛盾）。因此两个用 $\boldsymbol e_1$、$\boldsymbol e_2$ 表示的向量相等时，可以“比较系数”。
- **中点公式**：$M$ 是线段 $AB$ 的中点 $\iff$ 对任意一点 $O$，$\overrightarrow{OM}=\frac12\left(\overrightarrow{OA}+\overrightarrow{OB}\right)$。
- **三点共线的系数和**：设 $O$ 是直线 $AB$ 外一点，则点 $P$ 在直线 $AB$ 上 $\iff$ 存在实数 $t$ 使 $\overrightarrow{OP}=(1-t)\overrightarrow{OA}+t\overrightarrow{OB}$，即 $\overrightarrow{OP}=x\overrightarrow{OA}+y\overrightarrow{OB}$ 且 $x+y=1$。理由：$P$ 在直线 $AB$ 上 $\iff\overrightarrow{AP}=t\overrightarrow{AB}\iff\overrightarrow{OP}-\overrightarrow{OA}=t\left(\overrightarrow{OB}-\overrightarrow{OA}\right)$。

# 例题

## 例 1：线性运算的化简

化简：（1）$\overrightarrow{AB}-\overrightarrow{AC}+\overrightarrow{BD}-\overrightarrow{CD}$；（2）$3(\boldsymbol a-2\boldsymbol b)-2(2\boldsymbol a-\boldsymbol b)$。

### 解

（1）按“共起点相减、首尾相接相加”逐步合并：

$$\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB},\qquad\overrightarrow{CB}+\overrightarrow{BD}=\overrightarrow{CD},\qquad\overrightarrow{CD}-\overrightarrow{CD}=\boldsymbol 0.$$

所以原式 $=\boldsymbol 0$。注意结果是零向量 $\boldsymbol 0$，不是数 $0$。

（2）像整式一样去括号、合并：

$$3\boldsymbol a-6\boldsymbol b-4\boldsymbol a+2\boldsymbol b=-\boldsymbol a-4\boldsymbol b.$$

## 例 2：用两个已知向量表示其他向量

在 $\triangle ABC$ 中，点 $D$ 在边 $BC$ 上，且 $\overrightarrow{BD}=2\overrightarrow{DC}$。设 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AC}=\boldsymbol b$，用 $\boldsymbol a$、$\boldsymbol b$ 表示 $\overrightarrow{AD}$。

### 解

思路：从 $A$ 出发，沿着已知的线段“走”到 $D$。

$\overrightarrow{BD}=2\overrightarrow{DC}$ 说明 $D$ 把 $BC$ 分成 $2:1$，所以 $\overrightarrow{BD}=\frac23\overrightarrow{BC}$。而 $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}=\boldsymbol b-\boldsymbol a$。于是

$$\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BD}=\boldsymbol a+\frac23(\boldsymbol b-\boldsymbol a)=\frac13\boldsymbol a+\frac23\boldsymbol b.$$

检验：两个系数之和 $\frac13+\frac23=1$，符合“$B$、$D$、$C$ 三点共线”；$D$ 离 $C$ 更近，$\boldsymbol b=\overrightarrow{AC}$ 的系数更大，也合理。

## 例 3：共线向量定理的两种用法

设 $\boldsymbol e_1$、$\boldsymbol e_2$ 是两个不共线的向量。

（1）已知 $\overrightarrow{AB}=\boldsymbol e_1+\boldsymbol e_2$，$\overrightarrow{BC}=2\boldsymbol e_1+8\boldsymbol e_2$，$\overrightarrow{CD}=3(\boldsymbol e_1-\boldsymbol e_2)$，求证：$A$、$B$、$D$ 三点共线。

（2）若 $k\boldsymbol e_1+\boldsymbol e_2$ 与 $\boldsymbol e_1+k\boldsymbol e_2$ 共线，求实数 $k$ 的值。

### 解

（1）要证 $A$、$B$、$D$ 共线，就找 $\overrightarrow{AB}$ 与 $\overrightarrow{BD}$ 的倍数关系：

$$\overrightarrow{BD}=\overrightarrow{BC}+\overrightarrow{CD}=2\boldsymbol e_1+8\boldsymbol e_2+3\boldsymbol e_1-3\boldsymbol e_2=5\boldsymbol e_1+5\boldsymbol e_2=5\overrightarrow{AB}.$$

所以 $\overrightarrow{BD}$ 与 $\overrightarrow{AB}$ 共线，又它们有公共点 $B$，故 $A$、$B$、$D$ 三点共线。

（2）$\boldsymbol e_1+k\boldsymbol e_2$ 不是零向量（$\boldsymbol e_1$ 的系数为 $1$，而 $\boldsymbol e_1$、$\boldsymbol e_2$ 不共线）。由共线向量定理，存在实数 $\lambda$ 使

$$k\boldsymbol e_1+\boldsymbol e_2=\lambda(\boldsymbol e_1+k\boldsymbol e_2)=\lambda\boldsymbol e_1+\lambda k\boldsymbol e_2.$$

$\boldsymbol e_1$、$\boldsymbol e_2$ 不共线，比较系数：$k=\lambda$，$1=\lambda k$。消去 $\lambda$ 得 $k^2=1$，所以 $k=\pm1$。

（$k=1$ 时两向量相同，方向相同；$k=-1$ 时两向量互为相反向量，方向相反。）

# 易错点

- 认为模相等的向量就相等，或者认为向量可以比较大小。相等需要大小、方向都相同；$\boldsymbol a>\boldsymbol b$ 这种写法没有意义。
- 忽略零向量。“若 $\boldsymbol a\parallel\boldsymbol b$，$\boldsymbol b\parallel\boldsymbol c$，则 $\boldsymbol a\parallel\boldsymbol c$”在 $\boldsymbol b=\boldsymbol 0$ 时不成立；共线向量定理中 $\boldsymbol a\ne\boldsymbol 0$ 的条件不能丢。
- 减法方向弄反：$\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$，是从减向量的终点指向被减向量的终点，不是 $\overrightarrow{AB}$。
- 把“共线向量”理解成“在同一条直线上的向量”。向量可以平移，两个平行的向量也叫共线向量。
- 混淆 $\boldsymbol 0$ 与 $0$：向量运算的结果是向量，$\overrightarrow{AB}+\overrightarrow{BA}=\boldsymbol 0$；而 $|\boldsymbol 0|=0$ 才是数。

# 题库

## [tf] 难度1
若 $|\boldsymbol a|=|\boldsymbol b|$，则 $\boldsymbol a=\boldsymbol b$。

= 错

### 解析
模相等只说明两个向量的长度相同，方向可以不同。例如 $\boldsymbol a$ 与 $-\boldsymbol a$ 的模相等，但 $\boldsymbol a\ne\boldsymbol 0$ 时它们方向相反，并不相等。向量相等需要“模相等且方向相同”。

## [tf] 难度1
零向量与任意向量平行。

= 对

### 解析
这是规定。零向量的方向是任意的，所以规定它与任意向量平行（共线）。正因为如此，涉及平行的命题要特别检查零向量的情形。

## [choice] 难度1
化简 $\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{AD}$ 的结果是

- (x) $\overrightarrow{DC}$
- ( ) $\overrightarrow{CD}$
- ( ) $\overrightarrow{BD}$
- ( ) $\overrightarrow{AC}$

### 解析
先首尾相接：$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$；再共起点相减：$\overrightarrow{AC}-\overrightarrow{AD}=\overrightarrow{DC}$（从减向量的终点 $D$ 指向被减向量的终点 $C$）。写成 $\overrightarrow{CD}$ 是把减法的方向弄反了。

## [choice] 难度2
在平行四边形 $ABCD$ 中，$\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AD}=\boldsymbol b$，则 $\overrightarrow{BD}$ 等于

- (x) $\boldsymbol b-\boldsymbol a$
- ( ) $\boldsymbol a-\boldsymbol b$
- ( ) $\boldsymbol a+\boldsymbol b$
- ( ) $-\boldsymbol a-\boldsymbol b$

### 解析
$\overrightarrow{BD}=\overrightarrow{AD}-\overrightarrow{AB}=\boldsymbol b-\boldsymbol a$（终点向量减起点向量）。$\boldsymbol a-\boldsymbol b$ 是 $\overrightarrow{DB}$，$\boldsymbol a+\boldsymbol b$ 是另一条对角线 $\overrightarrow{AC}$。

## [fill] 难度2
已知 $|\boldsymbol a|=3$，$|\boldsymbol b|=5$，则 $|\boldsymbol a+\boldsymbol b|$ 的最大值是 ____

= 8

### 解析
由 $|\boldsymbol a+\boldsymbol b|\le|\boldsymbol a|+|\boldsymbol b|=8$，当 $\boldsymbol a$ 与 $\boldsymbol b$ 同向时等号成立，所以最大值是 $8$。（顺带可知最小值是 $\big||\boldsymbol a|-|\boldsymbol b|\big|=2$，在两向量反向时取到。）

## [multi] 难度3
下列说法中，正确的有

- (x) 相等向量一定是平行向量
- ( ) 若 $\boldsymbol a\parallel\boldsymbol b$，$\boldsymbol b\parallel\boldsymbol c$，则 $\boldsymbol a\parallel\boldsymbol c$
- ( ) 共线向量一定在同一条直线上
- (x) 在四边形 $ABCD$ 中，若 $\overrightarrow{AB}=\overrightarrow{DC}$，则四边形 $ABCD$ 是平行四边形

### 解析
“相等向量一定是平行向量”：相等向量方向相同，当然平行，正确。“由 $\boldsymbol a\parallel\boldsymbol b$、$\boldsymbol b\parallel\boldsymbol c$ 推出 $\boldsymbol a\parallel\boldsymbol c$”：取 $\boldsymbol b=\boldsymbol 0$，则 $\boldsymbol a\parallel\boldsymbol 0$、$\boldsymbol 0\parallel\boldsymbol c$ 总成立，但 $\boldsymbol a$、$\boldsymbol c$ 可以不平行，错误。“共线向量一定在同一条直线上”：共线向量就是平行向量，所在直线可以平行而不重合，错误。关于四边形 $ABCD$ 的说法：$\overrightarrow{AB}=\overrightarrow{DC}$ 说明线段 $AB$ 与 $DC$ 平行且相等，一组对边平行且相等的四边形是平行四边形，正确。

## [fill] 难度3
在 $\triangle ABC$ 中，点 $D$ 在边 $AB$ 上，且 $\overrightarrow{AD}=2\overrightarrow{DB}$。若 $\overrightarrow{CD}=\frac13\overrightarrow{CA}+\lambda\overrightarrow{CB}$，则 $\lambda=$ ____

= 2/3

### 解析
$\overrightarrow{AD}=2\overrightarrow{DB}$，所以 $\overrightarrow{AD}=\frac23\overrightarrow{AB}$。于是

$$\overrightarrow{CD}=\overrightarrow{CA}+\overrightarrow{AD}=\overrightarrow{CA}+\frac23\left(\overrightarrow{CB}-\overrightarrow{CA}\right)=\frac13\overrightarrow{CA}+\frac23\overrightarrow{CB},$$

所以 $\lambda=\frac23$。也可以直接用“$A$、$D$、$B$ 三点共线，系数和为 $1$”得 $\lambda=1-\frac13=\frac23$。

## [open] 难度3
用向量方法证明三角形中位线定理：在 $\triangle ABC$ 中，$D$、$E$ 分别是 $AB$、$AC$ 的中点，则 $DE\parallel BC$ 且 $DE=\frac12BC$。

### 解析
因为 $D$、$E$ 分别是 $AB$、$AC$ 的中点，所以 $\overrightarrow{AD}=\frac12\overrightarrow{AB}$，$\overrightarrow{AE}=\frac12\overrightarrow{AC}$。于是

$$\overrightarrow{DE}=\overrightarrow{AE}-\overrightarrow{AD}=\frac12\overrightarrow{AC}-\frac12\overrightarrow{AB}=\frac12\left(\overrightarrow{AC}-\overrightarrow{AB}\right)=\frac12\overrightarrow{BC}.$$

由 $\overrightarrow{DE}=\frac12\overrightarrow{BC}$ 可知：

- $\overrightarrow{DE}$ 与 $\overrightarrow{BC}$ 共线，而 $D$ 不在直线 $BC$ 上，所以 $DE\parallel BC$；
- $|\overrightarrow{DE}|=\frac12|\overrightarrow{BC}|$，即 $DE=\frac12BC$。

一个向量等式同时给出了“平行”和“长度关系”两个结论，这正是向量方法的优势。

## [choice] 难度4
在 $\triangle ABC$ 中，点 $N$ 在边 $AC$ 上，且 $\overrightarrow{AN}=\frac13\overrightarrow{NC}$，$P$ 是线段 $BN$ 上一点。若 $\overrightarrow{AP}=m\overrightarrow{AB}+\frac{2}{11}\overrightarrow{AC}$，则实数 $m$ 的值为

- (x) $\frac{3}{11}$
- ( ) $\frac{9}{11}$
- ( ) $\frac{5}{11}$
- ( ) $\frac{2}{11}$

### 解析
点 $P$ 在直线 $BN$ 上，应当把 $\overrightarrow{AP}$ 用 $\overrightarrow{AB}$ 和 $\overrightarrow{AN}$ 表示，再用“系数和为 $1$”。由 $\overrightarrow{AN}=\frac13\overrightarrow{NC}$ 知 $AN:NC=1:3$，所以 $\overrightarrow{AC}=4\overrightarrow{AN}$，

$$\overrightarrow{AP}=m\overrightarrow{AB}+\frac{2}{11}\cdot4\overrightarrow{AN}=m\overrightarrow{AB}+\frac{8}{11}\overrightarrow{AN}.$$

$B$、$P$、$N$ 三点共线，所以 $m+\frac{8}{11}=1$，$m=\frac{3}{11}$。直接对 $\overrightarrow{AB}$、$\overrightarrow{AC}$ 的系数用“和为 $1$”会得到 $\frac{9}{11}$，错在 $P$ 并不在直线 $BC$ 上；把 $\overrightarrow{AC}$ 误写成 $3\overrightarrow{AN}$ 会得到 $\frac{5}{11}$。

## [open] 难度5
在 $\triangle ABC$ 中，$D$、$E$ 分别是边 $BC$、$AC$ 的中点，$AD$ 与 $BE$ 相交于点 $G$。设 $\overrightarrow{AB}=\boldsymbol a$，$\overrightarrow{AC}=\boldsymbol b$。

（1）用 $\boldsymbol a$、$\boldsymbol b$ 表示 $\overrightarrow{AG}$；

（2）证明：$\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\boldsymbol 0$。

### 解析
（1）点 $G$ 同时在 $AD$ 和 $BE$ 上，分别利用两次共线，用两种方式表示 $\overrightarrow{AG}$。

因为 $D$ 是 $BC$ 的中点，$\overrightarrow{AD}=\frac12(\boldsymbol a+\boldsymbol b)$。$G$ 在 $AD$ 上，设 $\overrightarrow{AG}=t\overrightarrow{AD}=\frac{t}{2}\boldsymbol a+\frac{t}{2}\boldsymbol b$。

因为 $E$ 是 $AC$ 的中点，$\overrightarrow{AE}=\frac12\boldsymbol b$。$G$ 在 $BE$ 上，$B$、$G$、$E$ 三点共线，设 $\overrightarrow{AG}=(1-s)\overrightarrow{AB}+s\overrightarrow{AE}=(1-s)\boldsymbol a+\frac{s}{2}\boldsymbol b$。

$\boldsymbol a$、$\boldsymbol b$ 不共线，同一个向量的两种表示系数必须相同：

$$\frac{t}{2}=1-s,\qquad\frac{t}{2}=\frac{s}{2}.$$

由第二式 $s=t$，代入第一式得 $\frac{t}{2}=1-t$，$t=\frac23$。所以

$$\overrightarrow{AG}=\frac13\boldsymbol a+\frac13\boldsymbol b.$$

顺带得到 $AG=\frac23AD$：重心把中线分成 $2:1$ 的两段。

（2）把三个向量都用 $\boldsymbol a$、$\boldsymbol b$ 表示：

$$\overrightarrow{GA}=-\overrightarrow{AG},\qquad\overrightarrow{GB}=\overrightarrow{AB}-\overrightarrow{AG}=\boldsymbol a-\overrightarrow{AG},\qquad\overrightarrow{GC}=\overrightarrow{AC}-\overrightarrow{AG}=\boldsymbol b-\overrightarrow{AG}.$$

相加：

$$\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\boldsymbol a+\boldsymbol b-3\overrightarrow{AG}=\boldsymbol a+\boldsymbol b-(\boldsymbol a+\boldsymbol b)=\boldsymbol 0.$$

这是三角形重心的一个重要向量特征。
