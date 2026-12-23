---
id: m-geo-congruent
summary: 用 SSS、SAS、ASA、AAS、HL 判定三角形全等，并用全等证明线段、角相等，掌握角平分线的性质。
---

# 直觉

配一块和原来一模一样的三角形玻璃，需要量几个数据？三角形有三条边、三个角，共六个量，全部量一遍当然可以，但太费事。能不能只量其中三个，就保证做出来的玻璃和原来的完全重合？

答案是能，但要挑对。只量三个角不行——大小不同的两块三角板形状相同却不能重合；量“两边和其中一边的对角”也不行，会做出两种不同的三角形。而量三条边、量两边和它们的夹角、量两角和一条边，都能把三角形“锁死”。

能够完全重合的两个三角形叫做**全等三角形**。全等的意义远不止配玻璃：几何里要证明两条线段相等、两个角相等，最常用的办法就是把它们放进两个三角形里，证明这两个三角形全等。全等是初中几何证明的第一件主力工具。

# 讲解

## 全等三角形及其性质

能够完全重合的两个三角形全等，记作 $\triangle ABC\cong\triangle DEF$。书写时**对应顶点要写在对应的位置上**，这样一眼就能读出对应关系：$AB$ 与 $DE$ 对应，$\angle C$ 与 $\angle F$ 对应。

性质：全等三角形的**对应边相等，对应角相等**；对应边上的高、中线，对应角的平分线也分别相等，周长、面积相等。

## 五种判定方法

| 简称 | 条件 | 注意 |
| --- | --- | --- |
| SSS | 三边分别相等 | — |
| SAS | 两边和它们的**夹角**分别相等 | 角必须是两边的夹角 |
| ASA | 两角和它们的夹边分别相等 | — |
| AAS | 两角和其中一个角的对边分别相等 | 由内角和可转化为 ASA |
| HL | 斜边和一条直角边分别相等 | 只适用于**直角三角形** |

不能作为判定依据的两种情况：

- **AAA**：三个角分别相等，只能保证形状相同，大小可以不同。
- **SSA**：两边和其中一边的对角分别相等。例如在 $\triangle ABC$ 中 $AB>AC$，以 $A$ 为圆心、$AC$ 长为半径画弧，可能与直线 $BC$ 交于两点 $C$、$C'$，则 $\triangle ABC$ 与 $\triangle ABC'$ 中 $AB=AB$，$AC=AC'$，$\angle B=\angle B$，但它们显然不全等。HL 可以看作 SSA 在“对角是直角”时的特例，这时结论是成立的。

## 找条件的思路

| 已经有的条件 | 还可以找 | 用到的判定 |
| --- | --- | --- |
| 两边 | 第三边；或夹角；或直角 | SSS；SAS；HL |
| 一边和它的邻角 | 这个角的另一边；或另一个角 | SAS；ASA 或 AAS |
| 一边和它的对角 | 另一个角 | AAS |
| 两角 | 任意一条边 | ASA 或 AAS |

图形中常有不写在题目里的**隐含条件**：公共边、公共角、对顶角；由平行得到的等角；由“等量加（减）等量”得到的等线段、等角。

## 角平分线的性质

**角的平分线上的点到角的两边的距离相等。**

证明思路：设 $OC$ 平分 $\angle AOB$，点 $P$ 在 $OC$ 上，$PD\perp OA$ 于 $D$，$PE\perp OB$ 于 $E$。在 $\triangle PDO$ 与 $\triangle PEO$ 中，$\angle PDO=\angle PEO=90^\circ$，$\angle DOP=\angle EOP$，$OP=OP$，所以 $\triangle PDO\cong\triangle PEO$（AAS），于是 $PD=PE$。

反过来：**角的内部到角的两边距离相等的点，在这个角的平分线上**（用 HL 证明）。

使用时要注意“距离”指的是垂线段的长，必须有垂直。

## 常见辅助线

- **倍长中线**：遇到中线，把中线延长一倍，构造一对“8 字形”全等三角形，把分散的线段集中到一个三角形中（见例 3）。
- **作垂线**：遇到角平分线，向角的两边作垂线，直接用角平分线的性质。
- **截长补短**：要证 $a+b=c$ 这类关系时，在长线段上截取一段等于 $a$，或把短线段延长。

# 例题

## 例 1：由全等证平行

如图，线段 $AC$ 与 $BD$ 相交于点 $O$，$OA=OC$，$OB=OD$。求证：$AB\parallel CD$。

```geo
点: A(0,4) C(6,0) O(3,2) B(1,0) D(5,4)
线段: A-C B-D A-B C-D
```

### 解

要证平行，先找一对相等的内错角；要证角相等，把它们放进两个三角形里证全等。

证明：在 $\triangle AOB$ 和 $\triangle COD$ 中，

$$\begin{cases}OA=OC,\\ \angle AOB=\angle COD\ (\text{对顶角相等}),\\ OB=OD,\end{cases}$$

所以 $\triangle AOB\cong\triangle COD$（SAS）。

所以 $\angle A=\angle C$（全等三角形的对应角相等）。

所以 $AB\parallel CD$（内错角相等，两直线平行）。

这里的对顶角就是题目没有明说的隐含条件。

## 例 2：角平分线的性质与面积

如图，在 $\triangle ABC$ 中，$\angle C=90^\circ$，$AD$ 平分 $\angle BAC$ 交 $BC$ 于点 $D$，$DE\perp AB$ 于点 $E$。已知 $BC=8$，$BD=5$，$AB=10$，求 $DE$ 的长和 $\triangle ABD$ 的面积。

```geo
点: C(0,0) A(0,6) B(8,0) D(3,0) E(4.8,2.4)
线段: A-C-B-A A-D D-E
直角: A-C-B
直角: D-E-B
```

### 解

因为 $\angle C=90^\circ$，所以 $DC\perp AC$；又 $DE\perp AB$，$AD$ 平分 $\angle BAC$，所以 $DE=DC$（角平分线上的点到角两边的距离相等）。

而 $DC=BC-BD=8-5=3$，所以 $DE=3$。

$DE$ 正是 $\triangle ABD$ 中 $AB$ 边上的高，所以

$$S_{\triangle ABD}=\frac12\cdot AB\cdot DE=\frac12\times10\times3=15.$$

## 例 3：倍长中线

在 $\triangle ABC$ 中，$AB=5$，$AC=3$，$AD$ 是 $BC$ 边上的中线，求 $AD$ 的取值范围。

```geo
点: A(4.33,2.49) B(0,0) C(6,0) D(3,0) E(1.67,-2.49)
线段: A-B-C-A A-D
虚线: D-E-B
```

### 解

$AB$、$AC$、$AD$ 三条线段不在同一个三角形里，没法直接用三边关系。把中线延长一倍，可以把它们“搬”到一起。

延长 $AD$ 到点 $E$，使 $DE=AD$，连接 $BE$。

在 $\triangle ADC$ 和 $\triangle EDB$ 中，

$$\begin{cases}AD=ED,\\ \angle ADC=\angle EDB\ (\text{对顶角相等}),\\ CD=BD\ (D\text{ 是 }BC\text{ 的中点}),\end{cases}$$

所以 $\triangle ADC\cong\triangle EDB$（SAS），所以 $BE=AC=3$。

在 $\triangle ABE$ 中，$AB-BE<AE<AB+BE$，即 $5-3<AE<5+3$，$2<AE<8$。

因为 $AE=2AD$，所以 $1<AD<4$。

# 易错点

- 把 SSA 当成 SAS。SAS 中的角必须是两条边的**夹角**；“两边及其中一边的对角相等”不能判定全等。
- 对应顶点不对应就乱写结论。写成 $\triangle ABC\cong\triangle DEF$ 后，对应边是 $AB$ 与 $DE$、$BC$ 与 $EF$、$AC$ 与 $DF$，不能想当然。
- 对一般三角形使用 HL。HL 只对直角三角形成立，使用前必须先说明两个三角形都是直角三角形。
- 用角平分线性质时没有垂直。“角平分线上的点到两边的距离相等”中的距离是垂线段，条件里必须有两个垂直。
- 把要证明的结论当作条件用，或者把 $BE=CF$ 直接当成 $BC=EF$ 而不写“等量加等量”的过程。

# 题库

## [choice] 难度1
已知 $\triangle ABC\cong\triangle DEF$，$\angle A=50^\circ$，$\angle B=70^\circ$，则 $\angle F$ 的度数是

- ( ) $50^\circ$
- (x) $60^\circ$
- ( ) $70^\circ$
- ( ) $120^\circ$

### 解析
按照字母的对应位置，$\angle F$ 与 $\angle C$ 是对应角。$\angle C=180^\circ-50^\circ-70^\circ=60^\circ$，所以 $\angle F=60^\circ$。选 $50^\circ$ 或 $70^\circ$ 是把对应角找错了。

## [tf] 难度1
有两边和其中一边的对角分别相等的两个三角形全等。

= 错

### 解析
这是“SSA”，不能判定全等。满足这些条件的三角形可能有两个，形状并不相同（例如一个是锐角三角形，另一个是钝角三角形）。把条件换成“两边和它们的夹角”（SAS）才能判定全等；那个对角恰好是直角时可以用 HL，属于特殊情形。

## [choice] 难度2
下列条件中，**不能**判定两个三角形全等的是

- ( ) 三边分别相等
- ( ) 两边和它们的夹角分别相等
- ( ) 两角和它们的夹边分别相等
- (x) 三个角分别相等

### 解析
三个角分别相等只能说明两个三角形形状相同，例如大小不同的两个等边三角形三个角都是 $60^\circ$，却不全等。其余三项分别是 SSS、SAS、ASA。

## [choice] 难度2
如图，在四边形 $ABCD$ 中，$AB=AD$，连接 $AC$。要使 $\triangle ABC\cong\triangle ADC$，添加下列条件后仍**不能**判定全等的是

```geo
点: A(0,0) B(2,2.5) C(6,0) D(2,-2.5)
线段: A-B-C-D-A A-C
```

- ( ) $BC=DC$
- ( ) $\angle BAC=\angle DAC$
- ( ) $\angle B=\angle D=90^\circ$
- (x) $\angle ACB=\angle ACD$

### 解析
已有 $AB=AD$ 和公共边 $AC=AC$。添加 $BC=DC$ 得 SSS；添加 $\angle BAC=\angle DAC$（两边的夹角）得 SAS；添加 $\angle B=\angle D=90^\circ$ 得 HL（$AC$ 是斜边，$AB$、$AD$ 是直角边）。而 $\angle ACB$ 是边 $AB$ 的对角，添加 $\angle ACB=\angle ACD$ 构成的是 SSA，不能判定全等。

## [fill] 难度3
在 $\mathrm{Rt}\triangle ABC$ 中，$\angle C=90^\circ$，$AD$ 平分 $\angle BAC$ 交 $BC$ 于点 $D$。若 $CD=4$，$AB=15$，则 $\triangle ABD$ 的面积是 ____

= 30

### 解析
过点 $D$ 作 $DE\perp AB$ 于 $E$。因为 $AD$ 平分 $\angle BAC$，$DC\perp AC$，$DE\perp AB$，所以 $DE=DC=4$。$DE$ 是 $\triangle ABD$ 中 $AB$ 边上的高，所以面积为 $\frac12\times15\times4=30$。本题的关键是想到作垂线，把 $CD$“转移”成 $AB$ 边上的高。

## [multi] 难度3
下列条件中，能判定两个直角三角形全等的有

- (x) 两条直角边分别相等
- (x) 斜边和一条直角边分别相等
- (x) 斜边和一个锐角分别相等
- ( ) 两个锐角分别相等

### 解析
两条直角边分别相等，加上夹角都是直角，是 SAS。斜边和一条直角边分别相等是 HL。斜边和一个锐角分别相等，加上直角，是 AAS。两个锐角分别相等只有角的条件（AAA），没有边，不能判定全等。

## [choice] 难度3
如图，点 $B$、$E$、$C$、$F$ 在同一条直线上依次排列，$AB=DE$，$AC=DF$，$BE=CF$。若 $\angle A=80^\circ$，$\angle B=60^\circ$，则 $\angle F$ 等于

```geo
点: A(1.63,2.83) B(0,0) E(2,0) C(5,0) F(7,0) D(3.63,2.83)
线段: B-F A-B A-C D-E D-F
```

- (x) $40^\circ$
- ( ) $60^\circ$
- ( ) $80^\circ$
- ( ) $20^\circ$

### 解析
因为 $BE=CF$，所以 $BE+EC=CF+EC$，即 $BC=EF$。又 $AB=DE$，$AC=DF$，所以 $\triangle ABC\cong\triangle DEF$（SSS），$\angle F=\angle ACB$。在 $\triangle ABC$ 中，$\angle ACB=180^\circ-80^\circ-60^\circ=40^\circ$，所以 $\angle F=40^\circ$。注意 $BE=CF$ 不是三角形的边，要先转化成 $BC=EF$。

## [choice] 难度4
在 $\triangle ABC$ 中，$AB=8$，$AC=6$，$AD$ 是 $BC$ 边上的中线，则 $AD$ 的取值范围是

- (x) $1<AD<7$
- ( ) $2<AD<14$
- ( ) $6<AD<8$
- ( ) $AD>1$

### 解析
延长 $AD$ 到 $E$，使 $DE=AD$，连接 $BE$。由 SAS 可证 $\triangle ADC\cong\triangle EDB$，所以 $BE=AC=6$。在 $\triangle ABE$ 中，$8-6<AE<8+6$，即 $2<2AD<14$，所以 $1<AD<7$。选 $2<AD<14$ 是忘了 $AE=2AD$，求出的是 $AE$ 的范围。

## [open] 难度3
如图，点 $D$ 在 $AB$ 上，点 $E$ 在 $AC$ 上，$BE$ 与 $CD$ 相交，$AB=AC$，$\angle ABE=\angle ACD$。求证：$BD=CE$。

```geo
点: A(3,5) B(0,0) C(6,0) D(1.2,2) E(4.8,2)
线段: A-B A-C B-E C-D
```

### 解析
证明：在 $\triangle ABE$ 和 $\triangle ACD$ 中，

$$\begin{cases}\angle A=\angle A\ (\text{公共角}),\\ AB=AC,\\ \angle ABE=\angle ACD,\end{cases}$$

所以 $\triangle ABE\cong\triangle ACD$（ASA）。

所以 $AE=AD$（全等三角形的对应边相等）。

又因为 $AB=AC$，所以 $AB-AD=AC-AE$，即 $BD=CE$。

要证的 $BD$、$CE$ 所在的两个小三角形条件不够，所以改证包含它们的两个大三角形全等，再用“等量减等量，差相等”。公共角 $\angle A$ 是隐含条件。

## [open] 难度4
如图，$OC$ 平分 $\angle AOB$，点 $P$ 在 $OC$ 上，$PD\perp OA$ 于点 $D$，$PE\perp OB$ 于点 $E$，连接 $DE$ 交 $OC$ 于点 $F$。求证：$DF=EF$ 且 $OC\perp DE$。

```geo
点: O(0,0) A(7,0) B(4.5,5.36) C(6.34,2.96) P(4.53,2.11) D(4.53,0) E(2.91,3.47) F(3.72,1.74)
线段: O-A O-B O-C P-D P-E D-E
直角: O-D-P
直角: O-E-P
```

### 解析
证明：因为 $OC$ 平分 $\angle AOB$，$PD\perp OA$，$PE\perp OB$，所以 $PD=PE$（角平分线上的点到角两边的距离相等）。

在 $\mathrm{Rt}\triangle ODP$ 和 $\mathrm{Rt}\triangle OEP$ 中，$OP=OP$，$PD=PE$，所以 $\mathrm{Rt}\triangle ODP\cong\mathrm{Rt}\triangle OEP$（HL），所以 $OD=OE$。

在 $\triangle ODF$ 和 $\triangle OEF$ 中，

$$\begin{cases}OD=OE,\\ \angle DOF=\angle EOF\ (OC\text{ 平分 }\angle AOB),\\ OF=OF,\end{cases}$$

所以 $\triangle ODF\cong\triangle OEF$（SAS）。

所以 $DF=EF$，$\angle OFD=\angle OFE$。

又因为 $\angle OFD+\angle OFE=180^\circ$，所以 $\angle OFD=\angle OFE=90^\circ$，即 $OC\perp DE$。

本题连续用了两次全等：第一次得到 $OD=OE$，为第二次全等准备条件。
