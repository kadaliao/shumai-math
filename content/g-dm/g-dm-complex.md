---
id: g-dm-complex
summary: 带全纯坐标的流形：殆复结构、Dolbeault 上同调、Kähler 度量与紧 Kähler 流形的 Hodge 分解。
---

# 直觉

把光滑流形定义里的“转移映射光滑”换成“转移映射全纯”，就得到复流形。只改了一个词，世界却大不相同。全纯函数极其刚硬：在一个小开集上为零就处处为零，没有“鼓包函数”，没有单位分解；紧复流形上整体的全纯函数只有常数。于是局部构造不能随手粘成整体，“某种全纯对象整体上有多少个”成了有实质内容的问题——上同调正是为回答这类问题而生。

复结构在每个切空间上留下一个印记：“乘以 $i$”这个线性算子 $J$，满足 $J^2=-1$。有了 $J$，复值微分形式可以按含多少个 $\dd z$、多少个 $\dd\bar z$ 分型，外微分随之分裂成 $\dd=\partial+\bar\partial$，Cauchy–Riemann 方程就是 $\bar\partial f=0$。反过来，流形上凭空给一个 $J$ 不一定来自复坐标，需要一个可积性条件。

最丰饶的一类复流形是 **Kähler 流形**：它同时带有复结构 $J$、黎曼度量 $g$ 和辛形式 $\omega$，三者以 $\omega(X,Y)=g(JX,Y)$ 相容。复射影空间及其中的所有光滑代数簇都是 Kähler 的，所以这是代数几何的天然舞台。Kähler 条件的回报是惊人的：三种 Laplace 算子 $\Delta_\dd,\Delta_\partial,\Delta_{\bar\partial}$ 只差常数倍，于是 Hodge 理论中的调和形式可以再按 $(p,q)$ 型细分，得到 $H^k=\bigoplus_{p+q=k}H^{p,q}$。这个分解对拓扑施加了强约束——例如奇数阶 Betti 数必为偶数——仅凭拓扑就能判定许多复流形**不可能**是 Kähler 的。

# 讲解

## 复流形

**定义** $n$ 维**复流形**是一个 $2n$ 维拓扑流形 $X$，带有取值于 $\C^n$ 的图册，其转移映射都是全纯的（双全纯映射）。局部坐标记作 $z^j=x^j+iy^j$。复流形之间的连续映射称为全纯的，如果它在全纯坐标下的表示是全纯的。

例：$\C^n$ 及其开集；Riemann 面（$n=1$）；复射影空间 $\mathbb{CP}^n$（仿射图卡之间的转移是有理函数）；复环面 $\C^n/\Lambda$（$\Lambda\cong\Z^{2n}$ 是格）；$\mathbb{CP}^N$ 中由齐次多项式定义的光滑射影簇；Hopf 曲面（例 2）。

与光滑范畴的差别：

- 全纯转移映射的实 Jacobi 行列式为 $|\det_\C|^2>0$，故复流形自带定向；
- 连通紧复流形上的全纯函数是常数（最大模原理）。因此正维数的紧复流形不能全纯嵌入 $\C^N$——与 Whitney 嵌入定理形成鲜明对比；能嵌入 $\mathbb{CP}^N$ 的称为射影流形。

## 殆复结构与可积性

**定义** 光滑流形 $M$ 上的**殆复结构**是丛同态 $J:TM\to TM$，$J^2=-\mathrm{id}$。

复流形有典范的殆复结构：$J\,\partial_{x^j}=\partial_{y^j}$，$J\,\partial_{y^j}=-\partial_{x^j}$（全纯转移映射满足 Cauchy–Riemann 方程，保证它与图卡无关）。把切丛复化，$J$ 的 $\pm i$ 特征子丛给出分解

$$TM\otimes\C=T^{1,0}\oplus T^{0,1},\qquad T^{0,1}=\overline{T^{1,0}}.$$

在复流形上，$T^{1,0}$ 由 $\dfrac{\partial}{\partial z^j}=\dfrac12\Big(\dfrac{\partial}{\partial x^j}-i\dfrac{\partial}{\partial y^j}\Big)$ 张成，$T^{0,1}$ 由 $\dfrac{\partial}{\partial\bar z^j}=\dfrac12\Big(\dfrac{\partial}{\partial x^j}+i\dfrac{\partial}{\partial y^j}\Big)$ 张成。

**定理（Newlander–Nirenberg）** 殆复结构 $J$ 来自某个复流形结构，当且仅当它**可积**，即下列等价条件成立：

- Nijenhuis 张量 $N_J(X,Y)=[JX,JY]-J[JX,Y]-J[X,JY]-[X,Y]$ 恒为零；
- $T^{1,0}$ 对合：$(1,0)$ 型向量场的 Lie 括号仍是 $(1,0)$ 型。

形式上这与 Frobenius 定理如出一辙，但分布是复的，证明需要求解非线性椭圆方程，困难得多。

关于存在性：

- 殆复结构的存在要求 $M$ 偶数维且可定向，但这还不够。球面中只有 $S^2$ 和 $S^6$ 有殆复结构（$S^4$ 没有）；
- 实二维时 $N_J$ 自动为零，所以定向曲面上的殆复结构都可积；
- $S^6$ 上由八元数给出的殆复结构不可积。$S^6$ 上是否存在别的、可积的殆复结构，是源自 Hopf（1947）的著名问题，历史上正反两方面都出现过有漏洞的“证明”。2026 年 8 月，Alpöge 公布了由 AI 模型 Claude 得到的一份构造，声称给出了微分同胚于 $S^6$ 的紧复三维流形（一般纤维为复二维环面、底为 $\mathbb{CP}^1$ 的纤维化）；随后 Alexeev 公布了它的 Lean 形式化，Engel 写出了自足的证明，Liu–Rollenske、Viaclovsky 等人又给出了更多的例子。截至 2026 年 12 月，这些都还是未经同行评议的预印本，宜看作“已公布、尚在检验”的结果，而不是定论。不论结果如何，$S^6$ 都不可能是 Kähler 流形，因为 $H^2(S^6)=0$。

## $(p,q)$-形式与 Dolbeault 上同调

对偶地，复值微分形式按型分解：

$$\Omega^k(X;\C)=\bigoplus_{p+q=k}\Omega^{p,q}(X),$$

$\Omega^{p,q}$ 由局部形如 $f\,\dd z^{i_1}\wedge\cdots\wedge\dd z^{i_p}\wedge\dd\bar z^{j_1}\wedge\cdots\wedge\dd\bar z^{j_q}$ 的形式组成。在复流形上，外微分只有两个分量：

$$\dd=\partial+\bar\partial,\qquad\partial:\Omega^{p,q}\to\Omega^{p+1,q},\quad\bar\partial:\Omega^{p,q}\to\Omega^{p,q+1},$$

其中 $\bar\partial f=\sum_j\frac{\partial f}{\partial\bar z^j}\dd\bar z^j$。把 $\dd^2=0$ 按型分开得

$$\partial^2=0,\qquad\bar\partial^2=0,\qquad\partial\bar\partial+\bar\partial\partial=0.$$

函数 $f$ 全纯当且仅当 $\bar\partial f=0$；$(p,0)$-形式 $\alpha$ 称为**全纯 $p$-形式**，如果 $\bar\partial\alpha=0$（系数全纯）。

**定义** **Dolbeault 上同调**

$$H^{p,q}_{\bar\partial}(X)=\frac{\ker\big(\bar\partial:\Omega^{p,q}\to\Omega^{p,q+1}\big)}{\operatorname{im}\big(\bar\partial:\Omega^{p,q-1}\to\Omega^{p,q}\big)},\qquad h^{p,q}=\dim_\C H^{p,q}_{\bar\partial}(X).$$

- $H^{p,0}_{\bar\partial}(X)$ 就是整体全纯 $p$-形式的空间。
- **$\bar\partial$-Poincaré 引理**（Dolbeault–Grothendieck）：在多圆盘上，$\bar\partial$-闭的 $(p,q)$-形式（$q\ge1$）都是 $\bar\partial$-恰当的。所以 Dolbeault 上同调与 de Rham 上同调一样是整体不变量；用层的语言，$H^{p,q}_{\bar\partial}(X)$ 是全纯 $p$-形式层的第 $q$ 个上同调。
- 它是**复结构**的不变量，而不仅是拓扑不变量。
- $X$ 紧时 $h^{p,q}$ 有限（$\bar\partial$-Laplace 算子是椭圆的，Hodge 理论同样适用），并有 **Serre 对偶** $h^{p,q}=h^{n-p,n-q}$。

## Hermite 度量与 Kähler 条件

复流形 $(X,J)$ 上的黎曼度量 $g$ 称为 **Hermite 度量**，如果 $g(JX,JY)=g(X,Y)$。它的**基本形式**

$$\omega(X,Y)=g(JX,Y)$$

是一个实的 $(1,1)$-形式；在坐标下

$$\omega=\frac i2\sum_{j,k}h_{j\bar k}\,\dd z^j\wedge\dd\bar z^k,$$

$(h_{j\bar k})$ 是正定 Hermite 矩阵。对 $\C^n$ 的标准度量，$\omega_0=\frac i2\sum_j\dd z^j\wedge\dd\bar z^j=\sum_j\dd x^j\wedge\dd y^j$。$g$、$J$、$\omega$ 三者知二得三，且总有 $\frac{\omega^n}{n!}=\dd V_g$，所以 $\omega$ 非退化。

**定义** Hermite 度量称为 **Kähler 度量**，如果 $\dd\omega=0$。此时 $\omega$ 称为 Kähler 形式，$[\omega]\in H^2(X;\R)$ 称为 Kähler 类。容许 Kähler 度量的复流形称为 Kähler 流形。

**命题** 对 Hermite 度量，下列条件等价：

1. $\dd\omega=0$；
2. $\nabla J=0$，$\nabla$ 是 Levi-Civita 联络（复结构平行）；
3. 局部存在实函数 $\rho$（Kähler 势）使 $\omega=\frac i2\partial\bar\partial\rho$；
4. 每点附近存在全纯坐标使 $h_{j\bar k}=\delta_{jk}+O(|z|^2)$（度量与平坦度量二阶密切）。

条件 4 是 Kähler 几何好用的原因：任何只涉及度量一阶导数的恒等式，只要在 $\C^n$ 上成立，就在一切 Kähler 流形上成立。

| 例子 | 说明 |
| --- | --- |
| $\C^n$、复环面 | 平坦度量，$\rho=\lvert z\rvert^2$ |
| Riemann 面 | 任何 Hermite 度量：$\dd\omega$ 是实二维流形上的 $3$-形式，自动为零 |
| $\mathbb{CP}^n$ | Fubini–Study 度量，仿射坐标下 $\omega_{FS}=\frac{i}{2\pi}\partial\bar\partial\log(1+\lvert z\rvert^2)$ |
| Kähler 流形的复子流形 | 限制度量仍 Kähler（见题库）；故光滑射影簇都是 Kähler 的 |

Kähler 流形是辛流形，所以**紧** Kähler 流形满足 $[\omega]^k\ne0$，偶数阶 Betti 数 $b_{2k}>0$（$0\le k\le n$）。

## Kähler 恒等式与 Hodge 分解

设 $X$ 是紧 Kähler 流形。记 $L=\omega\wedge\cdot$，$\Lambda=L^*$ 为其伴随，$\partial^*,\bar\partial^*$ 为形式伴随，并令

$$\Delta_\dd=\dd\dd^*+\dd^*\dd,\qquad\Delta_\partial=\partial\partial^*+\partial^*\partial,\qquad\Delta_{\bar\partial}=\bar\partial\bar\partial^*+\bar\partial^*\bar\partial.$$

**定理（Kähler 恒等式）** $[\Lambda,\bar\partial]=-i\,\partial^*$，$[\Lambda,\partial]=i\,\bar\partial^*$。由此

$$\Delta_\dd=2\Delta_\partial=2\Delta_{\bar\partial}.$$

证明思路：恒等式只涉及度量的一阶导数，由条件 4 归结为 $\C^n$ 上的直接验算。

$\Delta_{\bar\partial}$ 显然保持 $(p,q)$ 型，于是 $\Delta_\dd$ 也保持：一个形式调和，当且仅当它的每个 $(p,q)$ 分量调和。记 $\mathcal H^{p,q}$ 为调和 $(p,q)$-形式的空间。

**定理（Hodge 分解）** 设 $X$ 是 $n$ 维紧 Kähler 流形。则

$$H^k(X;\C)=\bigoplus_{p+q=k}H^{p,q}(X),\qquad\overline{H^{p,q}(X)}=H^{q,p}(X),$$

其中 $H^{p,q}(X)$ 是可由 $\dd$-闭的 $(p,q)$-形式代表的上同调类全体，且 $H^{p,q}(X)\cong\mathcal H^{p,q}\cong H^{p,q}_{\bar\partial}(X)$。这个分解不依赖 Kähler 度量的选取。

**证明梗概** 由黎曼流形的 Hodge 定理，$H^k(X;\C)\cong\mathcal H^k_\C=\ker\Delta_\dd$；因 $\Delta_\dd$ 保型，$\mathcal H^k_\C=\bigoplus_{p+q=k}\mathcal H^{p,q}$。$\Delta_\dd$ 是实算子，复共轭把 $\mathcal H^{p,q}$ 映到 $\mathcal H^{q,p}$。又 $\mathcal H^{p,q}=\ker\Delta_{\bar\partial}$，对 $\bar\partial$ 的 Hodge 定理给出 $\mathcal H^{p,q}\cong H^{p,q}_{\bar\partial}$。

**推论**（$X$ 为 $n$ 维紧 Kähler 流形）：

- $b_k=\sum_{p+q=k}h^{p,q}$；
- **Hodge 对称** $h^{p,q}=h^{q,p}$；加上 Serre 对偶 $h^{p,q}=h^{n-p,n-q}$；
- **奇数阶 Betti 数是偶数**：$b_{2r+1}=2\sum_{p<q,\ p+q=2r+1}h^{p,q}$；
- $h^{p,p}\ge1$（$0\le p\le n$），因为 $[\omega^p]\ne0$ 是 $(p,p)$ 型的；
- 全纯形式都是闭的，且非零的全纯形式不恰当（见题库）；
- **硬 Lefschetz 定理**：$L^k:H^{n-k}(X)\to H^{n+k}(X)$ 是同构。

Hodge 数排成“Hodge 菱形”，它关于竖直轴（Hodge 对称）和中心（Serre 对偶）对称。

| 流形 | 非零的 Hodge 数 |
| --- | --- |
| $\mathbb{CP}^n$ | $h^{p,p}=1$（$0\le p\le n$） |
| 亏格 $g$ 的紧 Riemann 面 | $h^{0,0}=h^{1,1}=1$，$h^{1,0}=h^{0,1}=g$ |
| $n$ 维复环面 | $h^{p,q}=\binom np\binom nq$ |
| K3 曲面 | $h^{0,0}=h^{2,2}=1$，$h^{2,0}=h^{0,2}=1$，$h^{1,1}=20$ |

对非 Kähler 的紧复流形，这些结论都可能失效：Hopf 曲面有 $h^{1,0}=0$ 而 $h^{0,1}=1$。

# 例题

## 例 1：$\mathbb{CP}^1$ 上的 Fubini–Study 形式

在 $\mathbb{CP}^1$ 的仿射坐标 $z$ 下，$\omega_{FS}=\dfrac{i}{2\pi}\partial\bar\partial\log(1+|z|^2)$。把它用 $x,y$ 写出，说明它是 Kähler 形式，并求 $\int_{\mathbb{CP}^1}\omega_{FS}$。

### 解

**计算 $\partial\bar\partial$。** 把 $|z|^2$ 写成 $z\bar z$，

$$\bar\partial\log(1+z\bar z)=\frac{z\,\dd\bar z}{1+z\bar z},\qquad\partial\Big(\frac{z}{1+z\bar z}\Big)=\frac{(1+z\bar z)-z\bar z}{(1+z\bar z)^2}\,\dd z=\frac{\dd z}{(1+|z|^2)^2}.$$

所以 $\partial\bar\partial\log(1+|z|^2)=\dfrac{\dd z\wedge\dd\bar z}{(1+|z|^2)^2}$。

**化为实形式。** $\dd z\wedge\dd\bar z=(\dd x+i\,\dd y)\wedge(\dd x-i\,\dd y)=-2i\,\dd x\wedge\dd y$，故 $i\,\dd z\wedge\dd\bar z=2\,\dd x\wedge\dd y$，

$$\omega_{FS}=\frac1\pi\cdot\frac{\dd x\wedge\dd y}{(1+x^2+y^2)^2}.$$

**Kähler 性。** 系数为正，对应的 Hermite 度量是 $g=\frac1\pi\frac{\dd x^2+\dd y^2}{(1+r^2)^2}$，正定；$\omega_{FS}$ 是实二维流形上的 $2$-形式，自动闭。（在另一张图卡 $w=1/z$ 下，$\log(1+|z|^2)=\log(1+|w|^2)-\log|w|^2$，而 $\partial\bar\partial\log|w|^2=0$，所以形式整体定义且在 $z=\infty$ 处光滑。）

**积分。**

$$\int_{\mathbb{CP}^1}\omega_{FS}=\frac1\pi\int_0^{2\pi}\!\!\int_0^\infty\frac{r\,\dd r\,\dd\theta}{(1+r^2)^2}=\frac1\pi\cdot2\pi\cdot\frac12=1.$$

归一化因子 $\frac1{2\pi}$ 正是为此而设：$[\omega_{FS}]$ 是 $H^2(\mathbb{CP}^1;\Z)$ 的生成元。几何上，$g$ 是面积为 $1$ 的圆球面度量。

## 例 2：Hopf 曲面不是 Kähler 流形

令 $X=(\C^2\setminus\{0\})/\sim$，其中 $z\sim2^kz$（$k\in\Z$）。证明 $X$ 是紧复曲面，但不容许任何 Kähler 度量。

### 解

**复流形。** $z\mapsto2z$ 是 $\C^2\setminus\{0\}$ 的双全纯映射，它生成的群 $\Z$ 的作用自由且逆紧不连续，所以商空间是复流形，复维数为 $2$。

**拓扑。** 映射 $z\mapsto\big(z/|z|,\ \log_2|z|\bmod1\big)$ 给出微分同胚 $X\cong S^3\times S^1$：每条轨道与壳层 $\{1\le|z|<2\}$ 恰交于一点，再把 $|z|=1$ 与 $|z|=2$ 粘起来。所以 $X$ 紧。

**Betti 数。** 由 Künneth 公式，$b_1(S^3\times S^1)=b_1(S^3)+b_1(S^1)=0+1=1$，$b_2(S^3\times S^1)=0$。

**不是 Kähler。** 紧 Kähler 流形的奇数阶 Betti 数为偶数，而 $b_1(X)=1$。或者：紧 Kähler 流形有 $b_2\ge1$，而 $b_2(X)=0$（因此 $X$ 上连辛形式都没有）。两条理由都只用到拓扑。

这说明“复流形”严格大于“Kähler 流形”，而后者又严格大于“射影流形”（维数 $\ge2$ 时，一般的复环面是 Kähler 的但不是射影的）。

## 例 3：复环面的 Hodge 菱形

对 $2$ 维复环面 $X=\C^2/\Lambda$（平坦 Kähler 度量），求全部 Hodge 数，并验证 $b_k=\sum_{p+q=k}h^{p,q}$。

### 解

**调和形式。** 平坦度量下 $\Delta_\dd$ 逐系数作用，调和形式恰为常系数形式。常系数的 $(p,q)$-形式以 $\dd z^I\wedge\dd\bar z^J$（$|I|=p$，$|J|=q$）为基，所以 $h^{p,q}=\binom2p\binom2q$。

**Hodge 菱形。**

$$\begin{matrix}&&h^{2,2}&&\\&h^{2,1}&&h^{1,2}&\\h^{2,0}&&h^{1,1}&&h^{0,2}\\&h^{1,0}&&h^{0,1}&\\&&h^{0,0}&&\end{matrix}\quad=\quad\begin{matrix}&&1&&\\&2&&2&\\1&&4&&1\\&2&&2&\\&&1&&\end{matrix}$$

**验证。** 各行求和：$b_0=1$，$b_1=2+2=4$，$b_2=1+4+1=6$，$b_3=4$，$b_4=1$。另一方面 $X$ 作为光滑流形是 $T^4$，$b_k=\binom4k$：$1,4,6,4,1$，一致。$b_1=4$ 是偶数，符合 Kähler 流形的要求；全纯 $1$-形式的空间由 $\dd z^1,\dd z^2$ 张成，$h^{1,0}=2=\frac12b_1$。

# 易错点

- 认为偶数维可定向流形都有殆复结构，或殆复结构都来自复结构。$S^4$ 没有殆复结构；$S^6$ 上由八元数乘法给出的殆复结构不可积。
- 把 Dolbeault 上同调当作拓扑不变量。$h^{p,q}$ 依赖复结构；只有在紧 Kähler 流形上，它们才被 $b_k=\sum h^{p,q}$ 与拓扑联系起来。
- 在非 Kähler 流形上使用 Hodge 对称。Hopf 曲面的 $h^{1,0}=0\ne1=h^{0,1}$，$b_1=1$ 是奇数。
- 混淆几种归一化。有的文献取 $\omega=i\,h_{j\bar k}\dd z^j\wedge\dd\bar z^k$ 或 $\omega=i\partial\bar\partial\rho$，与本文相差因子 $2$；检验标准是 $\C$ 上 $\frac i2\dd z\wedge\dd\bar z=\dd x\wedge\dd y$。
- 认为复流形上有全纯的单位分解。全纯函数的刚性使局部全纯对象无法随意粘合；连通的紧复流形上整体全纯函数只有常数。

# 题库

## [choice] 难度2
在 $\C$ 上记 $z=x+iy$。则 $\dfrac i2\,\dd z\wedge\dd\bar z$ 等于

- (x) $\dd x\wedge\dd y$
- ( ) $-\dd x\wedge\dd y$
- ( ) $2\,\dd x\wedge\dd y$
- ( ) $\dfrac12\,\dd x\wedge\dd y$

### 解析
$\dd z\wedge\dd\bar z=(\dd x+i\,\dd y)\wedge(\dd x-i\,\dd y)=-i\,\dd x\wedge\dd y+i\,\dd y\wedge\dd x=-2i\,\dd x\wedge\dd y$。乘以 $\frac i2$：$\frac i2\cdot(-2i)=1$。所以 $\frac i2\dd z\wedge\dd\bar z$ 就是标准面积形式，这是 Kähler 形式归一化的基准。

## [tf] 难度2
每个偶数维的可定向光滑流形都容许殆复结构。

= 错

### 解析
偶数维和可定向只是必要条件。$S^4$ 可定向且是 $4$ 维的，但没有殆复结构；在球面中只有 $S^2$ 与 $S^6$ 有殆复结构。存在性由进一步的拓扑障碍（示性类条件）控制。

## [fill] 难度2
亏格为 $3$ 的紧 Riemann 面上，整体全纯 $1$-形式构成的复向量空间的维数 $h^{1,0}=$ ____。

= 3

### 解析
紧 Riemann 面是 Kähler 的，$b_1=2g=h^{1,0}+h^{0,1}$，又 $h^{1,0}=h^{0,1}$，故 $h^{1,0}=g=3$。亏格既是拓扑上“环柄的个数”，又是全纯 $1$-形式空间的维数。

## [tf] 难度3
紧 Kähler 流形的第一 Betti 数 $b_1$ 一定是偶数。

= 对

### 解析
由 Hodge 分解 $b_1=h^{1,0}+h^{0,1}$，由 Hodge 对称 $h^{1,0}=h^{0,1}$，所以 $b_1=2h^{1,0}$。同理所有奇数阶 Betti 数都是偶数。这给出 Kähler 性的拓扑障碍：$S^1\times S^3$ 上的任何复结构（如 Hopf 曲面）都不是 Kähler 的。

## [fill] 难度3
$3$ 维复环面 $\C^3/\Lambda$ 的 Hodge 数 $h^{2,1}=$ ____。

= 9

### 解析
平坦度量下调和 $(p,q)$-形式是常系数的 $\dd z^I\wedge\dd\bar z^J$，$h^{p,q}=\binom np\binom nq$。$n=3$：$h^{2,1}=\binom32\binom31=3\times3=9$。核对：$b_3=h^{3,0}+h^{2,1}+h^{1,2}+h^{0,3}=1+9+9+1=20=\binom63$。

## [choice] 难度3
下列紧复流形中，**不**容许 Kähler 度量的是

- (x) Hopf 曲面 $(\C^2\setminus\{0\})/(z\sim2z)$
- ( ) 复环面 $\C^2/\Lambda$
- ( ) $\mathbb{CP}^2$ 中的光滑三次曲线
- ( ) $\mathbb{CP}^1\times\mathbb{CP}^1$

### 解析
Hopf 曲面微分同胚于 $S^3\times S^1$，$b_1=1$ 为奇数（且 $b_2=0$），不可能是 Kähler 的。复环面有平坦 Kähler 度量；$\mathbb{CP}^2$ 的复子流形继承 Fubini–Study 度量；Kähler 流形的乘积带乘积度量仍是 Kähler 的。

## [multi] 难度3
设 $X$ 是 $n$ 维紧 Kähler 流形。下列关于 Hodge 数的等式或不等式中，一定成立的有

- (x) $h^{p,q}=h^{q,p}$
- (x) $h^{p,q}=h^{n-p,n-q}$
- (x) $h^{p,p}\ge1$（$0\le p\le n$）
- ( ) $h^{p,q}=h^{p,n-q}$
- ( ) $h^{1,0}=0$

### 解析
$h^{p,q}=h^{q,p}$ 是 Hodge 对称（复共轭），$h^{p,q}=h^{n-p,n-q}$ 是 Serre 对偶，$h^{p,p}\ge1$ 是因为 Kähler 类的幂 $[\omega^p]\ne0$ 是 $(p,p)$ 型的。$h^{p,q}=h^{p,n-q}$ 一般不成立：亏格 $g$ 的曲线（$n=1$）有 $h^{1,0}=g$ 而 $h^{1,1}=1$。$h^{1,0}=0$ 也不一定成立：$n$ 维复环面的 $h^{1,0}=n$。

## [choice] 难度4
设 $X$ 是连通的紧 Kähler 曲面（复 $2$ 维），已知 $b_1(X)=0$，$h^{2,0}(X)=1$，Euler 示性数 $\chi(X)=24$。则 $h^{1,1}(X)$ 等于

- (x) $20$
- ( ) $22$
- ( ) $19$
- ( ) $24$

### 解析
实 $4$ 维，由 Poincaré 对偶 $b_3=b_1=0$，$b_0=b_4=1$，故 $\chi=2+b_2=24$，$b_2=22$。由 Hodge 分解 $b_2=h^{2,0}+h^{1,1}+h^{0,2}=2h^{2,0}+h^{1,1}=2+h^{1,1}$，所以 $h^{1,1}=20$。这正是 K3 曲面的 Hodge 数。选 $22$ 是把 $b_2$ 当成了 $h^{1,1}$。

## [open] 难度3
设 $(X,J,g)$ 是 Kähler 流形，Kähler 形式为 $\omega$，$Y\subset X$ 是复子流形。证明 $g$ 在 $Y$ 上的限制是 $Y$ 的 Kähler 度量。并由此说明 $\mathbb{CP}^N$ 中的光滑射影簇都是 Kähler 流形。

### 解析
记 $\iota:Y\hookrightarrow X$ 为包含映射。$Y$ 是复子流形意味着每个切空间 $T_yY\subset T_yX$ 在 $J$ 下不变，且 $Y$ 自身的复结构 $J_Y$ 就是 $J$ 的限制。

**Hermite 性。** $g_Y=\iota^*g$ 是 $Y$ 上的黎曼度量（正定内积限制到子空间仍正定）。对 $u,v\in T_yY$，$g_Y(J_Yu,J_Yv)=g(Ju,Jv)=g(u,v)=g_Y(u,v)$，所以 $g_Y$ 是 Hermite 度量。

**基本形式。** $g_Y$ 的基本形式为 $\omega_Y(u,v)=g_Y(J_Yu,v)=g(Ju,v)=\omega(u,v)$，即 $\omega_Y=\iota^*\omega$。

**闭性。** $\dd\omega_Y=\dd\iota^*\omega=\iota^*\dd\omega=0$。所以 $g_Y$ 是 Kähler 度量。

**射影簇。** $\mathbb{CP}^N$ 带 Fubini–Study 度量是 Kähler 流形；光滑射影簇是 $\mathbb{CP}^N$ 的复子流形，由上面的结论，Fubini–Study 度量的限制给出它的 Kähler 度量。

## [open] 难度4
设 $X$ 是紧 Kähler 流形，$\alpha$ 是全纯 $p$-形式（$\alpha\in\Omega^{p,0}(X)$，$\bar\partial\alpha=0$）。利用 $\Delta_\dd=2\Delta_{\bar\partial}$ 证明：(1) $\dd\alpha=0$；(2) 若 $\alpha\ne0$，则 $\alpha$ 不是恰当形式。

### 解析
**(1)** 先说明 $\Delta_{\bar\partial}\alpha=0$。已知 $\bar\partial\alpha=0$。伴随算子 $\bar\partial^*$ 把 $(p,q)$-形式映为 $(p,q-1)$-形式，所以 $\bar\partial^*\alpha\in\Omega^{p,-1}(X)=0$。于是

$$\Delta_{\bar\partial}\alpha=\bar\partial\bar\partial^*\alpha+\bar\partial^*\bar\partial\alpha=0.$$

由 Kähler 恒等式的推论 $\Delta_\dd=2\Delta_{\bar\partial}$，得 $\Delta_\dd\alpha=0$。$X$ 紧，对调和形式有

$$0=(\Delta_\dd\alpha,\alpha)=\|\dd\alpha\|^2+\|\dd^*\alpha\|^2,$$

所以 $\dd\alpha=0$（同时 $\dd^*\alpha=0$）。

**(2)** 设 $\alpha=\dd\beta$。由 (1) 的证明，$\alpha$ 是 $\Delta_\dd$-调和的，特别地 $\dd^*\alpha=0$。于是

$$\|\alpha\|^2=(\alpha,\dd\beta)=(\dd^*\alpha,\beta)=0,$$

故 $\alpha=0$。所以非零的全纯形式代表非零的上同调类，这正是 $H^{p,0}(X)\hookrightarrow H^p(X;\C)$。

注：紧性与 Kähler 条件都不可少。在 $\C$ 上 $z\,\dd z$ 全纯且闭但恰当（非紧）；在某些非 Kähler 的紧复流形（如 Iwasawa 流形）上存在不闭的全纯 $1$-形式。
