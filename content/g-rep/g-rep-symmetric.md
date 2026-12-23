---
id: g-rep-symmetric
summary: $S_n$ 的不可约表示与 $n$ 的分拆一一对应；维数由钩长公式给出，Schur–Weyl 对偶把它联系到线性群。
---

# 直觉

对一般的有限群，不可约表示的个数等于共轭类的个数，但两者之间没有自然的对应。对称群是个例外。$S_n$ 的共轭类由轮换型决定，也就是由 $n$ 的**分拆**决定；而每个分拆 $\lambda$ 又能直接造出一个不可约表示 $S^\lambda$。分拆可以画成一排排左对齐的方格（Young 图），于是 $S_n$ 的表示论变成了摆弄方格的组合学：

- 维数是“把 $1,\dots,n$ 填入方格，使行列都递增”的方法数；
- 这个数有一个封闭公式：$n!$ 除以所有格子的“钩长”之积；
- 把表示限制到 $S_{n-1}$，就是从 Young 图上拿掉一个角上的格子；
- 与符号表示作张量积，就是把 Young 图沿对角线翻转。

没有哪一族非交换群的表示被了解得如此具体。

更意外的是，同一批 Young 图还控制着另一类完全不同的对象：一般线性群 $\mathrm{GL}_m(\C)$ 的不可约多项式表示。原因是张量空间 $V^{\otimes n}$ 上同时有两个群在作用，$S_n$ 交换张量因子，$\mathrm{GL}(V)$ 对每个因子同时作线性变换，而且这两个作用恰好互为“交换子”。这就是 Schur–Weyl 对偶，它把有限群与 Lie 群的表示论连在了一起。

# 讲解

## 分拆与 Young 图

$n$ 的**分拆** $\lambda=(\lambda_1\ge\lambda_2\ge\cdots\ge\lambda_\ell>0)$，$\sum\lambda_i=n$，记 $\lambda\vdash n$，$\ell(\lambda)=\ell$ 是长度。它的 **Young 图**第 $i$ 行有 $\lambda_i$ 个格子。**共轭分拆** $\lambda'$ 是把图转置：$\lambda'_j$ 是第 $j$ 列的格子数。分拆数 $p(n)=1,2,3,5,7,11,15,\dots$（$n=1,2,\dots$）。

$S_n$ 中轮换型为 $\lambda$ 的置换构成一个共轭类，所以 $S_n$ 恰有 $p(n)$ 个不可约表示。

形状为 $\lambda$ 的 **Young 表**是把 $1,\dots,n$ 不重复地填入 Young 图；若每行从左到右、每列从上到下都递增，称为**标准 Young 表**。标准表的个数记作 $f^\lambda$。

## Specht 模

固定 $\lambda\vdash n$。

- 两个 Young 表若每行的元素集合相同，称为行等价；等价类 $\{t\}$ 称为**表型**（tabloid）。$S_n$ 置换全体 $\lambda$-表型，得到置换模 $M^\lambda$，维数 $\dfrac{n!}{\lambda_1!\lambda_2!\cdots}$。它就是 $\operatorname{Ind}_{S_\lambda}^{S_n}\mathbf 1$，$S_\lambda=S_{\lambda_1}\times S_{\lambda_2}\times\cdots$ 是 Young 子群。
- 对 Young 表 $t$，设 $C_t\le S_n$ 是保持 $t$ 的每一列（作为集合）不变的子群。定义**多表型**
$$e_t=\sum_{\sigma\in C_t}\operatorname{sgn}(\sigma)\,\sigma\{t\}\in M^\lambda.$$
- **Specht 模** $S^\lambda\subseteq M^\lambda$ 是全体 $e_t$ 张成的子空间。因为 $\pi e_t=e_{\pi t}$，它是子表示。

**定理** 

1. $S^\lambda$（$\lambda\vdash n$）是不可约的，互不同构，并且给出 $S_n$ 的全部不可约复表示。
2. $\{e_t:t\text{ 是标准 Young 表}\}$ 是 $S^\lambda$ 的一组基。所以 $\dim S^\lambda=f^\lambda$。
3. $S^{\lambda'}\cong S^\lambda\otimes\operatorname{sgn}$。
4. 这些表示都可以在 $\Q$ 上实现，所以 $S_n$ 的特征标值都是整数。

基本例子：$S^{(n)}$ 是平凡表示；$S^{(1^n)}$ 是符号表示；$S^{(n-1,1)}$ 是 $n-1$ 维标准表示。

**Young 法则。** $M^\mu\cong\bigoplus_{\lambda\trianglerighteq\mu}(S^\lambda)^{\oplus K_{\lambda\mu}}$，其中 $\trianglerighteq$ 是分拆的控制序，Kostka 数 $K_{\lambda\mu}$ 是形状 $\lambda$、内容 $\mu$ 的半标准表的个数，$K_{\mu\mu}=1$。例如 $M^{(n-1,1)}=S^{(n)}\oplus S^{(n-1,1)}$。

## 钩长公式

格子 $(i,j)$ 的**钩长** $h(i,j)$ 是它自己、它右边同行的格子、它下方同列的格子的总数：$h(i,j)=(\lambda_i-j)+(\lambda'_j-i)+1$。

**定理（Frame–Robinson–Thrall）**
$$\dim S^\lambda=f^\lambda=\frac{n!}{\prod_{(i,j)\in\lambda}h(i,j)}.$$

由 $\sum d_i^2=|G|$ 得到恒等式 $\sum_{\lambda\vdash n}(f^\lambda)^2=n!$。它有一个组合证明：Robinson–Schensted 对应给出 $S_n$ 与“同形状的标准表对”之间的双射。

## 分支法则

**定理** 把 $S_{n-1}$ 看作 $S_n$ 中固定 $n$ 的子群。则
$$\operatorname{Res}^{S_n}_{S_{n-1}}S^\lambda\cong\bigoplus_{\mu=\lambda-\square}S^\mu,\qquad\operatorname{Ind}_{S_n}^{S_{n+1}}S^\lambda\cong\bigoplus_{\nu=\lambda+\square}S^\nu,$$
求和遍历从 $\lambda$ 去掉一个格子（加上一个格子）后仍是 Young 图的全部 $\mu$（$\nu$）。每个成分的重数都是 $1$。

两个式子由 Frobenius 互反律等价。反复限制，$S^\lambda$ 被分解成一维的直和，每一项对应一条从 $\lambda$ 逐格拆到空图的路径，也就是一个标准 Young 表。这再次说明 $\dim S^\lambda=f^\lambda$。

## 特征标

$\chi^\lambda$ 在轮换型 $\mu$ 上的值可用 **Murnaghan–Nakayama 法则**递归计算：设 $\mu$ 含有一个长为 $r$ 的轮换，去掉它得到 $\mu^-$，则
$$\chi^\lambda(\mu)=\sum_{\xi}(-1)^{\operatorname{ht}(\xi)}\chi^{\lambda\setminus\xi}(\mu^-),$$
求和遍历 $\lambda$ 的全部由 $r$ 个格子组成的**边缘带** $\xi$（连通、不含 $2\times2$ 方块、去掉后仍是 Young 图），$\operatorname{ht}(\xi)$ 是 $\xi$ 占据的行数减 $1$。

特例：$n$-轮换上，$\chi^\lambda$ 只在 $\lambda$ 是钩形 $(n-k,1^k)$ 时非零，值为 $(-1)^k$。

## Schur–Weyl 对偶

设 $V=\C^m$。$V^{\otimes n}$ 上有两个互相交换的作用：$S_n$ 置换张量因子，$\mathrm{GL}(V)$ 对角作用 $g(v_1\otimes\cdots\otimes v_n)=gv_1\otimes\cdots\otimes gv_n$。

**定理（Schur–Weyl）** 作为 $S_n\times\mathrm{GL}(V)$ 的表示，
$$V^{\otimes n}\cong\bigoplus_{\substack{\lambda\vdash n\\\ell(\lambda)\le m}}S^\lambda\otimes\mathbb S_\lambda(V),$$
其中 $\mathbb S_\lambda(V)$ 是 $\mathrm{GL}(V)$ 的互不同构的不可约表示（**Schur 函子**，最高权为 $\lambda$）。$\C[S_n]$ 与 $\mathrm{GL}(V)$ 在 $\operatorname{End}(V^{\otimes n})$ 中生成的两个子代数互为中心化子。

- $\mathbb S_{(n)}(V)=\operatorname{Sym}^nV$，$\mathbb S_{(1^n)}(V)=\Lambda^nV$；$\ell(\lambda)>m$ 时 $\mathbb S_\lambda(V)=0$。
- 维数是形状 $\lambda$、填入 $1,\dots,m$ 的半标准表（行弱增、列严格增）的个数，由**钩长–容度公式**给出：
$$\dim\mathbb S_\lambda(\C^m)=\prod_{(i,j)\in\lambda}\frac{m+j-i}{h(i,j)}.$$
- 只看 $\mathrm{GL}(V)$ 的作用：$V^{\otimes n}\cong\bigoplus_\lambda\mathbb S_\lambda(V)^{\oplus f^\lambda}$。$n=2$ 时就是 $V\otimes V=\operatorname{Sym}^2V\oplus\Lambda^2V$。

$\mathrm{GL}_m(\C)$ 的每个不可约多项式表示都以这种方式出现，所以 Young 图同时给 $S_n$ 和 $\mathrm{GL}_m$ 的表示编号。

# 例题

## 例 1：钩长与标准表

对 $\lambda=(3,2)$，求各格的钩长，用钩长公式算 $\dim S^\lambda$，并列出全部标准 Young 表。

### 解

**钩长。** 第一行：$(1,1)$ 右边 $2$ 格、下边 $1$ 格，钩长 $4$；$(1,2)$ 右 $1$ 下 $1$，钩长 $3$；$(1,3)$ 右 $0$ 下 $0$，钩长 $1$。第二行：$(2,1)$ 钩长 $2$，$(2,2)$ 钩长 $1$。

按 Young 图的形状排列，钩长是
$$\begin{matrix}4&3&1\\2&1&\end{matrix}$$

**维数。** $f^{(3,2)}=\dfrac{5!}{4\cdot3\cdot1\cdot2\cdot1}=\dfrac{120}{24}=5$。

**标准表。** $1$ 必在左上角。按第二行的两个数来列举（第一行是其余三个数，递增排列）。第二行为 $(a,b)$，$a<b$，需要 $a$ 大于第一行第一个数（即 $1$，自动成立），$b$ 大于第一行第二个数：

- 第二行 $4,5$：第一行 $1,2,3$ ✓；
- 第二行 $3,5$：第一行 $1,2,4$，$3>1$、$5>2$ ✓；
- 第二行 $3,4$：第一行 $1,2,5$ ✓；
- 第二行 $2,5$：第一行 $1,3,4$，$5>3$ ✓；
- 第二行 $2,4$：第一行 $1,3,5$，$4>3$ ✓；
- 第二行 $2,3$：第一行 $1,4,5$，需要 $3>4$，不成立。

共 $5$ 个，与公式一致。

## 例 2：$S_4$ 的不可约表示与分支

把 $4$ 的五个分拆与 $S_4$ 的不可约表示对应起来，并验证分支法则。

### 解

**维数。** 用钩长公式：

- $(4)$：钩长 $4,3,2,1$，$f=1$。平凡表示。
- $(3,1)$：钩长 $4,2,1;1$，$f=\frac{24}{8}=3$。标准表示 $V$。
- $(2,2)$：钩长 $3,2;2,1$，$f=\frac{24}{12}=2$。二维表示 $W$。
- $(2,1,1)$：钩长 $4,1;2;1$，$f=3$。它是 $(3,1)$ 的共轭，$V'=V\otimes\operatorname{sgn}$。
- $(1^4)$：$f=1$。符号表示。

$1+9+4+9+1=24$ ✓。$(2,2)$ 自共轭，对应 $W\otimes\operatorname{sgn}\cong W$。

**分支。** 限制到 $S_3$（不可约表示 $S^{(3)}=\mathbf 1$，$S^{(2,1)}=U$，$S^{(1^3)}=\operatorname{sgn}$）：

- $(3,1)$ 可去掉的格子有两个，得到 $(2,1)$ 和 $(3)$：$\operatorname{Res}V=U\oplus\mathbf 1$；
- $(2,2)$ 只能去掉右下角，得到 $(2,1)$：$\operatorname{Res}W=U$；
- $(2,1,1)$ 得到 $(1,1,1)$ 和 $(2,1)$：$\operatorname{Res}V'=\operatorname{sgn}\oplus U$。

维数 $3=2+1$，$2=2$，$3=1+2$ 都吻合，也与直接用特征标内积算出的结果一致。

## 例 3：$V^{\otimes3}$ 的分解

设 $V=\C^m$。写出 $V^{\otimes3}$ 的 Schur–Weyl 分解，并对 $m=2,3$ 验证维数。

### 解

$3$ 的分拆是 $(3),(2,1),(1,1,1)$，$f^\lambda=1,2,1$。所以作为 $\mathrm{GL}(V)$ 的表示
$$V^{\otimes3}\cong\operatorname{Sym}^3V\ \oplus\ \mathbb S_{(2,1)}(V)^{\oplus2}\ \oplus\ \Lambda^3V.$$

**$\mathbb S_{(2,1)}$ 的维数。** $(2,1)$ 的钩长是 $3,1;1$。钩长–容度公式的分子：$(1,1)$ 格是 $m$，$(1,2)$ 格是 $m+1$，$(2,1)$ 格是 $m-1$：
$$\dim\mathbb S_{(2,1)}(\C^m)=\frac{m(m+1)(m-1)}{3}.$$

**$m=3$。** $\dim\operatorname{Sym}^3=\binom53=10$，$\dim\mathbb S_{(2,1)}=\frac{3\cdot4\cdot2}{3}=8$，$\dim\Lambda^3=1$。$10+2\cdot8+1=27=3^3$ ✓。（$8$ 维表示限制到 $\mathrm{SL}_3$ 是伴随表示。）

**$m=2$。** $\dim\operatorname{Sym}^3=4$，$\dim\mathbb S_{(2,1)}=\frac{2\cdot3\cdot1}{3}=2$，$\Lambda^3=0$（$\ell(\lambda)=3>2$）。$4+2\cdot2+0=8=2^3$ ✓。物理上这是“三个自旋 $\frac12$ 合成一个自旋 $\frac32$ 和两个自旋 $\frac12$”。

# 易错点

- 把钩长算成“右边格数加下边格数”而忘了加上格子本身。角上的格子钩长是 $1$，不是 $0$。
- 混淆标准表与半标准表。标准表用 $1,\dots,n$ 各一次、行列都严格递增，计数 $S_n$ 的表示 $S^\lambda$ 的维数；半标准表允许重复、行弱增列严增，计数 $\mathrm{GL}_m$ 的表示 $\mathbb S_\lambda(\C^m)$ 的维数。
- 认为共轭分拆给出同一个表示。$S^{\lambda'}\cong S^\lambda\otimes\operatorname{sgn}$，维数相同，但一般不同构；只有 $\lambda=\lambda'$ 时才是同一个。
- 忘记 Schur–Weyl 分解中的限制 $\ell(\lambda)\le m$。行数超过 $\dim V$ 的 Young 图对应的 Schur 函子为零，例如 $\Lambda^3(\C^2)=0$。
- 把 $M^\lambda$ 与 $S^\lambda$ 混为一谈。$M^\lambda$ 是置换表示，一般可约；$S^\lambda$ 是它里面的一个不可约子表示。

# 题库

## [fill] 难度2
用钩长公式计算：$S_6$ 的不可约表示 $S^{(3,2,1)}$ 的维数是 ____

= 16

### 解析
$(3,2,1)$ 的钩长：第一行 $5,3,1$；第二行 $3,1$；第三行 $1$。乘积 $5\cdot3\cdot1\cdot3\cdot1\cdot1=45$。$f=\frac{6!}{45}=\frac{720}{45}=16$。这是 $S_6$ 最大的不可约表示。

## [tf] 难度2
对任意 $n\ge2$ 和任意 $\lambda\vdash n$，$S^\lambda$ 限制到 $S_{n-1}$ 后仍然不可约。

= 错

### 解析
由分支法则，限制是去掉一个角格所得各图对应表示的直和，可去掉的角格个数等于 $\lambda$ 中不同的行长的个数。例如 $\lambda=(2,1)$ 有两个角格，$\operatorname{Res}^{S_3}_{S_2}S^{(2,1)}=S^{(2)}\oplus S^{(1,1)}$，可约。只有矩形的 Young 图（所有行等长）限制后才不可约。

## [tf] 难度3
若 $\lambda=\lambda'$（Young 图关于主对角线对称），则 $\chi^\lambda$ 在每个奇置换上的值都是 $0$。

= 对

### 解析
$S^{\lambda'}\cong S^\lambda\otimes\operatorname{sgn}$。若 $\lambda=\lambda'$，则 $\chi^\lambda=\chi^\lambda\cdot\operatorname{sgn}$，对奇置换 $\sigma$ 有 $\chi^\lambda(\sigma)=-\chi^\lambda(\sigma)$，故为 $0$。例如 $S_4$ 的 $W=S^{(2,2)}$ 在对换和 $4$-轮换上都取 $0$；$S_3$ 的 $S^{(2,1)}$ 在对换上取 $0$。

## [choice] 难度3
$S_5$ 的不可约表示 $S^{(3,2)}$ 限制到 $S_4$ 上同构于

- (x) $S^{(3,1)}\oplus S^{(2,2)}$
- ( ) $S^{(2,2)}\oplus S^{(2,1,1)}$
- ( ) $S^{(4)}\oplus S^{(3,1)}$
- ( ) $S^{(3,1)}\oplus S^{(3,1)}$

### 解析
$(3,2)$ 有两个可去掉的角格：第一行末尾（得到 $(2,2)$）和第二行末尾（得到 $(3,1)$）。所以 $\operatorname{Res}S^{(3,2)}=S^{(3,1)}\oplus S^{(2,2)}$，维数 $3+2=5=f^{(3,2)}$。其余选项中出现的 $(2,1,1)$、$(4)$ 都不能由 $(3,2)$ 去掉一个格子得到；分支法则中每个成分的重数都是 $1$。

## [fill] 难度3
设 $V=\C^4$。$\mathrm{GL}(V)$ 的不可约表示 $\mathbb S_{(2,1)}(V)$ 的维数是 ____

= 20

### 解析
钩长–容度公式：$\dim\mathbb S_{(2,1)}(\C^m)=\frac{m(m+1)(m-1)}{3}$，$m=4$ 时为 $\frac{4\cdot5\cdot3}{3}=20$。检验 Schur–Weyl 的维数：$\dim\operatorname{Sym}^3\C^4=\binom63=20$，$\dim\Lambda^3\C^4=4$，$20+2\cdot20+4=64=4^3$。

## [multi] 难度4
下列关于 $S_n$ 的表示的说法，正确的有

- (x) $\sum_{\lambda\vdash n}(f^\lambda)^2=n!$
- (x) $\chi^\lambda$ 在 $n$-轮换上的值非零，仅当 $\lambda$ 是钩形 $(n-k,1^k)$
- ( ) 存在 $\lambda\ne\mu$ 使 $S^\lambda\cong S^\mu$
- (x) $S_n$ 的不可约特征标的值都是整数

### 解析
$\sum(f^\lambda)^2=n!$ 就是 $\sum d_i^2=|G|$。$n$-轮换上的断言是 Murnaghan–Nakayama 法则的特例：要从 $\lambda$ 中一次去掉一条含 $n$ 个格子的边缘带，$\lambda$ 自身必须是边缘带，不含 $2\times2$ 方块，即钩形。Specht 模在 $\Q$ 上定义，特征标值是有理的代数整数，所以都是整数。“存在 $\lambda\ne\mu$ 使 $S^\lambda\cong S^\mu$”是错的：不同的分拆给出不同构的不可约表示（维数可以相同，如 $S^{(3,1)}$ 与 $S^{(2,1,1)}$，但表示不同构）。

## [open] 难度4
用钩长公式证明：（1）$f^{(n,n)}=\dfrac{1}{n+1}\dbinom{2n}{n}$（Catalan 数）；（2）钩形分拆的维数 $f^{(n-k,1^k)}=\dbinom{n-1}{k}$（$0\le k\le n-1$）。

### 解析
**（1）** $\lambda=(n,n)$ 是 $2\times n$ 的矩形，共 $2n$ 个格子。第一行的格子 $(1,j)$：右边 $n-j$ 格，下边 $1$ 格，钩长 $n-j+2$；$j=1,\dots,n$ 时取值 $n+1,n,\dots,2$，乘积为 $(n+1)!$。第二行的格子 $(2,j)$：右边 $n-j$ 格，下边没有，钩长 $n-j+1$；取值 $n,\dots,1$，乘积为 $n!$。所以
$$f^{(n,n)}=\frac{(2n)!}{(n+1)!\,n!}=\frac{1}{n+1}\cdot\frac{(2n)!}{n!\,n!}=\frac{1}{n+1}\binom{2n}{n}.$$
（$n=2,3,4$ 时为 $2,5,14$。）

**（2）** $\lambda=(n-k,1^k)$：第一行 $n-k$ 格，第一列在其下还有 $k$ 格。

- 角格 $(1,1)$：右边 $n-k-1$ 格，下边 $k$ 格，钩长 $n$；
- 第一行其余的格子 $(1,j)$，$j=2,\dots,n-k$：下边没有格子，钩长 $n-k-j+1$，取值 $n-k-1,\dots,1$，乘积 $(n-k-1)!$；
- 第一列其余的格子 $(i,1)$，$i=2,\dots,k+1$：右边没有格子，钩长 $k+1-i+1$，取值 $k,\dots,1$，乘积 $k!$。

所以
$$f^{(n-k,1^k)}=\frac{n!}{n\cdot(n-k-1)!\,k!}=\frac{(n-1)!}{(n-1-k)!\,k!}=\binom{n-1}{k}.$$
这也可以直接数标准表：$1$ 在角上，从 $2,\dots,n$ 中任选 $k$ 个放入第一列，其余放入第一行，排法唯一。（事实上 $S^{(n-k,1^k)}\cong\Lambda^k$ 标准表示。）

## [open] 难度5
设 $V=\C^m$，$S_3$ 通过置换张量因子作用在 $V^{\otimes3}$ 上。（1）证明 $\sigma\in S_3$ 的迹是 $m^{c(\sigma)}$，其中 $c(\sigma)$ 是 $\sigma$ 的轮换个数（含不动点）；（2）由此求平凡表示、符号表示、二维表示 $U$ 在 $V^{\otimes3}$ 中的重数，并说明它们与 Schur–Weyl 对偶的关系。

### 解析
**（1）** 取 $V$ 的基 $e_1,\dots,e_m$，$V^{\otimes3}$ 有基 $e_{i_1}\otimes e_{i_2}\otimes e_{i_3}$。$\sigma$ 置换这组基（把位置 $j$ 上的因子移到位置 $\sigma(j)$），所以迹等于被固定的基向量的个数。$e_{i_1}\otimes e_{i_2}\otimes e_{i_3}$ 被固定，当且仅当指标函数 $j\mapsto i_j$ 在 $\sigma$ 的每个轮换上取常值。每个轮换可独立地从 $m$ 个值中选一个，所以共有 $m^{c(\sigma)}$ 个，$\operatorname{tr}(\sigma)=m^{c(\sigma)}$。

**（2）** $S_3$ 的三个共轭类：恒等（$1$ 个，$c=3$），对换（$3$ 个，$c=2$），三轮换（$2$ 个，$c=1$）。特征标 $\chi=(m^3,m^2,m)$。与 $S_3$ 的不可约特征标 $\mathbf 1=(1,1,1)$，$\operatorname{sgn}=(1,-1,1)$，$\chi_U=(2,0,-1)$ 作内积：
$$\langle\chi,\mathbf 1\rangle=\frac{m^3+3m^2+2m}{6}=\frac{m(m+1)(m+2)}{6}=\binom{m+2}{3},$$
$$\langle\chi,\operatorname{sgn}\rangle=\frac{m^3-3m^2+2m}{6}=\frac{m(m-1)(m-2)}{6}=\binom m3,$$
$$\langle\chi,\chi_U\rangle=\frac{2m^3-2m}{6}=\frac{m(m-1)(m+1)}{3}.$$

**与 Schur–Weyl 对偶的关系。** 对偶断言 $V^{\otimes3}\cong\bigoplus_\lambda S^\lambda\otimes\mathbb S_\lambda(V)$，所以 $S^\lambda$ 在 $V^{\otimes3}$ 中的重数等于 $\dim\mathbb S_\lambda(V)$。上面三个数正是
$$\dim\operatorname{Sym}^3V=\binom{m+2}{3},\qquad\dim\Lambda^3V=\binom m3,\qquad\dim\mathbb S_{(2,1)}(V)=\frac{m(m+1)(m-1)}{3},$$
最后一个与钩长–容度公式一致。总维数检验：
$$\binom{m+2}3+\binom m3+2\cdot\frac{m(m^2-1)}{3}=\frac{(m^3+3m^2+2m)+(m^3-3m^2+2m)+(4m^3-4m)}{6}=m^3.$$
平凡表示的同型分量是对称张量 $\operatorname{Sym}^3V$，符号表示的同型分量是反对称张量 $\Lambda^3V$；$m\ge2$ 时还有既不对称也不反对称的“混合对称”张量，它们构成 $U\otimes\mathbb S_{(2,1)}(V)$。
