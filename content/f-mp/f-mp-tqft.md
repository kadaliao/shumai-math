---
id: f-mp-tqft
summary: 只依赖拓扑的场论：Atiyah 公理、Frobenius 代数、Chern–Simons 理论与配边假设。
---

# 直觉

一般的量子场论里，答案依赖于距离和时间：两个探测器相距多远、等了多久。设想有这样一种场论，它的所有可观测量都与度量无关，把时空任意拉伸扭曲，答案都不变。那么它算出来的每一个数都是时空的**拓扑不变量**；它没有动力学（哈密顿量为零），但态空间仍然存在，并且记录着空间的拓扑。这就是拓扑量子场论（TQFT）。

量子场论有一条基本性质：把时空沿一个空间截面切开，两半各自给出截面态空间里的一个向量，整体的振幅是这两个向量的配对——物理学家称之为“插入一组完备态”。1988 年前后，Atiyah 受 Witten 与 Segal 工作的启发，把这条性质提炼成了公理：TQFT 就是把“流形的粘合”翻译成“线性映射的复合”的一台机器。于是复杂流形的不变量可以切成简单的小块来算，像搭积木一样。

这套想法最著名的成果是 Witten 在 1989 年对 Jones 多项式的解释。Jones 多项式原本要借助扭结在平面上的投影图来定义，为什么结果与投影无关显得很神秘。Witten 指出，它是三维 Chern–Simons 规范理论中 Wilson 圈的期望值——定义本身就是三维的，根本不需要投影。

# 讲解

## Atiyah 公理

一个 $n$ 维（定向）TQFT $Z$ 由下列数据组成：

- 对每个 $n-1$ 维闭定向流形 $\Sigma$（“空间”），给一个有限维向量空间 $Z(\Sigma)$（“态空间”）；
- 对每个 $n$ 维定向**配边** $M:\Sigma_0\to\Sigma_1$（即 $\partial M=\overline{\Sigma_0}\sqcup\Sigma_1$ 的紧流形，“时空”），给一个线性映射 $Z(M):Z(\Sigma_0)\to Z(\Sigma_1)$（“时间演化”）。

并要求：

1. $Z(M)$ 只依赖于 $M$ 的（保持边界的）微分同胚类；
2. **粘合对应复合**：$Z(M'\cup_{\Sigma_1}M)=Z(M')\circ Z(M)$，柱面 $\Sigma\times[0,1]$ 对应恒等映射；
3. **不交并对应张量积**：$Z(\Sigma\sqcup\Sigma')=Z(\Sigma)\otimes Z(\Sigma')$，$Z(\varnothing)=k$（基域）。

用范畴的语言一句话说完：$Z$ 是从配边范畴 $(\mathrm{Cob}_n,\sqcup)$ 到向量空间范畴 $(\mathrm{Vect}_k,\otimes)$ 的对称幺半函子。

几个直接推论：

- 闭的 $n$ 维流形 $M$ 是 $\varnothing\to\varnothing$ 的配边，$Z(M)\in\operatorname{Hom}(k,k)=k$ 是一个**数**——$M$ 的拓扑不变量。
- $Z(\overline\Sigma)\cong Z(\Sigma)^*$，并且 $Z(\Sigma\times S^1)=\dim Z(\Sigma)$（见题库）。态空间的维数本身就是一个配分函数。
- $\Sigma$ 的映射类群通过映射柱作用在 $Z(\Sigma)$ 上，给出映射类群的表示。

## 一维与二维：完全分类

**一维。** 闭的 $0$ 维流形是带正负号的点。设 $Z(\text{正点})=V$，则 $Z(\text{负点})=V^*$，线段对应恒等映射，两种“U 形弯”对应求值映射 $V^*\otimes V\to k$ 与它的对偶 $k\to V\otimes V^*$，圆周是两者的复合：$Z(S^1)=\dim V$。所以一维 TQFT 就是一个有限维向量空间。

**二维。** 闭的 $1$ 维流形是若干个圆周，所以态空间由 $A=Z(S^1)$ 一个空间决定。基本的配边给出 $A$ 上的运算：

| 配边 | 线性映射 | 代数含义 |
| --- | --- | --- |
| “裤子”（两个圆进，一个圆出） | $m:A\otimes A\to A$ | 乘法 |
| 圆盘（无进，一个圆出） | $\eta:k\to A$ | 单位元 $1=\eta(1)$ |
| 圆盘（一个圆进，无出） | $\varepsilon:A\to k$ | 迹 |

拓扑迫使这些运算满足代数恒等式：两种方式把三条裤腿并成一条所得的曲面微分同胚，所以乘法**结合**；交换两条裤腿的裤子与原来的微分同胚，所以乘法**交换**；弯成 U 形的柱面给出配对 $\langle a,b\rangle=\varepsilon(ab)$，而“S 形柱面可以拉直”说明这个配对**非退化**。带有这样一个迹的有限维交换代数称为**交换 Frobenius 代数**。

**定理。** 二维定向 TQFT 的范畴等价于交换 Frobenius 代数的范畴，对应关系是 $Z\mapsto Z(S^1)$。

证明依赖曲面的分类：每个二维配边都能分解成裤子、圆盘和柱面，不同分解之间只差有限几种基本变换，而它们恰好对应 Frobenius 代数的公理。

计算闭曲面的不变量有一个公式。取 $A$ 的一组基 $\{e_i\}$ 及其对偶基 $\{e_i^\#\}$（$\langle e_i,e_j^\#\rangle=\delta_{ij}$），令 $h=\sum_ie_ie_i^\#\in A$（“环柄元”，对应挖去一个圆盘的环面）。亏格 $g$ 的闭曲面由一个圆盘、$g$ 个环柄、再一个圆盘粘成，所以

$$Z(\Sigma_g)=\varepsilon(h^g).$$

## 三维：Chern–Simons 理论与 Jones 多项式

设 $M$ 是闭的定向三维流形，$A$ 是 $M$ 上（平凡的）$SU(2)$ 主丛的联络。**Chern–Simons 泛函**是

$$CS(A)=\frac{1}{4\pi}\int_M\operatorname{tr}\Big(A\wedge\dd A+\frac23A\wedge A\wedge A\Big).$$

它的定义不需要度量。在规范变换下 $CS(A)$ 改变 $2\pi$ 的整数倍，所以只要**水平** $k$ 是整数，$e^{ik\,CS(A)}$ 就规范不变。Witten 考虑路径积分

$$Z_k(M)=\int\mathcal DA\;e^{ik\,CS(A)},\qquad\langle W(L)\rangle=\frac{1}{Z_k(M)}\int\mathcal DA\;e^{ik\,CS(A)}\prod_i\operatorname{tr}_{R_i}\operatorname{Hol}_{K_i}(A),$$

其中 $L=K_1\cup\cdots\cup K_r$ 是 $M$ 中的链环，$\operatorname{tr}_R\operatorname{Hol}_K(A)$ 是沿 $K$ 的和乐在表示 $R$ 中的迹（Wilson 圈）。他的结论是：

- 这是一个三维 TQFT，曲面 $\Sigma$ 的态空间 $Z(\Sigma)$ 是二维共形场论（水平 $k$ 的 WZW 模型）的**共形块空间**，维数由 Verlinde 公式给出；例如 $\dim Z(T^2)=k+1$。
- 取 $M=S^3$、$R$ 为二维表示，$\langle W(L)\rangle$ 就是（适当归一化的）**Jones 多项式**在 $q=e^{2\pi i/(k+2)}$ 处的值。

第二条的推理很能说明 TQFT 的思路。在 $L$ 的一个交叉点附近挖出一个小球，球面与 $L$ 交于四个点；带四个标记点的球面的态空间是二维的（$k\ge2$ 时）。球内的三种局部图样——正交叉、负交叉、不交叉——给出这个二维空间里的三个向量，它们必然线性相关。这个线性关系就是 Jones 多项式的**拆接关系**。扭结理论里看似凭空而来的拆接关系，原来是“态空间只有二维”的推论。

需要分清哪些是数学定理。上面的路径积分没有严格定义。Reshetikhin 与 Turaev（1991）用量子群 $U_q(\mathfrak{sl}_2)$ 在单位根处的表示范畴（一个**模张量范畴**）和三维流形的割补表示，严格构造出一个三维 TQFT，它具有 Witten 预言的全部性质；Turaev 与 Viro 用三角剖分给出了另一种“态和”构造。所以“这个 TQFT 存在并给出 Jones 多项式”是定理；“它等于 Chern–Simons 路径积分”是物理上的理解。

Witten 在 1988 年还把 Donaldson 的四维流形不变量解释为一种（上同调型的）拓扑场论的关联函数；后来的 Seiberg–Witten 不变量、各种 Floer 同调、Khovanov 同调都带有 TQFT 式的粘合结构，但一般不完全满足 Atiyah 的公理（例如态空间可以是无穷维或带分次的）。

## 扩展场论与配边假设

Atiyah 的公理只允许沿余维数 $1$ 的截面切开。真正“局域”的场论应当允许继续切下去：把截面再切开，直到切成点。**完全扩展的 TQFT** 给点指定一个对象、给 $1$ 维配边指定 $1$-态射、……、给 $n$ 维（带角的）配边指定 $n$-态射，是从配边 $n$-范畴 $\mathrm{Bord}_n$ 到某个对称幺半 $n$-范畴 $\mathcal C$ 的函子。

Baez 与 Dolan 在 1995 年提出**配边假设**：

> 带标架的完全扩展 $n$ 维 TQFT 由它在一个点上的取值完全决定，并且这个值可以是 $\mathcal C$ 中任意一个“完全可对偶”的对象。

换句话说，带标架的配边 $n$-范畴是“由一个对象自由生成的、带对偶的对称幺半 $n$-范畴”。$n=1$ 时这就是上面的结论：$\mathrm{Vect}$ 中可对偶的对象恰是有限维向量空间。

Lurie 在 2009 年用 $(\infty,n)$-范畴的语言给出了精确的表述和一份详细的证明纲要（$n=2$ 的情形与 Hopkins 合作）；去掉标架的版本由点的取值上 $O(n)$ 作用的同伦不动点给出。完整细节的成文是一项长期工作：2020 年代有作者（如 Grady 与 Pavlov）发布了宣称给出完整证明的长篇预印本。数学界普遍把配边假设当作定理使用，但引用时应当了解这一状况。

## 已知与未知

- **已证明**：二维 TQFT 的分类；Reshetikhin–Turaev 与 Turaev–Viro 理论的构造，以及它们给出 Jones 多项式等量子不变量；二维完全扩展 TQFT 的分类。
- **物理上有充分理由、数学上未严格化**：Chern–Simons 路径积分本身；由它导出的种种预言，如 $k\to\infty$ 时 $Z_k(M)$ 的渐近展开由平坦联络的 Chern–Simons 不变量与挠率给出（已在若干类流形上得到验证）。
- **猜想与开放问题**：**体积猜想**（Kashaev；Murakami–Murakami）——双曲扭结的染色 Jones 多项式在单位根处的增长率等于扭结补的双曲体积；只对少数扭结得到证明。把双曲体积换成单纯体积、推广到一切扭结的版本，2026 年 11 月有一份预印本（arXiv 2611.09063）声称用八字结连通和的缆绳扭结给出了反例，它不涉及双曲扭结的情形。四维 TQFT 在多大程度上能区分光滑结构：已知一大类“半单”的四维 TQFT 无法区分同胚而不微分同胚的流形（Reutter）。

TQFT 是图谱中的一个交汇点：它的输入来自量子群与共形场论，输出是扭结与流形的不变量；二维的 Frobenius 代数 $\C[x]/(x^2)$ 正是 Khovanov 同调的构件；模张量范畴描述二维拓扑物态中的任意子，是拓扑量子计算的数学基础；配边假设则是 $\infty$-范畴理论最重要的应用之一。

# 例题

## 例 1：最小的非半单例子 $\C[x]/(x^2)$

设 $A=\C[x]/(x^2)$，迹 $\varepsilon(1)=0$，$\varepsilon(x)=1$。验证它是 Frobenius 代数，并计算相应二维 TQFT 在各亏格闭曲面上的值 $Z(\Sigma_g)$。

### 解

**第一步，配对非退化。** 在基 $\{1,x\}$ 下，$\langle a,b\rangle=\varepsilon(ab)$ 的矩阵为

$$\begin{pmatrix}\varepsilon(1)&\varepsilon(x)\\\varepsilon(x)&\varepsilon(x^2)\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix},$$

行列式为 $-1\ne0$，所以 $A$ 是 Frobenius 代数。（若取 $\varepsilon(1)=1$、$\varepsilon(x)=0$，矩阵为 $\operatorname{diag}(1,0)$，退化，就不是。）

**第二步，对偶基与环柄元。** 由矩阵读出 $1^\#=x$，$x^\#=1$。所以

$$h=1\cdot1^\#+x\cdot x^\#=x+x=2x.$$

**第三步，各亏格的值。**

- $g=0$：$Z(S^2)=\varepsilon(1)=0$；
- $g=1$：$Z(T^2)=\varepsilon(h)=\varepsilon(2x)=2$，正好是 $\dim A$，与一般事实 $Z(S^1\times S^1)=\dim Z(S^1)$ 一致；
- $g\ge2$：$h^g=2^gx^g=0$，所以 $Z(\Sigma_g)=0$。

**评注。** $A$ 同构于球面的上同调环 $H^*(S^2;\C)$，$\varepsilon$ 是在基本类上取值。这个 TQFT 把圆周映到 $A$，把裤子映到乘法或余乘 $\Delta(1)=1\otimes x+x\otimes1$、$\Delta(x)=x\otimes x$——这正是 Khovanov 用来把 Jones 多项式范畴化的那个二维 TQFT。

## 例 2：有限群的规范理论与同态计数

设 $G$ 是有限群，$A=Z(\C[G])$ 是群代数的中心，迹为 $\varepsilon\big(\sum_ga_gg\big)=\frac{a_e}{|G|}$。已知 $A$ 有一组由中心幂等元组成的基 $\{e_V\}$（$V$ 取遍不可约表示），$e_Ve_W=\delta_{VW}e_V$，且 $e_V$ 中单位元的系数为 $\frac{(\dim V)^2}{|G|}$。求 $Z(\Sigma_g)$，并对 $G=S_3$ 算出 $g=1,2$ 的值。

### 解

**第一步，半单 Frobenius 代数的一般公式。** 记 $\theta_V=\varepsilon(e_V)=\frac{(\dim V)^2}{|G|^2}$。由 $e_Ve_W=\delta_{VW}e_V$ 得 $\langle e_V,e_W\rangle=\delta_{VW}\theta_V$，所以对偶基是 $e_V^\#=e_V/\theta_V$，环柄元

$$h=\sum_Ve_V\cdot\frac{e_V}{\theta_V}=\sum_V\frac{e_V}{\theta_V},\qquad h^g=\sum_V\frac{e_V}{\theta_V^{\,g}}.$$

于是

$$Z(\Sigma_g)=\varepsilon(h^g)=\sum_V\theta_V^{\,1-g}=\sum_V\Big(\frac{|G|}{\dim V}\Big)^{2g-2}.$$

**第二步，代入 $S_3$。** $S_3$ 有三个不可约表示，维数为 $1,1,2$，$|G|=6$：

$$Z(\Sigma_g)=6^{2g-2}+6^{2g-2}+3^{2g-2}.$$

$g=1$ 时 $Z(T^2)=3$；$g=2$ 时 $Z(\Sigma_2)=36+36+9=81$。

**第三步，拓扑含义。** 这个 TQFT（Dijkgraaf–Witten 理论）是规范群为有限群的规范理论，它的配分函数是“主 $G$ 丛的加权计数”：

$$Z(\Sigma_g)=\frac{\#\operatorname{Hom}(\pi_1(\Sigma_g),G)}{|G|}.$$

检验：$g=1$ 时 $\pi_1(T^2)=\Z^2$，同态对应 $G$ 中可交换的元素对，个数为 $|G|\times(\text{共轭类数})=6\times3=18$，$18/6=3$，吻合。$g=2$ 时公式预言满足 $[a_1,b_1][a_2,b_2]=e$ 的四元组有 $81\times6=486$ 个（可以用计算机枚举验证）。通过切割与粘合，一个表面上是组合计数的问题被化成了表示论——这是 TQFT 方法的缩影。

# 易错点

- 以为 TQFT 的“拓扑”是说时空上有拓扑就行。要点是理论**不依赖度量**：没有局部的传播自由度，哈密顿量为零，所有信息都在态空间与配边映射的整体结构里。
- 认为态空间可以是无穷维的。在 Atiyah 的公理下，$Z(\Sigma\times S^1)=\dim Z(\Sigma)$ 必须是一个数，所以 $Z(\Sigma)$ 必为有限维。Floer 同调这类无穷维或带分次的“类 TQFT”结构不完全满足这套公理。
- 把 Frobenius 代数理解成“任意交换代数加一个线性函数”。关键条件是配对 $\varepsilon(ab)$ 非退化；例 1 中换一个迹就不再是 Frobenius 代数。
- 把 Witten 的路径积分当作 Jones 多项式的严格定义。严格的定义和不变性证明来自拆接关系、量子群或 Reshetikhin–Turaev 构造；路径积分提供的是理解和预言。
- 把配边假设说成“早已有完整发表的证明”或“只是猜想”。准确的说法是：Lurie 给出了精确表述与详细的证明纲要，学界普遍接受，完整细节的成文与检验仍在进行。

# 题库

## [fill] 难度2
某个二维 TQFT 满足 $\dim Z(S^1)=5$。则环面的不变量 $Z(S^1\times S^1)=$ ____

= 5

### 解析
对任何 TQFT 都有 $Z(\Sigma\times S^1)=\dim Z(\Sigma)$：把柱面 $\Sigma\times[0,1]$ 的两端粘起来，相当于对恒等映射取迹。取 $\Sigma=S^1$ 即得 $Z(T^2)=\dim Z(S^1)=5$。

## [choice] 难度2
二维定向拓扑量子场论与下列哪类代数对象一一对应（在范畴等价的意义下）？

- ( ) 有限维向量空间
- (x) 交换 Frobenius 代数
- ( ) 有限维半单李代数
- ( ) 模张量范畴

### 解析
二维 TQFT 由 $A=Z(S^1)$ 决定：裤子给出交换结合的乘法，圆盘给出单位元和迹，柱面的拓扑性质给出配对的非退化性，这正是交换 Frobenius 代数。有限维向量空间对应的是一维 TQFT；模张量范畴是三维（Reshetikhin–Turaev 型）理论的输入。

## [tf] 难度3
Witten 用路径积分 $\int\mathcal DA\,e^{ik\,CS(A)}$ 定义的 Chern–Simons 理论，在数学上已经被严格实现为联络空间上关于某个测度的积分。

= 错

### 解析
这个路径积分至今没有严格的测度论定义。数学上严格存在的是 Reshetikhin–Turaev 用量子群在单位根处的表示范畴构造的三维 TQFT（以及 Turaev–Viro 的态和构造），它具有 Witten 预言的性质。两者“相等”是物理上的理解，不是定理。

## [choice] 难度3
取 Frobenius 代数 $A=\C[x]/(x^2)$，$\varepsilon(1)=0$，$\varepsilon(x)=1$。相应的二维 TQFT 在环面上的值 $Z(T^2)$ 等于

- ( ) $0$
- ( ) $1$
- (x) $2$
- ( ) $4$

### 解析
环柄元 $h=1\cdot x+x\cdot1=2x$，$Z(T^2)=\varepsilon(h)=2=\dim A$。选 $0$ 是与球面（$\varepsilon(1)=0$）或亏格 $\ge2$ 的曲面（$h^g=0$）混淆了；选 $4$ 是把 $\dim A$ 平方了（那是 $A\otimes A$ 的维数）；选 $1$ 是只算了 $\varepsilon(x)$，漏掉了环柄元里的系数 $2$。

## [fill] 难度3
在规范群为 $G=\Z/2$ 的 Dijkgraaf–Witten 理论中，$Z(\Sigma_g)=\frac{\#\operatorname{Hom}(\pi_1(\Sigma_g),G)}{|G|}$。则亏格 $2$ 的曲面上 $Z(\Sigma_2)=$ ____

= 8

### 解析
$\Z/2$ 是交换群，同态 $\pi_1(\Sigma_2)\to\Z/2$ 经由 $H_1(\Sigma_2)=\Z^4$ 分解，共 $2^4=16$ 个，除以 $|G|=2$ 得 $8$。用表示论公式检验：$\Z/2$ 有两个一维不可约表示，$Z(\Sigma_2)=2\times(2/1)^{2}=8$。

## [multi] 难度4
下列说法正确的有

- (x) 一维定向 TQFT 由有限维向量空间 $V=Z(\text{点})$ 决定，且 $Z(S^1)=\dim V$
- (x) 配边假设断言：带标架的完全扩展 TQFT 由它在一个点上的取值决定，这个值是目标范畴中的完全可对偶对象
- (x) Reshetikhin–Turaev 的三维 TQFT 以模张量范畴（例如量子群在单位根处的表示范畴的半单化）为输入
- ( ) 在 Atiyah 的公理下，态空间 $Z(\Sigma)$ 可以是无穷维的 Hilbert 空间
- ( ) Chern–Simons 泛函 $CS(A)$ 的定义依赖于三维流形上黎曼度量的选取

### 解析
由 $V=Z(\text{点})$ 决定、$Z(S^1)=\dim V$，是一维情形的分类；由一个点上的取值决定，是 Baez–Dolan 配边假设的内容；模张量范畴是 Reshetikhin–Turaev 构造的输入。“态空间可以是无穷维”错：$\dim Z(\Sigma)=Z(\Sigma\times S^1)$ 必须有限。“依赖于黎曼度量”错：$CS(A)$ 只用到微分形式的外积、外微分和积分，不需要度量，这正是理论“拓扑”的原因。

## [open] 难度4
设 $Z$ 是满足 Atiyah 公理的 $n$ 维 TQFT，$\Sigma$ 是 $n-1$ 维闭定向流形。只用公理证明：$Z(\Sigma)$ 是有限维的，并且 $Z(\Sigma\times S^1)=\dim Z(\Sigma)$。

### 解析
记 $V=Z(\Sigma)$，$W=Z(\overline\Sigma)$。柱面 $\Sigma\times[0,1]$ 除了看作 $\Sigma\to\Sigma$ 的配边（给出 $\mathrm{id}_V$），还可以把两端都当作入口或都当作出口：

- $\Sigma\sqcup\overline\Sigma\to\varnothing$，给出 $e:V\otimes W\to k$；
- $\varnothing\to\overline\Sigma\sqcup\Sigma$，给出 $c:k\to W\otimes V$。

**蛇形恒等式。** 把这两个 U 形柱面首尾相接成 S 形，得到的流形微分同胚于一根直的柱面，所以

$$(e\otimes\mathrm{id}_V)\circ(\mathrm{id}_V\otimes c)=\mathrm{id}_V.$$

**有限维。** $c(1)$ 是代数张量积 $W\otimes V$ 中的元素，可写成有限和 $c(1)=\sum_{i=1}^rw_i\otimes v_i$。把蛇形恒等式作用在任意 $v\in V$ 上：

$$v=(e\otimes\mathrm{id})\Big(v\otimes\sum_iw_i\otimes v_i\Big)=\sum_{i=1}^re(v\otimes w_i)\,v_i.$$

所以 $V$ 由 $v_1,\dots,v_r$ 张成，是有限维的。

**迹。** $\Sigma\times S^1$ 可由上述两个 U 形柱面粘成：先 $c$，交换两个分量，再 $e$。于是

$$Z(\Sigma\times S^1)=e\circ\sigma\circ c\,(1)=\sum_ie(v_i\otimes w_i).$$

另一方面，上面的等式说明线性映射 $v\mapsto\sum_ie(v\otimes w_i)v_i$ 就是 $\mathrm{id}_V$，它的迹等于 $\sum_ie(v_i\otimes w_i)$（因为秩一映射 $v\mapsto\lambda(v)u$ 的迹是 $\lambda(u)$）。所以

$$Z(\Sigma\times S^1)=\operatorname{tr}(\mathrm{id}_V)=\dim V.$$

物理上，这就是“把欧氏时间卷成圆周得到配分函数 $\operatorname{tr}e^{-\beta H}$”在 $H=0$ 时的情形。

## [open] 难度5
设 $A=\bigoplus_{i=1}^r\C e_i$ 是半单的交换 Frobenius 代数，$e_ie_j=\delta_{ij}e_i$，$\varepsilon(e_i)=\theta_i$。(1) 说明非退化性等价于所有 $\theta_i\ne0$；(2) 证明 $Z(\Sigma_g)=\sum_i\theta_i^{1-g}$；(3) 解释 $g=0,1$ 两种情形的含义，并说明为什么例 1 的代数 $\C[x]/(x^2)$ 不可能是半单的。

### 解析
**(1)** 在基 $\{e_i\}$ 下配对矩阵为 $\langle e_i,e_j\rangle=\varepsilon(e_ie_j)=\delta_{ij}\theta_i$，是对角阵 $\operatorname{diag}(\theta_1,\dots,\theta_r)$，非退化当且仅当每个 $\theta_i\ne0$。

**(2)** 对偶基为 $e_i^\#=e_i/\theta_i$，因为 $\langle e_i,e_j/\theta_j\rangle=\delta_{ij}$。环柄元

$$h=\sum_ie_ie_i^\#=\sum_i\frac{e_i^2}{\theta_i}=\sum_i\frac{e_i}{\theta_i}.$$

由幂等元的正交性，$h^g=\sum_i\theta_i^{-g}e_i$（$g=0$ 时即 $1=\sum_ie_i$）。所以

$$Z(\Sigma_g)=\varepsilon(h^g)=\sum_i\theta_i^{-g}\,\varepsilon(e_i)=\sum_i\theta_i^{1-g}.$$

**(3)** $g=0$：$Z(S^2)=\sum_i\theta_i=\varepsilon(1)$。$g=1$：$Z(T^2)=\sum_i1=r=\dim A$，与 $Z(\Sigma\times S^1)=\dim Z(\Sigma)$ 一致。一般地，$Z(\Sigma_g)$ 是 $\theta_i^{-1}$ 的 $g-1$ 次幂和，欧拉示性数 $2-2g$ 出现在指数上。

对例 1：若 $\C[x]/(x^2)$ 半单，则由 $Z(T^2)=2$ 知 $r=2$，且 $Z(\Sigma_g)=\theta_1^{1-g}+\theta_2^{1-g}$。令 $u_i=\theta_i^{-1}\ne0$，$g=2$ 与 $g=3$ 时的值为零给出 $u_1+u_2=0$ 与 $u_1^2+u_2^2=0$，于是 $2u_1^2=0$，矛盾。当然也可以直接看出：$x$ 是非零的幂零元，而半单交换代数 $\C^r$ 中没有非零幂零元。亏格 $\ge2$ 时不变量为零，正是非半单性的体现。
