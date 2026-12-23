---
id: f-nt-padichodge
summary: 用 Fontaine 周期环读懂 $p$ 进 Galois 表示：Hodge–Tate 权、晶体表示与比较定理。
---

# 直觉

复流形上有两种上同调：奇异上同调 $H^n(X,\Q)$ 由闭链组成，de Rham 上同调由微分形式组成。把形式沿闭链积分，就得到两者的同构，但这个同构必须在 $\C$ 里才能写下来。最小的例子是 $\int_{|z|=1}\frac{\dd z}{z}=2\pi i$：形式 $\frac{\dd z}{z}$ 是代数的，闭链是整系数的，它们的配对却是一个超越数，叫作**周期**。

现在把 $\C$ 换成 $p$ 进世界。设 $X$ 是 $\Q_p$ 上的光滑射影簇。奇异上同调的替身是 $p$ 进 étale 上同调 $H^n_{\text{ét}}(X_{\overline{\Q}_p},\Q_p)$，它带有 Galois 群的作用，但看不见 Hodge 数；de Rham 上同调 $H^n_{\mathrm{dR}}(X)$ 有 Hodge 滤过，但 Galois 群在上面什么也不做。两者能不能比较？要比较就得有一个“$p$ 进的 $2\pi i$”，记作 $t$。它是“单位根的对数”，所以 Galois 群应当通过分圆特征作用在它上面：$\sigma(t)=\chi_p(\sigma)\,t$。

麻烦来了：Tate 在 1967 年证明，$\overline{\Q}_p$ 的完备化 $\C_p$ 里除了 $0$ 以外**没有**这样的元素。$\C_p$ 虽然又完备又代数闭，却装不下 $p$ 进周期。Fontaine 的回答是造更大的环：$B_{\mathrm{dR}}$、$B_{\mathrm{cris}}$、$B_{\mathrm{st}}$，让 $t$ 住进去。有了这些**周期环**，两种上同调就能互相换算；反过来，看一个 $p$ 进表示能不能用某个周期环“算清楚”，也就成了给表示分类的尺子。

# 讲解

## 约定

$K$ 是 $\Q_p$ 的有限扩张，$G_K=\operatorname{Gal}(\overline K/K)$，$\C_p$ 是 $\overline K$ 的完备化，$K_0\subset K$ 是 $K$ 中的最大非分歧子域。$V$ 总是有限维 $\Q_p$ 向量空间，带有 $G_K$ 的连续线性作用。$\chi_p$ 是分圆特征，$\Q_p(n)$ 是由 $\chi_p^n$ 给出的一维表示，$V(n)=V\otimes\Q_p(n)$。

**符号约定（全文一致）：分圆特征 $\chi_p$ 的 Hodge–Tate 权是 $+1$。** 文献里也常用相反的约定（$\chi_p$ 的权为 $-1$），那样所有权都要变号。读论文时先查这一条。

| 对象 | 本文约定下的权 | 相反约定下的权 |
| --- | --- | --- |
| $\chi_p$，即 $\Q_p(1)$ | $1$ | $-1$ |
| 椭圆曲线的 $V_pE$ | $0,\ 1$ | $0,\ -1$ |
| $H^n_{\text{ét}}(X_{\overline K},\Q_p)$ | 落在 $-n,\dots,0$ | 落在 $0,\dots,n$ |
| 权 $k\ge2$ 的尖点特征形式的 $\rho_f$（归一化同“伽罗瓦表示”一篇） | $0,\ k-1$ | $0,\ 1-k$ |

## 为什么 $\ell=p$ 特别难

设 $E/\Q_p$ 有好约化。若 $\ell\ne p$，$V_\ell E$ 是非分歧的，全部信息就是一个 Frobenius 矩阵。若 $\ell=p$，$\det V_pE=\chi_p$，而 $\chi_p$ 在惯性群上的像是无限群，所以**即使约化再好，$V_pE$ 也是无限分歧的**。

根源在拓扑：$\ell\ne p$ 时，野惯性群是射 $p$ 群，它在 $\ell$ 进空间上的像只能有限；$\ell=p$ 时没有这个限制，连续表示多得可怕，绝大多数与几何毫无关系。所以需要一套工具做两件事：把“来自几何”的表示挑出来；再用线性代数的数据完整地描述它们。

## 第一层：Hodge–Tate 分解

**定理（Tate，1967）**：$\C_p^{G_K}=K$；对 $n\ne0$，$\C_p(n)^{G_K}=0$，并且 $H^1(G_K,\C_p(n))=0$。

所以不同的“扭转” $\C_p(n)$ 之间没有非零的 $G_K$ 等变映射，也没有非平凡的扩张。若 $\C_p\otimes_{\Q_p}V\cong\bigoplus_n\C_p(n)^{m_n}$，就称 $V$ 是 **Hodge–Tate** 的，$n$ 是它的**权**，$m_n=\dim_K(\C_p(-n)\otimes V)^{G_K}$ 是重数。

**定理（Hodge–Tate 分解；Tate 1967 年处理好约化的阿贝尔簇，Faltings 1988 年证明一般情形）**：$X$ 是 $K$ 上的光滑真簇时，有 $G_K$ 等变的同构

$$\C_p\otimes_{\Q_p}H^n_{\text{ét}}(X_{\overline K},\Q_p)\cong\bigoplus_{i+j=n}\C_p(-j)\otimes_KH^i(X,\Omega^j).$$

这是复几何中 $H^n(X,\C)=\bigoplus H^i(X,\Omega^j)$ 的翻版。它说明 Hodge 数藏在 Galois 作用里：权 $-j$ 的重数恰好是 $\dim H^{n-j}(X,\Omega^j)$。但 Hodge–Tate 权只记得“大小”，忘掉了 Frobenius，也忘掉了滤过的位置，信息远不够还原 $V$。

## Fontaine 的周期环

一般的办法是：选一个带 $G_K$ 作用的 $\Q_p$ 代数 $B$，令

$$D_B(V)=(B\otimes_{\Q_p}V)^{G_K}.$$

对下面的几个环总有 $\dim_{B^{G_K}}D_B(V)\le\dim_{\Q_p}V$。等号成立时称 $V$ 是 **$B$ 容许的**，意思是 $B$ 里的周期足够多，可以把 $V$ 完全“平凡化”。$B$ 上额外的结构会传给 $D_B(V)$，变成可以计算的线性代数数据。

关键元素 $t$ 这样得到：取一列相容的单位根 $\varepsilon=(1,\zeta_p,\zeta_{p^2},\dots)$，它有一个 Teichmüller 型的提升 $[\varepsilon]$，令 $t=\log[\varepsilon]=\sum_{n\ge1}(-1)^{n+1}\frac{([\varepsilon]-1)^n}{n}$。因为 $\sigma(\varepsilon)=\varepsilon^{\chi_p(\sigma)}$，所以 $\sigma(t)=\chi_p(\sigma)t$。

| 周期环 | 结构 | $G_K$ 不变量 | 容许表示称为 |
| --- | --- | --- | --- |
| $B_{\mathrm{HT}}=\bigoplus_n\C_p(n)$ | 分次 | $K$ | Hodge–Tate |
| $B_{\mathrm{dR}}$ | 完备离散赋值域，$t$ 是一致化参数，剩余域 $\C_p$；滤过 $\mathrm{Fil}^i=t^iB_{\mathrm{dR}}^+$ | $K$ | de Rham |
| $B_{\mathrm{cris}}\subset B_{\mathrm{dR}}$ | Frobenius $\varphi$，$\varphi(t)=pt$ | $K_0$ | 晶体（crystalline） |
| $B_{\mathrm{st}}\supset B_{\mathrm{cris}}$ | $\varphi$ 与单值算子 $N$，$N\varphi=p\varphi N$ | $K_0$ | 半稳定（semistable） |

$B_{\mathrm{dR}}$ 看得见滤过，看不见 Frobenius；$B_{\mathrm{cris}}$ 小一些，但带 $\varphi$。两者通过**基本正合列**

$$0\to\Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0$$

互补：$\Q_p$ 就是“Frobenius 固定、并且落在 $\mathrm{Fil}^0$ 里”的那些周期。正因如此，从 $D_{\mathrm{cris}}(V)$ 连同 $\varphi$ 和滤过可以把 $V$ 找回来。

## 比较定理

**定理**：设 $X$ 是 $K$ 上的光滑真簇。

- $C_{\mathrm{dR}}$：$B_{\mathrm{dR}}\otimes_{\Q_p}H^n_{\text{ét}}(X_{\overline K},\Q_p)\cong B_{\mathrm{dR}}\otimes_KH^n_{\mathrm{dR}}(X/K)$，保持 Galois 作用与滤过。取 $G_K$ 不变量，得 $D_{\mathrm{dR}}(H^n_{\text{ét}})=H^n_{\mathrm{dR}}(X/K)$。
- $C_{\mathrm{cris}}$：若 $X$ 有好约化，特殊纤维为 $X_k$，则 $H^n_{\text{ét}}$ 是晶体表示，$D_{\mathrm{cris}}(H^n_{\text{ét}})=H^n_{\mathrm{cris}}(X_k/W(k))[\frac1p]$，$\varphi$ 就是晶体 Frobenius。
- $C_{\mathrm{st}}$：若 $X$ 有半稳定约化，则 $H^n_{\text{ét}}$ 是半稳定表示，$D_{\mathrm{st}}$ 是对数晶体上同调。

这些陈述由 Fontaine（后来与 Jannsen）提出为猜想，Fontaine–Messing、Faltings、Tsuji（1999）、Nizioł 等人先后证明，Beilinson 与 Scholze 又给出了全新的证明；Scholze（2013）把 $C_{\mathrm{dR}}$ 推广到光滑真的刚性解析空间。它们是经过反复检验的定理。

## 表示的层级

$$\text{晶体}\Longrightarrow\text{半稳定}\Longrightarrow\text{de Rham}\Longrightarrow\text{Hodge–Tate}\Longrightarrow\text{一般的 }p\text{ 进表示}.$$

每个箭头都不能反过来：

- **半稳定而非晶体**：Tate 曲线 $\overline{\Q}_p^\times/q^{\Z}$（$|q|<1$）的 $V_p$，对应乘性约化。
- **de Rham 而非半稳定**：像有限的分歧特征。它在一个有限扩张上变平凡，但 $N$ 和 $\varphi$ 在 $K$ 上描述不了它。
- **Hodge–Tate 而非 de Rham**：非分裂扩张 $0\to\Q_p\to V\to\Q_p(1)\to0$。权 $0$ 与 $1$ 不同，由 Tate 定理 $\C_p\otimes V$ 必然分裂，所以它是 Hodge–Tate 的；可是 $B_{\mathrm{dR}}$ 看得出这个扩张没有平凡化。
- **连 Hodge–Tate 都不是**：把 $\chi_p$ 限制到射 $p$ 部分后取“$a$ 次幂”，$a\in\Z_p\setminus\Z$。

**$p$ 进单值定理（Berger，2002，结合 André、Kedlaya、Mebkhout 关于 $p$ 进微分方程的定理）**：$V$ 是 de Rham 的，当且仅当它限制到某个有限扩张 $L/K$ 上是半稳定的。

对椭圆曲线 $E/K$，这个层级正好读出约化类型：$V_pE$ 总是 de Rham 的；$E$ 有好约化当且仅当 $V_pE$ 是晶体的；$E$ 有半稳定约化（好或乘性）当且仅当 $V_pE$ 是半稳定的。在 $\ell\ne p$ 时，“好约化”对应“非分歧”；在 $\ell=p$ 时，正确的替代词是“晶体”。

## 晶体表示就是线性代数

$D=D_{\mathrm{cris}}(V)$ 是 $K_0$ 向量空间，带有半线性的双射 $\varphi$，并且 $D_K=K\otimes_{K_0}D$ 上有递减滤过，称为**滤过 $\varphi$ 模**。在本文约定下，滤过的跳跃点（使 $\mathrm{gr}^iD_K\ne0$ 的 $i$）是 Hodge–Tate 权的**相反数**。例如 $V=\Q_p(1)$（基 $e$）时 $D=K_0\cdot t^{-1}e$，$\varphi$ 乘以 $p^{-1}$，跳跃点是 $-1$。

令 $t_H(D)=\sum_ii\dim_K\mathrm{gr}^iD_K$，$t_N(D)=v_p(\det\varphi)$。称 $D$ 是**弱容许的**，如果

1. $t_H(D)=t_N(D)$；
2. 对每个 $\varphi$ 稳定的 $K_0$ 子空间 $D'$（带诱导滤过），$t_H(D')\le t_N(D')$。

**定理（Colmez–Fontaine，2000）**：$V\mapsto D_{\mathrm{cris}}(V)$ 是晶体表示范畴到弱容许滤过 $\varphi$ 模范畴的等价。

于是，一个庞大的射有限群的连续作用，被一个矩阵加一个滤过取代了。条件 2 说“Newton 多边形在 Hodge 多边形之上”，与向量丛的半稳定性条件极为相似；Fargues–Fontaine 曲线（见“志村簇与局部朗兰兹的几何化”）说明这不是巧合。

## 用在哪里，还有什么不知道

- **Fontaine–Mazur 猜想**：数域的不可约 $p$ 进表示来自几何（即出现在某个代数簇的 étale 上同调中，允许扭转），当且仅当它在有限个素位外非分歧，并且在 $p$ 上方是 de Rham 的。“来自几何推出这两条”是定理，反方向是猜想。$\Q$ 上二维、奇、两个权互异的情形，$p\ge5$ 时已由 Kisin、Emerton、Pan 等人的工作完整证明，$p=3$ 的剩余情形有预印本（Xinyao Zhang，2024 年公布，2026 年修订）；高维情形基本未知。
- **模性提升**：Wiles 的方法要控制表示在 $p$ 处的形变，“在 $p$ 处晶体、权为 $0,1$”正是所需的局部条件。
- **丢番图几何**：Lawrence 与 Venkatesh（2020）用 $p$ 进周期映射给出了 Mordell 猜想的新证明。
- **整系数理论**：上面处处把 $p$ 可逆化了。保留 $\Z_p$ 系数的比较要等到 Bhatt–Morrow–Scholze 与棱镜上同调（见“状似完备空间与棱镜上同调”一篇）。
- **$p$ 进局部朗兰兹**：$\operatorname{GL}_2(\Q_p)$ 的情形由 Colmez 等人建立，其他群仍在探索。

**2026 年下半年的新声明。** 本篇的核心定理（比较定理、Colmez–Fontaine 定理、$p$ 进单值定理）都是经同行评议的定理，与 2026 年的事件无关。相邻的一项声明是：2026 年 10 月 6 日 OpenAI 公布的七百多份 AI 生成手稿中，有一组声称证明了 $\Q$ 上二维 Fontaine–Mazur 猜想在 $p=2$ 时的“奇、权互异”情形（包括所有剩余表示）。它的范围只限于此：不涉及权相等、偶表示或更高维的情形。截至 2026 年 12 月，这组手稿没有附带 Lean 形式化，也没有经过同行评议，属于“已公布、核对尚未完成”的一档，既不能当作定理引用，也不能说这个情形毫无进展。

# 例题

## 例 1：从已知的权算出新的权

设 $E/\Q_p$ 是椭圆曲线，$V=V_pE$。求 $V$、$\det V$、$V\otimes V$、$\operatorname{Sym}^3V$、$H^1_{\text{ét}}(E_{\overline{\Q}_p},\Q_p)$ 的 Hodge–Tate 权，并检查它们彼此相容。

### 解

**第一步，由分解定理求 $H^1$ 的权。** 取 $n=1$：$H^1(E,\mathcal O)$ 贡献 $j=0$，权 $0$，重数 $1$；$H^0(E,\Omega^1)$ 贡献 $j=1$，权 $-1$，重数 $1$。所以 $H^1_{\text{ét}}$ 的权是 $0,-1$。

**第二步，取对偶。** $V_pE$ 是 $H^1_{\text{ét}}$ 的对偶，权变号，得 $V$ 的权为 $0,1$。

**第三步，张量运算。** $\C_p(a)\otimes\C_p(b)=\C_p(a+b)$，所以张量积的权是两两之和，对称幂和外幂的权从基向量读出：

| 表示 | 维数 | 权 |
| --- | --- | --- |
| $V$ | $2$ | $0,1$ |
| $\det V$ | $1$ | $1$ |
| $V\otimes V$ | $4$ | $0,1,1,2$ |
| $\operatorname{Sym}^3V$ | $4$ | $0,1,2,3$ |

**第四步，检查。** Weil 配对给出 $\det V=\chi_p$，权为 $1$，与表中一致。又 $V\otimes V\cong\operatorname{Sym}^2V\oplus\det V$，权为 $\{0,1,2\}\cup\{1\}$，也一致。

若采用相反的约定，表中所有权同时变号，检查照样成立。会出错的只有一种情况：在同一次计算里混用两种约定。

## 例 2：好约化椭圆曲线的滤过 $\varphi$ 模

设 $E/\Q_5$ 有好约化，约化曲线是 $\tilde E:y^2=x^3+x+1$。已知 $\#\tilde E(\F_5)=9$。令 $D=D_{\mathrm{cris}}(H^1_{\text{ét}})$，它是二维 $\Q_5$ 空间。$\mathrm{Fil}^1$ 取哪些直线时，$D$ 是弱容许的？若换成 $\tilde E:y^2=x^3+1$，答案有什么变化？

### 解

**第一步，写出 $\varphi$。** 由 $C_{\mathrm{cris}}$，$\varphi$ 是晶体 Frobenius，特征多项式为 $X^2-a_5X+5$，$a_5=5+1-9=-3$，即 $X^2+3X+5$。

**第二步，求特征值的赋值。** 模 $5$ 分解为 $X(X+3)$，两个根 $0$ 与 $2$ 不同，由 Hensel 引理在 $\Z_5$ 中有两个根 $\alpha\equiv2$、$\beta\equiv0\pmod5$。逐次逼近得 $\alpha\equiv7\pmod{25}$（验证：$49+21+5=75\equiv0$），$\beta=-3-\alpha\equiv15\pmod{25}$。所以 $v_5(\alpha)=0$，$v_5(\beta)=1$。

$\varphi$ 稳定的直线恰有两条：$L_\alpha$（$t_N=0$）与 $L_\beta$（$t_N=1$）。

**第三步，检查弱容许性。** 滤过的跳跃点是 $0$ 与 $1$（即权 $0,-1$ 的相反数），所以 $t_H(D)=1$，而 $t_N(D)=v_5(\alpha\beta)=v_5(5)=1$，条件 1 成立。对 $\varphi$ 稳定的直线 $L'$，$L'=\mathrm{Fil}^1$ 时 $t_H(L')=1$，否则 $t_H(L')=0$。于是：

- $\mathrm{Fil}^1=L_\alpha$：$t_H(L_\alpha)=1>0=t_N(L_\alpha)$，**不允许**；
- $\mathrm{Fil}^1=L_\beta$：$t_H(L_\beta)=1\le1$，$t_H(L_\alpha)=0\le0$，允许，这时 $D$ 分裂成两个一维滤过 $\varphi$ 模的直和，表示也随之分裂；
- $\mathrm{Fil}^1$ 是其他直线：$0\le0$，$0\le1$，允许。

所以除了斜率为 $0$ 的那一条，其余直线都可以。约化曲线只决定 $(D,\varphi)$；同一条 $\tilde E$ 的不同提升 $E$ 给出不同的滤过，从而给出不同的 $p$ 进表示。

**第四步，超奇异的情形。** 对 $y^2=x^3+1$，$5\equiv2\pmod3$ 时 $x\mapsto x^3$ 是 $\F_5$ 上的双射，所以 $\#\tilde E(\F_5)=6$，$a_5=0$，特征多项式 $X^2+5$ 的根赋值为 $\frac12$，不在 $\Q_5$ 中。$D$ 没有 $\varphi$ 稳定的直线，条件 2 自动成立，$\mathrm{Fil}^1$ 取**任何**直线都是弱容许的，得到的二维表示都不可约。对 $\Q_p$ 上好约化的椭圆曲线，普通与超奇异的区别在 $p$ 进表示上就是“可约”与“不可约”的区别。

# 易错点

- **不说明约定就谈 Hodge–Tate 权。** “$V_pE$ 的权是 $0,1$”和“是 $0,-1$”都出现在正规文献里，差别只在 $\chi_p$ 的权取 $1$ 还是 $-1$。同一段推理里混用会得出错误结论。
- **以为好约化推出 $V_pE$ 非分歧。** 那是 $\ell\ne p$ 时的判别法。$\ell=p$ 时 $\det V_pE=\chi_p$ 无限分歧，正确的性质是“晶体”。
- **以为 $\C_p$ 已经够大。** $\C_p$ 代数闭又完备，但 $\C_p(1)^{G_K}=0$，$p$ 进的 $2\pi i$ 不在里面。这正是要引入 $B_{\mathrm{dR}}$ 的原因。
- **把 Hodge–Tate 当成 de Rham。** Hodge–Tate 权都是整数并不保证来自几何；$\Q_p(1)$ 对 $\Q_p$ 的非分裂扩张 $0\to\Q_p\to V\to\Q_p(1)\to0$ 就是反例。
- **弄反不等式 $t_H(D')\le t_N(D')$。** 记忆办法：Newton 多边形在 Hodge 多边形之上，且终点相同。子空间的滤过不能“太深”。

# 题库

## [choice] 难度1
采用“分圆特征 $\chi_p$ 的 Hodge–Tate 权为 $1$”的约定。椭圆曲线 $E/\Q_p$ 的 $V_pE$ 的 Hodge–Tate 权是

- ( ) $1,1$
- ( ) $0,-1$
- (x) $0,1$
- ( ) $\frac12,\frac12$

### 解析
$H^1_{\text{ét}}$ 的权是 $0$（来自 $H^1(\mathcal O)$）和 $-1$（来自 $H^0(\Omega^1)$），$V_pE$ 是它的对偶，权为 $0,1$，两者之和 $1$ 与 $\det V_pE=\chi_p$ 相符。“$0,-1$”是 $H^1_{\text{ét}}$ 的权，或相反约定下 $V_pE$ 的权。“$\frac12,\frac12$”是超奇异情形的 Frobenius 斜率，不是 Hodge–Tate 权（权总是整数）。

## [tf] 难度2
$\C_p$ 中存在非零元素 $x$，使得对所有 $\sigma\in G_{\Q_p}$ 都有 $\sigma(x)=\chi_p(\sigma)x$。

= 错

### 解析
这样的 $x$ 会给出 $\C_p(-1)$ 的一个非零 $G_{\Q_p}$ 不变元素（$x\otimes e_{-1}$，$e_{-1}$ 是 $\Q_p(-1)$ 的基），而 Tate 证明 $\C_p(n)^{G_K}=0$ 对所有 $n\ne0$ 成立。具有这种变换性质的元素 $t$ 住在更大的环 $B_{\mathrm{dR}}^+$ 里，它在剩余域 $\C_p$ 中的像是 $0$。

## [fill] 难度2
采用 $\chi_p$ 的权为 $1$ 的约定。设 $V=V_pE$，则 $\operatorname{Sym}^4V$ 的全部 Hodge–Tate 权（计重数）之和是 ____

= 10

### 解析
$V$ 的权为 $0,1$，$\operatorname{Sym}^4V$ 是五维的，权为 $0,1,2,3,4$，和为 $10$。也可以用行列式检查：$\det\operatorname{Sym}^4V=(\det V)^{10}=\chi_p^{10}$，权为 $10$。

## [choice] 难度2
关于周期元素 $t\in B_{\mathrm{cris}}$，下列哪一项正确？

- ( ) $\varphi(t)=t$，且 $\sigma(t)=\chi_p(\sigma)t$
- (x) $\varphi(t)=pt$，且 $\sigma(t)=\chi_p(\sigma)t$
- ( ) $\varphi(t)=pt$，且 $\sigma(t)=t$
- ( ) $\varphi(t)=t^p$，且 $\sigma(t)=t^{\chi_p(\sigma)}$

### 解析
$t=\log[\varepsilon]$，$\varphi([\varepsilon])=[\varepsilon]^p$，取对数得 $\varphi(t)=pt$；$\sigma([\varepsilon])=[\varepsilon]^{\chi_p(\sigma)}$，取对数得 $\sigma(t)=\chi_p(\sigma)t$。写成乘方的那一项是 $[\varepsilon]$ 满足的规律，取对数之后乘方变成了乘法。若 $\varphi(t)=t$ 又与 $\Q_p$ 的刻画矛盾：$t\in\mathrm{Fil}^0$，它就得属于 $\Q_p$，Galois 作用便是平凡的了。

## [fill] 难度2
设 $A$ 是 $K$ 上的二维阿贝尔簇。采用 $\chi_p$ 的权为 $1$ 的约定，$H^2_{\text{ét}}(A_{\overline K},\Q_p)$ 中 Hodge–Tate 权 $-1$ 的重数是 ____

= 4

### 解析
权 $-j$ 的重数是 $\dim H^{2-j}(A,\Omega^j)$。$j=1$ 时为 $h^{1,1}(A)=\dim H^1(A,\Omega^1)=2\times2=4$。总数检查：$H^2$ 的维数是 $\binom42=6$，权 $0,-1,-2$ 的重数分别为 $1,4,1$，和为 $6$。

## [multi] 难度3
设 $E$ 是 $\Q_p$ 上有好约化的椭圆曲线。下列说法哪些正确？

- (x) 对每个素数 $\ell\ne p$，$V_\ell E$ 在 $p$ 处非分歧
- (x) $V_pE$ 是晶体表示
- ( ) $V_pE$ 在 $p$ 处非分歧
- (x) $V_pE$ 是 Hodge–Tate 表示

### 解析
$\ell\ne p$ 时，好约化等价于非分歧（Néron–Ogg–Shafarevich）。$\ell=p$ 时，好约化等价于晶体，而晶体推出半稳定、de Rham、Hodge–Tate。“$V_pE$ 在 $p$ 处非分歧”不对：它的行列式 $\chi_p$ 在惯性群上的像是 $\Z_p^\times$，是无限群。

## [choice] 难度3
下列哪一个表示是 Hodge–Tate 的，但不是 de Rham 的？

- ( ) 乘性约化的 Tate 曲线的 $V_p$
- ( ) 一个像有限的分歧特征
- (x) 非分裂扩张 $0\to\Q_p\to V\to\Q_p(1)\to0$
- ( ) 好约化椭圆曲线的 $V_p$

### 解析
权 $0$ 与 $1$ 不同，由 Tate 定理 $H^1(G_K,\C_p(-1))=0$，扩张在 $\C_p$ 上分裂，所以是 Hodge–Tate 的；但它在 $B_{\mathrm{dR}}$ 上不分裂，不是 de Rham 的。Tate 曲线给出的是另一个方向的扩张 $0\to\Q_p(1)\to V\to\Q_p\to0$，它是半稳定的，因而是 de Rham 的。像有限的特征在有限扩张上平凡，是潜在晶体的，也是 de Rham 的。好约化的 $V_pE$ 是晶体的。

## [fill] 难度3
设 $D$ 是 $\Q_3$ 上的二维弱容许滤过 $\varphi$ 模，$\varphi$ 的特征多项式是 $X^2+3X+27$，滤过的跳跃点是 $0$ 与 $k$，每个跳跃点处的分次部分都是一维的。那么 $k=$ ____

= 3

### 解析
弱容许要求 $t_H(D)=t_N(D)$。$t_N(D)=v_3(\det\varphi)=v_3(27)=3$，$t_H(D)=0+k$，所以 $k=3$。由 Newton 多边形可知两个特征值的赋值是 $1$ 与 $2$（和为 $3$，且一次项系数的赋值是 $1$）。对应的晶体表示在“$\chi_p$ 的权为 $1$”的约定下，权为 $0$ 与 $-3$。

## [choice] 难度4
设 $E/\Q_p$ 有普通的好约化，$D=D_{\mathrm{cris}}(H^1_{\text{ét}})$，$L_0,L_1\subset D$ 分别是 $\varphi$ 的特征值为 $p$ 进单位、赋值为 $1$ 的特征直线。关于一维子空间 $\mathrm{Fil}^1$ 的位置，弱容许性要求

- (x) $\mathrm{Fil}^1\ne L_0$，此外没有限制
- ( ) $\mathrm{Fil}^1\ne L_1$，此外没有限制
- ( ) $\mathrm{Fil}^1$ 必须等于 $L_1$
- ( ) $\mathrm{Fil}^1$ 可以是任何直线

### 解析
对 $\varphi$ 稳定的直线 $L$，要求 $t_H(L)\le t_N(L)$。若 $\mathrm{Fil}^1=L_0$，则 $t_H(L_0)=1>0=t_N(L_0)$，违反条件。若 $\mathrm{Fil}^1=L_1$，则 $t_H(L_1)=1\le1$，允许，这时表示分裂成两个特征的直和。其他位置两条直线的 $t_H$ 都是 $0$，也允许。“可以是任何直线”是超奇异且特征多项式在 $\Q_p$ 上不可约时的结论。

## [tf] 难度3
设 $X$ 是 $\Q_p$ 上的光滑射影簇。即使 $X$ 没有好约化，$H^n_{\text{ét}}(X_{\overline{\Q}_p},\Q_p)$ 仍然是 de Rham 表示。

= 对

### 解析
比较定理 $C_{\mathrm{dR}}$ 只要求 $X$ 光滑且真，对约化没有任何要求。好约化时结论可以加强为“晶体”，半稳定约化时加强为“半稳定”。正因为来自几何的表示总是 de Rham 的，Fontaine–Mazur 猜想才把“de Rham”（连同“在有限个素位外非分歧”）作为判别来自几何的条件。

## [open] 难度4
设 $V=\Q_p(1)$，基为 $e$。（1）算出 $D_{\mathrm{dR}}(V)$ 和滤过的跳跃点；（2）算出 $D_{\mathrm{cris}}(V)$ 上的 $\varphi$，并验证 $t_H=t_N$；（3）说明怎样从 $D_{\mathrm{cris}}(V)$ 找回 $V$。

### 解析
参考解答：（1）$B_{\mathrm{dR}}\otimes V$ 的元素写成 $b\otimes e$，$\sigma(b\otimes e)=\sigma(b)\chi_p(\sigma)\otimes e$。它不变当且仅当 $\sigma(b)=\chi_p(\sigma)^{-1}b$。$b=t^{-1}$ 满足这一条；若 $b$ 是任一解，则 $bt$ 是 $G_K$ 不变的，$bt\in B_{\mathrm{dR}}^{G_K}=K$。所以 $D_{\mathrm{dR}}(V)=K\cdot t^{-1}\otimes e$，是一维的，$V$ 是 de Rham 的。因为 $t^{-1}\in\mathrm{Fil}^{-1}\setminus\mathrm{Fil}^0$，跳跃点是 $-1$，恰好是权 $1$ 的相反数。

（2）$t^{-1}\in B_{\mathrm{cris}}$，同样的计算给出 $D_{\mathrm{cris}}(V)=K_0\cdot t^{-1}\otimes e$，$V$ 是晶体的。$\varphi$ 在 $V$ 上平凡，$\varphi(t^{-1}\otimes e)=p^{-1}t^{-1}\otimes e$，所以 $t_N=v_p(p^{-1})=-1$；$t_H=(-1)\times1=-1$。两者相等。

（3）一般的公式是 $V=\{x\in B_{\mathrm{cris}}\otimes_{K_0}D:\varphi(x)=x,\ x\in\mathrm{Fil}^0\}$。这里 $x=b\,t^{-1}\otimes e$，$\varphi(x)=x$ 要求 $\varphi(b)=pb$，$x\in\mathrm{Fil}^0$ 要求 $b\in\mathrm{Fil}^1$。令 $b=ct$，得 $\varphi(c)=c$，$c\in\mathrm{Fil}^0$，由基本正合列 $c\in\Q_p$。于是 $x=c\otimes e$，$c\in\Q_p$，正好找回 $V=\Q_p\cdot e$，Galois 群通过 $\chi_p$ 作用。
