---
id: m-geo-similar
summary: 掌握平行线分线段成比例、相似三角形的判定（AA、SAS、SSS）与性质，会用比例式求线段长和面积比。
---

# 直觉

同一张底片洗出的一寸照和七寸照，大小不同，但照片上的人“长得一样”；地图和实际的地形，手机上双指放大前后的图片，也都是这样——**形状相同，大小不一定相同**。这样的图形叫做相似图形。

全等要求两个图形能够完全重合，条件很苛刻；相似只要求“按同一个比例放大或缩小”。全等其实是相似的特例（放大的倍数恰好是 $1$）。所以相似三角形的判定和全等三角形的判定长得很像，只是把“边相等”换成了“边成比例”。

相似有什么用？全等能证明线段**相等**，相似能给出线段的**比**。从此我们可以处理“这条线段是那条的几倍”“这块面积是那块的几分之几”这类问题，测量旗杆的高、河的宽也都靠它。

# 讲解

## 比例线段

如果四条线段 $a$、$b$、$c$、$d$ 满足 $\dfrac ab=\dfrac cd$，就说它们成比例。比例的基本性质：

$$\frac ab=\frac cd\iff ad=bc\quad(b\ne0,\ d\ne0).$$

证明“乘积式” $ad=bc$ 时，通常先把它改写成比例式，再找相似三角形。

## 平行线分线段成比例

**两条直线被一组平行线所截，所得的对应线段成比例。**

用到三角形中：平行于三角形一边的直线截其他两边（或两边的延长线），所得的对应线段成比例。进一步，**平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似**。这给出两个最基本的图形：

```geo
点: A(3,5.2) B(0,0) C(9,0) D(1,1.73) E(7,1.73)
线段: A-B-C-A D-E
```

“A 型”：$DE\parallel BC$，则 $\triangle ADE\sim\triangle ABC$，$\dfrac{AD}{AB}=\dfrac{AE}{AC}=\dfrac{DE}{BC}$。

```geo
点: O(5,3) A(3.8,4.6) B(7.8,4.6) C(0.8,0.6) D(6.8,0.6)
线段: A-B C-D A-D B-C
```

“8 字型”：$AB\parallel CD$，$AD$ 与 $BC$ 交于 $O$，则 $\triangle AOB\sim\triangle DOC$，$\dfrac{AO}{DO}=\dfrac{BO}{CO}=\dfrac{AB}{DC}$。

注意：在 A 型中，$\dfrac{AD}{DB}=\dfrac{AE}{EC}$ 也成立，但 $\dfrac{DE}{BC}$ 等于的是 $\dfrac{AD}{AB}$，不是 $\dfrac{AD}{DB}$。

## 相似三角形的判定

三个角分别相等、三条边成比例的两个三角形相似，记作 $\triangle ABC\sim\triangle DEF$（对应顶点写在对应位置）。对应边的比叫**相似比**。

| 判定 | 条件 | 对照全等 |
| --- | --- | --- |
| 两角 | 两角分别相等 | ASA、AAS |
| 两边夹角 | 两边成比例且**夹角**相等 | SAS |
| 三边 | 三边成比例 | SSS |
| 平行 | 平行于三角形一边的直线截得的三角形 | — |

最常用的是“两角分别相等”：只要找到两对相等的角就够了。对两个直角三角形，再有一对锐角相等，或者斜边与一条直角边成比例，也相似。

和全等一样，“两边成比例且其中一边的对角相等”不能判定相似。

## 相似三角形的性质

- 对应角相等，对应边成比例；
- 对应高的比、对应中线的比、对应角平分线的比都等于相似比；
- **周长的比等于相似比**；
- **面积的比等于相似比的平方**。

面积比为什么是平方？面积 $=\frac12\times$ 底 $\times$ 高，底和高都放大为 $k$ 倍，面积就放大为 $k^2$ 倍。

## 常见基本图形

- **A 型、8 字型**：由平行线产生。
- **母子型**：$\triangle ABC$ 中，点 $D$ 在 $AB$ 上，$\angle ACD=\angle B$，则 $\triangle ACD\sim\triangle ABC$（公共角 $\angle A$），得 $AC^2=AD\cdot AB$。
- **一线三等角（K 型）**：一条直线上有三个相等的角（常常都是直角），两侧的两个三角形相似（见例 3）。

# 例题

## 例 1：A 型求边长

如图，在 $\triangle ABC$ 中，$DE\parallel BC$，$AD=4$，$DB=2$，$DE=6$，求 $BC$ 的长。

```geo
点: A(3,5.2) B(0,0) C(9,0) D(1,1.73) E(7,1.73)
线段: A-B-C-A D-E
```

### 解

因为 $DE\parallel BC$，所以 $\triangle ADE\sim\triangle ABC$，所以

$$\frac{AD}{AB}=\frac{DE}{BC}.$$

这里要用的是 $AB$，不是 $DB$：$AB=AD+DB=6$。代入得 $\dfrac46=\dfrac{6}{BC}$，所以 $BC=9$。

## 例 2：母子型

如图，在 $\triangle ABC$ 中，点 $D$ 在边 $AB$ 上，$\angle ACD=\angle B$，$AD=4$，$AB=9$，求 $AC$ 的长。

```geo
点: A(0,0) B(9,0) D(4,0) C(3.86,4.6)
线段: A-B-C-A C-D
```

### 解

$\triangle ACD$ 与 $\triangle ABC$ 有一个公共角，再加一对等角就相似了。

在 $\triangle ACD$ 和 $\triangle ABC$ 中，$\angle A=\angle A$（公共角），$\angle ACD=\angle B$，所以 $\triangle ACD\sim\triangle ABC$（两角分别相等的两个三角形相似）。

写比例式时按对应顶点来：$A\leftrightarrow A$，$C\leftrightarrow B$，$D\leftrightarrow C$，所以

$$\frac{AC}{AB}=\frac{AD}{AC},$$

即 $AC^2=AD\cdot AB=4\times9=36$，所以 $AC=6$。

## 例 3：一线三直角

如图，正方形 $ABCD$ 的边长为 $4$，$E$ 是 $BC$ 的中点，点 $F$ 在边 $CD$ 上，且 $AE\perp EF$。求 $CF$ 的长。

```geo
点: A(0,4) B(0,0) C(4,0) D(4,4) E(2,0) F(4,1)
线段: A-B-C-D-A A-E E-F
直角: A-E-F
```

### 解

直线 $BC$ 上有三个直角：$\angle B$、$\angle AEF$、$\angle C$，这是“一线三等角”结构。

因为 $\angle B=90^\circ$，所以 $\angle BAE+\angle AEB=90^\circ$；因为 $\angle AEF=90^\circ$，所以 $\angle AEB+\angle CEF=90^\circ$。所以 $\angle BAE=\angle CEF$（同角的余角相等）。

又 $\angle B=\angle C=90^\circ$，所以 $\triangle ABE\sim\triangle ECF$，所以

$$\frac{AB}{EC}=\frac{BE}{CF}.$$

$E$ 是 $BC$ 的中点，$BE=EC=2$，代入得 $\dfrac42=\dfrac{2}{CF}$，所以 $CF=1$。

# 易错点

- 比例式中对应边找错。先把相似写成“对应顶点对应位置”的形式，再按字母顺序写比例式，不容易出错。
- A 型中把 $\dfrac{DE}{BC}$ 写成 $\dfrac{AD}{DB}$。$DE$、$BC$ 是两个相似三角形的对应边，对应的应是 $\dfrac{AD}{AB}$。
- 面积比等于相似比。面积比是相似比的**平方**；反过来，已知面积比求相似比要开平方。
- 把“两边成比例且一角相等”当作判定。这个角必须是成比例的两边的**夹角**。
- 认为所有等腰三角形、所有矩形都相似。只有角对应相等、边对应成比例才相似；等边三角形、正方形、等腰直角三角形才是“一定相似”的。

# 题库

## [fill] 难度1
已知 $\dfrac ab=\dfrac23$，则 $\dfrac{a+b}{b}=$ ____

= 5/3

### 解析
$\dfrac{a+b}{b}=\dfrac ab+1=\dfrac23+1=\dfrac53$。也可以设 $a=2k$，$b=3k$，则 $\dfrac{a+b}{b}=\dfrac{5k}{3k}=\dfrac53$。

## [choice] 难度1
两个相似三角形的相似比是 $2:3$，则它们的面积比是

- ( ) $2:3$
- (x) $4:9$
- ( ) $4:6$
- ( ) $8:27$

### 解析
相似三角形的面积比等于相似比的平方，$2^2:3^2=4:9$。$2:3$ 是周长的比；$4:6$ 化简后仍是 $2:3$。

## [multi] 难度2
下列各组图形中，**一定**相似的有

- (x) 两个等边三角形
- (x) 两个正方形
- (x) 两个等腰直角三角形
- ( ) 两个矩形
- ( ) 两个等腰三角形

### 解析
等边三角形的三个角都是 $60^\circ$，正方形四个角都是直角且四边相等，等腰直角三角形的三个角是 $45^\circ$、$45^\circ$、$90^\circ$，它们的角对应相等、边对应成比例，一定相似。两个矩形的角都是直角，但长与宽的比可以不同；两个等腰三角形的顶角可以不同，所以都不一定相似。

## [tf] 难度3
有一个角相等的两个等腰三角形一定相似。

= 错

### 解析
相等的角可能在一个三角形中是顶角，在另一个三角形中是底角。例如顶角为 $40^\circ$ 的等腰三角形三个角是 $40^\circ$、$70^\circ$、$70^\circ$；底角为 $40^\circ$ 的等腰三角形三个角是 $40^\circ$、$40^\circ$、$100^\circ$，它们有一个角相等但不相似。只有“顶角相等”或“底角相等”才能保证相似。

## [fill] 难度3
如图，$AB\parallel CD$，$AD$ 与 $BC$ 相交于点 $O$，$AB=4$，$CD=6$，$AO=2$，则 $OD=$ ____

```geo
点: O(5,3) A(3.8,4.6) B(7.8,4.6) C(0.8,0.6) D(6.8,0.6)
线段: A-B C-D A-D B-C
```

= 3

### 解析
因为 $AB\parallel CD$，所以 $\angle A=\angle D$，$\angle B=\angle C$，$\triangle AOB\sim\triangle DOC$。所以 $\dfrac{AO}{DO}=\dfrac{AB}{DC}$，即 $\dfrac{2}{DO}=\dfrac46$，解得 $DO=3$。注意对应关系是 $A\leftrightarrow D$，$B\leftrightarrow C$。

## [choice] 难度3
在 $\triangle ABC$ 和 $\triangle DEF$ 中，已知 $\angle A=\angle D$。添加下列条件后，**不能**判定这两个三角形相似的是

- ( ) $\angle B=\angle E$
- ( ) $\dfrac{AB}{DE}=\dfrac{AC}{DF}$
- (x) $\dfrac{AB}{DE}=\dfrac{BC}{EF}$
- ( ) $\angle C=\angle F$

### 解析
添加 $\angle B=\angle E$ 或 $\angle C=\angle F$，都得到两角分别相等。添加 $\dfrac{AB}{DE}=\dfrac{AC}{DF}$，是夹 $\angle A$、$\angle D$ 的两边成比例，符合“两边成比例且夹角相等”。而 $AB$、$BC$ 的夹角是 $\angle B$，不是 $\angle A$，这时是“两边成比例且其中一边的对角相等”，不能判定相似。

## [choice] 难度3
在 $\triangle ABC$ 中，点 $D$、$E$ 分别在 $AB$、$AC$ 上，$DE\parallel BC$，$AD:DB=1:2$，$\triangle ADE$ 的面积为 $2$，则四边形 $DBCE$ 的面积是

- ( ) $4$
- ( ) $6$
- (x) $16$
- ( ) $18$

### 解析
因为 $DE\parallel BC$，所以 $\triangle ADE\sim\triangle ABC$，相似比是 $\dfrac{AD}{AB}=\dfrac{1}{1+2}=\dfrac13$，面积比是 $\dfrac19$，所以 $\triangle ABC$ 的面积是 $18$，四边形 $DBCE$ 的面积是 $18-2=16$。选 $6$ 是把相似比错当成 $AD:DB=1:2$，算出 $\triangle ABC$ 的面积为 $8$；选 $18$ 是求了整个三角形；选 $4$ 是忘了平方，把面积比当成 $1:3$。

## [fill] 难度4
如图，在 $\mathrm{Rt}\triangle ABC$ 中，$\angle ACB=90^\circ$，$CD\perp AB$ 于点 $D$，$AD=2$，$BD=8$，则 $CD=$ ____

```geo
点: A(0,0) B(10,0) D(2,0) C(2,4)
线段: A-B-C-A C-D
直角: A-C-B
直角: C-D-B
```

= 4

### 解析
因为 $\angle A+\angle ACD=90^\circ$，$\angle A+\angle B=90^\circ$，所以 $\angle ACD=\angle B$；又 $\angle ADC=\angle CDB=90^\circ$，所以 $\triangle ACD\sim\triangle CBD$，于是 $\dfrac{AD}{CD}=\dfrac{CD}{BD}$，即 $CD^2=AD\cdot BD=2\times8=16$，$CD=4$。直角三角形斜边上的高把它分成两个都与原三角形相似的小三角形。

## [open] 难度3
如图，在 $\triangle ABC$ 中，点 $D$、$E$ 分别在边 $AB$、$AC$ 上，且 $AD\cdot AB=AE\cdot AC$。求证：$\triangle ADE\sim\triangle ACB$，并指出 $\angle ADE$ 等于 $\triangle ABC$ 的哪个内角。

```geo
点: A(0,0) B(6,0) C(4,6.93) D(4,0) E(1.5,2.6)
线段: A-B-C-A D-E
```

### 解析
证明：因为 $AD\cdot AB=AE\cdot AC$，所以 $\dfrac{AD}{AC}=\dfrac{AE}{AB}$（比例的基本性质）。

在 $\triangle ADE$ 和 $\triangle ACB$ 中，$\dfrac{AD}{AC}=\dfrac{AE}{AB}$，且 $\angle A=\angle A$（公共角，它是这两组边的夹角），

所以 $\triangle ADE\sim\triangle ACB$（两边成比例且夹角相等的两个三角形相似）。

对应关系是 $A\leftrightarrow A$，$D\leftrightarrow C$，$E\leftrightarrow B$，所以 $\angle ADE=\angle C$。

注意这里 $DE$ 与 $BC$ 一般并不平行（只有 $AB=AC$ 时才平行），$\angle ADE$ 对应的是 $\angle C$ 而不是 $\angle B$；这种相似常被称为“斜 A 型”。把乘积式化成比例式时，要让同一个三角形的两条边分别出现在分子（或分母）上。

## [open] 难度5
如图，在 $\triangle ABC$ 中，$BC=12$，$BC$ 边上的高 $AD=8$。正方形 $PQMN$ 的顶点 $Q$、$M$ 在边 $BC$ 上，顶点 $P$、$N$ 分别在边 $AB$、$AC$ 上，$AD$ 交 $PN$ 于点 $K$。求正方形 $PQMN$ 的边长。

```geo
点: A(5,8) B(0,0) C(12,0) D(5,0) P(3,4.8) N(7.8,4.8) Q(3,0) M(7.8,0) K(5,4.8)
线段: A-B-C-A P-Q P-N N-M
虚线: A-D
直角: A-D-C
```

### 解析
设正方形的边长为 $x$。

因为四边形 $PQMN$ 是正方形，所以 $PN\parallel BC$，所以 $\triangle APN\sim\triangle ABC$。

因为 $AD\perp BC$，$PN\parallel BC$，所以 $AK\perp PN$，$AK$ 是 $\triangle APN$ 中 $PN$ 边上的高；$KD$ 等于平行线 $PN$ 与 $BC$ 之间的距离，即 $KD=PQ=x$，所以 $AK=AD-KD=8-x$。

相似三角形对应高的比等于相似比，所以

$$\frac{AK}{AD}=\frac{PN}{BC},\qquad\text{即}\qquad\frac{8-x}{8}=\frac{x}{12}.$$

去分母得 $12(8-x)=8x$，$96=20x$，$x=4.8$。

所以正方形的边长是 $4.8$。检验：$\dfrac{8-4.8}{8}=0.4=\dfrac{4.8}{12}$，成立。
