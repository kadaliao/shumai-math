---
id: g-rep-induced
summary: 诱导把子群的表示提升到大群，与限制互为伴随（Frobenius 互反律）；Mackey 理论判定诱导何时不可约。
---

# 直觉

要了解一个大群 $G$ 的表示，最自然的想法是借助它的子群 $H$：小群的表示更容易掌握。从 $G$ 到 $H$ 很简单，把表示**限制**到 $H$ 上即可。反方向要难一些：给定 $H$ 的表示 $W$，怎样造出 $G$ 的表示？

最简单的情形已经见过。$G$ 作用在陪集空间 $G/H$ 上，给出一个置换表示 $\C[G/H]$。它是“从 $H$ 的平凡表示出发”造出来的：每个陪集 $\sigma H$ 对应一个基向量，$G$ 把它们搬来搬去。**诱导表示**把这个构造推广到任意 $W$：对每个陪集 $\sigma$ 放一份 $W$ 的拷贝 $\sigma W$，$G$ 一边置换这些拷贝，一边在每份拷贝内部通过 $H$ 来作用。得到的表示维数是 $[G:H]\dim W$。

诱导表示通常是可约的，那么它里面含有哪些不可约表示？**Frobenius 互反律**给出一个极其好用的答案：不可约表示 $V$ 在 $\operatorname{Ind}W$ 中出现的次数，等于 $W$ 在 $\operatorname{Res}V$ 中出现的次数。也就是说，诱导和限制是一对伴随函子。大群上的难题（分解诱导表示）被换成小群上的容易题（分解限制表示）。

实际工作中，很多群的不可约表示都是从子群的一维表示诱导出来的；Brauer 定理说，在允许整系数加减的意义下，这对所有有限群都成立。

# 讲解

## 限制与诱导

设 $H\le G$ 是有限群。

**限制。** $G$ 的表示 $V$ 只看 $H$ 的作用，得到 $\operatorname{Res}^G_HV$。特征标就是把 $\chi_V$ 限制到 $H$ 上。

**诱导。** 设 $W$ 是 $H$ 的表示。定义
$$\operatorname{Ind}_H^GW=\C[G]\otimes_{\C[H]}W.$$
具体地，取左陪集代表元 $\sigma_1,\dots,\sigma_m$（$m=[G:H]$），则
$$\operatorname{Ind}_H^GW=\bigoplus_{i=1}^m\sigma_iW,$$
其中 $g\in G$ 的作用是：若 $g\sigma_i=\sigma_jh$（$h\in H$），则 $g\cdot(\sigma_iw)=\sigma_j(hw)$。特别地
$$\dim\operatorname{Ind}_H^GW=[G:H]\cdot\dim W.$$
等价的刻画：$G$ 的表示 $V$ 同构于 $\operatorname{Ind}_H^GW$，当且仅当 $V$ 含有 $H$-不变子空间 $W$，使 $V$ 是 $W$ 的各个平移 $\sigma W$（$\sigma\in G/H$）的直和。

例子：

- $\operatorname{Ind}_H^G\mathbf 1=\C[G/H]$，陪集上的置换表示；
- $\operatorname{Ind}_{\{1\}}^G\mathbf 1=\C[G]$，正则表示；
- **传递性**：$K\le H\le G$ 时 $\operatorname{Ind}_H^G\operatorname{Ind}_K^HW\cong\operatorname{Ind}_K^GW$；
- **投影公式**：$\operatorname{Ind}_H^G(W\otimes\operatorname{Res}^G_HV)\cong(\operatorname{Ind}_H^GW)\otimes V$。

## 诱导特征标

**定理** 设 $\chi$ 是 $W$ 的特征标，约定 $\chi$ 在 $H$ 之外取 $0$。则
$$\left(\operatorname{Ind}_H^G\chi\right)(g)=\sum_{\substack{\sigma\in G/H\\\sigma^{-1}g\sigma\in H}}\chi(\sigma^{-1}g\sigma)=\frac{1}{|H|}\sum_{\substack{x\in G\\x^{-1}gx\in H}}\chi(x^{-1}gx).$$

*证明*：$g$ 把 $\sigma_iW$ 送到 $\sigma_jW$。只有被固定的块（$g\sigma_iH=\sigma_iH$，即 $\sigma_i^{-1}g\sigma_i\in H$）对迹有贡献，贡献为 $h=\sigma_i^{-1}g\sigma_i$ 在 $W$ 上的迹。第二个等号是因为把 $\sigma$ 换成 $\sigma h$ 不改变 $\chi$ 的值，每个陪集被数了 $|H|$ 次。

两个直接的推论：若 $g$ 不与 $H$ 中任何元素共轭，则 $\operatorname{Ind}\chi(g)=0$；若 $H$ 是正规子群，则 $\operatorname{Ind}\chi$ 在 $H$ 之外恒为零。

按共轭类计算时用下面的形式更方便：设 $g$ 的 $G$-共轭类与 $H$ 的交分裂成 $H$ 的共轭类，代表元为 $h_1,\dots,h_s$，则
$$\left(\operatorname{Ind}_H^G\chi\right)(g)=|C_G(g)|\sum_{i=1}^s\frac{\chi(h_i)}{|C_H(h_i)|}.$$

## Frobenius 互反律

**定理** 设 $\psi$ 是 $H$ 的类函数，$\chi$ 是 $G$ 的类函数。则
$$\langle\operatorname{Ind}_H^G\psi,\chi\rangle_G=\langle\psi,\operatorname{Res}^G_H\chi\rangle_H.$$
用表示的语言：$\operatorname{Hom}_G(\operatorname{Ind}_H^GW,V)\cong\operatorname{Hom}_H(W,\operatorname{Res}^G_HV)$，即 $\operatorname{Ind}$ 是 $\operatorname{Res}$ 的左伴随。

（对有限群的复表示，$\operatorname{Ind}$ 同时也是右伴随：$\operatorname{Hom}_G(V,\operatorname{Ind}W)\cong\operatorname{Hom}_H(\operatorname{Res}V,W)$。）

**用法。** 设 $V_1,\dots,V_r$ 是 $G$ 的不可约表示，$W$ 是 $H$ 的不可约表示。$V_i$ 在 $\operatorname{Ind}W$ 中的重数等于 $W$ 在 $\operatorname{Res}V_i$ 中的重数。把“限制表”按列读，就得到“诱导表”。

## Mackey 理论

诱导表示什么时候不可约？这需要计算 $\langle\operatorname{Ind}\chi,\operatorname{Ind}\chi\rangle_G=\langle\chi,\operatorname{Res}\operatorname{Ind}\chi\rangle_H$，所以要知道“先诱导再限制”是什么。

设 $H,K\le G$，$(\rho,W)$ 是 $H$ 的表示。对 $s\in G$ 记 $H_s=sHs^{-1}\cap K$，并定义 $H_s$ 的表示 $W_s$：空间仍是 $W$，$x\in H_s$ 按 $\rho(s^{-1}xs)$ 作用。

**定理（Mackey 分解）**
$$\operatorname{Res}^G_K\operatorname{Ind}_H^GW\cong\bigoplus_{s\in K\backslash G/H}\operatorname{Ind}_{H_s}^K(W_s),$$
直和遍历双陪集 $KsH$ 的代表元。

来由：$\operatorname{Ind}W=\bigoplus_{\sigma\in G/H}\sigma W$，$K$ 置换这些块，轨道对应双陪集；$sW$ 的稳定子是 $H_s$，而轨道上各块之和正是从稳定子诱导上来的表示。

取 $K=H$ 并用 Frobenius 互反律，得到：

**定理（Mackey 不可约判别法）** $\operatorname{Ind}_H^GW$ 不可约，当且仅当

1. $W$ 不可约；
2. 对每个 $s\in G\setminus H$，$H_s=sHs^{-1}\cap H$ 的两个表示 $W_s$ 与 $\operatorname{Res}_{H_s}W$ 没有公共的不可约成分。

**正规子群的情形。** 若 $H\trianglelefteq G$，则 $H_s=H$，$W_s$ 是 $W$ 的**共轭表示** $W^s$（特征标 $\chi^s(h)=\chi(s^{-1}hs)$）。判别法变为：$\operatorname{Ind}_H^GW$ 不可约当且仅当 $W$ 不可约，且对每个 $s\notin H$ 都有 $W^s\not\cong W$。此时还有
$$\operatorname{Res}^G_H\operatorname{Ind}_H^G\chi=\sum_{s\in G/H}\chi^s.$$

## 为什么诱导表示重要

- **构造不可约表示。** 二面体群 $D_n$ 的二维不可约表示都是从旋转子群 $C_n$ 的一维表示诱导的。更一般地，若 $G$ 有交换正规子群 $A$ 使 $G=A\rtimes H$，则 $G$ 的全部不可约表示都可以从“小群”诱导得到（Wigner–Mackey 方法）。
- **Artin 定理。** $G$ 的每个特征标都是从循环子群诱导的特征标的有理系数线性组合。
- **Brauer 定理。** $G$ 的每个特征标都是从初等子群的一维特征标诱导的特征标的整系数线性组合。这是证明 Artin $L$ 函数亚纯延拓的关键。
- **数论。** 设 $L/K$ 是数域的 Galois 扩张，Galois 群为 $G$。Dedekind $\zeta$ 函数满足 $\zeta_L(s)=L(s,\operatorname{Ind}_{\{1\}}^G\mathbf 1)$，正则表示的分解 $\C[G]=\bigoplus V_i^{d_i}$ 给出 $\zeta_L$ 的 Artin $L$ 函数分解。

# 例题

## 例 1：从 $C_3$ 诱导到 $S_3$

设 $H=\langle(123)\rangle\le S_3$，$\omega=e^{2\pi i/3}$，$\psi$ 是 $H$ 的一维特征标，$\psi((123))=\omega$。求 $\operatorname{Ind}_H^{S_3}\psi$。

### 解

$[S_3:H]=2$，陪集代表元取 $e$ 和 $(12)$。用公式 $\operatorname{Ind}\psi(g)=\sum_{\sigma^{-1}g\sigma\in H}\psi(\sigma^{-1}g\sigma)$。

- $g=e$：两个代表元都有贡献，$\operatorname{Ind}\psi(e)=2\psi(e)=2$。
- $g=(123)$：$\sigma=e$ 给出 $\psi((123))=\omega$；$\sigma=(12)$ 给出 $(12)(123)(12)=(132)$，$\psi((132))=\omega^2$。和为 $\omega+\omega^2=-1$。
- $g=(12)$：对换不与 $H$ 中任何元素共轭，$\operatorname{Ind}\psi((12))=0$。

所以 $\operatorname{Ind}\psi=(2,0,-1)$，正是 $S_3$ 标准表示的特征标，诱导表示不可约。

用 Mackey 判别法也能看出：$H$ 正规，$\psi$ 被 $(12)$ 共轭后变成 $\bar\psi$（$(123)\mapsto\omega^2$），$\bar\psi\ne\psi$，所以诱导不可约。相反，$\operatorname{Ind}_H^{S_3}\mathbf 1$ 的特征标是 $(2,0,2)=\mathbf 1+\operatorname{sgn}$，可约。

## 例 2：用互反律分解 $\operatorname{Ind}_{S_3}^{S_4}$

把 $S_3$ 看作 $S_4$ 中固定 $4$ 的子群。分解 $S_3$ 的三个不可约表示 $\mathbf 1,\operatorname{sgn},U$（$U$ 是二维标准表示）到 $S_4$ 的诱导。$S_4$ 的不可约表示记为 $\mathbf 1,\operatorname{sgn},W,V,V'$，维数 $1,1,2,3,3$。

### 解

**第一步：限制表。** $S_3$ 的共轭类 $e,(12),(123)$ 大小为 $1,3,2$。把 $S_4$ 的特征标限制到这三个类上：

| | $e$ | $(12)$ | $(123)$ | 分解 |
| --- | --- | --- | --- | --- |
| $\operatorname{Res}\mathbf 1$ | $1$ | $1$ | $1$ | $\mathbf 1$ |
| $\operatorname{Res}\operatorname{sgn}$ | $1$ | $-1$ | $1$ | $\operatorname{sgn}$ |
| $\operatorname{Res}W$ | $2$ | $0$ | $-1$ | $U$ |
| $\operatorname{Res}V$ | $3$ | $1$ | $0$ | $\mathbf 1\oplus U$ |
| $\operatorname{Res}V'$ | $3$ | $-1$ | $0$ | $\operatorname{sgn}\oplus U$ |

例如 $\langle\operatorname{Res}V,\mathbf 1\rangle=\frac16(3+3\cdot1+0)=1$，$\langle\operatorname{Res}V,U\rangle=\frac16(3\cdot2+0+0)=1$。

**第二步：按列读。** 由 Frobenius 互反律，$V_i$ 在 $\operatorname{Ind}X$ 中的重数等于 $X$ 在 $\operatorname{Res}V_i$ 中的重数：
$$\operatorname{Ind}\mathbf 1=\mathbf 1\oplus V,\qquad\operatorname{Ind}\operatorname{sgn}=\operatorname{sgn}\oplus V',\qquad\operatorname{Ind}U=W\oplus V\oplus V'.$$

**检验。** 维数：$4\cdot1=1+3$，$4\cdot1=1+3$，$4\cdot2=2+3+3$。第一个等式就是“$\{1,2,3,4\}$ 上的置换表示 = 平凡 + 标准”。也可用特征标公式直接核对 $\operatorname{Ind}U$：在 $(123)$ 上，$|C_{S_4}|=3$，$|C_{S_3}|=3$，值为 $3\cdot\frac{-1}{3}=-1$；而 $\chi_W+\chi_V+\chi_{V'}$ 在 $(123)$ 上是 $-1+0+0=-1$。

## 例 3：二面体群与 Mackey 判别法

设 $D_4=\langle r,s\mid r^4=s^2=1,\ srs^{-1}=r^{-1}\rangle$，$H=\langle r\rangle$，$\chi_k$（$k=0,1,2,3$）是 $H$ 的特征标 $\chi_k(r)=i^k$。讨论 $\operatorname{Ind}_H^{D_4}\chi_k$ 的可约性。

### 解

$H$ 是指数 $2$ 的正规子群，$s\notin H$。共轭特征标 $\chi_k^s(r)=\chi_k(s^{-1}rs)=\chi_k(r^{-1})=i^{-k}$，即 $\chi_k^s=\chi_{-k}$。

由 Mackey 判别法，$\operatorname{Ind}\chi_k$ 不可约当且仅当 $\chi_{-k}\ne\chi_k$，即 $i^{2k}\ne1$，即 $k$ 为奇数。

- $k=1,3$：$\operatorname{Ind}\chi_1$ 与 $\operatorname{Ind}\chi_3$ 不可约，并且相等（特征标都是 $\chi_1+\chi_3$ 在 $H$ 上、$0$ 在 $H$ 外）。它在共轭类 $\{1\},\{r,r^3\},\{r^2\},\{s,sr^2\},\{sr,sr^3\}$ 上取值 $2,0,-2,0,0$，范数 $\frac18(4+0+4)=1$。这就是 $D_4$ 唯一的二维不可约表示。
- $k=0,2$：可约。例如 $\operatorname{Ind}\chi_2$ 取值 $2,-2,2,0,0$，范数 $\frac18(4+2\cdot4+4)=2$，是两个一维表示之和：$r\mapsto-1,s\mapsto\pm1$。

一般地，$D_n$ 的二维不可约表示恰是 $\operatorname{Ind}_{C_n}^{D_n}\chi_k$（$k\not\equiv-k\pmod n$），$\chi_k$ 与 $\chi_{-k}$ 给出同一个表示。

# 易错点

- 以为不可约表示的诱导仍然不可约。$\operatorname{Ind}_{\{1\}}^G\mathbf 1$ 是正则表示，$|G|>1$ 时可约。是否不可约要用 Mackey 判别法检查。
- 认为 $\operatorname{Res}\operatorname{Ind}W\cong W$。维数就不对：$\operatorname{Res}\operatorname{Ind}W$ 的维数是 $[G:H]\dim W$。正确的结论是 Mackey 分解，$W$ 只是其中 $s=1$ 的那一项。
- Frobenius 互反律两边的内积在不同的群上：左边在 $G$ 上（除以 $|G|$），右边在 $H$ 上（除以 $|H|$）。
- 使用诱导特征标公式时，把“$g\in H$”与“$g$ 共轭于 $H$ 中的元素”混淆。$H$ 不正规时，$H$ 之外的元素也可能有非零的诱导特征标值。
- 不同的表示可以诱导出同构的表示（如 $\chi_1$ 与 $\chi_3$）。诱导不是单射。

# 题库

## [tf] 难度2
设 $H\le G$。$H$ 的平凡表示诱导到 $G$，得到的是 $G$ 在陪集集合 $G/H$ 上的置换表示。

= 对

### 解析
$\operatorname{Ind}_H^G\mathbf 1=\bigoplus_{\sigma\in G/H}\sigma\cdot\C$，$g$ 把 $\sigma$ 对应的基向量送到 $g\sigma H$ 对应的基向量，没有额外的系数（$H$ 平凡作用）。这正是 $\C[G/H]$。特征标也吻合：$\operatorname{Ind}\mathbf 1(g)=\#\{\sigma:\sigma^{-1}g\sigma\in H\}=\#\{\sigma H:g\sigma H=\sigma H\}$，是不动点个数。

## [tf] 难度2
若 $W$ 是 $H$ 的不可约表示，则 $\operatorname{Ind}_H^GW$ 一定是 $G$ 的不可约表示。

= 错

### 解析
取 $H=\{1\}$，$W=\mathbf 1$：$\operatorname{Ind}W$ 是正则表示 $\C[G]$，含有每个不可约表示 $V_i$ 恰 $\dim V_i$ 次，$|G|>1$ 时可约。Mackey 判别法给出了不可约的充要条件。

## [choice] 难度3
把 $S_3$ 看作 $S_4$ 中固定 $4$ 的子群。$S_3$ 的符号表示诱导到 $S_4$，$\operatorname{Ind}_{S_3}^{S_4}\operatorname{sgn}$ 同构于（记号同例 2）

- (x) $\operatorname{sgn}\oplus V'$
- ( ) $\mathbf 1\oplus V$
- ( ) $\operatorname{sgn}\oplus V$
- ( ) $W\oplus W$

### 解析
由互反律，只需看哪些 $S_4$ 的不可约表示限制到 $S_3$ 后含有 $\operatorname{sgn}$。$\operatorname{Res}\operatorname{sgn}=\operatorname{sgn}$；$\operatorname{Res}V'$ 的特征标是 $(3,-1,0)$，$\langle\operatorname{Res}V',\operatorname{sgn}\rangle=\frac16(3+3+0)=1$；其余三个都不含 $\operatorname{sgn}$（如 $\langle\operatorname{Res}V,\operatorname{sgn}\rangle=\frac16(3-3)=0$）。所以 $\operatorname{Ind}\operatorname{sgn}=\operatorname{sgn}\oplus V'$，维数 $1+3=4$。也可用投影公式：$\operatorname{Ind}(\mathbf 1\otimes\operatorname{Res}\operatorname{sgn})=(\operatorname{Ind}\mathbf 1)\otimes\operatorname{sgn}=(\mathbf 1\oplus V)\otimes\operatorname{sgn}$。

## [fill] 难度3
设 $V_4=\{e,(12)(34),(13)(24),(14)(23)\}\le S_4$，$W$ 是 $S_4$ 的二维不可约表示（特征标在五个共轭类 $e,(12),(12)(34),(123),(1234)$ 上取值 $2,0,2,-1,0$）。$W$ 在 $\operatorname{Ind}_{V_4}^{S_4}\mathbf 1$ 中的重数是 ____

= 2

### 解析
由 Frobenius 互反律，重数等于 $\langle\mathbf 1,\operatorname{Res}_{V_4}W\rangle_{V_4}$。$\chi_W$ 在 $V_4$ 的四个元素上都等于 $2$，所以内积是 $\frac14(2+2+2+2)=2$。实际上 $V_4$ 在 $W$ 上平凡作用，$\operatorname{Res}W=\mathbf 1\oplus\mathbf 1$。完整的分解是 $\operatorname{Ind}_{V_4}^{S_4}\mathbf 1=\mathbf 1\oplus\operatorname{sgn}\oplus W\oplus W$（维数 $6$），即 $S_4/V_4\cong S_3$ 的正则表示的拉回。

## [multi] 难度3
设 $H\le G$，$\chi$ 是 $H$ 的表示 $W$ 的特征标。下列说法正确的有

- (x) $(\operatorname{Ind}_H^G\chi)(1)=[G:H]\,\chi(1)$
- (x) 若 $g$ 不与 $H$ 中任何元素共轭，则 $(\operatorname{Ind}_H^G\chi)(g)=0$
- ( ) $\operatorname{Res}^G_H\operatorname{Ind}_H^GW\cong W$
- (x) 若 $K\le H$，$U$ 是 $K$ 的表示，则 $\operatorname{Ind}_H^G\operatorname{Ind}_K^HU\cong\operatorname{Ind}_K^GU$

### 解析
次数公式 $[G:H]\chi(1)$ 和“不与 $H$ 中元素共轭则值为零”直接来自诱导特征标公式：$g=1$ 时每个陪集贡献 $\chi(1)$；若没有 $\sigma$ 使 $\sigma^{-1}g\sigma\in H$，和为空。$\operatorname{Ind}_H^G\operatorname{Ind}_K^HU\cong\operatorname{Ind}_K^GU$ 是诱导的传递性，由 $\C[G]\otimes_{\C[H]}(\C[H]\otimes_{\C[K]}U)\cong\C[G]\otimes_{\C[K]}U$ 得到。$\operatorname{Res}\operatorname{Ind}W\cong W$ 是错的：左边维数是 $[G:H]\dim W$；由 Mackey 分解，$W$ 只是 $\operatorname{Res}\operatorname{Ind}W$ 的一个直和项。

## [choice] 难度4
设 $D_4=\langle r,s\rangle$ 是 $8$ 阶二面体群，$H=\langle r\rangle\cong\Z/4$，$\chi_k(r)=i^k$（$k=0,1,2,3$）。使 $\operatorname{Ind}_H^{D_4}\chi_k$ 不可约的 $k$ 是

- (x) $k=1,3$
- ( ) $k=0,2$
- ( ) $k=1,2,3$
- ( ) 所有 $k$

### 解析
$H$ 正规，$s$ 的共轭把 $\chi_k$ 变成 $\chi_{-k}$。由 Mackey 判别法，诱导不可约当且仅当 $\chi_k\ne\chi_{-k}$，即 $k\not\equiv-k\pmod4$，即 $k=1,3$。$k=2$ 时 $\chi_2=\chi_{-2}$，$\operatorname{Ind}\chi_2$ 的范数为 $2$，分解成两个一维表示。$D_4$ 只有一个二维不可约表示，$k=1$ 和 $k=3$ 给出的是同一个。

## [open] 难度4
用诱导特征标公式证明 Frobenius 互反律：对 $H$ 的类函数 $\psi$ 与 $G$ 的类函数 $\chi$，有 $\langle\operatorname{Ind}_H^G\psi,\chi\rangle_G=\langle\psi,\operatorname{Res}^G_H\chi\rangle_H$。

### 解析
把 $\psi$ 延拓为 $G$ 上的函数 $\psi^\circ$：在 $H$ 上等于 $\psi$，在 $H$ 外为 $0$。诱导公式写成
$$\operatorname{Ind}\psi(g)=\frac1{|H|}\sum_{x\in G}\psi^\circ(x^{-1}gx).$$
于是
$$\langle\operatorname{Ind}\psi,\chi\rangle_G=\frac1{|G|}\sum_{g\in G}\operatorname{Ind}\psi(g)\overline{\chi(g)}=\frac{1}{|G||H|}\sum_{x\in G}\sum_{g\in G}\psi^\circ(x^{-1}gx)\overline{\chi(g)}.$$
固定 $x$，作变量替换 $y=x^{-1}gx$（$g$ 遍历 $G$ 时 $y$ 也遍历 $G$）。因为 $\chi$ 是类函数，$\chi(g)=\chi(xyx^{-1})=\chi(y)$。所以内层和等于
$$\sum_{y\in G}\psi^\circ(y)\overline{\chi(y)}=\sum_{y\in H}\psi(y)\overline{\chi(y)},$$
它与 $x$ 无关。外层对 $x$ 求和给出因子 $|G|$：
$$\langle\operatorname{Ind}\psi,\chi\rangle_G=\frac{1}{|G||H|}\cdot|G|\sum_{y\in H}\psi(y)\overline{\chi(y)}=\frac1{|H|}\sum_{y\in H}\psi(y)\overline{\chi(y)}=\langle\psi,\operatorname{Res}\chi\rangle_H.$$

## [open] 难度5
设 $H$ 是 $G$ 的指数为 $2$ 的子群，$s\in G\setminus H$，$\chi$ 是 $H$ 的不可约特征标，$\chi^s(h)=\chi(s^{-1}hs)$。证明：（1）$\operatorname{Res}^G_H\operatorname{Ind}_H^G\chi=\chi+\chi^s$；（2）若 $\chi^s\ne\chi$，则 $\operatorname{Ind}_H^G\chi$ 不可约；（3）若 $\chi^s=\chi$，则 $\operatorname{Ind}_H^G\chi=\psi_1+\psi_2$，其中 $\psi_1\ne\psi_2$ 是 $G$ 的不可约特征标，且 $\operatorname{Res}\psi_1=\operatorname{Res}\psi_2=\chi$。

### 解析
指数为 $2$ 的子群是正规的，陪集代表元取 $1,s$。

**（1）** 对 $h\in H$，$1^{-1}h1=h\in H$，$s^{-1}hs\in H$（正规性）。由诱导特征标公式
$$\operatorname{Ind}\chi(h)=\chi(h)+\chi(s^{-1}hs)=\chi(h)+\chi^s(h).$$
注意 $\chi^s$ 也是 $H$ 的不可约特征标：它是表示 $h\mapsto\rho(s^{-1}hs)$ 的特征标，该表示与 $\rho$ 有相同的不变子空间。

**（2）与（3）的共同出发点。** 由 Frobenius 互反律和（1），
$$\langle\operatorname{Ind}\chi,\operatorname{Ind}\chi\rangle_G=\langle\chi,\operatorname{Res}\operatorname{Ind}\chi\rangle_H=\langle\chi,\chi\rangle_H+\langle\chi,\chi^s\rangle_H=1+\langle\chi,\chi^s\rangle_H.$$
$\chi,\chi^s$ 都不可约，所以 $\langle\chi,\chi^s\rangle$ 等于 $1$（相等时）或 $0$（不等时）。

**（2）** 若 $\chi^s\ne\chi$，则 $\langle\operatorname{Ind}\chi,\operatorname{Ind}\chi\rangle=1$，$\operatorname{Ind}\chi$ 不可约。

**（3）** 若 $\chi^s=\chi$，则 $\langle\operatorname{Ind}\chi,\operatorname{Ind}\chi\rangle=2$。写 $\operatorname{Ind}\chi=\sum m_i\psi_i$，$\sum m_i^2=2$，只能是两个不同的不可约特征标各出现一次：$\operatorname{Ind}\chi=\psi_1+\psi_2$。

再由互反律，$\langle\operatorname{Res}\psi_j,\chi\rangle_H=\langle\psi_j,\operatorname{Ind}\chi\rangle_G=1$，所以 $\operatorname{Res}\psi_j$ 含有 $\chi$，$\psi_j(1)\ge\chi(1)$。另一方面 $\psi_1(1)+\psi_2(1)=\operatorname{Ind}\chi(1)=2\chi(1)$。两者结合得 $\psi_1(1)=\psi_2(1)=\chi(1)$，于是 $\operatorname{Res}\psi_j=\chi$。

（例：$G=D_4$，$H=\langle r\rangle$，$\chi_1$ 属于情形（2），$\chi_2$ 属于情形（3）。$G=S_n$，$H=A_n$ 时，这给出 $A_n$ 与 $S_n$ 的不可约表示之间的关系。）
