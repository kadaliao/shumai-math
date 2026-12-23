---
id: f-ana-connes
summary: II₁ 因子都能用矩阵逼近吗？Connes 嵌入问题、Tsirelson 问题与 MIP*=RE 给出的否定回答。
---

# 直觉

有限维的矩阵代数是我们最熟悉的非交换对象。von Neumann 代数中的 $\mathrm{II}_1$ 因子是无穷维的，但它们有一个像矩阵的“归一化迹” $\tau$。1976 年 Connes 在一篇划时代论文中顺带写道：看起来每个（可分的）$\mathrm{II}_1$ 因子都应当能嵌入超有限因子 $R$ 的超幂。换成直白的话：$\mathrm{II}_1$ 因子里任意有限个元素的任意有限多个“混合矩”，都能用足够大的矩阵以任意精度模仿。这就是 **Connes 嵌入问题**。

四十多年里，它被发现等价于算子代数、群论、逻辑中一连串看似无关的问题。其中一个来自量子物理：两个不能通信但共享纠缠的人，能产生哪些统计关联？物理学家有两种数学模型来描述“两个分开的系统”：一种用张量积 $H_A\otimes H_B$，一种只要求两人的观测量彼此交换。在有限维中二者一样，在无穷维中是否给出同样的关联（的闭包），就是 **Tsirelson 问题**，它与 Connes 嵌入问题等价。

2020 年 1 月，Ji、Natarajan、Vidick、Wright、Yuen 五位理论计算机科学家公布了 $\mathrm{MIP}^*=\mathrm{RE}$：一个经典的验证者，借助两个共享纠缠的证明者，能验证停机问题这种不可判定问题的“是”实例。由此推出：存在一个非局域博弈，它在张量积模型下的最优值严格小于交换模型下的最优值。Tsirelson 问题的答案是否定的，于是 Connes 嵌入问题的答案也是否定的。一个纯算子代数的问题，被计算复杂性中的“不可计算性”解决了。

# 讲解

## 问题的陈述

设 $R$ 是超有限 $\mathrm{II}_1$ 因子（g-fa-vn），$\tau$ 是它的迹，$\omega$ 是 $\N$ 上的非主超滤子。**超幂**

$$R^\omega=\ell^\infty(\N,R)\big/\big\{(x_n):\lim_{n\to\omega}\tau(x_n^*x_n)=0\big\},\qquad\tau_\omega\big((x_n)\big)=\lim_{n\to\omega}\tau(x_n)$$

是一个（不可分的）$\mathrm{II}_1$ 因子。这和模型论里的超幂（g-logic-model）是同一个构造，只是“相等”换成了“在 $2$-范数 $\lVert x\rVert_2=\tau(x^*x)^{1/2}$ 下差为零”。

**Connes 嵌入问题（1976）**：是否每个可分的 $\mathrm{II}_1$ 因子 $M$ 都存在保迹的单 $*$-同态 $M\hookrightarrow R^\omega$？

**矩阵微观态的形式。** $M$ 可嵌入 $R^\omega$ 当且仅当：对 $M$ 中任意有限个自伴元 $x_1,\dots,x_n$、任意 $m\in\N$ 与 $\varepsilon>0$，存在 $N$ 与自伴矩阵 $X_1,\dots,X_n\in M_N(\C)$，使得对一切长度不超过 $m$ 的单词

$$\big\lvert\operatorname{tr}_N(X_{i_1}X_{i_2}\cdots X_{i_p})-\tau(x_{i_1}x_{i_2}\cdots x_{i_p})\big\rvert<\varepsilon.$$

满足这一条的矩阵组称为 $(x_1,\dots,x_n)$ 的**微观态**。Voiculescu 的自由熵正是用微观态集合的体积来定义的（f-ana-free），所以 Connes 嵌入问题的否定回答意味着：有些 $\mathrm{II}_1$ 因子的有限元组根本没有微观态，对它们这种自由熵是 $-\infty$。

**哪些是可嵌入的。** 超有限因子本身；顺从群的群因子；$L(\F_n)$（独立的 Haar 随机酉矩阵渐近自由，提供了微观态）；更一般地，群 $\Gamma$ 称为 **hyperlinear**，如果 $L(\Gamma)$ 可嵌入 $R^\omega$。sofic 群都是 hyperlinear 的（Elek–Szabó），顺从群与剩余有限群都是 sofic 的。可嵌入性在许多构造下保持（例如张量积、带迹的自由积）。在 2020 年以前，人们能写出来的例子都可嵌入，或者至少看不出障碍，所以不少人倾向于相信答案是肯定的。

## 等价形式：Kirchberg 与 Tsirelson

**Kirchberg（1993）**：Connes 嵌入问题有肯定答案，当且仅当在全群 C$^*$-代数上，最小张量范数与最大张量范数一致：

$$C^*(\F_2)\otimes_{\min}C^*(\F_2)=C^*(\F_2)\otimes_{\max}C^*(\F_2),$$

也等价于“每个 C$^*$-代数都是 QWEP 的”（**QWEP 猜想**）。两种张量范数之差，正是“张量积模型”与“交换模型”之差的代数版本，这就预示了与量子物理的联系。

**非局域博弈。** 一个双人单轮博弈 $G$ 由有限的问题集 $X,Y$、回答集 $A,B$、问题的分布 $\pi$ 与判定函数 $V:X\times Y\times A\times B\to\{0,1\}$ 组成。裁判按 $\pi$ 抽 $(x,y)$，分别发给 Alice 和 Bob；两人不能通信，各回答 $a,b$；$V(x,y,a,b)=1$ 时获胜。一个**策略**给出条件概率 $p(a,b\mid x,y)$，获胜概率是 $\sum\pi(x,y)V(x,y,a,b)p(a,b\mid x,y)$，对 $p$ 是线性的。按允许的 $p$ 不同：

- **经典**：两人可以事先约定共享的随机数，最优值 $\mathrm{val}(G)$ 在确定性策略处取到；
- **量子（张量积）**：共享 $H_A\otimes H_B$ 上的量子态 $\psi$，Alice 对每个 $x$ 有一组投影值测量 $\{P^x_a\}_a$，Bob 同理，$p(a,b\mid x,y)=\langle\psi,(P^x_a\otimes Q^y_b)\psi\rangle$；
- **交换算子**：只有一个 Hilbert 空间 $H$，要求 $[P^x_a,Q^y_b]=0$，$p(a,b\mid x,y)=\langle\psi,P^x_aQ^y_b\psi\rangle$。

把可实现的关联 $p$ 的集合依次记为：$C_q$（有限维张量积）、$C_{qs}$（可能无穷维的张量积）、$C_{qa}=\overline{C_q}$、$C_{qc}$（交换算子）。总有

$$C_q\subseteq C_{qs}\subseteq C_{qa}\subseteq C_{qc}.$$

记 $\mathrm{val}^*(G)$ 为 $C_q$（等价地 $C_{qa}$）上获胜概率的上确界，$\mathrm{val}^{co}(G)$ 为 $C_{qc}$ 上的上确界（$C_{qc}$ 是闭的，上确界可以取到）。

**Tsirelson 问题**：对所有有限的问题与回答集合，是否 $C_{qa}=C_{qc}$？（原始的提法问 $C_{qs}=C_{qc}$，这个强形式已被 Slofstra 否定，见下。）

**等价性。** Fritz（2012）与 Junge、Navascués、Palazuelos、Pérez-García、Scholz、Werner（2011）证明 Connes 嵌入的肯定答案推出 $C_{qa}=C_{qc}$；Ozawa（2013）利用 Kirchberg 的定理证明反过来也成立。所以：**Tsirelson 问题有肯定答案 $\iff$ Connes 嵌入问题有肯定答案。**

**已知的分离**（都在 $\mathrm{MIP}^*=\mathrm{RE}$ 之前）：Slofstra 证明 $C_{qs}\ne C_{qc}$（2020 年发表）与 $C_{qs}$ 不是闭集，即 $C_{qs}\ne C_{qa}$（2019 年发表）；Coladangelo–Stark 证明 $C_q\ne C_{qs}$（存在只能用无穷维纠缠实现的关联）。唯独 $C_{qa}$ 与 $C_{qc}$ 之间的那一步，正是与 Connes 嵌入等价的那一步。

## CHSH：纠缠的作用

最简单的例子是 **CHSH 博弈**：$X=Y=A=B=\{0,1\}$，问题均匀，获胜当且仅当 $a\oplus b=x\wedge y$。经典最优值 $\frac34$，量子最优值 $\cos^2\frac\pi8=\frac{2+\sqrt2}{4}\approx0.854$（例 1）。量子上界来自 **Tsirelson 界**：对 $\pm1$ 值的观测量 $A_x,B_y$（$A_x$ 与 $B_y$ 交换），$\lVert A_0B_0+A_0B_1+A_1B_0-A_1B_1\rVert\le2\sqrt2$。这个界在交换模型中同样成立，所以 CHSH 的 $\mathrm{val}^*=\mathrm{val}^{co}$：小博弈分不开两种模型。$\mathrm{MIP}^*=\mathrm{RE}$ 给出的分离博弈大得多：作者相信问题与回答的规模在 $10^{20}$ 以内，但注明没有证明。2026 年 10 月另有预印本用群论方法给出一个小得多的分离博弈（见下文“2026 年的状态”一节）。

另一个常用例子是 Mermin–Peres **魔方博弈**：经典值 $\frac89$，而共享两对 EPR 纠缠对可以以概率 $1$ 获胜。

## 量子多证明者交互证明

多证明者交互证明（g-logic-randomized）中，多项式时间的随机验证者与若干个不能互相通信、计算能力无限的证明者交互，要求“是”实例被以高概率接受、“否”实例不论证明者怎样作答都以高概率拒绝。经典结果是 $\mathrm{MIP}=\mathrm{NEXP}$（Babai–Fortnow–Lund，1991）。

**$\mathrm{MIP}^*$** 允许证明者事先共享任意的纠缠态（张量积模型）。纠缠可能帮作弊者串通，削弱可靠性；也可能让诚实的证明者证明更多东西。历史上：Ito–Vidick（2012）证明 $\mathrm{NEXP}\subseteq\mathrm{MIP}^*$；Natarajan–Wright（2019）证明 $\mathrm{NEEXP}\subseteq\mathrm{MIP}^*$，已经严格超过 $\mathrm{MIP}$；然后是：

**定理（Ji–Natarajan–Vidick–Wright–Yuen，$\mathrm{MIP}^*=\mathrm{RE}$）**：存在一个可计算的映射，把每个图灵机 $M$ 变成一个双人单轮非局域博弈 $G_M$，使得

- 若 $M$ 停机，则 $\mathrm{val}^*(G_M)=1$；
- 若 $M$ 不停机，则 $\mathrm{val}^*(G_M)\le\frac12$。

所以 $\mathrm{RE}$（递归可枚举语言，包括停机问题）中的每个语言都有双人单轮的 $\mathrm{MIP}^*$ 协议；反方向 $\mathrm{MIP}^*\subseteq\mathrm{RE}$ 来自对有限维策略的穷举搜索。

**证明的核心思想：压缩。** 验证者本身很弱（多项式时间），却要检验证明者是否在模拟一个任意长的计算。办法是递归：给定一个验证者 $V$，构造一个运行时间短得多、但纠缠值“几乎相同”的新验证者 $V'$。为此要用到一批量子测试：Pauli 基测试保证证明者手里确实有一定数量的 EPR 对；**低个体次数测试**（经典的低次多项式测试在纠缠证明者面前的可靠性）让验证者只抽查少量随机位置；“内省”让证明者自己生成问题；“答案约化”借用 PCP 定理（f-cs-pcp）缩短回答；并行重复把可靠性误差压下去。把压缩迭代到不动点，就能让一个固定大小的博弈编码一个任意长的计算。

## 为什么这推出否定答案

若 $C_{qa}=C_{qc}$ 对所有大小成立，那么对每个博弈 $\mathrm{val}^*(G)=\mathrm{val}^{co}(G)$。这时有两个算法同时逼近这个数（例 2）：

- **从下逼近**：穷举越来越大维数、越来越细网格上的有限维策略，得到收敛到 $\mathrm{val}^*(G)$ 的下界序列；
- **从上逼近**：Navascués–Pironio–Acín 的半定规划层级（**NPA 层级**）给出一列可计算的上界，收敛到 $\mathrm{val}^{co}(G)$。

二者夹逼，就能以任意精度计算 $\mathrm{val}^*(G_M)$，从而区分“$=1$”与“$\le\frac12$”，判定停机问题。矛盾。所以存在博弈 $G$ 使 $\mathrm{val}^*(G)<\mathrm{val}^{co}(G)$，Tsirelson 问题、Connes 嵌入问题、Kirchberg 的 QWEP 猜想都有否定的答案。

论文还给出了一个**显式**的分离博弈 $G$，满足 $\mathrm{val}^*(G)<\mathrm{val}^{co}(G)=1$：取 $G=G_M$，其中图灵机 $M$ 的工作是“在 $G_M$ 上运行 NPA 层级，一旦证实 $\mathrm{val}^{co}(G_M)<1$ 就停机”（这种自指由递归定理保证，见例 2）。但论文没有写出达到 $\mathrm{val}^{co}=1$ 的交换算子策略，所以单靠这篇论文还不能直接给出一个不可嵌入因子的具体描述（2026 年另有途径，见下）。Goldbring 与 Hart 用连续模型论给出了另一条路：由 $\mathrm{val}^*$ 的不可计算性推出超有限因子 $R$ 的全称理论不可计算，从而绕开 Tsirelson 问题直接否定 Connes 嵌入。

## 已知、未知与 2026 年的状态

**$\mathrm{MIP}^*=\mathrm{RE}$ 本身。** 预印本 2020 年 1 月公布（arXiv 2001.04383）。2020 年 9 月，论文所依赖的一项早先结果（纠缠证明者面前低次多项式测试的可靠性分析）被发现有漏洞，作者改用低个体次数测试并给出了它的可靠性的新证明，主定理不受影响；2021 年在 Communications of the ACM 发表了概述。2026 年 10 月的第四版注明为最终版本，已被 Annals of Mathematics 接受，并附上了主定理的 Lean 形式化的链接；另有一组作者在 2026 年 9 月公布了低个体次数测试可靠性的 Lean 形式化。综合起来，它属于**经同行评议并被普遍接受的定理**（理论计算机和算子代数界从 2020 年起就广泛接受这个结果），形式化又为主定理的推导提供了独立的机器检查。仍要注意：形式化保证的是“从写下的形式陈述出发推导无误”，形式陈述是否忠实于论文中的定理，需要人去核对。

**相关进展。**

- **交换算子模型**：$\mathrm{MIP}^{co}$ 是把证明者换成交换算子模型后的类。由于 NPA 层级给出上界，$\mathrm{MIP}^{co}\subseteq\mathrm{coRE}$。Junqiao Lin 在 2025 年 10 月的预印本（arXiv 2510.07162）中声称证明了 $\mathrm{MIP}^{co}=\mathrm{coRE}$；截至 2026 年 12 月 arXiv 页面上没有标注正式发表的信息。
- **Aldous–Lyons 猜想**：Bowen、Chapman、Lubotzky、Vidick 在 2024 年起公布的预印本中，用 $\mathrm{MIP}^*=\mathrm{RE}$ 一类的技术给出了否定回答（与 f-comb-graphlimits 一致，宜看作“已公布、评议与核对仍在进行”）。
- **不可嵌入的例子**：Manzoor 由 Aldous–Lyons 猜想的否定出发，构造了一个可数的保测等价关系，它的 von Neumann 代数不可嵌入 $R^\omega$，论文 2026 年发表于 Compositio Mathematica。

**2026 年下半年关于 sofic 群与 hyperlinear 群的新结果。** 长期以来，“每个可数群都是 sofic 的吗”“每个可数群都是 hyperlinear 的吗”都是公开问题。下面几项都已公开，附有 Lean 形式化或已被后续论文使用，但截至 2026 年 12 月**都还没有经过同行评议**：

- **非 sofic 群。** OpenAI 在 2026 年 8 月 1 日公布的十项结果中给出一个显式的群（$\F_2$ 上二元 Leavitt 代数的 $9\times9$ 初等矩阵生成的群），并由它得到有限表现的非 sofic 群，附 Lean 形式化。Kun–Thom、Fournier-Facio 等人随后写出了供人阅读的论证，并给出更多例子。同年 9 月 23 日的另一组 OpenAI 稿件（后来编入公开目录的第 197 族）构造了 Kaplansky 直接有限猜想在特征 $2$ 下的反例；sofic 群满足这个猜想（Elek–Szabó），所以那里的群也不是 sofic 群。
- **非 hyperlinear 群。** Alekseev、Liu、Thom 的预印本（arXiv 2609.37761，2026 年 9 月；作者说明最初的证明由一个自动推理系统找到，再由人改写）证明：若 $H<G$ 都有性质 (T)，$H$ 不是 $G$ 的正规子群，而满足 $tHt^{-1}\le H$ 的元素 $t$ 生成 $G$，则融合积 $G*_HG$ 不是 hyperlinear 的，并写出了具体的 $H,G$。若这个结果成立，$L(G*_HG)$ 就是一个**写得出来的**、不可嵌入 $R^\omega$ 的例子，而且完全不经过计算复杂性，是 Connes 嵌入问题的另一个否定回答。
- **更小的分离博弈。** Gao、Yu、Zhi 的预印本（arXiv 2610.10248，2026 年 10 月）沿这条路线写出一个线性方程组博弈：$1417152$ 个方程、$1889684$ 个变量，每个方程含三个变量，$\mathrm{val}^*<1=\mathrm{val}^{co}$，分离的证明附有 Lean 形式化。
- **两个概念不同。** Burton 与 Juschenko 的预印本（arXiv 2612.02968，2026 年 12 月）证明存在 hyperlinear 而非 sofic 的群。

**仍然公开的问题。**

1. 上面这些群论结果还有待同行评议；其中不依赖 $\mathrm{MIP}^*=\mathrm{RE}$ 的部分一旦确认，就给出 Connes 嵌入问题否定回答的一个独立证明。
2. 分离 $C_{qa}$ 与 $C_{qc}$ 的博弈至少要多大？问题与回答各取几个时就已经分离？目前没有好的下界。
3. $\mathrm{MIP}^*=\mathrm{RE}$ 论文的作者猜想：对每个不停机的 $M$ 都有 $\mathrm{val}^{co}(G_M)=1$。已知的只是有无穷多个这样的 $M$ 使两个值分离。

# 例题

## 例 1：CHSH 的经典值与量子值

CHSH 博弈中 $x,y,a,b\in\{0,1\}$，问题均匀，获胜当且仅当 $a\oplus b=x\wedge y$。（1）证明经典最优值是 $\frac34$；（2）给出一个获胜概率为 $\frac{2+\sqrt2}{4}$ 的量子策略。

### 解

（1）共享随机数只是确定性策略的凸组合，只需看确定性策略 $a=f(x)$，$b=g(y)$，共 $4\times4=16$ 种。把回答换成 $\pm1$：$A_x=(-1)^{f(x)}$，$B_y=(-1)^{g(y)}$。获胜等价于 $A_xB_y=(-1)^{x\wedge y}$，获胜概率是

$$\frac12+\frac18\,S,\qquad S=A_0B_0+A_0B_1+A_1B_0-A_1B_1.$$

而 $S=A_0(B_0+B_1)+A_1(B_0-B_1)$，$B_0+B_1$ 与 $B_0-B_1$ 中恰有一个为 $0$、另一个为 $\pm2$，所以 $\lvert S\rvert\le2$，获胜概率至多 $\frac12+\frac14=\frac34$。取 $f=g=0$（总回答 $0$）时只在 $x=y=1$ 时输，恰为 $\frac34$。

（2）共享 $\lvert\Phi^+\rangle=\frac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$。Alice 用 $A_0=Z$，$A_1=X$；Bob 用 $B_0=\frac{Z+X}{\sqrt2}$，$B_1=\frac{Z-X}{\sqrt2}$（都是 $\pm1$ 值的观测量，$a=0$ 对应本征值 $+1$）。对实对称矩阵，$\langle\Phi^+\lvert A\otimes B\rvert\Phi^+\rangle=\frac12\operatorname{tr}(AB)$。由 $\operatorname{tr}(Z^2)=\operatorname{tr}(X^2)=2$，$\operatorname{tr}(ZX)=0$：

$$\langle A_0B_0\rangle=\langle A_0B_1\rangle=\langle A_1B_0\rangle=\frac{1}{\sqrt2},\qquad\langle A_1B_1\rangle=-\frac{1}{\sqrt2}.$$

于是 $S=\frac{4}{\sqrt2}=2\sqrt2$，获胜概率 $\frac12+\frac{2\sqrt2}{8}=\frac{2+\sqrt2}{4}=\cos^2\frac\pi8\approx0.8536$。Tsirelson 界 $\lVert S\rVert\le2\sqrt2$ 说明这已是最优：$S^2=4I-[A_0,A_1][B_0,B_1]$，而 $\lVert[A_0,A_1]\rVert,\lVert[B_0,B_1]\rVert\le2$，所以 $\lVert S\rVert^2\le8$。这个推导只用到 $A_x$ 与 $B_y$ 交换，在交换算子模型下同样成立。

## 例 2：不可计算性如何推出 $C_{qa}\ne C_{qc}$

假设对所有有限的问题与回答集都有 $C_{qa}=C_{qc}$。利用 $\mathrm{MIP}^*=\mathrm{RE}$ 推出矛盾，并说明论证用到了哪些可计算性事实。

### 解

**第一步：两个值相等。** $\mathrm{val}^*(G)$ 是线性函数在 $C_q$ 上的上确界，等于在闭包 $C_{qa}$ 上的上确界；$\mathrm{val}^{co}(G)$ 是在 $C_{qc}$ 上的上确界。假设下两者相等，记为 $v(G)$。

**第二步：从下逼近 $v(G)$。** 对 $d=1,2,\dots$，在维数 $d$ 的量子态与测量上取越来越细的有限网格，计算每个网格点策略的获胜概率（有限次代数运算），记录目前的最大值 $\ell_d$。$\ell_d$ 单调不减且收敛到 $\mathrm{val}^*(G)$，因为有限维策略的值在 $\mathrm{val}^*$ 中稠密，网格又能任意逼近每个有限维策略。

**第三步：从上逼近 $v(G)$。** NPA 层级的第 $k$ 层是一个半定规划，其最优值 $u_k$ 是 $\mathrm{val}^{co}(G)$ 的上界，可以以任意精度计算，并且 $u_k\downarrow\mathrm{val}^{co}(G)$。

**第四步：判定停机。** 给定图灵机 $M$，构造 $G_M$，并行计算 $\ell_d$ 与 $u_k$，直到出现 $\ell_d>\frac12$（则 $v(G_M)>\frac12$，只能是 $M$ 停机）或 $u_k<1$（则 $v(G_M)<1$，只能是 $M$ 不停机）。因为 $v(G_M)\in\{1\}\cup[0,\frac12]$，而 $\ell_d$ 从下、$u_k$ 从上都收敛到 $v(G_M)$，两种情形中必有一个在有限步内发生：若 $v=1$，$\ell_d$ 终将超过 $\frac12$；若 $v\le\frac12$，$u_k$ 终将小于 $1$。这样就判定了停机问题，与停机问题不可判定矛盾。

所以必有某个博弈使 $C_{qa}\ne C_{qc}$，由 Ozawa 等人的等价性，Connes 嵌入问题有否定答案。

用到的可计算性事实：$G_M$ 可由 $M$ 算出；有限维策略可枚举；NPA 层级可计算且收敛到 $\mathrm{val}^{co}$。注意第二步只逼近 $\mathrm{val}^*$，第三步只逼近 $\mathrm{val}^{co}$，正是“二者相等”这一假设把它们夹在一起。更精确地说：若 $M$ 停机，下界序列总会发现这一点；所以要避免矛盾，必须有某个**不停机**的 $M$ 使 $\mathrm{val}^{co}(G_M)=1$（否则上界序列总会发现 $v<1$），而这时 $\mathrm{val}^*(G_M)\le\frac12$。单靠这个论证并不知道是哪一个 $M$。论文用递归定理构造了一个具体的：让 $M$ 在 $G_M$ 上运行 NPA 层级，一旦证实 $\mathrm{val}^{co}(G_M)<1$ 就停机。若 $M$ 停机，则 $\mathrm{val}^*(G_M)=1$，与“$\mathrm{val}^{co}(G_M)<1$”矛盾；所以 $M$ 不停机，$\mathrm{val}^*(G_M)\le\frac12$，并且 NPA 永远证实不了 $\mathrm{val}^{co}(G_M)<1$，由收敛性只能是 $\mathrm{val}^{co}(G_M)=1$。注意这一段不需要假设 $C_{qa}=C_{qc}$，它直接给出了分离。

# 易错点

- 以为 $\mathrm{MIP}^*=\mathrm{RE}$ 的论文给出了一个具体的不可嵌入因子。它给出了显式的分离博弈，但没有写出达到交换算子值的策略，因而也没有写出不可嵌入的因子。具体的例子来自后来的工作。
- 把 Connes 嵌入问题与“每个群都是 hyperlinear”混为一谈。前者为真会推出后者，所以前者被否定时，后者并没有随之被否定：非 hyperlinear 群的存在要另外证明（2026 年 9 月才有预印本）。“每个群都是 sofic”又是一个更强的命题。
- 混淆几个关联集合。$C_{qs}\ne C_{qc}$、$C_{qs}\ne C_{qa}$、$C_q\ne C_{qs}$ 都早于 $\mathrm{MIP}^*=\mathrm{RE}$；与 Connes 嵌入等价的是 $C_{qa}$ 与 $C_{qc}$ 是否相等。
- 以为纠缠只会让交互证明变弱（因为作弊者可以串通）。$\mathrm{MIP}^*=\mathrm{RE}$ 说明在合适的协议下纠缠让验证能力大大增强，甚至超出所有可判定语言。
- 以为 CHSH 这样的小博弈就能分开张量积模型与交换模型。Tsirelson 界在两种模型中相同，分离博弈必须大得多。

# 题库

## [fill] 难度1
CHSH 博弈（问题均匀，获胜当且仅当 $a\oplus b=x\wedge y$）的经典最优获胜概率是 ____

= 3/4

### 解析
确定性策略的 $\pm1$ 表达式 $S=A_0(B_0+B_1)+A_1(B_0-B_1)$ 至多为 $2$，获胜概率 $\frac12+\frac S8\le\frac34$；总回答 $0$ 的策略只在 $x=y=1$ 时输，达到 $\frac34$。

## [fill] 难度2
CHSH 博弈中，每个人的确定性策略是一个从 $\{0,1\}$ 到 $\{0,1\}$ 的函数。两人合起来的确定性策略共有 ____ 种。

= 16

### 解析
每人有 $2^2=4$ 个函数，两人独立选择，共 $4\times4=16$ 种。共享随机数的经典策略是它们的凸组合，所以经典最优值只需在这 $16$ 种中找。

## [choice] 难度2
CHSH 博弈的量子（共享纠缠）最优获胜概率是

- ( ) $\frac34$
- ( ) $1$
- (x) $\frac{2+\sqrt2}{4}$
- ( ) $\frac{1+\sqrt2}{4}$

### 解析
Tsirelson 界 $\lVert S\rVert\le2\sqrt2$ 给出获胜概率至多 $\frac12+\frac{2\sqrt2}{8}=\frac{2+\sqrt2}{4}\approx0.854$，用最大纠缠态与相差 $45^\circ$ 的测量可以取到。$\frac34$ 是经典值；$1$ 是非信号（只要求不能传信息）关联能达到的值，如 Popescu–Rohrlich 盒，量子力学达不到；$\frac{1+\sqrt2}{4}\approx0.60$ 比经典值还小。

## [fill] 难度2
用 $\pm1$ 值观测量表示 CHSH 策略时，获胜概率是 $\frac12+\frac S8$，$S=A_0B_0+A_0B_1+A_1B_0-A_1B_1$。经典策略能达到的 $S$ 的最大值是 ____

= 2

### 解析
$S=A_0(B_0+B_1)+A_1(B_0-B_1)$，$B_0,B_1\in\{\pm1\}$ 时两个括号中一个是 $0$、一个是 $\pm2$，所以 $\lvert S\rvert\le2$。量子策略可以达到 $2\sqrt2$。

## [choice] 难度2
下列关于关联集合的包含关系，正确的是

- ( ) $C_{qc}\subseteq C_{qa}\subseteq C_{qs}\subseteq C_q$
- (x) $C_q\subseteq C_{qs}\subseteq C_{qa}\subseteq C_{qc}$
- ( ) $C_q\subseteq C_{qa}\subseteq C_{qs}\subseteq C_{qc}$
- ( ) $C_{qs}\subseteq C_q\subseteq C_{qc}\subseteq C_{qa}$

### 解析
有限维张量积是无穷维张量积的特例；$C_{qa}$ 是 $C_q$ 的闭包，也包含 $C_{qs}$（无穷维张量积策略可以被有限维的逼近）；张量积模型中 $A\otimes I$ 与 $I\otimes B$ 交换，所以属于交换模型，而 $C_{qc}$ 是闭的。把 $C_{qa}$ 放在 $C_{qs}$ 之前搞反了“闭包更大”的关系。

## [tf] 难度2
$\mathrm{MIP}^*=\mathrm{RE}$ 的证明构造了一个具体的、可以写出生成元与关系的 $\mathrm{II}_1$ 因子，并证明它不能嵌入 $R^\omega$。

= 错

### 解析
核心论证是反证：若 Tsirelson 问题有肯定答案，就能判定停机问题。论文进一步写出了一个显式的分离博弈，但没有写出在其上达到交换算子值 $1$ 的策略，所以从这篇论文只知道不可嵌入的因子存在，得不到其中任何一个的具体描述。具体的例子要靠别的方法。

## [multi] 难度3
下列哪些命题与“每个可分的 $\mathrm{II}_1$ 因子都可嵌入 $R^\omega$”等价（因而都已随 $\mathrm{MIP}^*=\mathrm{RE}$ 被否定）？

- (x) Kirchberg 的 QWEP 猜想
- (x) $C^*(\F_2)\otimes_{\min}C^*(\F_2)=C^*(\F_2)\otimes_{\max}C^*(\F_2)$
- (x) 对所有有限的问题与回答集合，$C_{qa}=C_{qc}$
- ( ) 自由群的群因子 $L(\F_2)$ 可嵌入 $R^\omega$

### 解析
QWEP 猜想与“最小、最大张量范数一致”是 Kirchberg（1993）给出的等价形式；$C_{qa}=C_{qc}$ 是 Tsirelson 问题，由 Fritz、Junge 等人与 Ozawa 证明等价。“$L(\F_2)$ 可嵌入 $R^\omega$”只涉及一个具体的因子，它是真命题：独立的 Haar 随机酉矩阵就提供了微观态。它当然不与一个已被否定的命题等价。

## [fill] 难度3
Mermin–Peres 魔方博弈：裁判均匀地给 Alice 一个行号、给 Bob 一个列号（各三选一）；Alice 在该行三格填 $0/1$ 且和为偶数，Bob 在该列三格填 $0/1$ 且和为奇数；两人在交叉格上填的数相同则获胜。经典最优获胜概率是 ____

= 8/9

### 解析
若两人用确定性策略，相当于 Alice 给出三行、Bob 给出三列的填法。若九个交叉格全部一致，就得到一个 $3\times3$ 的 $0/1$ 表，行和全为偶数、列和全为奇数；但全部格子之和按行算是偶数，按列算是三个奇数之和，为奇数，矛盾。所以至多 $8$ 个格一致，取一张只在一格处冲突的表即可达到，获胜概率 $\frac89$。共享两对 EPR 纠缠对时可以以概率 $1$ 获胜。

## [choice] 难度3
$\mathrm{MIP}^*=\mathrm{RE}$ 之所以推出 $C_{qa}\ne C_{qc}$（对某个博弈），关键原因是

- ( ) $\mathrm{RE}$ 包含 $\mathrm{NEXP}$，而 $\mathrm{MIP}=\mathrm{NEXP}$
- (x) 若两者处处相等，有限维策略的搜索与 NPA 半定规划层级会从两侧夹逼同一个数，从而能判定停机问题
- ( ) 交换算子模型中的策略总可以取为有限维的
- ( ) CHSH 博弈的量子值与交换算子值不同

### 解析
穷举给出收敛到 $\mathrm{val}^*$ 的下界，NPA 层级给出收敛到 $\mathrm{val}^{co}$ 的上界；若二者相等就能以任意精度计算，从而区分 $1$ 与 $\le\frac12$，判定停机。$\mathrm{MIP}=\mathrm{NEXP}$ 只说明纠缠增强了能力，与两种模型的关系无关；交换模型的策略一般是无穷维的；CHSH 的两个值都等于 $\frac{2+\sqrt2}{4}$。

## [tf] 难度3
由 $\mathrm{MIP}=\mathrm{NEXP}$ 与 $\mathrm{MIP}^*=\mathrm{RE}$ 可知，允许证明者共享纠缠后，双证明者交互证明能验证的语言类严格变大。

= 对

### 解析
$\mathrm{NEXP}$ 中的语言都是可判定的，而 $\mathrm{RE}$ 包含停机问题这样的不可判定语言，所以 $\mathrm{MIP}\subsetneq\mathrm{MIP}^*$。这里“纠缠”指证明者共享纠缠，验证者仍是经典的多项式时间机器。

## [choice] 难度4
截至 2026 年 12 月，$\mathrm{MIP}^*=\mathrm{RE}$ 的状态是

- ( ) 2020 年发现漏洞后被撤回，Connes 嵌入问题重新成为公开问题
- (x) 2020 年的漏洞已由新的证明修补；2026 年的最终版本已被 Annals of Mathematics 接受，并附有主定理的 Lean 形式化
- ( ) 只是 2026 年模型生成的新声明，尚无人核对
- ( ) 只对多于两个证明者的协议成立，双证明者的情形仍然公开

### 解析
2020 年 9 月发现的问题出在所依赖的一项早先结果上，作者给出了低个体次数测试的新证明，主定理不变。arXiv 第四版（2026 年 10 月）注明已被 Annals of Mathematics 接受，并链接了主定理的形式化。结果从一开始就是双证明者单轮的。它是 2020 年由人类作者公布、多年来被广泛接受的定理，不是 2026 年的新声明。

## [open] 难度4
设 $u,v$ 是 $L(\F_2)$ 中对应两个生成元的酉元，$\tau$ 为其迹。利用 Voiculescu 的渐近自由定理（f-ana-free）：独立 Haar 随机酉矩阵 $U_N,V_N$ 满足，对每个非交换 $*$-单词 $w$，几乎必然有 $\operatorname{tr}_N w(U_N,V_N)\to\tau(w(u,v))$。说明为什么由此推出 $L(\F_2)$ 可以嵌入 $R^\omega$，并指出 $\tau(w(u,v))$ 等于什么。

### 解析
先算极限：$\tau(\lambda_g)=1$ 当 $g=e$，否则为 $0$。所以对一个 $*$-单词 $w$，$\tau(w(u,v))=1$ 当且仅当 $w$ 在自由群中约化为空字，否则为 $0$。

渐近自由的定理说：对每个单词，$\operatorname{tr}_Nw(U_N,V_N)$ 几乎必然收敛到这个值。单词只有可数多个，所以几乎必然对所有单词同时收敛。取一个这样的样本，得到确定的酉矩阵序列 $(U_N,V_N)$。

在 $\prod_\omega M_N(\C)$（它可以保迹地嵌入 $R^\omega$，因为每个 $M_N(\C)$ 都可以保迹地嵌入 $R$）中，令 $U=(U_N)$，$V=(V_N)$。它们是酉元，且对每个单词 $\tau_\omega(w(U,V))=\lim_\omega\operatorname{tr}_Nw(U_N,V_N)=\tau(w(u,v))$。于是 $U,V$ 生成的 $*$-代数与 $u,v$ 生成的 $*$-代数（即群代数 $\C[\F_2]$）有相同的“矩”。映射 $u\mapsto U$，$v\mapsto V$ 延拓为群代数上保迹的 $*$-同态，保迹意味着它在 $\lVert\cdot\rVert_2$ 下是等距，因而延拓到弱闭包 $L(\F_2)$ 上，像是 $R^\omega$ 的子代数，核为零（迹忠实）。所以 $L(\F_2)$ 可嵌入 $R^\omega$，即 $\F_2$ 是 hyperlinear 的。

微观态的形式也一目了然：$(U_N,V_N)$ 就是 $(u,v)$ 的微观态。用具体的矩阵模型提供微观态，是证明可嵌入性的标准办法；对剩余有限群可以改用有限商群的置换矩阵。但它不是对每个因子都行得通，这正是 Connes 嵌入问题的否定回答。
