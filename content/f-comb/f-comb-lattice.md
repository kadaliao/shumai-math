---
id: f-comb-lattice
summary: 格的好基与坏基：LLL 算法的多项式时间近似、最短向量问题的困难性，以及建立在 LWE 上的后量子密码。
---

# 直觉

在平面上取两个不共线的向量，它们的全部整系数组合构成一个**格**：一片规则排列的点。同一个格可以由许多组基生成，有的基又短又接近正交（“好基”），有的基又长又几乎平行（“坏基”）。例如 $(19,2)$ 与 $(15,1)$ 生成的格，其实就是 $(1,3)$ 与 $(3,-2)$ 生成的格；从坏基出发，并不容易一眼看出格里有长度只有 $\sqrt{10}$ 的向量。

在二维，Lagrange 与 Gauss 早就给出了把坏基化为好基的算法，它类似于求最大公约数的辗转相除。维数升高后，**最短向量问题**（SVP）迅速变难：已知的精确算法都需要指数时间。1982 年，A. K. Lenstra、H. W. Lenstra 与 Lovász 提出 **LLL 算法**：它在多项式时间内找到一个格向量，长度不超过最短向量的 $2^{(n-1)/2}$ 倍。这个因子在高维中是天文数字，但它足以完成许多原本无从下手的任务：分解有理系数多项式、破解背包密码、求代数数的极小多项式、找多项式模 $N$ 的小根。

反过来，“近似因子只是多项式时也找不到短向量”被当作一个困难性假设，成为今天**后量子密码**的基础：美国 NIST 在 2024 年发布的密钥封装标准 ML-KEM 与签名标准 ML-DSA，安全性都归结为模格上的**带误差学习问题**（LWE）。量子计算机能用 Shor 算法破解 RSA 与椭圆曲线，却还没有人知道如何有效地解格问题。

# 讲解

## 格、基与行列式

设 $b_1,\dots,b_n\in\R^m$ 线性无关，矩阵 $B=(b_1,\dots,b_n)$。它们生成的**格**是

$$\mathcal L(B)=\{Bz:z\in\Z^n\}.$$

两组基 $B,B'$ 生成同一个格，当且仅当 $B'=BU$，$U$ 是整数矩阵且 $\det U=\pm1$（**幺模矩阵**）。所以 $\det\mathcal L=\sqrt{\det(B^{\mathsf T}B)}$（满秩方阵时就是 $\lvert\det B\rvert$）与基的选取无关，它是基本平行体的体积，也就是 g-nt-minkowski 中的 covolume。

**最短向量长度** $\lambda_1(\mathcal L)=\min\{\lVert v\rVert:v\in\mathcal L,\ v\ne0\}$。Minkowski 凸体定理给出上界 $\lambda_1\le\sqrt n\,(\det\mathcal L)^{1/n}$。最优的常数是 **Hermite 常数** $\gamma_n=\sup_{\mathcal L}\lambda_1^2/(\det\mathcal L)^{2/n}$，它等价于最优格堆积密度（f-comb-sphere）：$\gamma_2=\frac{2}{\sqrt3}$（正六边形格），$\gamma_8=2$（$E_8$），$\gamma_{24}=4$（Leech 格），一般地 $\gamma_n$ 只知道 $n\le8$ 与 $n=24$ 的精确值，渐近地 $\gamma_n=\Theta(n)$。

**Gram–Schmidt 正交化** 是理解基的“质量”的工具：

$$b_i^*=b_i-\sum_{j<i}\mu_{ij}b_j^*,\qquad\mu_{ij}=\frac{\langle b_i,b_j^*\rangle}{\langle b_j^*,b_j^*\rangle}.$$

$b_i^*$ 依赖于基的顺序，不在格中，但有 $\det\mathcal L=\prod_i\lVert b_i^*\rVert$，以及一条关键的下界：

$$\lambda_1(\mathcal L)\ \ge\ \min_i\lVert b_i^*\rVert.$$

证明：设 $v=\sum_iz_ib_i\ne0$，$k$ 是满足 $z_k\ne0$ 的最大下标。$b_k^*$ 与 $b_1,\dots,b_{k-1}$ 正交，且 $\langle b_k,b_k^*\rangle=\lVert b_k^*\rVert^2$，所以 $\langle v,b_k^*\rangle=z_k\lVert b_k^*\rVert^2$。由 Cauchy–Schwarz，$\lVert v\rVert\ge\lvert z_k\rvert\lVert b_k^*\rVert\ge\lVert b_k^*\rVert$。

好基的 Gram–Schmidt 长度下降得慢（$\lVert b_i^*\rVert$ 彼此相差不大），坏基的下降得快：乘积固定为 $\det\mathcal L$，前面的很长，后面的就很短。

## 格上的计算问题

- **SVP**：给定基，求长度为 $\lambda_1$ 的非零格向量。**SVP$_\gamma$**：求长度不超过 $\gamma\lambda_1$ 的非零格向量。**GapSVP$_\gamma$**：判定 $\lambda_1\le1$ 还是 $\lambda_1>\gamma$（承诺二者之一成立）。
- **CVP**：给定基与目标点 $t$，求离 $t$ 最近的格点。**BDD**（有界距离解码）是 $t$ 离格很近时的 CVP，解唯一。
- **SIVP$_\gamma$**：求 $n$ 个线性无关的格向量，最长的不超过 $\gamma\lambda_n$。

近似因子 $\gamma$ 是关键参数：$\gamma$ 越大问题越容易。下面会看到，$\gamma$ 从常数到多项式再到指数，问题的已知复杂性跨越了 NP 困难、“密码学困难”与多项式时间可解三个区域。

## LLL 算法

固定 $\frac14<\delta<1$（经典取法 $\delta=\frac34$）。基 $b_1,\dots,b_n$ 称为 **$\delta$-LLL 约化的**，如果

1. **长度约化**：$\lvert\mu_{ij}\rvert\le\frac12$ 对一切 $j<i$；
2. **Lovász 条件**：$\delta\lVert b_{k-1}^*\rVert^2\le\lVert b_k^*\rVert^2+\mu_{k,k-1}^2\lVert b_{k-1}^*\rVert^2$ 对 $k=2,\dots,n$。

Lovász 条件的右边是 $b_k$ 在 $b_1,\dots,b_{k-2}$ 的正交补上投影的长度平方，所以它说：交换 $b_{k-1}$ 与 $b_k$ 不会使第 $k-1$ 个 Gram–Schmidt 向量缩短到原来的 $\sqrt\delta$ 倍以下。

**保证。** 记 $\alpha=\frac{1}{\delta-1/4}$（$\delta=\frac34$ 时 $\alpha=2$）。由两个条件，$\lVert b_k^*\rVert^2\ge(\delta-\mu_{k,k-1}^2)\lVert b_{k-1}^*\rVert^2\ge(\delta-\frac14)\lVert b_{k-1}^*\rVert^2$，即 $\lVert b_{k-1}^*\rVert^2\le\alpha\lVert b_k^*\rVert^2$。逐步推出 $\lVert b_1\rVert^2=\lVert b_1^*\rVert^2\le\alpha^{i-1}\lVert b_i^*\rVert^2$ 对每个 $i$ 成立，于是

$$\lVert b_1\rVert\le\alpha^{(n-1)/2}\min_i\lVert b_i^*\rVert\le\alpha^{(n-1)/2}\lambda_1,\qquad\lVert b_1\rVert\le\alpha^{(n-1)/4}(\det\mathcal L)^{1/n}.$$

第二式由 $\lVert b_1\rVert^{2n}\le\prod_i\alpha^{i-1}\lVert b_i^*\rVert^2=\alpha^{n(n-1)/2}(\det\mathcal L)^2$ 得到。$\delta=\frac34$ 时就是 $\lVert b_1\rVert\le2^{(n-1)/2}\lambda_1$ 与 $\lVert b_1\rVert\le2^{(n-1)/4}(\det\mathcal L)^{1/n}$。

**算法。** 置 $k=2$。重复：

- 对 $j=k-1,\dots,1$，用 $b_k\leftarrow b_k-\lfloor\mu_{kj}\rceil b_j$ 做长度约化（$\lfloor\cdot\rceil$ 为四舍五入到最近整数）；
- 若 Lovász 条件在 $k$ 处成立，$k\leftarrow k+1$；否则交换 $b_{k-1},b_k$，$k\leftarrow\max(k-1,2)$；

直到 $k>n$。

**为什么会停。** 令 $d_i=\prod_{j\le i}\lVert b_j^*\rVert^2$（前 $i$ 个向量张成的子格的行列式平方），$D=\prod_{i=1}^{n-1}d_i$。长度约化不改变任何 $b_j^*$，所以不改变 $D$；在 $k$ 处交换只改变 $d_{k-1}$，并且新的 $\lVert b_{k-1}^*\rVert^2$ 是旧的 $\lVert b_k^*\rVert^2+\mu_{k,k-1}^2\lVert b_{k-1}^*\rVert^2$，小于旧值的 $\delta$ 倍，于是 $D$ 至少乘以 $\delta$。对整数格，每个 $d_i$ 是正整数（Gram 矩阵子式），$D\ge1$；初始 $D\le\max_i\lVert b_i\rVert^{n(n-1)}$。所以交换次数不超过 $\log_{1/\delta}D_{\text{初}}=O(n^2\log\max\lVert b_i\rVert)$。再控制中间有理数的位数，就得到多项式时间。

**实际表现与改进。** LLL 在实践中远好于最坏情形的保证：实验中 $\lVert b_1\rVert/(\det\mathcal L)^{1/n}$ 约为 $1.02^n$（Gama–Nguyen，2008），而理论上界约为 $1.075^n$（$\delta\to1$ 时为 $(4/3)^{(n-1)/4}$）。**BKZ** 算法（Schnorr）把 LLL 中“相邻两个向量”的局部条件换成“相邻 $\beta$ 个向量组成的块中精确求最短向量”，块越大近似因子越好，代价是块内的指数时间。密码分析中评估格方案的安全性，主要就是估计 BKZ 需要多大的块。

**精确算法。** 枚举（Kannan，1983）需要 $2^{O(n\log n)}$ 时间；筛法（Ajtai–Kumar–Sivakumar，2001）需要 $2^{O(n)}$ 时间与空间，目前可证明的最好时间是 $2^{n+o(n)}$（Aggarwal–Dadush–Regev–Stephens-Davidowitz，2015）；启发式筛法约 $2^{0.292n}$（Becker–Ducas–Gama–Laarhoven，2016），量子启发式算法的指数略小一些。

**应用。** 有理系数多项式的因式分解（LLL 论文的原始目的）；固定维数的整数规划可在多项式时间内求解（H. W. Lenstra，1983）；低密度的子集和问题与 Merkle–Hellman 背包密码被攻破；Coppersmith（1996）用 LLL 求多项式模 $N$ 的小根，由此得到对 RSA 的一系列部分密钥泄露攻击；整数关系的寻找（例如由一个实数的高精度近似值求出它的极小多项式）。

## 困难性的版图

| 近似因子 $\gamma$ | 已知结论 |
| --- | --- |
| $1$（精确 SVP） | 在随机归约下 NP 困难（Ajtai，1998） |
| 任意常数 | 在随机归约下 NP 困难（Micciancio 2001 到 $\sqrt2$；Khot 2005 到任意常数） |
| $2^{(\log n)^{1-\varepsilon}}$ | 在更强的复杂性假设下 NP 困难（Haviv–Regev） |
| $\sqrt{n}$ | GapSVP 属于 $\mathrm{NP}\cap\mathrm{coNP}$（Aharonov–Regev，2005），因而不太可能 NP 困难 |
| $\mathrm{poly}(n)$ | 不知道 NP 困难，也没有多项式时间算法（包括量子算法）：**密码学用的就是这一段** |
| $2^{O(n\log\log n/\log n)}$ | 多项式时间可解（Schnorr 的分块约化结合 Ajtai–Kumar–Sivakumar 筛法） |

CVP 在确定性归约下就是 NP 困难的（van Emde Boas，1981），近似到 $n^{c/\log\log n}$ 倍也是（Dinur–Kindler–Raz–Safra）；2026 年 8 月 1 日 OpenAI 公布的十项结果中有一项声称，欧氏 CVP 近似到 $n^{1/400}$ 这样的多项式倍仍是 NP 困难的（由 3SAT 直接归约），附 Lean 形式化，未经同行评议。SVP 在欧氏范数下能否用确定性归约证明 NP 困难，是一个长期的公开问题。2025 年 10 月，Hair 与 Sahai 的预印本对 $\ell_p$（$p>2$）范数给出了确定性归约（并且近似到 $2^{(\log n)^{1-\varepsilon}}$ 倍也是 NP 困难的）。欧氏范数方面，Wan 在 2026 年 3 月的预印本（7 月扩充修订）声称精确 SVP（以及小于 $\sqrt2$ 的常数因子近似）在确定性归约下是 NP 困难的，8 月的预印本（9 月大幅修订）又声称推广到任意常数因子；截至 2026 年 12 月均未经同行评议。

注意 $\sqrt n$ 一行的意义：密码学用到的多项式近似因子不能指望被证明是 NP 困难的（否则 $\mathrm{NP}=\mathrm{coNP}$ 的某种形式会成立）。格密码的安全性因此是一个**假设**，不是一个可以由 $\mathrm{P}\ne\mathrm{NP}$ 推出的定理。

## SIS、LWE 与最坏情形到平均情形

**SIS**（Ajtai，1996）：给定均匀随机的 $A\in\Z_q^{n\times m}$，求非零的短整数向量 $z$ 使 $Az\equiv0\pmod q$。Ajtai 证明：若能以不可忽略的概率解随机 SIS 实例，就能在**每一个** $n$ 维格上近似求解 SIVP。这是第一个“平均情形困难性由最坏情形困难性保证”的密码学构造，直接给出抗碰撞哈希函数。

**LWE**（Regev，2005；2018 年 Gödel 奖）：固定秘密 $s\in\Z_q^n$，样本是 $(a_i,\ b_i=\langle a_i,s\rangle+e_i\bmod q)$，$a_i$ 均匀随机，$e_i$ 取自宽度约 $\alpha q$ 的离散高斯分布。**搜索 LWE** 要求 $s$；**判定 LWE** 要求区分这样的样本与均匀随机的 $(a_i,b_i)$。没有噪声时这是高斯消元；有了噪声，已知最好的算法都是指数时间的。把样本写成 $b=As+e$，$b$ 是 $q$-元格 $\{Ax\bmod q\}$ 附近的一个点，求 $s$ 就是一个 BDD 问题。

Regev 证明了**量子**归约：若能解 LWE（$\alpha q\ge2\sqrt n$），就能在最坏情形下用量子算法近似求解 GapSVP 与 SIVP，近似因子 $\tilde O(n/\alpha)$。Peikert（2009）与 Brakerski–Langlois–Peikert–Regev–Stehlé（2013）给出了经典归约（参数上有所损失）。

**Regev 加密**（单比特，例 3 有一个玩具版本）：

- 公钥：$A\in\Z_q^{m\times n}$ 与 $b=As+e$；私钥 $s$。
- 加密 $\mu\in\{0,1\}$：随机取 $r\in\{0,1\}^m$，密文 $u=A^{\mathsf T}r$，$v=\langle b,r\rangle+\mu\lfloor\frac q2\rfloor$。
- 解密：计算 $v-\langle u,s\rangle=\langle e,r\rangle+\mu\lfloor\frac q2\rfloor\pmod q$，离 $0$ 近输出 $0$，离 $\frac q2$ 近输出 $1$。只要 $\lvert\langle e,r\rangle\rvert<\frac q4$，解密就正确。
- 安全性：在判定 LWE 假设下 $(A,b)$ 看起来是均匀随机的，再由剩余哈希引理，$(u,\langle b,r\rangle)$ 看起来也是均匀随机的，$\mu$ 被完全掩盖。

**环与模的版本。** 无结构的 LWE 公钥很大（$m\times n$ 矩阵）。**环 LWE**（Lyubashevsky–Peikert–Regev，2010）把 $\Z_q^n$ 换成多项式环 $R_q=\Z_q[x]/(x^n+1)$，**模 LWE**（Langlois–Stehlé）用秩为 $k$ 的 $R_q$-模，在效率与“结构带来的风险”之间折中。ML-KEM 用的就是模 LWE：$n=256$，$q=3329$，秩 $k=2,3,4$ 分别对应三个安全级别。它们的最坏情形归约只针对“理想格”与“模格”这类有结构的格。

## 标准化与 2026 年的状态

**NIST 后量子标准**（与 f-cs-crypto 一致）：2024 年 8 月 13 日发布 FIPS 203（ML-KEM，源自 CRYSTALS-Kyber）、FIPS 204（ML-DSA，源自 CRYSTALS-Dilithium）、FIPS 205（SLH-DSA，基于哈希，源自 SPHINCS+）。基于 NTRU 格的签名 FN-DSA（源自 Falcon）计划作为 FIPS 206 发布。2025 年 3 月 NIST 选定基于编码的 HQC 作为备用的密钥封装方案，以免所有鸡蛋都放在格这一个篮子里。截至 2026 年 12 月，这两项都还在标准化过程中，正式标准尚未发布。

**经同行评议并被普遍接受的定理**：LLL 的多项式时间与 $2^{(n-1)/2}$ 保证；上表中的 NP 困难性与 $\mathrm{NP}\cap\mathrm{coNP}$ 结果；Ajtai、Regev 的最坏情形到平均情形归约。

**被推翻的声明是常态。** 2024 年 4 月，Yilei Chen 公布了一个声称对某些参数的 LWE 有多项式时间量子算法的预印本，一周多后作者在更新中承认，证明中有一个他不知道如何修补的错误。格问题的“容易”声明需要特别仔细的核对。

**2026 年下半年的新声明**（第 3 档：已公布、核对尚未完成）：

- **小秩模 LWE 的量子算法（Anthropic，2026 年 11 月 30 日）。** 四篇由其内部模型得到的论文连同 Lean 形式化。主结论之一：存在一个量子程序，对每个固定的秩 $r$、充分大的二次幂次数 $n$、满足 $11\,r\cdot\text{噪声}^2\cdot n\le q\le2^n$ 的模数，以及几乎所有的矩阵，在 $2^{c\,r^8(\log_2n)^2}$ 步内解搜索模 LWE。对固定的秩这是拟多项式时间，但常数 $c$ 巨大，论文自称“星系级”算法，发布方说明它对 ML-KEM 与 ML-DSA 的参数并不实用。另外几篇声称了若干归约：近似搜索 SVP 归约到 SIS 与 SIVP（量子地归约到 LWE 与 GapSVP）、对偶攻击的逆命题、由 GapSVP$_{\tilde O(n)}$ 经典地构造公钥加密。据发布方说明，Lean 中的陈述是否忠实于论文“由读者判断”，已有 AI 读者做过比对；截至 2026 年 12 月没有同行评议。
- **欧氏 SVP 的确定性 NP 困难性（Wan，2026 年 3 月与 8 月的预印本）**，见上。
- **欧氏 CVP 的多项式因子 NP 困难性（OpenAI，2026 年 8 月 1 日）**，见上。它的因子 $n^{1/400}$ 远小于 $\sqrt n$，与上表中 $\sqrt n$ 一行并不矛盾。
- 2026 年 12 月 OpenAI 与 Anthropic 关于“部分密码技术存在数学弱点”的联合声明未公开细节，并称与上述格论文无关、不影响 NIST 后量子标准（见 f-cs-crypto）。

形式化验证保证的是“从 Lean 中写下的定义与陈述出发，推导无误”；定义（例如量子机器模型、运行时间的计法）与陈述是否与论文、与密码学界通常的定义一致，需要专家核对。即便这些结果全部成立，ML-KEM 的现行参数也不会因此被实际攻破，但“小秩模格是否比无结构的格更弱”这一长期的担忧会变得具体。

**仍然公开的问题**：$\mathrm{poly}(n)$ 近似的 SVP 是否有（量子）多项式时间算法；欧氏 SVP 的确定性 NP 困难性（若 Wan 的声明成立则解决）；理想格、模格上的问题是否严格比一般格容易；启发式筛法的指数 $0.292$ 能否改进。

# 例题

## 例 1：二维 LLL 的手算

对基 $b_1=(19,2)$，$b_2=(15,1)$ 运行 $\delta=\frac34$ 的 LLL 算法，并证明输出的第一个向量是最短向量。

### 解

二维中长度约化后 $\lVert b_2^*\rVert^2+\mu_{21}^2\lVert b_1^*\rVert^2=\lVert b_2\rVert^2$，Lovász 条件化为 $\lVert b_2\rVert^2\ge\frac34\lVert b_1\rVert^2$。行列式 $\lvert19\cdot1-2\cdot15\rvert=11$ 始终不变。

| 步骤 | $\mu_{21}$ | 长度约化后的 $b_2$ | Lovász 条件 | 动作 |
| --- | --- | --- | --- | --- |
| 1 | $\frac{287}{365}\approx0.79$ | $b_2-b_1=(-4,-1)$ | $17<\frac34\cdot365$ | 交换 |
| 2 | $\frac{-78}{17}\approx-4.59$ | $b_2+5b_1=(-1,-3)$ | $10<\frac34\cdot17$ | 交换 |
| 3 | $\frac{7}{10}$ | $b_2-b_1=(-3,2)$ | $13\ge\frac34\cdot10$ | 结束 |

第 1 步时 $b_1=(19,2)$，$b_2=(15,1)$，$\mu_{21}=\frac{19\cdot15+2\cdot1}{19^2+2^2}$；交换后 $b_1=(-4,-1)$，$b_2=(19,2)$；第 2 步交换后 $b_1=(-1,-3)$，$b_2=(-4,-1)$。输出 $b_1=(-1,-3)$，$b_2=(-3,2)$，验证 $\lvert(-1)\cdot2-(-3)(-3)\rvert=11$。

**最短性的证明。** $b_1^*=b_1$，$\lVert b_1^*\rVert^2=10$；$\lVert b_2^*\rVert^2=\frac{(\det\mathcal L)^2}{\lVert b_1^*\rVert^2}=\frac{121}{10}$。由 $\lambda_1\ge\min_i\lVert b_i^*\rVert=\sqrt{10}$，而 $\lVert b_1\rVert=\sqrt{10}$，所以 $b_1$ 是最短向量，$\lambda_1=\sqrt{10}$。这与 Hermite 界 $\lambda_1^2\le\frac{2}{\sqrt3}\cdot11\approx12.7$ 相容。用原来的基表示，$(1,3)=4b_1-5b_2$（$4\cdot19-5\cdot15=1$，$4\cdot2-5\cdot1=3$）。

**势函数。** 二维时 $D=d_1=\lVert b_1^*\rVert^2$，三次的值依次为 $365\to17\to10$：每次交换都至少乘以 $\frac34$，这正是终止性证明中的机制。

## 例 2：三维的例子与 Gram–Schmidt 证书

对 $b_1=(1,1,1)$，$b_2=(-1,0,2)$，$b_3=(3,5,6)$ 运行 $\delta=\frac34$ 的 LLL，并由输出的 Gram–Schmidt 长度确定 $\lambda_1$。

### 解

$\det\mathcal L=\lvert\det B\rvert=3$。

**$k=2$。** $\mu_{21}=\frac{-1+0+2}{3}=\frac13$，不需约化。$\lVert b_2^*\rVert^2+\mu_{21}^2\lVert b_1^*\rVert^2=\lVert b_2\rVert^2=5\ge\frac34\cdot3$，条件成立，$k=3$。

**$k=3$。** $b_2^*=b_2-\frac13b_1=(-\frac43,-\frac13,\frac53)$，$\lVert b_2^*\rVert^2=\frac{14}{3}$。$\mu_{32}=\frac{\langle b_3,b_2^*\rangle}{14/3}=\frac{13/3}{14/3}=\frac{13}{14}$，取整为 $1$：$b_3\leftarrow b_3-b_2=(4,5,4)$。再 $\mu_{31}=\frac{13}{3}$，取整为 $4$：$b_3\leftarrow(4,5,4)-4b_1=(0,1,0)$。此时 $\lVert b_3^*\rVert^2=\frac{9}{3\cdot14/3}=\frac{9}{14}$，$\mu_{32}=\frac{-1/3}{14/3}=-\frac1{14}$，Lovász 条件右边 $\frac9{14}+\frac{1}{196}\cdot\frac{14}{3}=\frac23$，小于 $\frac34\cdot\frac{14}{3}=\frac72$，交换：$(1,1,1),(0,1,0),(-1,0,2)$，$k=2$。

**$k=2$。** $\mu_{21}=\frac13$，不需约化；$\lVert b_2\rVert^2=1<\frac34\cdot3$，交换：$(0,1,0),(1,1,1),(-1,0,2)$。再做 $k=2$：$\mu_{21}=1$，$b_2\leftarrow(1,1,1)-(0,1,0)=(1,0,1)$；$\lVert b_2\rVert^2=2\ge\frac34$，$k=3$。

**$k=3$。** $b_1^*=(0,1,0)$，$b_2^*=(1,0,1)$（已与 $b_1^*$ 正交）。$\mu_{31}=0$，$\mu_{32}=\frac{-1+2}{2}=\frac12$，满足 $\lvert\mu\rvert\le\frac12$，不需约化。$b_3^*=(-1,0,2)-\frac12(1,0,1)=(-\frac32,0,\frac32)$，$\lVert b_3^*\rVert^2=\frac92$。Lovász：$\frac92+\frac14\cdot2=5\ge\frac34\cdot2$，成立，结束。

输出 $(0,1,0),(1,0,1),(-1,0,2)$，Gram–Schmidt 长度平方为 $1,2,\frac92$，乘积 $9=(\det\mathcal L)^2$。由 $\lambda_1\ge\min\lVert b_i^*\rVert=1=\lVert b_1\rVert$，得 $\lambda_1=1$。这次输出的 Gram–Schmidt 长度是**递增**的，下界恰好由 $b_1^*$ 取到，所以能直接确认最短向量；一般高维的 LLL 输出不一定有这种性质，只能得到 $2^{(n-1)/2}$ 的保证。

## 例 3：一个玩具版的 Regev 加密

取 $q=23$，$n=2$，$m=4$，私钥 $s=(3,5)$。公钥矩阵的行为 $(4,11),(7,2),(15,9),(20,6)$，噪声 $e=(1,-1,0,1)$。（1）求 $b$；（2）用 $r=(1,0,1,1)$ 分别加密 $\mu=0$ 与 $\mu=1$；（3）解密并说明为什么正确。

### 解

（1）$\langle a_1,s\rangle=12+55=67\equiv21$，加 $1$ 得 $22$；$\langle a_2,s\rangle=21+10=31\equiv8$，减 $1$ 得 $7$；$\langle a_3,s\rangle=45+45=90\equiv21$，加 $0$ 得 $21$；$\langle a_4,s\rangle=60+30=90\equiv21$，加 $1$ 得 $22$。所以 $b=(22,7,21,22)$。

（2）$u=a_1+a_3+a_4=(39,26)\equiv(16,3)$。$\langle b,r\rangle=22+21+22=65\equiv19$。$\lfloor\frac{23}{2}\rfloor=11$。

- $\mu=0$：密文 $(u,v)=((16,3),19)$；
- $\mu=1$：密文 $((16,3),\ 19+11=30\equiv7)$。

（3）$\langle u,s\rangle=48+15=63\equiv17$。

- $\mu=0$：$v-17=2$，离 $0$ 近，输出 $0$；
- $\mu=1$：$7-17=-10\equiv13$，离 $11$ 近（距离 $2$），离 $0$ 远（距离 $10$），输出 $1$。

两种情形中的“误差” $2$ 正是 $\langle e,r\rangle=1+0+1$。正确性的条件是 $\lvert\langle e,r\rangle\rvert<\frac q4=5.75$；若噪声太大或 $r$ 选的项太多，误差可能超过 $\frac q4$，解密出错。真实参数中 $n$ 是几百，$q$ 与噪声按 $\frac{q}{\text{噪声}}$ 为多项式的比例选择，使解密正确，同时 BKZ 攻击需要的块大小足够大。

# 易错点

- 把 Gram–Schmidt 向量当作格向量。$b_i^*$ 一般不在格中，$\min\lVert b_i^*\rVert$ 只是 $\lambda_1$ 的**下界**；LLL 输出的 $b_1$ 才是格向量，它给出上界。
- 记错 LLL 的保证。$\lVert b_1\rVert\le2^{(n-1)/2}\lambda_1$ 是相对最短向量的，$2^{(n-1)/4}(\det\mathcal L)^{1/n}$ 是相对行列式的；后者的指数小一半，但比较对象不同。
- 以为“SVP 是 NP 困难的”就保证了格密码安全。NP 困难性只对常数或稍大于常数的近似因子成立；密码学用多项式近似因子，而 $\sqrt n$ 因子已经在 $\mathrm{NP}\cap\mathrm{coNP}$ 中。格密码的安全性是独立的假设。
- 把 LWE 的困难性归功于“线性方程组难解”。没有噪声时高斯消元立即求出 $s$；困难完全来自噪声，噪声太小（例如为零或可以枚举）或太大（无法解密）都不行。
- 以为模 LWE 与无结构 LWE 一样有坚实的最坏情形保证。模 LWE 的归约只针对模格；2026 年关于小秩模 LWE 的量子算法声明，正是针对这类结构。

# 题库

## [fill] 难度1
由 $(19,2)$ 与 $(15,1)$ 生成的二维格的行列式（基本平行四边形的面积）是 ____

= 11

### 解析
$\lvert19\cdot1-2\cdot15\rvert=\lvert19-30\rvert=11$。它与基的选取无关：LLL 输出的基 $(-1,-3),(-3,2)$ 同样给出 $\lvert-2-9\rvert=11$。

## [choice] 难度1
在 LWE 问题中，如果把噪声 $e$ 全部去掉（$b=As\bmod q$），求 $s$

- ( ) 仍然与最坏情形的格问题一样难
- ( ) 变成 NP 困难问题
- (x) 可以用模 $q$ 的高斯消元在多项式时间内完成
- ( ) 需要量子计算机才能有效求解

### 解析
没有噪声时这是 $\Z_q$ 上的线性方程组（$q$ 为素数时 $\Z_q$ 是域），高斯消元即可。LWE 的困难性完全来自噪声。

## [choice] 难度2
两组基 $B$ 与 $B'=BU$（$U$ 为 $n\times n$ 矩阵）生成同一个格的充要条件是

- ( ) $U$ 是正交矩阵
- ( ) $U$ 是整数矩阵且 $\det U\ne0$
- (x) $U$ 是整数矩阵且 $\det U=\pm1$
- ( ) $U$ 是实矩阵且 $\det U=1$

### 解析
$B'$ 的列在格中要求 $U$ 是整数矩阵；反过来 $B$ 的列也在 $\mathcal L(B')$ 中要求 $U^{-1}$ 也是整数矩阵，于是 $\det U$ 与 $\det U^{-1}$ 都是整数，只能是 $\pm1$。$\det U\ne0$ 的整数矩阵（例如 $\det U=2$）可能只生成一个子格（$\det U=2$ 时是指数为 $2$ 的子格）；正交矩阵一般不保持整数坐标；实矩阵即使 $\det U=1$ 也会改变格。

## [fill] 难度2
对基 $b_1=(3,0)$，$b_2=(1,2)$ 做 Gram–Schmidt 正交化，$\lVert b_2^*\rVert^2=$ ____

= 4

### 解析
$\mu_{21}=\frac{\langle b_2,b_1\rangle}{\lVert b_1\rVert^2}=\frac39=\frac13$，$b_2^*=(1,2)-\frac13(3,0)=(0,2)$，长度平方为 $4$。验证：$\lVert b_1^*\rVert\cdot\lVert b_2^*\rVert=3\cdot2=6=\lvert\det B\rvert$。由此 $\lambda_1\ge\min(3,2)=2$；实际上 $\lambda_1=\sqrt5$（由 $(1,2)$ 取到），下界不一定紧。

## [fill] 难度2
取 $\delta=\frac34$，LLL 约化基满足 $\lVert b_1\rVert^2\le\alpha^{n-1}\lambda_1^2$，$\alpha=\frac{1}{\delta-1/4}$。当 $n=5$ 时，$\alpha^{n-1}=$ ____

= 16

### 解析
$\alpha=\frac{1}{3/4-1/4}=2$，$\alpha^{4}=16$。即 $5$ 维中 LLL 保证 $\lVert b_1\rVert\le4\lambda_1$。

## [tf] 难度2
已知对任意多项式近似因子 $\gamma=n^c$，近似 SVP 都是 NP 困难的。

= 错

### 解析
已知的 NP 困难性只到任意常数（Khot）或 $2^{(\log n)^{1-\varepsilon}}$（在更强的假设下）；$\gamma=\sqrt n$ 时 GapSVP 已在 $\mathrm{NP}\cap\mathrm{coNP}$ 中，如果它是 NP 困难的，就会推出 $\mathrm{NP}\subseteq\mathrm{coNP}$。格密码依赖的多项式近似因子恰好落在“既不知道 NP 困难、也不知道容易”的区间。

## [choice] 难度3
$\delta=\frac34$ 时，LLL 输出的第一个向量 $b_1$ 满足

- ( ) $\lVert b_1\rVert\le\sqrt n\,\lambda_1$
- ( ) $\lVert b_1\rVert\le2^{(n-1)/4}\lambda_1$
- (x) $\lVert b_1\rVert\le2^{(n-1)/2}\lambda_1$
- ( ) $\lVert b_1\rVert=\lambda_1$

### 解析
由 $\lVert b_{k-1}^*\rVert^2\le2\lVert b_k^*\rVert^2$ 得 $\lVert b_1\rVert^2\le2^{n-1}\min_i\lVert b_i^*\rVert^2\le2^{n-1}\lambda_1^2$。$2^{(n-1)/4}$ 是相对 $(\det\mathcal L)^{1/n}$ 的界；$\sqrt n\,\lambda_1$ 级别的近似是多项式因子，LLL 做不到；只有在二维等特殊情形中 LLL 才保证找到最短向量。

## [choice] 难度3
LLL 算法终止性证明中的势函数 $D=\prod_{i=1}^{n-1}d_i$（$d_i$ 为前 $i$ 个基向量张成的子格的行列式平方）。下列说法正确的是

- ( ) 长度约化使 $D$ 严格减小，交换不改变 $D$
- (x) 长度约化不改变 $D$，每次交换使 $D$ 至少乘以 $\delta$
- ( ) 每次交换使 $D$ 至少乘以 $\frac14$
- ( ) $D$ 在算法过程中单调增加，直到达到 $(\det\mathcal L)^{2(n-1)}$

### 解析
长度约化只减去前面向量的整数倍，不改变任何 Gram–Schmidt 向量，因此不改变 $D$。在 $k$ 处交换时只有 $d_{k-1}$ 改变，新的 $\lVert b_{k-1}^*\rVert^2$ 小于旧值的 $\delta$ 倍（这正是 Lovász 条件不成立的含义）。对整数格 $D$ 是不小于 $1$ 的整数，交换次数因此有界。$\frac14$ 是 $\delta$ 的下限，不是每次减小的比例。

## [multi] 难度3
截至 2026 年，下列哪些是已经正式发表并被普遍接受的结果？

- (x) 精确 SVP 在随机归约下是 NP 困难的
- (x) 近似因子 $\sqrt n$ 的 GapSVP 属于 $\mathrm{NP}\cap\mathrm{coNP}$
- (x) LWE 的平均情形困难性可以由某些格问题的最坏情形（量子）困难性推出
- ( ) 对每个固定的秩，搜索模 LWE 都有拟多项式时间的量子算法

### 解析
这三条分别是 Ajtai（1998）、Aharonov–Regev（2005）与 Regev（2005）的定理。小秩模 LWE 的量子算法是 2026 年 11 月 Anthropic 公布的声明，附有 Lean 形式化但未经同行评议，陈述与论文是否一致也有待核对；无论它最终是否成立，截至 2026 年 12 月都不属于“已发表并被普遍接受”。

## [fill] 难度3
Regev 加密中取 $q=17$，私钥 $s=(2,5)$。密文为 $u=(4,11)$，$v=4$。计算 $v-\langle u,s\rangle\bmod17$，取 $0$ 到 $16$ 之间的代表，结果是 ____

= 9

### 解析
$\langle u,s\rangle=8+55=63\equiv63-51=12$，$v-12=-8\equiv9\pmod{17}$。$\lfloor\frac{17}{2}\rfloor=8$，$9$ 离 $8$ 只差 $1$，离 $0$（或 $17$）差 $8$，所以解密为比特 $1$。

## [tf] 难度3
2026 年 Anthropic 公布的小秩模 LWE 量子算法如果正确，意味着 ML-KEM 的现行参数已经可以在实践中被攻破。

= 错

### 解析
算法的运行时间是 $2^{c\,r^8(\log n)^2}$，常数 $c$ 巨大，还需要大规模量子计算机；发布方自己说明它对 ML-KEM 与 ML-DSA 的参数并不实用，论文标题也自称“星系级”。它的意义在于渐近复杂性：如果成立，固定秩的模 LWE 在理论上比人们以为的容易。

## [open] 难度4
设 $b_1,\dots,b_n$ 是 $\delta$-LLL 约化的基（$\frac14<\delta<1$），$\alpha=\frac{1}{\delta-1/4}$。（1）证明 $\lambda_1\ge\min_i\lVert b_i^*\rVert$；（2）证明 $\lVert b_1\rVert\le\alpha^{(n-1)/2}\lambda_1$；（3）说明为什么取 $\delta\to1$ 不能把近似因子降到多项式。

### 解析
（1）任取非零 $v=\sum_iz_ib_i$，令 $k=\max\{i:z_i\ne0\}$。$b_k^*$ 与 $b_1,\dots,b_{k-1}$ 的张成空间正交，$b_i^*$ 与 $b_k^*$ 当 $i<k$ 时正交，而 $b_k=b_k^*+\sum_{j<k}\mu_{kj}b_j^*$，所以 $\langle b_k,b_k^*\rangle=\lVert b_k^*\rVert^2$，$\langle b_i,b_k^*\rangle=0$（$i<k$）。于是 $\langle v,b_k^*\rangle=z_k\lVert b_k^*\rVert^2$。由 Cauchy–Schwarz，$\lVert v\rVert\lVert b_k^*\rVert\ge\lvert z_k\rvert\lVert b_k^*\rVert^2$，$\lVert v\rVert\ge\lvert z_k\rvert\lVert b_k^*\rVert\ge\lVert b_k^*\rVert\ge\min_i\lVert b_i^*\rVert$（$z_k$ 是非零整数）。

（2）Lovász 条件与 $\lvert\mu_{k,k-1}\rvert\le\frac12$ 给出

$$\lVert b_k^*\rVert^2\ge\big(\delta-\mu_{k,k-1}^2\big)\lVert b_{k-1}^*\rVert^2\ge\Big(\delta-\frac14\Big)\lVert b_{k-1}^*\rVert^2=\frac1\alpha\lVert b_{k-1}^*\rVert^2.$$

归纳得 $\lVert b_1^*\rVert^2\le\alpha^{i-1}\lVert b_i^*\rVert^2\le\alpha^{n-1}\lVert b_i^*\rVert^2$ 对每个 $i$ 成立（$\alpha>1$）。$b_1=b_1^*$，所以 $\lVert b_1\rVert^2\le\alpha^{n-1}\min_i\lVert b_i^*\rVert^2\le\alpha^{n-1}\lambda_1^2$，开方即得。

（3）$\delta\to1$ 时 $\alpha\to\frac43$，因子变为 $(\frac43)^{(n-1)/2}$，仍是指数的。根本原因在于 LLL 的条件是**局部**的：只比较相邻的两个 Gram–Schmidt 长度，允许每一步都下降一个常数倍，$n$ 步累积就是指数。而且 $\delta=1$ 时终止性的论证失效（每次交换不再保证 $D$ 按固定比例下降）。要得到更好的因子，必须像 BKZ 那样在更大的块里求精确最短向量，代价随块大小指数增长；在多项式时间内，已知最好的近似因子仍是 $2^{O(n\log\log n/\log n)}$。
