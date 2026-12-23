---
id: g-prob-measure
summary: 用 σ-代数、π-λ 定理、独立性与 0-1 律，把概率论严格地建立在测度论之上。
---

# 直觉

本科概率论里，“掷无穷多次硬币”“正面频率趋于 $\frac12$”这些说法用得很顺手，但细想会卡住：样本空间 $\{0,1\}^{\N}$ 不可数，每一条具体的序列概率都是 $0$，那 $\{\omega:\lim_n S_n(\omega)/n=\frac12\}$ 这个集合的概率从哪里来？它既不是有限次试验能决定的事件，也不能靠“把样本点的概率加起来”得到。更糟的是，在 $[0,1]$ 上不可能给**所有**子集都指定一个平移不变、可数可加的“长度”（Vitali 集）。出路是：只对一族够用的集合——一个 σ-代数——谈概率，并要求概率是其上的可数可加测度。

σ-代数还有第二层含义：**信息**。$\sigma(X_1,\dots,X_n)$ 就是“看完前 $n$ 次试验后能判定是否发生的事件全体”。独立性、条件期望、鞅、Markov 性，全部是关于 σ-代数之间关系的陈述。

这套语言带来两个本科阶段没有的工具。其一是 **π-λ 定理**：要验证两个概率测度相等、或两族事件独立，只需在一个对交封闭的小集类上验证。其二是 **0-1 律**：对独立序列，凡是“不受有限多项影响”的事件，概率只能是 $0$ 或 $1$——$S_n/n$ 要么几乎必然收敛，要么几乎必然不收敛，没有中间状态。

# 讲解

## 概率空间、随机变量与分布

概率空间是三元组 $(\Omega,\mathcal F,P)$：$\mathcal F$ 是 $\Omega$ 上的 σ-代数（含 $\Omega$，对补与可数并封闭），$P$ 是 $\mathcal F$ 上满足 $P(\Omega)=1$ 的测度。

- **随机变量**是可测映射 $X:(\Omega,\mathcal F)\to(\R,\mathcal B(\R))$，即对每个 Borel 集 $B$ 有 $X^{-1}(B)\in\mathcal F$。
- $X$ **生成的 σ-代数** $\sigma(X)=\{X^{-1}(B):B\in\mathcal B(\R)\}$ 是使 $X$ 可测的最小 σ-代数。Doob–Dynkin 引理：$Y$ 关于 $\sigma(X)$ 可测当且仅当存在 Borel 函数 $h$ 使 $Y=h(X)$。
- $X$ 的**分布**是推前测度 $\mu_X(B)=P(X\in B)$。期望就是 Lebesgue 积分 $E X=\int_\Omega X\,\dd P$，并有变量替换公式

$$E\,g(X)=\int_{\R} g(x)\,\mu_X(\dd x).$$

单调收敛、Fatou 引理、控制收敛定理和 Fubini 定理因此可以直接用于期望。

## π 系、λ 系与 Dynkin 定理

- 集类 $\mathcal P$ 称为 **π 系**，如果 $A,B\in\mathcal P\Rightarrow A\cap B\in\mathcal P$。
- 集类 $\mathcal L$ 称为 **λ 系**，如果 (i) $\Omega\in\mathcal L$；(ii) $A,B\in\mathcal L$ 且 $A\subset B$ 时 $B\setminus A\in\mathcal L$；(iii) $A_n\in\mathcal L$，$A_n\uparrow A$ 时 $A\in\mathcal L$。

一个集类是 σ-代数当且仅当它既是 π 系又是 λ 系。

**定理（Dynkin π-λ）** 若 $\mathcal P$ 是 π 系，$\mathcal L$ 是 λ 系，且 $\mathcal P\subset\mathcal L$，则 $\sigma(\mathcal P)\subset\mathcal L$。

证明梗概：设 $\ell(\mathcal P)$ 是包含 $\mathcal P$ 的最小 λ 系，只需证它对交封闭。先固定 $A\in\mathcal P$，验证 $\{B:A\cap B\in\ell(\mathcal P)\}$ 是包含 $\mathcal P$ 的 λ 系，故包含 $\ell(\mathcal P)$；再固定 $B\in\ell(\mathcal P)$，对 $\{A:A\cap B\in\ell(\mathcal P)\}$ 重复同样的论证。这种“先固定一个、再固定另一个”的两步法是标准套路。

**推论（唯一性）** 若概率测度 $P,Q$ 在 π 系 $\mathcal P$ 上相等，则在 $\sigma(\mathcal P)$ 上相等。因为 $\{A:P(A)=Q(A)\}$ 是 λ 系。例如 $\{(-\infty,x]:x\in\R\}$ 是生成 $\mathcal B(\R)$ 的 π 系，所以**分布函数决定分布**。

## 独立性

σ-代数 $\mathcal F_1,\dots,\mathcal F_n$ **独立**，指对任意 $A_i\in\mathcal F_i$ 有 $P\left(\bigcap_i A_i\right)=\prod_i P(A_i)$；无穷族独立指任意有限子族独立；随机变量独立指 $\sigma(X_i)$ 独立。

- **π 系判别法**：若 π 系 $\mathcal P_1,\dots,\mathcal P_n$ 独立，则 $\sigma(\mathcal P_1),\dots,\sigma(\mathcal P_n)$ 独立。于是 $X,Y$ 独立 $\Longleftrightarrow$ $P(X\le x,Y\le y)=P(X\le x)P(Y\le y)$ 对一切 $x,y$ 成立。
- **分组**：若 $\{\mathcal F_{i,j}\}$ 全体独立，则 $\mathcal G_i=\sigma\left(\bigcup_j\mathcal F_{i,j}\right)$ 独立。所以 $X_1,\dots,X_5$ 独立时，$X_1+X_2$ 与 $X_3X_4X_5$ 独立。
- 独立且可积（或非负）时 $E[XY]=EX\cdot EY$，这是 Fubini 定理作用在乘积测度 $\mu_X\otimes\mu_Y$ 上的结果。

**Borel–Cantelli 引理** 记 $\{A_n\ \text{i.o.}\}=\limsup_n A_n=\bigcap_m\bigcup_{n\ge m}A_n$。

1. 若 $\sum_n P(A_n)<\infty$，则 $P(A_n\ \text{i.o.})=0$。
2. 若 $A_n$ **相互独立**且 $\sum_n P(A_n)=\infty$，则 $P(A_n\ \text{i.o.})=1$。

第二条的证明：$P\left(\bigcap_{n=m}^{N}A_n^c\right)=\prod_{n=m}^{N}(1-P(A_n))\le\exp\left(-\sum_{n=m}^{N}P(A_n)\right)\to0$。

## Kolmogorov 0-1 律

设 $X_1,X_2,\dots$ 是随机变量，**尾 σ-代数**为 $\mathcal T=\bigcap_{n\ge1}\sigma(X_n,X_{n+1},\dots)$。$\{\lim_n X_n\text{ 存在}\}$、$\{\sum_n X_n\text{ 收敛}\}$、$\{\limsup_n S_n/n\le c\}$ 都是尾事件；而 $\{\sum_n X_n>0\}$、$\{S_n=0\ \text{i.o.}\}$ 一般不是，因为改动 $X_1$ 可能改变它们。

**定理** 若 $X_1,X_2,\dots$ 独立，则对任意 $A\in\mathcal T$，$P(A)\in\{0,1\}$。

证明梗概：(1) 由分组，$\sigma(X_1,\dots,X_n)$ 与 $\sigma(X_{n+1},\dots)$ 独立，而后者包含 $\mathcal T$，故 $\sigma(X_1,\dots,X_n)$ 与 $\mathcal T$ 独立。(2) $\bigcup_n\sigma(X_1,\dots,X_n)$ 是 π 系，生成 $\sigma(X_1,X_2,\dots)$，由 π 系判别法，$\sigma(X_1,X_2,\dots)$ 与 $\mathcal T$ 独立。(3) $\mathcal T\subset\sigma(X_1,X_2,\dots)$，所以 $A$ 与自身独立：$P(A)=P(A\cap A)=P(A)^2$。

推论：关于 $\mathcal T$ 可测的随机变量几乎必然是常数。定理只告诉你概率是 $0$ 或 $1$，不告诉你是哪一个——那需要大数定律、三级数定理等具体工具。

## Kolmogorov 扩张定理

“取一列独立同分布的随机变量”这句话需要存在性保证。

**定理** 设对每个 $n$ 给定 $(\R^n,\mathcal B(\R^n))$ 上的概率测度 $\mu_n$，并满足相容性 $\mu_{n+1}(A\times\R)=\mu_n(A)$。则在 $(\R^{\N},\mathcal B(\R)^{\otimes\N})$ 上存在唯一的概率测度 $P$，使坐标过程 $X_k(\omega)=\omega_k$ 满足 $P((X_1,\dots,X_n)\in A)=\mu_n(A)$。

唯一性来自 π-λ 定理（柱集构成 π 系）。存在性用 Carathéodory 扩张：先在柱集代数上定义 $P$，难点是可数可加性，等价于“柱集列 $C_k\downarrow\emptyset$ 蕴含 $P(C_k)\to0$”，证明要用 $\R^n$ 上测度的内正则性（紧集逼近）。定理对一般指标集 $T$ 和 Polish 状态空间同样成立，这是构造随机过程的出发点。取 $\mu_n=\mu^{\otimes n}$ 就得到独立同分布序列。

# 例题

## 例 1：两两独立不等于相互独立

掷两枚均匀硬币，$A=\{\text{第一枚正面}\}$，$B=\{\text{第二枚正面}\}$，$C=\{\text{两枚结果相同}\}$。判断 $A,B,C$ 是否两两独立、是否相互独立。

### 解

样本空间有 $4$ 个等可能的点。$P(A)=P(B)=P(C)=\frac12$。

两两的交：$A\cap B=\{\text{正正}\}$，$A\cap C=\{\text{正正}\}$，$B\cap C=\{\text{正正}\}$，概率都是 $\frac14=\frac12\cdot\frac12$，所以两两独立。

三个的交：$A\cap B\cap C=\{\text{正正}\}$，概率 $\frac14\ne\frac18=P(A)P(B)P(C)$，所以不相互独立。

从 σ-代数的角度看更清楚：$C\in\sigma(A,B)$，它完全由 $A,B$ 决定，不可能与 $\sigma(A,B)$ 独立。这也提醒我们使用“π 系判别法”时不能偷懒：$C$ 与 $A$ 独立、$C$ 与 $B$ 独立，并不能推出 $C$ 与 $\sigma(A,B)$ 独立，因为 $\{A,B\}$ 不是 π 系；要用判别法，必须对交封闭的 $\{A,B,A\cap B\}$ 逐个验证，而这里恰好在 $A\cap B$ 上失败。

## 例 2：用 π-λ 定理证明“分布函数乘积”刻画独立

设 $P(X\le x,Y\le y)=F_X(x)F_Y(y)$ 对一切实数 $x,y$ 成立。证明 $X$ 与 $Y$ 独立。

### 解

**第一步，选 π 系。** 令 $\mathcal P_X=\{\{X\le x\}:x\in\R\}$，$\mathcal P_Y=\{\{Y\le y\}:y\in\R\}$。因为 $\{X\le x\}\cap\{X\le x'\}=\{X\le\min(x,x')\}$，它们都是 π 系，并分别生成 $\sigma(X)$、$\sigma(Y)$。

**第二步，固定一边。** 固定 $B=\{Y\le y\}$，令 $\mathcal L_B=\{A\in\mathcal F:P(A\cap B)=P(A)P(B)\}$。验证它是 λ 系：$\Omega\in\mathcal L_B$；若 $A_1\subset A_2$ 都在其中，则 $P((A_2\setminus A_1)\cap B)=P(A_2\cap B)-P(A_1\cap B)=(P(A_2)-P(A_1))P(B)$；若 $A_n\uparrow A$，由概率的连续性取极限。由假设 $\mathcal P_X\subset\mathcal L_B$，故 $\sigma(X)\subset\mathcal L_B$。

**第三步，固定另一边。** 现在固定任意 $A\in\sigma(X)$，令 $\mathcal L_A=\{B:P(A\cap B)=P(A)P(B)\}$，同理是 λ 系；第二步说明 $\mathcal P_Y\subset\mathcal L_A$，所以 $\sigma(Y)\subset\mathcal L_A$。

于是对任意 $A\in\sigma(X)$、$B\in\sigma(Y)$ 都有 $P(A\cap B)=P(A)P(B)$，即 $X$ 与 $Y$ 独立。

## 例 3：Borel–Cantelli 与 0-1 律联手

设 $X_1,X_2,\dots$ 独立同分布且 $E|X_1|=\infty$。证明 $P\left(S_n/n\text{ 收敛到有限极限}\right)=0$，其中 $S_n=X_1+\dots+X_n$。

### 解

**第一步，把期望无穷翻译成级数发散。** 对非负随机变量 $Z$ 有 $EZ\le\sum_{n\ge0}P(Z\ge n)$，所以 $\sum_{n}P(|X_1|\ge n)=\infty$。因为同分布，$\sum_n P(|X_n|\ge n)=\infty$。

**第二步，用第二 Borel–Cantelli 引理。** 事件 $A_n=\{|X_n|\ge n\}$ 相互独立，所以 $P(|X_n|\ge n\ \text{i.o.})=1$。

**第三步，推出矛盾。** 若在某个 $\omega$ 上 $S_n/n\to c$（有限），则

$$\frac{X_n}{n}=\frac{S_n}{n}-\frac{n-1}{n}\cdot\frac{S_{n-1}}{n-1}\to c-c=0,$$

于是 $|X_n|\ge n$ 只能发生有限次。这样的 $\omega$ 落在一个零概率集里，所以 $P(S_n/n\text{ 收敛到有限极限})=0$。

注意 $\{S_n/n\text{ 收敛}\}$ 是尾事件，0-1 律事先就告诉我们答案只能是 $0$ 或 $1$；Borel–Cantelli 引理负责判定是哪一个。结合强大数定律：独立同分布时，$S_n/n$ 几乎必然收敛到有限极限当且仅当 $E|X_1|<\infty$。

# 易错点

- **唯一性需要 π 系**。两个概率测度在“生成 σ-代数的集类”上相等并不够，这个集类必须对交封闭。不对交封闭时可以给出反例（见题库）。
- **两两独立 $\ne$ 相互独立**。$n$ 个事件相互独立要验证 $2^n-n-1$ 个等式；只验证两两的交、或只验证全体的交都不够。
- **第二 Borel–Cantelli 引理不能丢掉独立性**。取 $A_n\equiv A$，$P(A)=\frac12$，则 $\sum P(A_n)=\infty$，但 $P(A_n\ \text{i.o.})=\frac12$。
- **尾事件的判定**：标准是“改动任意有限多个 $X_k$ 不影响它是否发生”。$\{\sum X_n\text{ 收敛}\}$ 是尾事件，$\{\sum X_n>0\}$ 不是。0-1 律也只对**独立**序列成立。
- **可测性不是摆设**。$\sigma(X)$ 可测等价于“是 $X$ 的 Borel 函数”；把“$Y$ 由 $X$ 决定”写成 $Y\in\sigma(X)$ 时，这个函数必须可测。

# 题库

## [tf] 难度2
设集类 $\mathcal C$ 生成 σ-代数 $\mathcal F$。若概率测度 $P$ 与 $Q$ 在 $\mathcal C$ 的每个集合上取值相等，则 $P=Q$ 在整个 $\mathcal F$ 上成立。

= 错

### 解析
需要 $\mathcal C$ 是 π 系。反例：$\Omega=\{1,2,3,4\}$，$\mathcal C=\{\{1,2\},\{2,3\}\}$，它生成全体子集（$\{2\}=\{1,2\}\cap\{2,3\}$，进而得到所有单点集）。取 $P$ 为均匀分布，$Q$ 给 $1,2,3,4$ 的质量分别为 $\frac12,0,\frac12,0$。则 $P(\{1,2\})=Q(\{1,2\})=\frac12$，$P(\{2,3\})=Q(\{2,3\})=\frac12$，但 $P(\{2\})=\frac14\ne0=Q(\{2\})$。$\mathcal C$ 不含 $\{1,2\}\cap\{2,3\}$，不是 π 系。

## [fill] 难度2
$\Omega=\{1,2,3,4\}$ 上取均匀概率，$A=\{1,2\}$，$B=\{1,3\}$，$C=\{1,4\}$。则 $P(A\cap B\cap C)-P(A)P(B)P(C)=$ ____

= 1/8

### 解析
$P(A)=P(B)=P(C)=\frac12$，$A\cap B\cap C=\{1\}$，概率为 $\frac14$。所以差是 $\frac14-\frac18=\frac18$。同时两两的交都是 $\{1\}$，概率 $\frac14=\frac12\cdot\frac12$：这三个事件两两独立但不相互独立。

## [multi] 难度3
下列 $\R$（或给定集合）上的集类中，是 π 系的有

- (x) $\{(-\infty,x]:x\in\R\}$
- (x) $\{(a,b]:a<b\}\cup\{\emptyset\}$
- ( ) $\{[x-1,x+1]:x\in\R\}$
- ( ) $\{A\subset\{1,2,3,4\}:A\text{ 的元素个数是偶数}\}$

### 解析
左无穷区间族与左开右闭区间族对交封闭：$(-\infty,x]\cap(-\infty,x']=(-\infty,\min(x,x')]$；两个左开右闭区间的交仍是左开右闭区间或空集。长度为 $2$ 的闭区间族不是：$[0,2]\cap[1,3]=[1,2]$ 长度为 $1$，不在集类里。偶数元子集族是经典例子：它是 λ 系（含全集，对真差和递增并封闭），但 $\{1,2\}\cap\{2,3\}=\{2\}$ 有奇数个元素，所以不是 π 系，也就不是 σ-代数。

## [choice] 难度3
设 $X_1,X_2,\dots$ 是独立随机变量，$S_n=X_1+\dots+X_n$。下列事件中，**一般不是**尾事件的是

- ( ) $\{\lim_{n\to\infty}X_n=0\}$
- ( ) $\{\sum_{n}X_n\text{ 收敛}\}$
- ( ) $\{\limsup_{n\to\infty}S_n/n\le1\}$
- (x) $\{\sum_{n}X_n\text{ 收敛且和大于 }0\}$

### 解析
$\{X_n\to0\}$、$\{\sum X_n\text{ 收敛}\}$、$\{\limsup S_n/n\le1\}$ 是否发生都不受有限多个 $X_k$ 取值的影响（$S_n/n$ 中前 $k$ 项的贡献 $\frac{X_1+\dots+X_k}{n}\to0$），因此属于每一个 $\sigma(X_n,X_{n+1},\dots)$。级数的**和**却依赖于每一项：取 $X_1=\pm1$ 各以概率 $\frac12$，其余 $X_n=0$，则“和大于 $0$”就是 $\{X_1=1\}$，概率 $\frac12$，由 0-1 律它不可能是尾事件。

## [choice] 难度3
设 $X_1,X_2,\dots$ 独立同分布，服从参数为 $1$ 的指数分布，即 $P(X_1>t)=e^{-t}$（$t\ge0$）。则 $\limsup_{n\to\infty}\dfrac{X_n}{\ln n}$ 几乎必然等于

- ( ) $0$
- (x) $1$
- ( ) $e$
- ( ) $+\infty$

### 解析
对常数 $c>0$，$P(X_n>c\ln n)=n^{-c}$。$c>1$ 时 $\sum n^{-c}<\infty$，由第一 Borel–Cantelli 引理，$X_n>c\ln n$ 几乎必然只发生有限次，故 $\limsup\le c$；$c\le1$ 时 $\sum n^{-c}=\infty$ 且事件独立，由第二引理它几乎必然发生无穷次，故 $\limsup\ge c$。令 $c\downarrow1$ 与取 $c=1$ 得 $\limsup=1$。选 $0$ 是把“$X_n/\ln n$ 依概率趋于 $0$”与几乎必然的上极限混淆了。

## [tf] 难度3
随机变量 $X$ 与它自身独立，当且仅当存在常数 $c$ 使 $P(X=c)=1$。

= 对

### 解析
若 $X$ 与自身独立，则对任意 $x$，$P(X\le x)=P(X\le x,X\le x)=P(X\le x)^2$，所以分布函数只取 $0$ 和 $1$，$X$ 几乎必然等于它的跳跃点 $c$。反之，若 $P(X=c)=1$，则 $\sigma(X)$ 中每个事件的概率都是 $0$ 或 $1$，这样的事件与任何事件独立。Kolmogorov 0-1 律的证明最后一步正是这个论证。

## [tf] 难度2
若事件列 $A_1,A_2,\dots$ 满足 $\sum_{n}P(A_n)=\infty$，则 $P(A_n\text{ 发生无穷多次})=1$。

= 错

### 解析
第二 Borel–Cantelli 引理需要 $A_n$ 相互独立（或至少两两独立）。反例：令 $A_n=A$ 对所有 $n$，其中 $P(A)=\frac12$。则 $\sum_nP(A_n)=\infty$，但 $\{A_n\ \text{i.o.}\}=A$，概率只有 $\frac12$。

## [open] 难度4
设 $\mathcal P_1,\mathcal P_2$ 是概率空间 $(\Omega,\mathcal F,P)$ 中的两个 π 系，且对任意 $A\in\mathcal P_1$、$B\in\mathcal P_2$ 有 $P(A\cap B)=P(A)P(B)$。用 π-λ 定理证明 $\sigma(\mathcal P_1)$ 与 $\sigma(\mathcal P_2)$ 独立。

### 解析
**第一步。** 固定 $B\in\mathcal P_2$，令 $\mathcal L_B=\{A\in\mathcal F:P(A\cap B)=P(A)P(B)\}$。验证 $\mathcal L_B$ 是 λ 系：

- $\Omega\in\mathcal L_B$，因为 $P(\Omega\cap B)=P(B)$；
- 若 $A_1\subset A_2$ 且都在 $\mathcal L_B$ 中，则 $(A_2\setminus A_1)\cap B=(A_2\cap B)\setminus(A_1\cap B)$，所以 $P((A_2\setminus A_1)\cap B)=P(A_2)P(B)-P(A_1)P(B)=P(A_2\setminus A_1)P(B)$；
- 若 $A_n\in\mathcal L_B$ 且 $A_n\uparrow A$，则 $A_n\cap B\uparrow A\cap B$，由概率的下连续性 $P(A\cap B)=\lim P(A_n)P(B)=P(A)P(B)$。

由假设 $\mathcal P_1\subset\mathcal L_B$，$\mathcal P_1$ 是 π 系，故由 π-λ 定理 $\sigma(\mathcal P_1)\subset\mathcal L_B$。这说明：对任意 $A\in\sigma(\mathcal P_1)$、$B\in\mathcal P_2$ 有 $P(A\cap B)=P(A)P(B)$。

**第二步。** 固定 $A\in\sigma(\mathcal P_1)$，令 $\mathcal L_A=\{B\in\mathcal F:P(A\cap B)=P(A)P(B)\}$。与上面完全相同的验证说明 $\mathcal L_A$ 是 λ 系；第一步的结论给出 $\mathcal P_2\subset\mathcal L_A$。再用一次 π-λ 定理得 $\sigma(\mathcal P_2)\subset\mathcal L_A$。

综上，对任意 $A\in\sigma(\mathcal P_1)$、$B\in\sigma(\mathcal P_2)$ 都有 $P(A\cap B)=P(A)P(B)$，即两个 σ-代数独立。

## [open] 难度4
设 $X_1,X_2,\dots$ 是独立随机变量，$S_n=X_1+\dots+X_n$。证明：$\limsup_{n\to\infty}S_n/n$ 几乎必然等于某个常数 $c\in[-\infty,+\infty]$。

### 解析
记 $L=\limsup_n S_n/n$（取值于 $[-\infty,+\infty]$）。

**$L$ 关于尾 σ-代数可测。** 对任意固定的 $k$，当 $n>k$ 时

$$\frac{S_n}{n}=\frac{X_1+\dots+X_k}{n}+\frac{X_{k+1}+\dots+X_n}{n},$$

第一项当 $n\to\infty$ 时趋于 $0$，所以 $L=\limsup_n\frac{X_{k+1}+\dots+X_n}{n}$，它是 $X_{k+1},X_{k+2},\dots$ 的可测函数，即 $L$ 关于 $\sigma(X_{k+1},X_{k+2},\dots)$ 可测。$k$ 任意，故 $L$ 关于 $\mathcal T=\bigcap_k\sigma(X_{k+1},\dots)$ 可测。

**用 0-1 律。** 对每个 $x\in\R$，$\{L\le x\}\in\mathcal T$，由 Kolmogorov 0-1 律 $P(L\le x)\in\{0,1\}$。令 $c=\inf\{x\in\R:P(L\le x)=1\}$（空集的下确界取 $+\infty$）。

- 若 $c=+\infty$，则对所有 $x$ 有 $P(L\le x)=0$，取 $x=m\to\infty$ 得 $P(L<\infty)=0$，即 $L=+\infty$ a.s.。
- 若 $c=-\infty$，则对所有 $x$ 有 $P(L\le x)=1$，取 $x=-m$ 并令 $m\to\infty$ 得 $L=-\infty$ a.s.。
- 若 $c$ 有限，则对任意 $m$，$P(L\le c+\frac1m)=1$ 且 $P(L\le c-\frac1m)=0$，对 $m$ 取可数交与可数并得 $P(L\le c)=1$、$P(L<c)=0$，即 $L=c$ a.s.。
