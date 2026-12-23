---
id: u-logic-godel
summary: 公理可枚举、含足够算术且一致的理论必有不可判定的句子，也证不出自身的一致性；关键是把“证明”编码成算术。
---

# 直觉

二十世纪二十年代，Hilbert 提出一个宏大的计划：把全部数学写成一个形式系统，用有限的、无可争议的手段证明这个系统不会自相矛盾，并希望它能对每个数学命题给出“证明”或“否证”。1931 年，Gödel 发表的论文说明这个计划按原来的设想行不通。

他的论证从一个古老的悖论出发：“这句话是假的”，说真也不是，说假也不是。Gödel 把“假”换成了“不可证”，构造了一个算术句子 $G$，它的意思相当于“**本句在理论 $T$ 中不可证**”。如果 $T$ 能证明 $G$，那么 $T$ 证明了一句错话；如果 $T$ 不能证明 $G$，那么 $G$ 说的正好是实情。于是，只要 $T$ 不证错话，$G$ 就是一句真的、但 $T$ 证不出来的话。

难处在于，算术的句子只会谈论自然数，怎么能谈论“证明”，甚至谈论它自己？Gödel 的办法今天看来很自然：给公式和证明编号，把“$y$ 是 $x$ 的证明”变成两个数之间的一种算术关系。文本就是数据，数据就是数。在计算机出现之前，这是一个极其大胆的想法。

这也是数学中被误读最多的定理之一。它不是说“有些真理永远无法认识”，也不是说“数学不可靠”。要正确理解它，必须看清它的假设。

# 讲解

## 算术理论

沿用算术语言，非逻辑符号为 $0,1,+,\cdot$，标准结构为 $\mathcal N=(\N,0,1,+,\cdot)$。$x\le y$ 是 $\exists z\,(z+x=y)$ 的缩写（在 $\N$ 中写成 $x+z=y$ 也一样，这个次序便于在下面的弱理论 $\mathrm Q$ 中推导）。数 $n$ 用项 $\underline n=1+1+\cdots+1$（$n$ 个 $1$，$\underline0$ 是 $0$）表示，称为**数码**。

**Peano 算术** $\mathrm{PA}$ 的公理是（对自由变元全称量化）

$$\begin{aligned}
&\neg(x+1=0),\qquad x+1=y+1\to x=y,\\
&x+0=x,\qquad x+(y+1)=(x+y)+1,\\
&x\cdot0=0,\qquad x\cdot(y+1)=x\cdot y+x,
\end{aligned}$$

以及**归纳公理模式**：对每个公式 $\varphi(x)$，$\varphi(0)\land\forall x\,(\varphi(x)\to\varphi(x+1))\to\forall x\,\varphi(x)$。公理有无穷多条，但一个句子是不是公理可以机械地检查。

把归纳模式去掉，换成 $x=0\lor\exists y\,(x=y+1)$ 和 $0+1=1$ 两条，得到只有有限条公理的 **Robinson 算术** $\mathrm Q$。它很弱，连 $\forall x\forall y\,(x+y=y+x)$ 都证不出来，但对不完备定理已经“足够”。

回忆：理论 $T$ **完全**，指对每个句子 $\sigma$ 都有 $T\vdash\sigma$ 或 $T\vdash\neg\sigma$（前面讲形式证明时称“理论完备”）。若两者都不成立，称 $\sigma$ 在 $T$ 中**不可判定**，或者说 $\sigma$ **独立于** $T$。这里的“不可判定”说的是单个句子，与“某个语言不可判定”（没有算法）是两个概念。

## 算术化

**编码。** 给每个符号一个编号，给每个符号串一个自然数，使得由数能机械地还原出串（例 1 是一种做法）。公式 $\varphi$ 的编码记作 $\ulcorner\varphi\urcorner$，称为它的 **Gödel 数**。证明是公式的有限序列，也有编码。

**关键的观察。** 若 $T$ 的公理能机械地识别，则关系

$$\mathrm{Prf}_T(x,y):\ \text{“}y\ \text{是编码为}\ x\ \text{的公式在}\ T\ \text{中的一个证明的编码”}$$

是可判定的：逐行检查即可。而 $x$ **可证**，即“存在 $y$ 使 $\mathrm{Prf}_T(x,y)$”，一般只是可识别的，因为不知道要找多久。

**可表示性。** 可计算的东西都能用算术公式说出来，而且 $\mathrm Q$ 就能验证每个具体的实例：

> **定理 1（可表示性）** 对每个可判定的关系 $R\subseteq\N^k$，存在公式 $\rho$，使得 $R(n_1,\dots,n_k)$ 成立时 $\mathrm Q\vdash\rho(\underline{n_1},\dots,\underline{n_k})$，不成立时 $\mathrm Q\vdash\neg\rho(\underline{n_1},\dots,\underline{n_k})$。
>
> 对每个可计算函数 $f:\N\to\N$，存在公式 $\phi(x,y)$，使得对每个 $n$，$\mathrm Q\vdash\forall y\,(\phi(\underline n,y)\leftrightarrow y=\underline{f(n)})$。

思路：图灵机的一次停机的计算是一串有限的格局，用中国剩余定理可以把任意有限的数列编码进一两个数里，于是“存在一个合法的、停机的计算过程”能写成算术公式。真的存在时，$\mathrm Q$ 通过具体的加法和乘法就能验证。

我们仍用 $\mathrm{Prf}_T(x,y)$ 记表示这个关系的公式，并令

$$\mathrm{Prov}_T(x)=\exists y\,\mathrm{Prf}_T(x,y),\qquad\Box\varphi=\mathrm{Prov}_T(\underline{\ulcorner\varphi\urcorner}).$$

$\Box\varphi$ 是一个算术句子，它在 $\mathcal N$ 中为真，当且仅当 $T\vdash\varphi$。

## 自指：对角线引理

> **定理 2（对角线引理）** 设 $T$ 包含 $\mathrm Q$。对任何只有一个自由变元的公式 $\psi(y)$，存在句子 $\sigma$ 使
>
> $$T\vdash\sigma\leftrightarrow\psi(\underline{\ulcorner\sigma\urcorner}).$$

$\sigma$ 相当于在说：“我的编码具有性质 $\psi$。”

证明：令 $d(n)$ 为：若 $n$ 是某个公式 $\theta(x)$ 的编码，则 $d(n)=\ulcorner\theta(\underline n)\urcorner$，即把公式自己的编码代入它自己；否则 $d(n)=0$。$d$ 可计算，设公式 $\delta(x,y)$ 表示它。令

$$\theta(x)=\exists y\,(\delta(x,y)\land\psi(y)),\qquad m=\ulcorner\theta\urcorner,\qquad\sigma=\theta(\underline m).$$

按定义 $d(m)=\ulcorner\theta(\underline m)\urcorner=\ulcorner\sigma\urcorner$，所以 $T\vdash\forall y\,(\delta(\underline m,y)\leftrightarrow y=\underline{\ulcorner\sigma\urcorner})$。代入 $\sigma=\exists y\,(\delta(\underline m,y)\land\psi(y))$，得 $T\vdash\sigma\leftrightarrow\psi(\underline{\ulcorner\sigma\urcorner})$。

这与停机问题证明中“把机器自己的编码输入给它自己”是同一个手法。

## 第一不完备定理

对理论 $T$ 的假设有三条，缺一不可：

1. **公理集递归可枚举**（即可识别）：有一台机器能把 $T$ 的公理逐条列出；
2. **包含足够的算术**：$T$ 能证明 $\mathrm Q$ 的每条公理；
3. **一致**：$T\nvdash\bot$。

（条件 1 保证可以选取一个可判定的关系 $\mathrm{Prf}_T$。若公理依次列为 $a_1,a_2,\dots$，把第 $n$ 条换成 $n$ 个 $a_n$ 的合取，得到的公理集可判定，能证明的句子不变。条件 2 可以放宽，语言不必是算术语言：只要能在 $T$ 中定义自然数和它的运算即可，例如 ZFC。）

Gödel 在 1931 年用的假设比 3 强，叫 **ω 一致**：不存在公式 $\varphi(x)$，使得 $T\vdash\exists x\,\varphi(x)$，同时对每个自然数 $n$ 都有 $T\vdash\neg\varphi(\underline n)$。ω 一致推出一致（不一致的理论什么都能证），反过来不对（例 3）。

> **定理 3（第一不完备定理，Gödel 1931）** 设 $T$ 满足条件 1、2。由对角线引理取句子 $G$ 使 $T\vdash G\leftrightarrow\neg\Box G$。
>
> - 若 $T$ 一致，则 $T\nvdash G$；
> - 若 $T$ 是 ω 一致的，则 $T\nvdash\neg G$。

证明。

**$T\nvdash G$。** 假设 $T\vdash G$。取一个证明，设编码为 $k$，则 $\mathrm{Prf}_T(\ulcorner G\urcorner,k)$ 成立，由可表示性 $T\vdash\mathrm{Prf}_T(\underline{\ulcorner G\urcorner},\underline k)$，所以 $T\vdash\Box G$。但由 $G$ 的取法，$T\vdash G$ 推出 $T\vdash\neg\Box G$。$T$ 不一致，矛盾。

**$T\nvdash\neg G$。** 假设 $T\vdash\neg G$，则 $T\vdash\Box G$，即 $T\vdash\exists y\,\mathrm{Prf}_T(\underline{\ulcorner G\urcorner},y)$。$T$ 一致，所以 $T\nvdash G$，没有哪个 $n$ 是 $G$ 的证明的编码，于是对每个 $n$ 有 $T\vdash\neg\mathrm{Prf}_T(\underline{\ulcorner G\urcorner},\underline n)$。这与 ω 一致矛盾。

> **定理 4（Rosser，1936）** 设 $T$ 满足条件 1、2、3，即只假设**一致**。则存在句子 $R$ 使 $T\nvdash R$ 且 $T\nvdash\neg R$。

Rosser 换了一个更巧妙的自指句：$R$ 说“若我有一个证明，则 $\neg R$ 有一个编码不更大的证明”，即

$$T\vdash R\leftrightarrow\forall y\,\bigl(\mathrm{Prf}_T(\underline{\ulcorner R\urcorner},y)\to\exists z\,(z\le y\land\mathrm{Prf}_T(\underline{\ulcorner\neg R\urcorner},z))\bigr).$$

- 若 $T\vdash R$，设 $k$ 是一个证明的编码。取 $y=\underline k$，$T$ 证明存在 $z\le\underline k$ 是 $\neg R$ 的证明。但 $T$ 一致，$\neg R$ 没有证明，$T$ 能逐个否定 $z=\underline0,\underline1,\dots,\underline k$（$\mathrm Q$ 能证明不超过 $\underline k$ 的数只有这些）。矛盾。
- 若 $T\vdash\neg R$，设 $k$ 是一个证明的编码。$T$ 一致，$R$ 没有证明，$T$ 能逐个否定 $y=\underline0,\dots,\underline k$ 是 $R$ 的证明；而对 $y\ge\underline k$，取 $z=\underline k$ 就满足要求。两种情形合起来，$T\vdash R$，矛盾。

所以今天说的第一不完备定理，假设就是上面三条：**公理集递归可枚举、包含足够的算术、一致**。

**$G$ 是真的吗？** 设 $T$ 一致。$G$ 在 $\mathcal N$ 中为真当且仅当 $T\nvdash G$（这里用到 $\mathrm Q$ 的公理在 $\mathcal N$ 中为真，以及 $G\leftrightarrow\neg\Box G$ 可以只用 $\mathrm Q$ 证明），而定理 3 说后者成立。所以 $G$ 在标准的自然数中为真。“真而不可证”中的“真”，指的就是在 $\mathcal N$ 中为真。

**与完备性定理不矛盾。** $T\nvdash G$，由完备性定理，$T\cup\{\neg G\}$ 有模型 $\mathcal M$。$\mathcal M$ 使 $G$ 为假，所以它不是 $\mathcal N$，而是一个非标准模型，其中有一个“无穷大”的元素充当 $G$ 的“证明编码”。完备性定理说的是：在 $T$ 的**所有**模型中都真的句子可证。$G$ 只在一部分模型中为真。

## 第二不完备定理

$T$ 一致这件事也能用算术语言说出来：

$$\mathrm{Con}(T)=\neg\Box(0=1).$$

第一不完备定理的前半段说“若 $T$ 一致，则 $G$ 不可证”。这段论证本身很初等，如果能在 $T$ 内部重做一遍，就得到 $T\vdash\mathrm{Con}(T)\to\neg\Box G$，也就是 $T\vdash\mathrm{Con}(T)\to G$。于是 $T$ 不可能证明 $\mathrm{Con}(T)$，否则它就证明了 $G$。

“在 $T$ 内部重做”需要可证性公式满足三条**可证性条件**（Hilbert–Bernays–Löb）：对任意句子 $\varphi,\psi$，

- (D1) 若 $T\vdash\varphi$，则 $T\vdash\Box\varphi$；
- (D2) $T\vdash\Box(\varphi\to\psi)\to(\Box\varphi\to\Box\psi)$；
- (D3) $T\vdash\Box\varphi\to\Box\Box\varphi$。

(D1) 由可表示性得到，只需要 $\mathrm Q$。(D2) 说 $T$ 知道可以用假言推理把两个证明接起来。(D3) 是 (D1) 在 $T$ 内部的版本，最费力，证明要用归纳法。所以第二不完备定理对算术的要求比第一定理高：$T$ 包含 $\mathrm{PA}$ 就足够了（实际上 $\mathrm{PA}$ 的一小部分归纳公理就够）。

> **定理 5（第二不完备定理）** 设 $T$ 的公理集递归可枚举，$T$ 包含 $\mathrm{PA}$，$\mathrm{Prov}_T$ 是按上述方式写出的标准可证性公式（因而满足 (D1)–(D3)）。若 $T$ 一致，则 $T\nvdash\mathrm{Con}(T)$。

证明：由 $T\vdash G\to\neg\Box G$，用 (D1)、(D2) 得 $T\vdash\Box G\to\Box\neg\Box G$。由 (D3)，$T\vdash\Box G\to\Box\Box G$。一个命题与它的否定都可证时，$0=1$ 也可证，再用 (D1)、(D2) 得

$$T\vdash\Box G\to\Box(0=1),\qquad\text{即}\quad T\vdash\mathrm{Con}(T)\to\neg\Box G,\qquad T\vdash\mathrm{Con}(T)\to G.$$

若 $T\vdash\mathrm{Con}(T)$，则 $T\vdash G$，与定理 3 矛盾。

反方向 $T\vdash G\to\mathrm{Con}(T)$ 也成立（不一致时一切都可证，包括 $G$）。所以在 $T$ 中 $G$ 与 $\mathrm{Con}(T)$ 等价，“本句不可证”这个看似人为的句子，内容其实就是“$T$ 一致”。

“标准的可证性公式”这个条件不能忽略。用 Rosser 的技巧可以写出另一个公式，当 $T$ 一致时，它在 $\mathcal N$ 中同样恰好描述 $T$ 的可证性，由它写出的“一致性”却能在 $T$ 中证明，因为它不能同时满足上面的三个条件（(D1) 仍然成立，(D2)、(D3) 至少有一条不成立）。

## 哪些理论不在此列

去掉任何一条假设，结论都可能不成立：

| 理论 | 缺少的条件 | 事实 |
| --- | --- | --- |
| $\mathcal N$ 中为真的全体句子 | 公理集不是递归可枚举的 | 完全，但没有算法能列出它的公理 |
| 只含加法的算术（Presburger 算术） | 没有乘法，算术不够 | 完全，并且可判定 |
| 实数域 $(\R,0,1,+,\cdot,<)$ 的一阶理论 | 自然数集在其中不可定义 | 完全，并且可判定（Tarski） |
| 任何不一致的理论 | 不一致 | 每个句子都可证，“完全”但毫无用处 |

第三行说明“有加法和乘法”并不等于“包含足够的算术”：关键是能不能谈论**自然数**的加法和乘法。

## 常见的误读

- **“存在绝对无法证明的真理。”** 不可证总是相对于某个理论。把 $G$ 作为新公理加进 $T$，它就一步可证了。不过新理论 $T+G$ 只要还一致（例如 $T$ 的公理都在 $\mathcal N$ 中为真时），就又满足三条假设，又有自己的不可判定句。只要保持一致，添加有限条公理或可枚举的一批公理都补不全。
- **“数学的一致性无法证明。”** 定理说的是 $T$ 不能**用自己**证明 $\mathrm{Con}(T)$。Gentzen 在 1936 年用一种超出 $\mathrm{PA}$ 的归纳法证明了 $\mathrm{PA}$ 一致；ZFC 也能证明 $\mathrm{Con}(\mathrm{PA})$，因为它能构造出模型 $\mathcal N$。这种证明的说服力取决于你是否相信所用的更强的假定。
- **“$T$ 证明不了 $\mathrm{Con}(T)$，所以 $T$ 值得怀疑。”** 恰恰相反：如果 $T$ 证明了 $\mathrm{Con}(T)$，它就是不一致的。
- **“不可判定的句子都是人造的自指句。”** 后来找到了自然的例子：Paris 和 Harrington 在 1977 年给出一个有限 Ramsey 定理的加强形式，它在 $\mathcal N$ 中为真，在 $\mathrm{PA}$ 中却不可证。连续统假设独立于 ZFC（前提是 ZFC 一致）也是独立性现象，但证明用的是完全不同的方法，它不是不完备定理的推论。
- **“定理证明了人的心智胜过机器。”** 我们“看出” $G$ 为真，依据是“$T$ 一致”；而从 $\mathrm{Con}(T)$ 推出 $G$，$T$ 自己也能做到。对一个复杂的理论，人同样未必知道它是否一致。
- **把它套用到物理、法律或人生。** 定理只适用于满足三条假设的形式理论。

# 例题

## 例 1：一种具体的编码

规定符号编号：$0\mapsto1$，$1\mapsto2$，$+\mapsto3$，$\cdot\mapsto4$，$=\,\mapsto5$，$\neg\mapsto6$。把符号串 $s_1s_2\cdots s_k$ 编码为 $2^{c_1}3^{c_2}5^{c_3}\cdots p_k^{c_k}$，其中 $c_i$ 是 $s_i$ 的编号，$p_k$ 是第 $k$ 个素数。

(1) 求 $\ulcorner0=0\urcorner$。(2) 哪个符号串的编码是 $24300$？(3) 说明“$n$ 是某个符号串的编码”是可判定的。

### 解

**(1)** 三个符号的编号是 $1,5,1$，编码为 $2^1\cdot3^5\cdot5^1=2\cdot243\cdot5=2430$。

**(2)** 分解质因数：$24300=243\cdot100=2^2\cdot3^5\cdot5^2$。指数是 $2,5,2$，对应 $1,=,1$，所以是 $1=1$。算术基本定理保证还原的结果唯一。

**(3)** 给定 $n\ge2$，分解质因数，检查出现的素数是否恰好是从 $2$ 开始的连续若干个素数，并且每个指数都在 $1$ 到 $6$ 之间。这是有限步的机械过程。例如 $10=2\cdot5$ 跳过了素数 $3$，不是编码；$2^7$ 的指数 $7$ 没有对应的符号，也不是。

同样，“$n$ 是一个合法公式的编码”“$n$ 是由编码为 $a$ 的公式和编码为 $b$ 的公式经假言推理得到的公式的编码”都可以这样检查。语法规则由此变成了关于素数和指数的算术性质。编码方案的细节无关紧要，要紧的是编码和解码都可计算。

## 例 2：由停机问题推出不完备性

设 $T$ 的公理集递归可枚举，包含 $\mathrm Q$，并且一致。对每台图灵机 $M$，用 $h_M$ 表示断言“$M$ 在空输入上停机”的算术句子。证明：存在一台事实上永不停机的 $M^*$，使 $T\nvdash\neg h_{M^*}$。再说明加上什么条件能保证 $T\nvdash h_{M^*}$。

### 解

由可表示性，“$M$ 在空输入上的运行在第 $y$ 步停机”可以用公式表示，$h_M$ 就是在前面加上 $\exists y$。若 $M$ 确实在第 $k$ 步停机，则 $\mathrm Q$ 能验证 $y=\underline k$ 的情形，所以

$$M\text{ 停机}\implies T\vdash h_M.\qquad(*)$$

考虑两个集合：

$$P=\{\langle M\rangle\mid T\vdash\neg h_M\},\qquad N=\{\langle M\rangle\mid M\text{ 在空输入上永不停机}\}.$$

**$P\subseteq N$。** 设 $T\vdash\neg h_M$。如果 $M$ 停机，由 $(*)$ 有 $T\vdash h_M$，$T$ 不一致，矛盾。所以 $M$ 永不停机。

**$P$ 可识别。** $T$ 的公理可以逐条列出，所以全体证明也可以逐个列出；等着看 $\neg h_M$ 是否出现即可。

**$N$ 不可识别。** 空输入停机问题可识别而不可判定，由 Post 定理，它的补集不可识别。（不是机器编码的字符串可以机械地识别出来，不影响结论。）

所以 $P\ne N$，$P$ 是 $N$ 的真子集：存在 $M^*\in N\setminus P$，即 $M^*$ 永不停机，而 $T\nvdash\neg h_{M^*}$。句子 $\neg h_{M^*}$ 为真，但在 $T$ 中不可证。

**另一半。** 要保证 $T\nvdash h_{M^*}$，可以假设 $T$ 是 ω 一致的：$M^*$ 永不停机，所以对每个 $n$，$T$ 能证明“$M^*$ 没有在第 $\underline n$ 步停机”；如果还有 $T\vdash h_{M^*}$，就违反了 ω 一致。这时 $h_{M^*}$ 在 $T$ 中不可判定。

这个证明没有写出具体的句子，却说清了不完备性的根源：真的算术命题的集合太复杂，任何能逐条列出定理的系统都不可能恰好把它们列全。

## 例 3：一致但断言自己不一致的理论

设 $\mathrm{PA}$ 一致，令 $T_1=\mathrm{PA}+\neg\mathrm{Con}(\mathrm{PA})$。证明 $T_1$ 一致，但不是 ω 一致的，并且 $T_1\vdash\neg\mathrm{Con}(T_1)$。

### 解

**一致。** 若 $T_1$ 不一致，则由反证法规则 $\mathrm{PA}\vdash\mathrm{Con}(\mathrm{PA})$。$\mathrm{PA}$ 一致，这与第二不完备定理矛盾。

**不是 ω 一致的。** $\neg\mathrm{Con}(\mathrm{PA})$ 就是 $\exists y\,\mathrm{Prf}_{\mathrm{PA}}(\underline{\ulcorner0=1\urcorner},y)$，它是 $T_1$ 的公理。但事实上 $\mathrm{PA}$ 一致，没有哪个自然数 $n$ 是 $0=1$ 的证明的编码，所以对每个 $n$，$\mathrm{PA}\vdash\neg\mathrm{Prf}_{\mathrm{PA}}(\underline{\ulcorner0=1\urcorner},\underline n)$，$T_1$ 也能证明。这正是 ω 一致所禁止的情形。

**断言自己不一致。** $T_1$ 的公理比 $\mathrm{PA}$ 多，$\mathrm{PA}$ 中的证明也是 $T_1$ 中的证明，这个简单的事实可以在 $\mathrm{PA}$ 中证明，所以 $\mathrm{PA}\vdash\neg\mathrm{Con}(\mathrm{PA})\to\neg\mathrm{Con}(T_1)$。前件是 $T_1$ 的公理，于是 $T_1\vdash\neg\mathrm{Con}(T_1)$。

**怎么理解。** $T_1$ 说了一句假话，却没有自相矛盾。由完备性定理它有模型；在这个模型里，“$0=1$ 的证明的编码”是一个非标准的元素，不对应任何真正的有限长的证明。这个例子说明：

- “一致”远比“所证皆真”弱；
- 第一不完备定理中 ω 一致与一致的差别是实质性的，Rosser 的改进不是形式上的修饰；
- 理论可以证明自己不一致而事实上一致，所以 $T\vdash\neg\mathrm{Con}(T)$ 并不表示 $T$ 真的不一致。

# 易错点

- **陈述定理时漏掉假设。** “任何公理系统都不完备”是错的：Presburger 算术、实数域的一阶理论都完全。必须说清公理集递归可枚举、包含足够的算术、一致。
- **把“完备性定理”与“不完备定理”看成矛盾。** 前者说逻辑推理规则足够（在所有模型中为真的都可证），后者说某些理论的公理不足以决定每个句子。两个“完备”含义不同。
- **混淆 Gödel 与 Rosser 的假设。** 对 Gödel 的句子 $G$，$T\nvdash G$ 只需一致，$T\nvdash\neg G$ 用到 ω 一致。Rosser 换了句子，两半都只需一致。
- **把第二定理的假设写得和第一定理一样弱。** 第二定理需要可证性条件，因而需要 $T$ 有一定的归纳能力；同时 $\mathrm{Con}(T)$ 要用标准的可证性公式写出。
- **把 $\Box\varphi$ 与 $\varphi$ 混为一谈。** 由 $T\vdash\varphi$ 可得 $T\vdash\Box\varphi$，但一般**没有** $T\vdash\Box\varphi\to\varphi$（见题库中的 Löb 定理）。
- **以为加进不可证的句子就能补全。** $T+G$ 只要一致，就仍满足三条假设，仍不完全。

# 题库

## [tf] 难度1
Gödel 的完备性定理说“在理论 $T$ 的所有模型中都为真的句子可以由 $T$ 证明”，这与第一不完备定理矛盾。

= 错

### 解析
不矛盾。$G$ 在 $T$ 中不可证，由完备性定理恰好推出 $T$ 有一个使 $G$ 为假的模型（非标准模型）。$G$ 在标准模型 $\mathcal N$ 中为真，但并不在 $T$ 的所有模型中为真，所以完备性定理没有说它应当可证。

## [choice] 难度2
第一不完备定理（Rosser 的形式）适用于下列哪个理论？假定 $\mathrm{PA}$ 一致。

- ( ) 在 $\mathcal N=(\N,0,1,+,\cdot)$ 中为真的全体句子组成的理论
- (x) $\mathrm{PA}$ 添加有限条在 $\mathcal N$ 中为真的句子作公理
- ( ) 只含加法、不含乘法的 Presburger 算术
- ( ) 以 $0=1$ 为公理的理论

### 解析
$\mathrm{PA}$ 添加有限条真句子后，公理仍可机械列举，包含 $\mathrm Q$，并且以 $\mathcal N$ 为模型因而一致，三条假设都满足，所以仍不完全。$\mathcal N$ 中全体真句子组成的理论是完全的，它不满足“公理集递归可枚举”。Presburger 算术没有乘法，算术不够，它是完全的。以 $0=1$ 为公理的理论（在算术公理之上）不一致，什么都能证。

## [fill] 难度2
规定符号编号 $0\mapsto1$，$1\mapsto2$，$+\mapsto3$，$\cdot\mapsto4$，$=\,\mapsto5$，符号串 $s_1s_2\cdots s_k$ 的编码是 $2^{c_1}3^{c_2}5^{c_3}\cdots$（依次用各个素数，指数为相应符号的编号）。符号串 $0=1$ 的编码等于 ____

= 12150

### 解析
三个符号 $0$、$=$、$1$ 的编号依次为 $1,5,2$，编码是 $2^1\cdot3^5\cdot5^2=2\cdot243\cdot25=12150$。编码只看符号的排列，与句子的真假无关：$0=1$ 是假的，照样有编码。如果把次序弄反写成 $1=0$，得到的是 $2^2\cdot3^5\cdot5=4860$，是另一个数。

## [choice] 难度2
Rosser 在 1936 年对第一不完备定理的改进是

- ( ) 去掉了“公理集递归可枚举”的条件
- ( ) 去掉了“包含足够的算术”的条件
- ( ) 证明了 $\mathrm{PA}$ 是一致的
- (x) 把“ω 一致”的假设减弱为“一致”

### 解析
Gödel 原来的论证在证明 $T\nvdash\neg G$ 时用到 ω 一致。Rosser 换用另一个自指句，只假设一致就得到两个方向都不可证。另外两个条件不能去掉：$\mathcal N$ 中的全体真句子、Presburger 算术分别是反例。$\mathrm{PA}$ 的一致性由 Gentzen 用更强的方法证明，不是 Rosser 的工作。

## [tf] 难度2
若 $\mathrm{PA}$ 一致，则由 $\mathrm{PA}$ 构造的 Gödel 句 $G$（满足 $\mathrm{PA}\vdash G\leftrightarrow\neg\Box G$）在标准模型 $\mathcal N$ 中为真。

= 对

### 解析
由第一不完备定理的前半部分，$\mathrm{PA}$ 一致推出 $\mathrm{PA}\nvdash G$，即 $\neg\Box G$ 在 $\mathcal N$ 中为真。$\mathrm{PA}$ 的公理在 $\mathcal N$ 中都真，所以 $G\leftrightarrow\neg\Box G$ 在 $\mathcal N$ 中为真，于是 $G$ 为真。

## [multi] 难度3
设 $T$ 的公理集递归可枚举，包含 $\mathrm Q$，并且公理都在标准模型 $\mathcal N$ 中为真；$G$ 是 $T$ 的 Gödel 句。下列说法正确的有

- (x) 理论 $T+G$ 能证明 $G$
- ( ) 任何一致的理论都不能证明 $G$
- (x) $T+G$ 仍然是不完全的
- (x) $T$ 有一个使 $G$ 为假的模型
- ( ) 把所有在 $\mathcal N$ 中为真的句子都加进 $T$，就得到一个公理集递归可枚举的完全理论

### 解析
$T$ 有模型 $\mathcal N$，所以一致，三条假设都满足，$T\nvdash G$，并且 $G$ 在 $\mathcal N$ 中为真。不可证是相对于 $T$ 的，$G$ 作为公理在一致的理论 $T+G$ 中当然可证。$T+G$ 的公理仍可枚举，仍包含 $\mathrm Q$，仍以 $\mathcal N$ 为模型，所以又一次满足三条假设，不完全。由 $T\nvdash G$ 和完备性定理，$T\cup\{\neg G\}$ 有模型，在其中 $G$ 为假。把 $\mathcal N$ 的全体真句子都加进去，得到的理论确实完全，但正因为如此，它的公理集不可能递归可枚举，否则与第一不完备定理矛盾。

## [choice] 难度3
设 $T$ 是包含 $\mathrm{PA}$、公理集递归可枚举的理论。若发现 $T\vdash\mathrm{Con}(T)$，可以得出

- ( ) $T$ 的一致性得到了证明，$T$ 是可靠的
- ( ) $T$ 是完全的
- (x) $T$ 不一致
- ( ) $T$ 比 $\mathrm{PA}$ 强，所以能证明自己的一致性

### 解析
第二不完备定理的逆否命题：满足条件的 $T$ 若证明了 $\mathrm{Con}(T)$，则 $T$ 不一致，而不一致的理论什么都能证，它“证明”自己一致毫无价值。再强的理论也不例外：ZFC 能证明 $\mathrm{Con}(\mathrm{PA})$，但证明不了 $\mathrm{Con}(\mathrm{ZFC})$（只要 ZFC 一致）。

## [tf] 难度3
若 $\mathrm{PA}$ 一致，则 $\mathrm{PA}+\neg\mathrm{Con}(\mathrm{PA})$ 也一致。

= 对

### 解析
若 $\mathrm{PA}+\neg\mathrm{Con}(\mathrm{PA})$ 不一致，则由反证法规则 $\mathrm{PA}\vdash\mathrm{Con}(\mathrm{PA})$，与第二不完备定理矛盾。这个理论断言了一件假的事，但不自相矛盾；它的模型都是非标准模型。

## [tf] 难度3
每个一致的理论都是 ω 一致的。

= 错

### 解析
方向反了：ω 一致推出一致。反例是 $\mathrm{PA}+\neg\mathrm{Con}(\mathrm{PA})$（设 $\mathrm{PA}$ 一致）：它证明“存在 $0=1$ 的证明编码”，又对每个具体的 $n$ 证明“$\underline n$ 不是 $0=1$ 的证明编码”，所以不是 ω 一致的，但它一致。

## [choice] 难度3
可证性条件 (D3) $T\vdash\Box\varphi\to\Box\Box\varphi$ 的含义是

- ( ) 凡是 $T$ 能证明的句子都是真的
- (x) $T$ 能证明“若 $\varphi$ 在 $T$ 中可证，则‘$\varphi$ 可证’这件事也在 $T$ 中可证”
- ( ) 若 $T\vdash\varphi$，则 $T\vdash\Box\varphi$
- ( ) $T$ 能证明“若 $\varphi$ 在 $T$ 中可证，则 $\varphi$”

### 解析
(D3) 是一个在 $T$ **内部**证明的蕴涵式，前件和后件都是关于可证性的算术句子。“若 $T\vdash\varphi$，则 $T\vdash\Box\varphi$”是 (D1)，它是在 $T$ 外部陈述的事实；(D3) 正是把 (D1) 形式化后搬进 $T$。“若 $\varphi$ 可证则 $\varphi$”写成 $\Box\varphi\to\varphi$，由 Löb 定理，$T$ 只在 $\varphi$ 本来就可证时才能证明它。

## [choice] 难度4
关于 $\mathrm{PA}$ 的一致性，下列说法正确的是

- ( ) 由第二不完备定理，$\mathrm{PA}$ 的一致性不可能有任何数学证明
- ( ) 由第二不完备定理，$\mathrm{PA}$ 是不一致的
- ( ) $\mathrm{PA}$ 能证明 $\mathrm{Con}(\mathrm{PA})$，因为它显然是真的
- (x) ZFC 能证明 $\mathrm{Con}(\mathrm{PA})$，而若 $\mathrm{PA}$ 一致，$\mathrm{PA}$ 自己不能证明它

### 解析
在 ZFC 中可以构造集合 $\N$ 及其运算，验证 $\mathrm{PA}$ 的公理都成立，有模型的理论一致，这就证明了 $\mathrm{Con}(\mathrm{PA})$。第二定理只排除了**在 $\mathrm{PA}$ 内部**的证明，既没有排除其他理论中的证明，也没有说 $\mathrm{PA}$ 不一致。为真不等于在 $\mathrm{PA}$ 中可证，这正是不完备定理的主题。

## [open] 难度3
设理论 $T$ 的公理集递归可枚举，$T$ 一致并且完全。证明 $T$ 的全体定理 $\{\sigma\mid\sigma\text{ 是句子},\ T\vdash\sigma\}$ 可判定。由此说明：满足第一不完备定理三条假设的理论，如果定理集不可判定，那么它一定不完全。

### 解析
**判定算法。** 公理可以逐条列出，所以 $T$ 中的全体证明可以逐个列出（第 $n$ 轮检查长度不超过 $n$、只用到前 $n$ 条公理的所有符号串是不是合法证明）。给定句子 $\sigma$（是不是句子可以机械地检查），逐个列出 $T$ 的证明，直到出现 $\sigma$ 的证明或 $\neg\sigma$ 的证明为止。

- **一定会停。** $T$ 完全，$\sigma$ 与 $\neg\sigma$ 至少有一个可证，它的证明在有限步后会被列出。
- **答案正确。** 若先出现 $\sigma$ 的证明，回答“是定理”，显然正确。若先出现 $\neg\sigma$ 的证明，回答“不是定理”：$T$ 一致，$\neg\sigma$ 可证时 $\sigma$ 不可证。

所以定理集可判定。

**推论。** 取逆否命题：公理集递归可枚举且一致的理论，如果定理集不可判定，就不完全。这给出证明不完备性的另一条路线：先用停机问题证明包含 $\mathrm Q$ 的一致理论的定理集不可判定，再用本题的结论。

## [open] 难度4
（Tarski 真之不可定义定理）证明：不存在只有一个自由变元的算术公式 $\mathrm{Tr}(x)$，使得对每个算术句子 $\sigma$，

$$\mathcal N\models\sigma\iff\mathcal N\models\mathrm{Tr}(\underline{\ulcorner\sigma\urcorner}).$$

并说明它与“$\Box\varphi$ 能表达可证性”为什么不矛盾。

### 解析
假设这样的 $\mathrm{Tr}(x)$ 存在。令 $T$ 为 $\mathcal N$ 中全体真句子组成的理论，它包含 $\mathrm Q$，对角线引理适用（引理不要求公理集递归可枚举）。对公式 $\neg\mathrm{Tr}(y)$ 用对角线引理，得到句子 $\lambda$ 使 $T\vdash\lambda\leftrightarrow\neg\mathrm{Tr}(\underline{\ulcorner\lambda\urcorner})$，所以

$$\mathcal N\models\lambda\iff\mathcal N\not\models\mathrm{Tr}(\underline{\ulcorner\lambda\urcorner}).$$

而按 $\mathrm{Tr}$ 的性质，$\mathcal N\models\lambda\iff\mathcal N\models\mathrm{Tr}(\underline{\ulcorner\lambda\urcorner})$。两式矛盾。所以 $\mathrm{Tr}$ 不存在。

**与可证性对比。** $\lambda$ 说的是“我不是真的”，这是说谎者悖论，能写出来就会矛盾，所以“真”写不出来。$G$ 说的是“我不可证”，不产生矛盾，只推出 $G$ 真而不可证。“在 $T$ 中可证”等于“存在一个证明”，是可识别的，因而能用算术公式表达；“在 $\mathcal N$ 中为真”不是这样的有限可查证的性质。两者一个可定义、一个不可定义，所以它们不可能是同一回事，这又一次说明 $T$ 的可证句子不会恰好是全体真句子。

## [open] 难度5
（Löb 定理）设 $T$ 满足第二不完备定理的条件，$\varphi$ 是句子。证明：若 $T\vdash\Box\varphi\to\varphi$，则 $T\vdash\varphi$。再由它推出第二不完备定理。

### 解析
**证明。** 对公式 $\mathrm{Prov}_T(y)\to\varphi$ 用对角线引理，得到句子 $\psi$ 使

$$T\vdash\psi\leftrightarrow(\Box\psi\to\varphi).\qquad(1)$$

由 (1) 的从左到右方向，用 (D1) 和 (D2)：$T\vdash\Box\psi\to\Box(\Box\psi\to\varphi)$，再用一次 (D2)：

$$T\vdash\Box\psi\to(\Box\Box\psi\to\Box\varphi).$$

由 (D3)，$T\vdash\Box\psi\to\Box\Box\psi$，所以 $T\vdash\Box\psi\to\Box\varphi$。结合假设 $T\vdash\Box\varphi\to\varphi$，得

$$T\vdash\Box\psi\to\varphi.\qquad(2)$$

由 (1) 的从右到左方向，$T\vdash\psi$。由 (D1)，$T\vdash\Box\psi$。再由 (2)，$T\vdash\varphi$。

**推出第二不完备定理。** 取 $\varphi$ 为 $0=1$。假设 $T\vdash\mathrm{Con}(T)$，即 $T\vdash\neg\Box(0=1)$，那么 $T\vdash\Box(0=1)\to0=1$（前件为假的蕴涵式）。由 Löb 定理，$T\vdash0=1$，$T$ 不一致。所以 $T$ 一致时 $T\nvdash\mathrm{Con}(T)$。

**含义。** $\Box\varphi\to\varphi$ 说的是“若 $\varphi$ 可证，则 $\varphi$ 成立”，听起来理所当然。Löb 定理说，$T$ 只有在已经能证明 $\varphi$ 时，才能证明关于 $\varphi$ 的这句“自我信任”的话。
