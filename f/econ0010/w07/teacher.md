# TEACHER · ECON0010 Week 7 · 7: Non-linear dynamical systems

讲解语言：中文，专业术语保留 English。原件：Frank Week 7 notebook（Class 15、Class 16），文字版 `course-sources/frank/ECON0006-0010_2026-2027_week_7-cells.txt`，引用写 F[cell 号]。教材：AMET，页码是印刷页码，切页在 `course-sources/amet/`。

## 本课概览

之前几周已经学过 eigenvalues / eigenvectors、spectral representation $\sum_j a_j(\hat a_j\otimes\hat a_j)$、网络的 adjacency matrix 和意见模型、Week 6 的线性近似（Jacobian）。这一周先在三人网络上用 $\sigma\cdot A\cdot\sigma$ 看「社会稳定性」，再把线性 ODE 系统和线性差分方程组各做一遍（求稳态 → 偏差 → 用特征值拆开 → 判断稳定），最后把这套方法搬到非线性系统上：先找稳态，在稳态附近用 Jacobian 线性化，再按特征值分类；复特征值对应转圈（cyclical）。

线性系统的解法 F[092] 说「之前已经见过」，所以 U2、U3 的「解法」部分按复习处理、讲快一点；**稳定判据、渐近态、ODE 和差分版的区别**是本周重点。没有上周的文件，复习程度按 F[092] 判断。

| 单元 | 内容 | 来源 | 复习还是新内容 |
| --- | --- | --- | --- |
| U1 | 三人网络的社会稳定性：$\sigma\cdot A\cdot\sigma$、平衡与「别扭」的网络、和最大特征值的关系 | F[021]–F[090]；AMET 无对应节 | 新（网络模型是复习） |
| U2 | 线性 ODE 系统 $\dot{\vec x}=A\cdot\vec x+\vec b$：稳态、偏差、$e^{At}$ 的谱分解、稳定判据 $\mathrm{Re}\,a_j<0$、渐近态 | F[091]–F[197]、F[242]–F[253]；AMET §4.3 p.96–97，§2.11 p.50–51 | 解法复习，稳定性和渐近态新 |
| U3 | 线性差分方程组 $\vec x[t+1]-\vec x[t]=A\cdot\vec x[t]+\vec b$：$(\mathbb I+A)^t$、稳定判据 $-2<a_j<0$、和 ODE 版对照 | F[258]–F[396]；AMET §4.2.3 p.90–92，§4.3 p.94–96 | 解法复习，判据和对照新 |
| U4 | 非线性系统：phase-space plot、找稳态、在稳态处线性化（Jacobian）、按特征值分类（stable / quasi-stable / unstable） | F[397]–F[463]；AMET §4.4 p.102–106，§8.7 p.200–201 | 新 |
| U5 | 复特征值与周期解：$e^{i\omega t}=\cos\omega t+i\sin\omega t$、螺旋和中心、harmonic oscillator | F[116]–F[135]、F[464]–F[521]；AMET p.98、p.197 | 新（考试范围见 U5「考试怎么问」） |

全课的一条线（每个单元开头可以回指）：

> 求稳态 → 写偏差方程 → 求特征值、特征向量 → 每个方向看「乘数」→ 判断稳定 → 解释每个方向的意义

---

## U1 · 三人网络的社会稳定性

### 来源

- F[021]–F[036]：三人网络、$\sigma_j=\pm1$、$u_S[\sigma]=\sigma\cdot A\cdot\sigma$、允许 hostile link（$A_{ij}=-1$）。
- F[037]–F[051]：四种对称网络 A1–A4、8 种意见分布、效用表（原件只有 Mathematica 图，没有数；本单元的数由代码重算）。
- F[052]–F[077]：Exploration Task 1、2（两人、非对称、允许中立意见），原件没有答案 → 放进 PRACTICE Q1、Q2。
- F[078]–F[090]：四个网络的特征值、特征向量。
- AMET 没有对应的节。课程包文件：`course-sources/frank/…week_7-cells.txt`。

### 情景

三个室友要决定周末去不去一个活动，每人只能表态「去」($+1$) 或「不去」($-1$)。每两人之间的关系要么是「合得来」（希望和对方一样），要么是「不对付」（希望和对方相反）。问题：**哪些关系网能让三个人都满意？哪些网无论怎么表态，总有人不舒服？**

| 参数 | 情景含义 | 例子取值 |
| --- | --- | --- |
| $\sigma_j$ | 第 $j$ 个人的表态 | $+1$ 去，$-1$ 不去 |
| $A_{ij}$ | $i$ 和 $j$ 的关系 | $+1$ 合得来，$-1$ 不对付，$0$ 不认识 |
| $\sigma_i A_{ij}\sigma_j$ | 这一对关系让人满意吗 | $+1$ 满意，$-1$ 不满意 |
| $u_S=\sigma\cdot A\cdot\sigma$ | 全网满意度（每条边算两次） | 最大是 $2\times3=6$ |

### 符号表

| 符号 | 含义 |
| --- | --- |
| $A$ | 三人网络的（加权）adjacency matrix，对称，对角线是 0（F[027]、F[035]） |
| $\vec\sigma=\{\sigma_1,\sigma_2,\sigma_3\}$ | 意见分布（opinion distribution），每个 $\sigma_j=\pm1$ |
| $u_S[\sigma]=\sigma\cdot A\cdot\sigma$ | social utility（F[033]） |
| $u_j=\sigma_j(A\cdot\sigma)_j$ | 第 $j$ 个人自己的满意度（F[029] 的个人效用去掉 $\eta,R$ 以后剩下的部分）；$u_S=\sum_j u_j$ |
| A1–A4 | F[039] 的四个网络 |
| $a_{\max}$ | $A$ 的最大特征值 |

### 主线

**1 情景与问题**〔N11〕。如上。注意：每个人只能改自己的表态，所以「稳定」的意思是：**没有人单独翻转自己的表态能更满意**。

**2 定义**。第 $j$ 个人翻转 $\sigma_j\to-\sigma_j$，他的满意度 $u_j=\sigma_j(A\cdot\sigma)_j$ 变成 $-u_j$。所以

$$\boxed{\text{状态稳定}\iff \text{所有 } u_j\ge 0}$$

**3 先用数字做一遍：A2**。$A2=\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix}$：1 和 2、1 和 3 合得来，2 和 3 不对付。

取 $\sigma=(1,1,1)$（三人都去）：

| 人 | $(A\cdot\sigma)_j$ | $u_j=\sigma_j(A\sigma)_j$ | 在说什么 |
| --- | --- | --- | --- |
| 1 | $1+1=2$ | $2$ | 两个朋友都和他一样，满意 |
| 2 | $1-1=0$ | $0$ | 和朋友 1 一样（+1），也和对头 3 一样（−1），抵消 |
| 3 | $1-1=0$ | $0$ | 同上 |

$u_S=2+0+0=2$。没人能靠翻转变得更满意（2、3 翻不翻都是 0），所以是稳定的，但 2 和 3 是「两头为难」。

**4 把 8 种状态 × 4 个网络全部列出来**：

〔教具 table-enumeration〕
读图（表里能直接看到的数）：A1、A3 的最大 $u_S=6$，A2、A4 的最大 $u_S=2$；A1、A3 的最大特征值是 2，A2、A4 的是 1。

| $\sigma$ | A1 全合得来 | A2 一条不对付 | A3 两条不对付 | A4 全不对付 |
| --- | --- | --- | --- | --- |
| $(1,1,1)$ | **6** | 2 | −2 | −6 |
| $(-1,1,1)$ | −2 | −6 | **6** | 2 |
| $(1,-1,1)$ | −2 | 2 | −2 | 2 |
| $(1,1,-1)$ | −2 | 2 | −2 | 2 |
| $(-1,-1,1)$ | −2 | 2 | −2 | 2 |
| $(-1,1,-1)$ | −2 | 2 | −2 | 2 |
| $(1,-1,-1)$ | −2 | −6 | **6** | 2 |
| $(-1,-1,-1)$ | **6** | 2 | −2 | −6 |
| 最大 $u_S$ | 6 | 2 | 6 | 2 |
| 三条边符号相乘 | $+$ | $-$ | $+$ | $-$ |
| 特征值（F[081]–F[084]） | $2,-1,-1$ | $-2,1,1$ | $2,-1,-1$ | $-2,1,1$ |

看表里的最后三行：**能达到 6（三条关系全满意）的，正好是三条边符号乘积为 $+$ 的网络**（A1、A3），也正好是最大特征值等于 2 的网络。A2、A4 最多到 2：总有一条关系不满意。

**为什么符号乘积决定一切**（直觉）：一圈 1→2→3→1 走下来，「满意」要求每条边上 $\sigma_i\sigma_j=A_{ij}$。三条相乘，左边是 $\sigma_1^2\sigma_2^2\sigma_3^2=1$，右边是 $A_{12}A_{23}A_{31}$。乘积是 $-1$ 时等式不可能成立，所以总有人不舒服（「敌人的敌人还是敌人」，A4；或「我的两个朋友互相讨厌」，A2）。这在社会学里叫 structural balance，名字是课外的，结论表里已经看得到。

**5 和特征值的关系**（为什么 Frank 要算谱，F[078]）。对任何向量，$\sigma\cdot A\cdot\sigma\le a_{\max}\,|\sigma|^2$，这里 $|\sigma|^2=3$：

| 网络 | $a_{\max}$ | 上界 $3a_{\max}$ | 实际最大 | 对应特征向量（F[087]–F[090]） |
| --- | --- | --- | --- | --- |
| A1 | 2 | 6 | 6 ✓ 达到 | $\{1,1,1\}$：全体一致 |
| A3 | 2 | 6 | 6 ✓ 达到 | $\{-1,1,1\}$：1 一派，2、3 一派 |
| A2 | 1 | 3 | 2 | 特征值 1 的特征向量里没有全是 $\pm1$ 的 |
| A4 | 1 | 3 | 2 | 同上 |

> 核心原则：最大特征值的特征向量如果正好由 $\pm1$ 组成，它就是「大家都满意」的意见分布；做不到，就说明网络本身有矛盾。

〔教具 key-box〕
读图：A3 的 $a_{\max}=2$，特征向量 $\{-1,1,1\}$，对应 $u_S=6$。

**6 边界**〔N7〕：这里的「稳定」是静态的（没人想单独改），不是后面 U2–U4 的「偏差会不会消失」。U2 开始讲随时间变化的稳定性；U5 会看到非对称网络（一个人想跟、一个人想躲）怎样变成转圈。

### 教具提示

- `table-enumeration`：上面那张 8×4 的效用表，A1、A3 的 6 加粗；表下三行（最大 $u_S$、符号乘积、特征值）用另一种底色。可以用 Python 现场算：`[s@A@s for s in states]`。
- `key-box`：引用块写主线第 5 步的核心原则。

### 没懂时

只看 A4（全不对付），一步一步翻：从 $(1,1,1)$ 开始每个人都和两个对头一致，$u=(-2,-2,-2)$，谁都想翻；1 翻成 $(-1,1,1)$ 后 $u=(2,0,0)$，1 满意了，但 2、3 还是彼此一致（对头一致不满意）、又各和 1 相反（满意），正负抵消成 0。再怎么翻都至少有一对对头站在一边：三个人分两边，必有两人同边。

### 例题

> 两个人的网络 $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$（1 想和 2 一致，2 想和 1 相反），$\sigma_j=\pm1$。求每个状态的 $u_S$ 和 $u_1,u_2$，有没有稳定状态？

1. 识别信号：问「稳定状态」，且每人只能改自己 → 看每个人的 $u_j\ge0$。
2. 列 4 个状态：$(1,1)$：$u_1=1,u_2=-1$；$(-1,1)$：$u_1=-1,u_2=1$；$(1,-1)$：$u_1=-1,u_2=1$；$(-1,-1)$：$u_1=1,u_2=-1$。
3. $u_S=\sigma\cdot A\cdot\sigma=(A_{12}+A_{21})\sigma_1\sigma_2=0$，四个状态全是 0。
4. 验算：$u_S=u_1+u_2=0$ ✓。
5. 结论：**没有稳定状态**，每个状态都有一个人想翻；而 $u_S$ 全是 0，看不出这件事。非对称网络要看个人效用，不能只看 $u_S$。

> 核心原则：社会效用 $\sigma\cdot A\cdot\sigma$ 只看到 $A$ 的对称部分 $\tfrac12(A+A^T)$；一个人追、一个人躲的结构在 $u_S$ 里被抵消了。

### 易错点

1. 「稳定 = 所有人都满意（$u_S=6$）」→ 稳定只要求没人能靠单独翻转变好；A2 的 $(1,1,1)$ 只有 $u_S=2$，但 $u=(2,0,0)$，没人想翻，也是稳定的 → 逐个检查 $u_j\ge0$。
2. 把 $\sigma\cdot A\cdot\sigma$ 当成每条边算一次 → 对称 $A$ 里每条边出现两次（$A_{ij}$ 和 $A_{ji}$），所以最大值是 $2\times$ 边数 = 6。
3. 非对称网络只看 $u_S$ → $u_S$ 抵消掉了非对称部分（例题）→ 看 $u_1,u_2$。

### 变式

A3 里把 2 和 3 的关系也改成不对付，变成 A4，最大 $u_S$ 从 6 掉到多少？**答**：2；符号乘积从 $+$ 变 $-$。

### 诊断

1. 一个三人网络三条边是 $(+,-,-)$，不算表，能不能让三条关系全满意？（能，乘积为 $+$。）
2. $a_{\max}=1$ 的三人网络，$u_S$ 最大可能超过 3 吗？（不能，$u_S\le3a_{\max}=3$；又因为 $u_S$ 是若干个 $\pm2$ 相加，实际最多 2。）

### 考试怎么问

PS1 Q6（两人意见网络：写 adjacency matrix、FOC、近似解）是同一个模型的连续意见版；本单元的离散 $\pm1$ 版本在 PS1 里没有出现，往年题待补。答题格式：先写出 $A$，再列「状态 → 效用」表，最后一句结论回答「有没有稳定 / 为什么」。

---

## U2 · 线性 ODE 系统：稳态、偏差和 $e^{At}$

### 来源

- F[091]–F[108]：homogeneous 系统 $\frac{d}{dt}\vec x=A\cdot\vec x$，$e^{At}=\sum_j e^{a_jt}(\hat a_j\otimes\hat a_j)$。
- F[109]–F[115]：by-hand 例子 $A=\begin{pmatrix}-1&1/2\\1/2&-1\end{pmatrix}$（原件只有题，答案留空，本单元补上）。
- F[136]–F[197]：inhomogeneous 系统、稳态 $\vec x_s=-A^{-1}\cdot\vec b$、通解 F[148]、稳定判据 F[176]–F[179]、渐近态 F[183]–F[197]（原件的 F[180]–F[182]、F[195]–F[196] 留空，本单元例题补上）。
- F[242]–F[253]：gradient learning，本单元的情景。
- AMET §4.2.3 p.92（单变量 ODE 的偏差）、§4.3 p.96–97（系统）、§2.11 p.50–51（$e^M$）。文件：`course-sources/amet/AMET_p087-092.pdf`、`AMET_p094-098.pdf`、`AMET_p050-052.pdf`。

### 情景

两个人在「暧昧期」，各自对这段关系的投入程度是 $\sigma_1,\sigma_2$（越大越投入）。每个人的「理想投入」由三样东西决定：自己感受到的证据 $\eta$、不想太极端 $R$、想和对方一致 $\zeta$。每个人都会慢慢朝自己的理想投入调整（gradient learning，F[243]）：

$$\frac{d}{dt}\vec\sigma[t]=\gamma\big(\vec\eta-(R-\zeta A)\cdot\vec\sigma[t]\big)\qquad\text{(F[244])}$$

问题：**两人从 $\vec\sigma[0]=(0,2)$ 出发（一个完全冷淡、一个很投入），最后会停在哪？哪种分歧消失得快？**

| 参数 | 情景含义 | 例子取值 |
| --- | --- | --- |
| $\eta_j$ | evidence：自己感受到的好感证据 | $\eta_1=\eta_2=1$ |
| $R$ | aversion to extremes：不想投入得太极端 | $1$ |
| $\zeta$ | 想和对方一致的程度 | $1/2$ |
| $A$ | 两人网络 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ | 互相关注 |
| $\gamma$ | 调整速度 | $1$ |

代进去，系统矩阵就是 Frank 的 by-hand 例子（F[111]）：

$$\frac{d}{dt}\vec\sigma=\underbrace{\begin{pmatrix}-1&1/2\\1/2&-1\end{pmatrix}}_{-\gamma(R-\zeta A)}\cdot\vec\sigma+\underbrace{\begin{pmatrix}1\\1\end{pmatrix}}_{\gamma\vec\eta}$$

### 符号表

| 符号 | 含义 |
| --- | --- |
| $\vec x[t]$ | 状态向量（情景里就是 $\vec\sigma[t]$） |
| $A$ | 系统矩阵（这一单元的 $A$ 指 $\dot{\vec x}=A\vec x+\vec b$ 里的矩阵；情景里它等于 $-\gamma(R-\zeta A_{\text{net}})$，$A_{\text{net}}$ 是我们给网络矩阵临时起的名字，避免两个 $A$ 混在一起） |
| $\vec b$ | 常数项（情景里 $\gamma\vec\eta$） |
| $\vec x_s$ | stationary state，满足 $\frac{d}{dt}\vec x_s=0$（F[144]） |
| $\vec\delta[t]=\vec x[t]-\vec x_s$ | deviation from the stationary state（F[146]） |
| $a_j,\ \hat a_j$ | $A$ 的特征值和归一化特征向量（F[189]） |
| $\hat a_j\otimes\hat a_j$ | outer product，$=\hat a_j\hat a_j^T$ |
| $\delta_j[t]$ | 偏差在特征向量方向 $\hat a_j$ 上的分量（F[191]） |

### 主线

**1 情景与问题**。见上。为什么需要矩阵方法：两个人的变化互相牵连（$\sigma_1$ 的变化率里有 $\sigma_2$），不能一个一个单独解。

**2 第一步：稳态**。都不再变：$A\cdot\vec x_s+\vec b=0\Rightarrow\vec x_s=-A^{-1}\cdot\vec b$（条件 $\det A\ne0$，F[144]）。

$\det A=1-\tfrac14=\tfrac34\ne0$，$A^{-1}=\tfrac43\begin{pmatrix}-1&-1/2\\-1/2&-1\end{pmatrix}$，所以

$$\boxed{\vec x_s=-A^{-1}\vec b=\tfrac43\begin{pmatrix}3/2\\3/2\end{pmatrix}=\begin{pmatrix}2\\2\end{pmatrix}}$$

情景里：两人最后都投入到 2。这也就是最优意见 $(R-\zeta A_{\text{net}})^{-1}\vec\eta$（F[206]；原件 F[250] 少了 $^{-1}$，见 SCOPE）。

**3 第二步：偏差方程**。把 $\vec x=\vec x_s+\vec\delta$ 代进去，$A\vec x_s+\vec b=0$ 消掉：

$$\frac{d}{dt}\vec\delta=A\cdot\vec\delta\qquad\text{(F[146])}$$

常数项没了，剩下的是 homogeneous 系统。

**4 第三步：特征值和特征向量**。

| 一步 | 算式 | 在干什么 |
| --- | --- | --- |
| 特征方程 | $\det(A-a\mathbb I)=(-1-a)^2-\tfrac14=0$ | 找「只伸缩不转向」的方向 |
| 特征值 | $-1-a=\pm\tfrac12\Rightarrow a_1=-\tfrac12,\ a_2=-\tfrac32$ | |
| 特征向量 | $a_1$：$\{1,1\}$；$a_2$：$\{1,-1\}$ | 代回 $(A-a\mathbb I)\vec r=0$ |

**5 第四步：把初始偏差拆到两个方向**。$\vec\delta[0]=(0,2)-(2,2)=(-2,0)$：

$$(-2,0)=c_1\{1,1\}+c_2\{1,-1\}\ \Rightarrow\ c_1=\tfrac{-2+0}{2}=-1,\ c_2=\tfrac{-2-0}{2}=-1$$

每个方向各自按 $e^{a_jt}$ 变（F[193]：$\delta_j[t]=e^{a_jt}\delta_j[0]$），所以

$$\boxed{\vec\sigma[t]=\begin{pmatrix}2\\2\end{pmatrix}-e^{-t/2}\begin{pmatrix}1\\1\end{pmatrix}-e^{-3t/2}\begin{pmatrix}1\\-1\end{pmatrix}}\tag{A}$$

验算：$t=0$ 得 $(2-1-1,\ 2-1+1)=(0,2)$ ✓；$t=1$ 得 $(1.170,\ 1.617)$，和数值解一致 ✓。

〔教具 vector-field-flow〕 figs/U2-phase.html · figs/U2-phase.svg
读图：稳态 x* = (2, 2)；λ₁ = −0.5，λ₂ = −1.5；从 (0, 2) 出发：t=1 (1.17, 1.617) → t=2 (1.582, 1.682) → t=3 (1.766, 1.788)。

看图：橙色轨迹从 $(0,2)$ 出发，先很快朝斜线 $\sigma_1=\sigma_2$（绿色虚线 $v_1$）靠过去——这是 $(1,-1)$ 方向的分歧按 $e^{-1.5t}$ 快速消失；到 $t=1$ 已经在 $(1.17,1.62)$，之后贴着绿色虚线慢慢爬向 $(2,2)$，那是 $(1,1)$ 方向按 $e^{-0.5t}$ 慢慢补。从 $(4,4)$ 出发的那条正好在 $v_1$ 上，只走直线：$t=1$ 在 $(3.213,3.213)$，偏差每单位时间乘 $e^{-0.5}\approx0.607$。

**6 为什么两个方向快慢不同**（intuition）：

| 方向 | 特征值 | 情景 | 为什么 |
| --- | --- | --- | --- |
| $\{1,1\}$ 一起偏 | $a_1=-\gamma(R-\zeta)=-\tfrac12$ | 两人一起太冷（或一起太热） | 我想升温，可是看到对方也冷，「想和对方一致」又把我往下拉：$\zeta$ 帮倒忙，修得慢 |
| $\{1,-1\}$ 分歧 | $a_2=-\gamma(R+\zeta)=-\tfrac32$ | 一个冷、一个热 | 冷的看到对方热，想升温的理由更足；热的看到对方冷，想降温的理由更足：$\zeta$ 帮忙，修得快 |

（来源：$A_{\text{net}}$ 的特征值是 $\pm1$，特征向量 $\{1,1\},\{1,-1\}$；$-\gamma(R-\zeta A_{\text{net}})$ 的特征值就是 $-\gamma(R-\zeta\cdot(\pm1))$。）

**7 一般公式：把刚才几步压缩成一条**。

〔教具 flowchart〕
读图：本例的路线是 $\vec x_s=(2,2)$ → $\vec\delta[0]=(-2,0)$ → $a_1=-0.5,\ a_2=-1.5$ → $c_1=c_2=-1$ → 都收敛。

$$\vec x[t]=\vec x_s+e^{At}\cdot(\vec x[0]-\vec x_s),\qquad e^{At}=\sum_j e^{a_jt}(\hat a_j\otimes\hat a_j)\qquad\text{(F[148]、F[099])}$$

本例 $e^{At}=e^{-t/2}\cdot\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}+e^{-3t/2}\cdot\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$。$e^{At}$ 为什么是解：对级数 $\sum(At)^n/n!$ 逐项求导得 $A\,e^{At}$（F[103]），所以 $\frac{d}{dt}e^{At}\vec\delta[0]=A\,e^{At}\vec\delta[0]$。谱分解成立的条件：$A$ 对称（特征向量正交归一）；非对称时要用左右特征向量（F[125]–F[129]，Term 2）。

**8 从解析解读出稳定判据**（F[176]–F[178]）：每个方向乘 $e^{a_jt}$，所以

| 情况 | 这个方向 | intuition |
| --- | --- | --- |
| $\mathrm{Re}\,a_j<0$ | $e^{a_jt}\to0$，偏差消失 | 往回拉 |
| $\mathrm{Re}\,a_j>0$ | $e^{a_jt}\to\infty$，偏差放大 | 往外推 |
| $\mathrm{Re}\,a_j=0$ | 不消失也不放大 | 原地转或不动（quasi-/meta-stable，U4、U5） |

**所有 $\mathrm{Re}\,a_j<0$ ⇒ 稳态 stable；有一个 $\mathrm{Re}\,a_j>0$ ⇒ unstable。**（F[179] 的 meta-stable 一条原件写错了，见 SCOPE。）

**渐近态**（F[184]–F[197]）：$t\to\infty$ 时剩下的是「最慢消失」或「最快放大」的那个方向。本例两个都收敛，渐近态就是 $\vec x_s=(2,2)$，最后的靠近方式由慢方向 $\{1,1\}$ 决定：图上轨迹最后都贴着绿色虚线进来。

**参数 → 长期影响**〔relation-map〕（对称两人情形，$a_1=-\gamma(R-\zeta)$，$a_2=-\gamma(R+\zeta)$，$\vec\sigma_s=\frac{\eta}{R-\zeta}\{1,1\}$）：

〔教具 relation-map〕
读图：本例 $\vec\sigma_s=\frac{1}{1-0.5}=2$，慢方向 $a_1=-0.5$，快方向 $a_2=-1.5$。

| 参数 ↑ | 停在哪 | 会不会停 | 怎么停 | intuition |
| --- | --- | --- | --- | --- |
| $\eta$ | 同比例变高 | 不影响 | 不影响 | 证据只决定终点 |
| $R$ | 变低 | 更稳 | 两个方向都更快 | 越不喜欢极端，越快收回来 |
| $\zeta$ | 变高 $\frac{\eta}{R-\zeta}$ | $\zeta\ge R$ 时一起偏的方向不再收敛 | 一起偏修得更慢，分歧修得更快 | 越想一致，越容易「一起冷」或「一起热」停不下来，但分歧消得快 |
| $\gamma$ | 不影响 | 连续时间里不影响 | 两个方向同比例变快 | 只改速度不改终点（逐期版不一样，见 U3） |

### 教具提示

- `vector-field-flow`：已做好 `figs/U2-phase.html`（可点选初值）和 `.svg`，在主线第 5 步。
- `flowchart`：一行箭头「求稳态 → 偏差方程 → 特征值/特征向量 → 拆初始偏差 → 每个方向乘 $e^{a_jt}$ → 判断」，下面一行填本例的数。
- `relation-map`：主线第 8 步的参数表。

### 没懂时

同一个例子，只看两个特殊起点，不用拆分：

| 起点 | $\vec\delta[0]$ | 落在哪个方向 | $t=1$ | $t=2$ |
| --- | --- | --- | --- | --- |
| $(4,4)$ | $(2,2)$ | 全在 $\{1,1\}$ | $(3.213,3.213)$，偏差 ×0.607 | $(2.736,2.736)$，再 ×0.607 |
| $(3,1)$ | $(1,-1)$ | 全在 $\{1,-1\}$ | $(2.223,1.777)$，偏差 ×$e^{-1.5}\approx0.223$ | $(2.050,1.950)$ |

一般起点就是这两种的叠加，各走各的。

### 例题

> （Frank F[150] 的例子，原件答案留空）$\frac{d}{dt}\vec x=A\cdot\vec x+\vec b$，$A=\begin{pmatrix}1&-1/2\\-1/2&-1\end{pmatrix}$，$\vec b=\{1,-1\}$，$\vec x[0]=\{0,0\}$。求稳态，判断稳定性，说出 $t\to\infty$ 时解往哪走。

1. **识别信号**：$\frac{d}{dt}\vec x$、常系数矩阵、常数项 → 线性 ODE 系统，走「稳态 → 偏差 → 特征值」。
2. **稳态**：$\det A=-1-\tfrac14=-\tfrac54\ne0$。$A^{-1}=\tfrac{1}{-5/4}\begin{pmatrix}-1&1/2\\1/2&1\end{pmatrix}=\begin{pmatrix}4/5&-2/5\\-2/5&-4/5\end{pmatrix}$，$\vec x_s=-A^{-1}\vec b=-\{6/5,\ 2/5\}=\{-6/5,\ -2/5\}$。
   验算：$A\vec x_s+\vec b=\{-6/5+1/5+1,\ 3/5+2/5-1\}=\{0,0\}$ ✓。
3. **特征值**：$\operatorname{tr}A=0$，$\det A=-5/4$，$a^2-\tfrac54=0\Rightarrow a_{1,2}=\pm\tfrac{\sqrt5}{2}\approx\pm1.118$。
4. **特征向量**：$a_1=\sqrt5/2$：$\{1,\ 2-\sqrt5\}\approx\{1,-0.236\}$；$a_2=-\sqrt5/2$：$\{1,\ 2+\sqrt5\}\approx\{1,4.236\}$。
5. **拆初始偏差**：$\vec\delta[0]=\{6/5,2/5\}=c_1\{1,2-\sqrt5\}+c_2\{1,2+\sqrt5\}$，得 $c_1=0.6+\tfrac{1}{\sqrt5}\approx1.047$，$c_2=0.6-\tfrac1{\sqrt5}\approx0.153$。
6. **解**：$\vec x[t]=\vec x_s+1.047\,e^{1.118t}\{1,-0.236\}+0.153\,e^{-1.118t}\{1,4.236\}$。验算 $t=1$：$(2.053,\ -0.945)$，和 $e^{At}$ 数值计算一致 ✓。
7. **结论**：一正一负，是鞍点，稳态 **unstable**；$c_1\ne0$，解沿 $\{1,-0.236\}$ 方向越跑越远（$x_1\to+\infty$，$x_2\to-\infty$）。这就是填 F[182] 的空：「$a_1=\sqrt5/2,\ a_2=-\sqrt5/2$，稳态是 unstable（saddle）」。

> 核心原则：稳态的符号是 $\vec x_s=-A^{-1}\vec b$；算完一定代回 $A\vec x_s+\vec b=0$ 验算。原件 F[154] 的 Mathematica 代码漏了负号，画出来的图起点相对稳态的位置也跟着错了。

### 易错点

1. $\vec x_s=A^{-1}\vec b$（漏负号）→ 稳态满足 $A\vec x_s+\vec b=0$，移项得负号 → 写 $-A^{-1}\vec b$ 并代回验算（F[154] 就是这个错）。
2. 拆初始偏差时用 $\vec x[0]$ 而不是 $\vec x[0]-\vec x_s$ → 特征向量分解只对 homogeneous 的偏差方程成立 → 先减稳态。
3. 用 $|a_j|<1$ 判断 ODE 稳定 → 那是差分版的判据（U3）；ODE 看 $\mathrm{Re}\,a_j<0$。
4. 以为 $e^{At}$ 是每个元素取指数 → $e^{At}$ 是矩阵级数，要用谱分解算。

### 变式

情景里把 $\zeta$ 从 $1/2$ 提到 $3/4$，其他不变。稳态和两个特征值变成多少？**答**：$\vec\sigma_s=\frac{1}{1-0.75}\{1,1\}=\{4,4\}$；$a_1=-0.25$，$a_2=-1.75$；仍然稳定，一起偏修得更慢。

### 诊断

1. $A$ 的特征值是 $-2$ 和 $0.1$，稳态稳定吗？哪种初值会回到稳态？（不稳定；只有初始偏差正好落在 $-2$ 的特征向量方向上的才回来。）
2. 为什么 $\gamma$ 变大不改变稳态？（稳态由 $\gamma(\vec\eta-(R-\zeta A)\vec\sigma)=0$ 决定，$\gamma\ne0$ 可以约掉。）

### 考试怎么问

PS1 没有动态系统的题；和本单元相通的是 PS1 Q4（用 $\sum a_j(\hat a_j\otimes\hat a_j)$ 求 $A^n$、$A^{-1}$）和 Q1（对称矩阵的特征值、特征向量）。往年题未上传，待补。按 Jan exam 的格式（PS1 说明：答案框 + workings 框），预计会这样问：给 $A,\vec b$，答案框填 stationary state、eigenvalues/eigenvectors、类型（stable / unstable），workings 框写「稳态 → 偏差 → 特征值 → 判据」四步。

---

## U3 · 线性差分方程组：$(\mathbb I+A)^t$ 和稳定判据

### 来源

- F[264]–F[316]：homogeneous 差分系统 $\vec x[t+1]-\vec x[t]=A\cdot\vec x[t]$，$\vec x[t]=(\mathbb I+A)^t\cdot\vec x[0]$；$\omega$ 例子（二项式和谱分解两种算法）。
- F[317]–F[349]：inhomogeneous 系统、两种写法的通解及其等价。
- F[350]–F[396]：by-hand 例子 $A=\begin{pmatrix}-3/2&1\\1&-3/2\end{pmatrix}$、稳定判据 F[388]–F[391]、渐近态 F[392]–F[396]。
- AMET §4.2.3 p.90–91（单变量差分 $\delta_t=(1+a)^t\delta_0$，$-2<a<0$）、§4.3 p.94–96（系统、两个版本的通解）、§4.5 p.107（gradient learning 是差分方程）。文件：`AMET_p087-092.pdf`、`AMET_p094-098.pdf`、`AMET_p102-108.pdf`。

### 情景

还是 U2 那两个人，只是现在**不是连续地调，而是每次见面后调一次**（一周一次）：

$$\vec\sigma[t+1]-\vec\sigma[t]=\gamma\big(\vec\eta-(R-\zeta A)\cdot\vec\sigma[t]\big)\qquad\text{(F[246])}$$

问题：**U2 里连续调整一定会稳下来；每周调一次，还一定会稳吗？调得太猛会怎样？**

| 参数 | 情景含义 | 例子 1（温和） | 例子 2（Frank 的数） |
| --- | --- | --- | --- |
| $\gamma$ | 每次见面后调多少 | 1 | 3/2 |
| $\zeta$ | 想和对方一致 | 1/2 | 2/3 |
| $R$ | 不想太极端 | 1 | 1 |
| $\eta_j$ | 证据（例子 2 里 $\vec b=\gamma\vec\eta$ 取 $\{1,1\}$） | 1 | 2/3 |
| 系统矩阵 $A=-\gamma(R-\zeta A_{\text{net}})$ | | $\begin{pmatrix}-1&1/2\\1/2&-1\end{pmatrix}$ | $\begin{pmatrix}-3/2&1\\1&-3/2\end{pmatrix}$（F[352]） |

### 符号表

| 符号 | 含义 |
| --- | --- |
| $\vec x[t]$ | 第 $t$ 期的状态，$t=0,1,2,\dots$ |
| $\mathbb I+A$ | 每期乘的矩阵：$\vec x[t+1]=(\mathbb I+A)\vec x[t]+\vec b$（F[272]） |
| $a_j$ | $A$ 的特征值 |
| $\alpha_j=1+a_j$ | $\mathbb I+A$ 的特征值（F[292]、F[312]），每期的「乘数」 |
| $\hat r_j$ | 归一化特征向量（$A$ 和 $\mathbb I+A$ 的相同） |
| $\vec x_s,\ \vec\delta[t]$ | 同 U2 |

### 主线

**1 问题**：同样的人、同样的「理想投入」，只把连续调整换成逐期调整。

**2 稳态**：不变 ⇔ $\vec x[t+1]-\vec x[t]=0$ ⇔ $A\vec x_s+\vec b=0$，**和 ODE 版一模一样**（F[331]–F[332]）。例子 1：$\vec x_s=\{2,2\}$；例子 2（$\vec b=\{1,1\}$）：$A^{-1}=-\tfrac15\begin{pmatrix}6&4\\4&6\end{pmatrix}$（F[356]），$\vec x_s=\tfrac15\{6+4,\ 4+6\}=\{2,2\}$。

**3 偏差方程**：$\vec\delta[t+1]-\vec\delta[t]=A\vec\delta[t]$，即 $\vec\delta[t+1]=(\mathbb I+A)\vec\delta[t]$，所以 $\vec\delta[t]=(\mathbb I+A)^t\vec\delta[0]$（F[335]–F[337]）。每期乘同一个矩阵，难点只是算高次幂。

**4 先用例子 1 做一遍**（温和调整）。$\mathbb I+A=\begin{pmatrix}0&1/2\\1/2&0\end{pmatrix}$，特征值 $\alpha_1=\tfrac12$（$\{1,1\}$）、$\alpha_2=-\tfrac12$（$\{1,-1\}$）。起点 $(0,2)$，$\vec\delta[0]=(-2,0)=-\{1,1\}-\{1,-1\}$：

$$\vec\sigma[t]=\{2,2\}-(0.5)^t\{1,1\}-(-0.5)^t\{1,-1\}$$

〔教具 euler-steps〕
读图：t=0 (0, 2) → t=1 (2, 1) → t=2 (1.5, 2) → t=3 (2, 1.75) → t=4 (1.875, 2)。

| $t$ | $\sigma_1$ | $\sigma_2$ | 发生了什么 |
| --- | --- | --- | --- |
| 0 | 0 | 2 | 1 冷，2 热 |
| 1 | 2 | 1 | 1 一次升到 2，2 降到 1：分歧换了边 |
| 2 | 1.5 | 2 | 又换边，差距从 1 缩成 0.5 |
| 3 | 2 | 1.75 | 差距 0.25 |
| 4 | 1.875 | 2 | 差距 0.125，平均越来越接近 2 |

验算 $t=1$：$\sigma_1[1]=0+(1-(0-\tfrac12\cdot2))=2$ ✓，$\sigma_2[1]=2+(1-(2-\tfrac12\cdot0))=1$ ✓。

〔教具 vector-field-flow〕 figs/U3-learning.html · figs/U3-learning.svg
读图：稳态 x* = (2, 2)；λ₁ = 0.5，λ₂ = −0.5；从 (0, 2) 出发：t=1 (2, 1) → t=2 (1.5, 2) → t=3 (2, 1.75) → t=4 (1.875, 2)。

看图：点在稳态 $(2,2)$ 两侧来回跳（$\{1,-1\}$ 方向乘 $-0.5$，每期换边、减半），同时整体沿 $\{1,1\}$ 方向每期减半地靠近。

**5 再做例子 2（Frank 的数，调得太猛）**。$\mathbb I+A=\begin{pmatrix}-1/2&1\\1&-1/2\end{pmatrix}$。

| 一步 | 算式 | 在干什么 |
| --- | --- | --- |
| 特征方程 | $(\tfrac12+\alpha)^2-1=0$ | F[366] |
| 特征值 | $\alpha_1=\tfrac12$（$\{1,1\}$），$\alpha_2=-\tfrac32$（$\{1,-1\}$） | 每期乘数 |
| 高次幂 | $(\mathbb I+A)^t=(-\tfrac32)^t\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}+(\tfrac12)^t\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$ | F[378]（右下角原件有笔误，见 SCOPE） |

起点 $(2.5,2)$：$\vec\delta[0]=(0.5,0)=0.25\{1,1\}+0.25\{1,-1\}$，

$$\boxed{\vec x[t]=\{2,2\}+0.25\,(0.5)^t\{1,1\}+0.25\,(-1.5)^t\{1,-1\}}\tag{B}$$

〔教具 vector-field-flow〕 figs/U3-phase.html · figs/U3-phase.svg
读图：稳态 x* = (2, 2)；λ₁ = 0.5，λ₂ = −1.5；从 (2.5, 2) 出发：t=1 (1.75, 2.5) → t=2 (2.625, 1.5) → t=3 (1.188, 2.875) → t=4 (3.281, 0.75)。

看图：橙色轨迹从 $(2.5,2)$ 出发，一期跳到 $(1.75,2.5)$、再到 $(2.625,1.5)$……在稳态两侧越跳越远，这是 $\{1,-1\}$ 方向每期乘 $-1.5$；而从 $(2.5,2.5)$ 出发的蓝色轨迹正好在 $\{1,1\}$ 上，$t=1$ 到 $(2.25,2.25)$、$t=2$ 到 $(2.125,2.125)$，乖乖回到稳态。**只要初始分歧有一点点 $\{1,-1\}$ 分量，最后都会被放大**（F[387]）。

**6 为什么调得太猛会越闹越凶**：$\alpha_2=1-\gamma(R+\zeta)$。一个冷一个热时，「我该升温」和「对方热我也该升温」两股力同方向，一次修正 $\gamma(R+\zeta)$ 倍的分歧；$\gamma(R+\zeta)=\tfrac32\cdot\tfrac53=\tfrac52>2$，修过头的部分（1.5 倍）比原来的分歧还大，所以换边并放大。

**7 一般公式和判据**（F[339]、F[391]）：

$$\vec x[t]=\vec x_s+(\mathbb I+A)^t\cdot(\vec x[0]-\vec x_s),\qquad(\mathbb I+A)^t=\sum_j\alpha_j^t(\hat r_j\otimes\hat r_j)$$

每个方向每期乘 $\alpha_j=1+a_j$：

| $\alpha_j=1+a_j$ | $a_j$ | 这个方向 | intuition |
| --- | --- | --- | --- |
| $0<\alpha_j<1$ | $-1<a_j<0$ | 单调缩小 | 每次补上一部分，不过头 |
| $-1<\alpha_j<0$ | $-2<a_j<-1$ | 换边缩小 | 修过头，但越摆越小 |
| $\alpha_j<-1$ | $a_j<-2$ | 换边放大 | 修过头太多，越摆越大 |
| $\alpha_j>1$ | $a_j>0$ | 单调放大 | 往外推 |

$$\boxed{\text{差分版 stable}\iff|1+a_j|<1\ \text{对所有 } j\iff -2<a_j<0\ \text{（实特征值）}}$$

（原件 F[391] 写成 $-1>\alpha>1$，是笔误，应为 $-1<\alpha<1$。）

**8 ODE 和差分版并排**：

〔教具 side-by-side-contrast〕
读图：同一个 $A=\begin{pmatrix}-3/2&1\\1&-3/2\end{pmatrix}$，$a_1=-0.5,\ a_2=-2.5$；ODE 版两个都 $<0$，稳定；差分版 $|1+a_2|=1.5>1$，不稳定。

| | ODE $\frac{d}{dt}\vec x=A\vec x+\vec b$ | 差分 $\vec x[t+1]-\vec x[t]=A\vec x[t]+\vec b$ |
| --- | --- | --- |
| 稳态 | $-A^{-1}\vec b$ | $-A^{-1}\vec b$（一样） |
| 偏差 | $e^{At}\vec\delta[0]$ | $(\mathbb I+A)^t\vec\delta[0]$ |
| 每个方向 | $e^{a_jt}$ | $(1+a_j)^t$ |
| **稳定** | **$\mathrm{Re}\,a_j<0$** | **$|1+a_j|<1$，即 $-2<a_j<0$** |
| Frank 例子 $a=-0.5,-2.5$ | 稳定 | 不稳定（$a_2<-2$） |

**参数 → 长期影响**（逐期版，对称两人）：$\gamma$ 在 ODE 版只改速度；在逐期版里，$\gamma(R+\zeta)>2$ 时分歧方向会越摆越大，$\gamma(R-\zeta)>2$ 时一起偏的方向也会。所以逐期学习的稳定条件是 $0<\gamma(R-\zeta)$ 且 $\gamma(R+\zeta)<2$；例子 1：$\gamma(R+\zeta)=1.5<2$ ✓；例子 2：$2.5>2$ ✗。

**渐近态**（F[394]–F[396]）：不稳定时，$|\alpha|$ 最大的方向最后压倒一切，$\vec x[t]-\vec x_s\approx c_{\max}\alpha_{\max}^t\hat r_{\max}$。例子 2：$\vec x[t]-\vec x_s\approx0.25(-1.5)^t\{1,-1\}$，两人投入程度一高一低、每期互换并放大。

### 教具提示

- `euler-steps`：主线第 4 步的逐期表（$t=0\dots4$），可以再画成箭头。
- `vector-field-flow`：已做好 `figs/U3-learning.html`（例子 1）和 `figs/U3-phase.html`（例子 2），分别在主线第 4、5 步。
- `side-by-side-contrast`：第 8 步的两栏表，只加粗「稳定」那一行。

### 没懂时

一维版本先看（AMET p.91）：$y_{t+1}-y_t=a\,y_t$，所以 $y_t=(1+a)^ty_0$。取 $a=-0.5$：$1,\ 0.5,\ 0.25$；$a=-1.5$：$1,\ -0.5,\ 0.25$；$a=-2.5$：$1,\ -1.5,\ 2.25,\ -3.375$。$a$ 是「这一期修正多少」，$-1$ 正好修到 0，比 $-1$ 更负就过头，比 $-2$ 更负就过头到比原来还远。二维时每个特征方向就是一个这样的一维问题。

### 例题

> （F[352] 原件例子，取 $\vec b=\{1,1\}$）$\vec x[t+1]-\vec x[t]=A\vec x[t]+\vec b$，$A=\begin{pmatrix}-3/2&1\\1&-3/2\end{pmatrix}$，$\vec x[0]=\{2.5,2\}$。写出 $\vec x[t]$，判断稳定性，验算前两期。

〔教具 worked-example-page〕
读图：$\vec x_s=(2,2)$，$\alpha_1=0.5$，$\alpha_2=-1.5$，$\vec x[1]=(1.75,2.5)$，$\vec x[2]=(2.625,1.5)$。

1. **识别信号**：$\vec x[t+1]-\vec x[t]$ → 差分系统，乘数是 $\mathbb I+A$ 的特征值，不是 $A$ 的。
2. **稳态**：$\vec x_s=-A^{-1}\vec b=\tfrac15\{6+4,4+6\}=\{2,2\}$；验算 $A\{2,2\}+\{1,1\}=\{-1,-1\}+\{1,1\}=0$ ✓。
3. **$\mathbb I+A$ 的特征值**：$\alpha=\tfrac12$（$\{1,1\}$）、$-\tfrac32$（$\{1,-1\}$）。
4. **拆偏差**：$\vec\delta[0]=\{0.5,0\}=0.25\{1,1\}+0.25\{1,-1\}$。
5. **解**：式 (B)。
6. **验算**：$t=1$：$(2+0.125-0.375,\ 2+0.125+0.375)=(1.75,\ 2.5)$；直接迭代 $(\mathbb I+A)\{2.5,2\}+\{1,1\}=\{-1.25+2+1,\ 2.5-1+1\}=\{1.75,2.5\}$ ✓。$t=2$：$(2.625,\ 1.5)$ 两种算法一致 ✓。
7. **结论**：$|\alpha_2|=1.5>1$，稳态 unstable；除非初始偏差正好在 $\{1,1\}$ 上，解会沿 $\{1,-1\}$ 方向换边放大。

> 核心原则：差分方程看「每期乘多少」：先算 $\alpha_j=1+a_j$，再看 $|\alpha_j|$ 是否小于 1。备选路线：直接迭代两三期看是不是越跳越远，用来验算。

### 易错点

1. 差分版也用 $a_j<0$ 判断稳定 → 每期乘的是 $1+a_j$，$a_j=-2.5$ 时 $|1+a_j|=1.5$ → 用 $|1+a_j|<1$（F[391]）。
2. 求成 $A$ 的特征值后直接做 $a_j^t$ → 幂次作用在 $\mathbb I+A$ 上 → $(1+a_j)^t$。
3. F[378] 的 $(\mathbb I+A)^t$ 右下角照抄 $(-3)^t-1$ → 对称矩阵右下应等于左上 → $(-3)^t+1$；可以代 $t=1$ 验算：$\tfrac14(-3+1)=-\tfrac12$ ✓。
4. 稳态写成 $\vec x_s=(\mathbb I+A)^{-1}\vec b$ → 稳态条件是 $\vec x_s=(\mathbb I+A)\vec x_s+\vec b$ ⇒ $A\vec x_s=-\vec b$ → $-A^{-1}\vec b$。

### 变式

例子 2 改为每期只调一半：系统矩阵变成 $\tfrac12A=\begin{pmatrix}-3/4&1/2\\1/2&-3/4\end{pmatrix}$。还稳定吗？**答**：$a=-0.25,\ -1.25$，$1+a=0.75,\ -0.25$，都在 $(-1,1)$ 里，稳定；稳态仍是 $-(\tfrac12A)^{-1}\cdot\tfrac12\vec b=\{2,2\}$（$\vec b$ 也减半时）。

### 诊断

1. $A$ 的特征值是 $-0.3$ 和 $-1.8$。ODE 版和差分版各稳定吗？差分版里哪个方向会换边？（都稳定；$1+a=0.7,\ -0.8$，$-1.8$ 那个方向每期换边、缩到 0.8 倍。）
2. 为什么两个版本的稳态一样，稳定性却可以不一样？（稳态只要求「不变」，两种写法的「不变」都是 $A\vec x+\vec b=0$；稳定性取决于偏差怎样被乘，ODE 是 $e^{a}$，差分是 $1+a$。）

### 考试怎么问

PS1 Q4（$A=2\,a_1\otimes a_1-\tfrac12a_2\otimes a_2$，求 $A^n$）就是本单元第 7 步算 $(\mathbb I+A)^t$ 的工具；往年动态题未上传，待补。答题时写：$\mathbb I+A$、$\alpha_j$、$\vec x_s$、通解、判据一句话。

---

## U4 · 非线性系统：找稳态、线性化、分类

### 来源

- F[397]–F[413]：非线性系统 $\frac{d}{dx}\vec f=\vec K[\vec f]$、phase-space plot（StreamPlot）。
- F[414]–F[420]：stationary states $\vec K[\vec f_*]=0$。
- F[421]–F[431]：线性化 $\vec K[\vec f]\approx\vec K[\vec f_*]+(\vec f-\vec f_*)\cdot(\nabla\otimes\vec K[\vec f_*])$、Jacobian、线性化方程的解 F[429]。
- F[432]–F[463]：stable / quasi-stable / unstable；差分版 $|1+j_k|$（F[448]）、微分版 $\mathrm{Re}\,j_k$（F[461]）。
- Frank 的练习 $\vec K=\{f_1^2-6f_1f_2+4f_2^2,\ f_1f_2+f_2-3f_1-3\}$（F[418]、F[425]、F[430]、F[454]、F[463]、F[521]）→ PRACTICE Q5。
- AMET §4.4 p.102–105（线性化和分类）、§4.4.1 p.105–107（六种相图），§8.7 p.200–201（ODE 版，Term 2 章节）。文件：`AMET_p102-108.pdf`、`AMET_p197-201.pdf`。

### 情景

两家相邻的咖啡店，常客人数 $x$（A 店，百人）和 $y$（B 店，百人）。每家都有自己的增长空间，但顾客重叠，对方人多会挤掉自己的增长：

$$\frac{d}{dt}\begin{pmatrix}x\\y\end{pmatrix}=\vec K[x,y]=\begin{pmatrix}x(2-x-y)\\y(3-x-2y)\end{pmatrix}$$

问题：**最后会是两家共存，还是一家把另一家挤垮？从哪里出发会走到哪里？** 方程是非线性的（有 $x^2$、$xy$），解不出解析解；但可以在每个稳态附近用线性系统近似，U2 的方法就又能用了。

| 参数 | 情景含义 | 例子取值 |
| --- | --- | --- |
| 2、3 | 没有对手、人还很少时的增长速度 | A 店 2，B 店 3 |
| $x$ 前的系数 | 自己人多了也会挤（容量） | A 店 1，B 店 2（对 $y$） |
| 交叉项 | 对方的顾客挤掉自己的增长 | 都是 1 |

### 符号表

| 符号 | 含义 |
| --- | --- |
| $\vec f=\{f_1,f_2\}$ | 状态（这里 $f_1=x,\ f_2=y$），Frank 用 $\vec f$ 和自变量 $x$；本单元的 $x$ 是 A 店人数，自变量写 $t$ |
| $\vec K[\vec f]$ | vector field：状态在 $\vec f$ 时的变化速度 |
| $\vec f_*$ | stationary state，$\vec K[\vec f_*]=0$ |
| $J=\nabla\otimes\vec K$ | Jacobian（F[424]）。**Frank 的排法**：第 $i$ 行是对 $f_i$ 求导，$J_{ik}=\partial K_k/\partial f_i$，所以写成行向量乘法 $(\vec f-\vec f_*)\cdot J$。它是很多教材里 Jacobian 的转置，特征值相同 |
| $j_k$ | $J$ 的特征值 |
| $\mathfrak J_k$ | 谱分解里的矩阵（对称时 $=\hat\jmath_k\otimes\hat\jmath_k$，F[447]） |

### 主线

**1 先看图**（F[404]–F[413]：phase-space plot 让我们不解方程就看出解的样子）。

〔教具 vector-field-flow〕 figs/U4-nonlinear.png
读图：左图 4 个稳态 (0,0)、(2,0)、(0,1.5)、(1,1)；三条轨迹从 (0.2,0.1)、(2.4,0.3)、(0.3,1.9) 出发都流向 (1,1)。

**2 第一步：找稳态**。两个分量同时为 0：

| $x(2-x-y)=0$ | $y(3-x-2y)=0$ | 稳态 |
| --- | --- | --- |
| $x=0$ | $y=0$ | $(0,0)$ 两家都没客人 |
| $x=0$ | $3-2y=0$ | $(0,1.5)$ 只有 B 店 |
| $2-x-y=0$ | $y=0$ | $(2,0)$ 只有 A 店 |
| $2-x-y=0$ | $3-x-2y=0$ | $(1,1)$ 共存 |

非线性系统可以有好几个稳态（F[415]），线性系统最多一个（或无穷多 / 没有）。

**3 第二步：Jacobian**。按 Frank 的排法，逐项求导：

| 原项 | 对 $x$ 求导 | 对 $y$ 求导 |
| --- | --- | --- |
| $K_1=2x-x^2-xy$ | $2-2x-y$ | $-x$ |
| $K_2=3y-xy-2y^2$ | $-y$ | $3-x-4y$ |

$$J=\nabla\otimes\vec K=\begin{pmatrix}\partial_xK_1&\partial_xK_2\\\partial_yK_1&\partial_yK_2\end{pmatrix}=\begin{pmatrix}2-2x-y&-y\\-x&3-x-4y\end{pmatrix}$$

在 $(1,1)$：$\boxed{J=\begin{pmatrix}-1&-1\\-1&-2\end{pmatrix}}$（这里正好对称）。

**4 第三步：线性化**。$\vec K[\vec f_*]=0$，所以在稳态附近

$$\frac{d}{dt}\vec f\approx(\vec f-\vec f_*)\cdot J\qquad\text{(F[427])}$$

这就是 U2 的偏差方程，$\vec\delta=\vec f-\vec f_*$。解：$\vec f[t]\approx\vec f_*+(\vec f[0]-\vec f_*)\cdot e^{Jt}$（F[429] 写成 $e^{J}$，少了 $t$，见 SCOPE）。

**5 第四步：特征值 → 分类**。$(1,1)$：$\operatorname{tr}J=-3$，$\det J=2-1=1$，$j^2+3j+1=0\Rightarrow j_{1,2}=\frac{-3\pm\sqrt5}{2}=-0.382,\ -2.618$，都 $<0$ → **stable**。

〔教具 vector-field-flow〕 figs/U4-linear.html · figs/U4-linear.svg
读图：稳态 x* = (1, 1)；λ₁ = −0.382，λ₂ = −2.618；从 (1.2, 0.9) 出发：t=1 (1.13, 0.9213) → t=2 (1.088, 0.9456) → t=3 (1.06, 0.9628)。

**6 线性化靠不靠得住**：放大看〔N7〕。

〔教具 tangent-zoom〕 figs/U4-nonlinear.png
读图：右图从 (1.2, 0.9) 出发，t=1 非线性 (1.124, 0.923)、线性化 (1.130, 0.921)；t=2 非线性 (1.082, 0.948)、线性化 (1.088, 0.946)。

看右图：红色实线（真正的非线性解）和蓝色虚线（线性化）几乎重合，差在小数点后第二三位。离稳态越近，曲面越像平面，线性化越准；离得远就不能信（F[440]）。两条线最后都沿绿色点线（慢方向 $\{1,-0.618\}$，$j_1=-0.382$）进入 $(1,1)$。

**7 四个稳态一起分类**（ODE 版看 $\mathrm{Re}\,j_k$，差分版看 $|1+j_k|$）：

〔教具 relation-map〕
读图：$(1,1)$ 的 $j=-0.382,\ -2.618$，ODE 稳定；$1+j=0.618,\ -1.618$，差分版不稳定。

| 稳态 | $J$ | $j_k$ | ODE | 差分 $\vec f[t+1]-\vec f[t]=\vec K$ | 情景 |
| --- | --- | --- | --- | --- | --- |
| $(0,0)$ | $\begin{pmatrix}2&0\\0&3\end{pmatrix}$ | $2,\ 3$ | unstable（往外推） | unstable | 一点点客人就会长起来 |
| $(2,0)$ | $\begin{pmatrix}-2&0\\-2&1\end{pmatrix}$ | $-2,\ 1$ | unstable（saddle） | unstable | B 店只要来几个客人就能扎根 |
| $(0,1.5)$ | $\begin{pmatrix}0.5&-1.5\\0&-3\end{pmatrix}$ | $0.5,\ -3$ | unstable（saddle） | unstable | A 店同理 |
| $(1,1)$ | $\begin{pmatrix}-1&-1\\-1&-2\end{pmatrix}$ | $-0.382,\ -2.618$ | **stable** | **unstable**（$|1-2.618|=1.618$） | 连续调整时共存；按期大幅调整会过头 |

分类规则（F[448]、F[461]）：

| | stable | quasi-stable | unstable |
| --- | --- | --- | --- |
| 差分 | 所有 $|1+j_k|<1$ | 有 $|1+j_k|=1$，其余 $<1$ | 有 $|1+j_k|>1$ |
| ODE | 所有 $\mathrm{Re}\,j_k<0$ | 有 $\mathrm{Re}\,j_k=0$，其余 $<0$ | 有 $\mathrm{Re}\,j_k>0$ |
| 线性化能信多久 | 一直能信 | 不一定，要看被忽略的非线性项 | 只在很短时间里能信（很快离开稳态附近） |

**8 一般公式**：你只需要记住这条逻辑——

> $\vec K[\vec f_*]=0$ 找稳态 → 在每个稳态算 $J=\nabla\otimes\vec K$ → 求 $j_k$ → 按上表分类。条件：$\vec K$ 可微；quasi-stable 时线性化下不了结论。

### 教具提示

- `vector-field-flow`：`figs/U4-nonlinear.png` 左图（主线第 1 步）；`figs/U4-linear.html`（第 5 步，可点选初值）。
- `tangent-zoom`：`figs/U4-nonlinear.png` 右图（第 6 步）。想交互时：在 artifact 里画 $(1,1)$ 附近 $[0.75,1.25]^2$ 的非线性流线，点击起点后同时画非线性（数值积分）和线性化两条轨迹，旁边显示两者在 $t=1,2$ 的坐标差。
- `relation-map`：第 7 步的两张表。

### 没懂时

只做一个稳态 $(2,0)$，逐行：$J=\begin{pmatrix}2-4-0&-0\\-2&3-2-0\end{pmatrix}=\begin{pmatrix}-2&0\\-2&1\end{pmatrix}$。下三角矩阵的特征值就是对角线：$-2$ 和 $1$。$-2$：A 店人数稍微偏离 2 会被拉回来（A 店自己的容量）；$1$：B 店只要有一点客人，$\dot y=y(3-2-0)=y>0$，就会长起来。一拉一推 → saddle → unstable。

### 例题

> 非线性系统 $\frac{d}{dt}\vec f=\vec K[\vec f]$，$\vec K=\{f_2-f_1^2,\ 2f_1-f_2\}$。求所有稳态并分类；如果改成差分方程 $\vec f[t+1]-\vec f[t]=\vec K[\vec f[t]]$，分类有什么变化？

1. **识别信号**：$\vec K$ 里有 $f_1^2$ → 非线性；问分类 → 稳态 + Jacobian + 特征值。
2. **稳态**：$f_2=f_1^2$ 且 $f_2=2f_1$ ⇒ $f_1^2=2f_1$ ⇒ $f_1=0$ 或 $2$：稳态 $(0,0)$、$(2,4)$。验算：$\vec K[2,4]=\{4-4,\ 4-4\}=0$ ✓。
3. **Jacobian**（Frank 排法）：$J=\begin{pmatrix}\partial_{f_1}K_1&\partial_{f_1}K_2\\\partial_{f_2}K_1&\partial_{f_2}K_2\end{pmatrix}=\begin{pmatrix}-2f_1&2\\1&-1\end{pmatrix}$。
4. **$(0,0)$**：$J=\begin{pmatrix}0&2\\1&-1\end{pmatrix}$，$j^2+j-2=0$，$j=1,\ -2$ → ODE unstable（saddle）；差分 $1+j=2,\ -1$ → unstable。
5. **$(2,4)$**：$J=\begin{pmatrix}-4&2\\1&-1\end{pmatrix}$，$\operatorname{tr}=-5$，$\det=2$，$j=\frac{-5\pm\sqrt{17}}2=-0.438,\ -4.562$ → ODE **stable**；差分 $1+j=0.562,\ -3.562$ → **unstable**。
6. **结论**：ODE 版 $(2,4)$ 稳定、$(0,0)$ 不稳定；差分版两个都不稳定，$(2,4)$ 的快方向 $j=-4.562<-2$，每期修过头。

> 核心原则：先问「是 ODE 还是差分」，再决定看 $\mathrm{Re}\,j$ 还是 $|1+j|$。同一个 $J$ 在两种系统里结论可以相反。

### 易错点

1. 在 $\vec f$ 一般点算完 $J$ 就求特征值 → 要先代入每个稳态，每个稳态一个 $J$ → 逐个代入（F[424]「每个稳态分别线性化」）。
2. 把 $J$ 的行列排反后还用列向量乘 → Frank 写 $(\vec f-\vec f_*)\cdot J$（行向量），等价于标准 Jacobian $\times$ 列向量 → 两种排法特征值一样，但写式子时乘法方向要配套。
3. 漏稳态：$x(2-x-y)=0$ 只取了 $2-x-y=0$ → 乘积为 0 要分情况 → 列「第一式 × 第二式」的 $2\times2$ 种组合。
4. quasi-stable 时直接下结论「稳定」→ 线性化在 $\mathrm{Re}\,j=0$（或 $|1+j|=1$）时判断不了 → 写「需进一步分析非线性项」（F[437]）。

### 变式

咖啡店改成 $\vec K=\{x(2-x-2y),\ y(3-2x-2y)\}$（交叉挤压更强）。共存稳态是什么？稳定吗？**答**：$x+2y=2,\ 2x+2y=3$ ⇒ $x=1,\ y=0.5$；Frank 排法 $J=\begin{pmatrix}2-2x-2y&-2y\\-2x&3-2x-4y\end{pmatrix}=\begin{pmatrix}-1&-1\\-2&-1\end{pmatrix}$，$\operatorname{tr}=-2$，$\det=1-2=-1<0$ → 一正一负 → saddle，unstable：竞争太强时共存维持不住。

### 诊断

1. 某稳态 $j=-0.5\pm2i$。ODE 版和差分版各是什么？（ODE：$\mathrm{Re}=-0.5<0$，stable；差分：$|1+j|=|0.5\pm2i|=\sqrt{4.25}\approx2.06>1$，unstable。）
2. 为什么 $\vec K[\vec f_*]$ 这一项在线性化里消失了？（稳态的定义就是 $\vec K[\vec f_*]=0$。）

### 考试怎么问

PS1 没有本单元题型；PS1 Q6c（「假设 $\eta,c$ 很小，求近似的线性方程」）用的是同一种线性近似思路。往年题未上传，待补。按 Jan exam 格式，预计答案框填：stationary states、每个稳态的 Jacobian 和 eigenvalues、类型（打叉选 stable / quasi-stable / unstable）；workings 写求导表和特征方程。

---

## U5 · 复特征值与周期解（Cyclical processes）

### 来源

- F[116]–F[135]：反对称变形 $A=\begin{pmatrix}-1/4&1\\-1&-1/4\end{pmatrix}$，特征值 $-\tfrac14\pm i$，左右特征向量。**F[117]：这一节不考 January exam，Term 2 和 April/May 可能考。**
- F[464]–F[521]：harmonic oscillator $\ddot x=-\omega^2x+c_0$ 化成一阶系统、$M$ 的特征值 $\pm i\omega$、Euler formula、F[503]「Jacobian 有复特征值 → 周期解」。
- F[450]–F[453]：复数的模 $\mathrm{Abs}[j]=\sqrt{a^2+b^2}$。
- AMET §4.2.4 p.92–93（高阶化一阶）、p.98（周期态）、p.197（$e^{\mu x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$）、p.105–106（螺旋和同心圆）。文件：`AMET_p087-092.pdf`、`AMET_p094-098.pdf`、`AMET_p102-108.pdf`、`AMET_p197-201.pdf`。

### 情景

回到 U1 例题那种「一个追、一个躲」：1 想和 2 一致，2 想和 1 相反。把意见放成连续的，两人朝各自想要的方向调整：

$$\frac{d}{dt}\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}-1/4&1\\-1&-1/4\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}$$

（F[119] 的矩阵：$x_1$ 被 $x_2$ 往同方向拉，$x_2$ 被 $x_1$ 往反方向推，两人各自还有 $-\tfrac14$ 的回到 0 的倾向。）问题：**从 $(1,0)$ 出发，会怎么走？**

| 参数 | 情景含义 | 例子取值 |
| --- | --- | --- |
| $-1/4$（对角线） | 自己往中立回 | 决定螺旋收缩多快 |
| $+1,\ -1$（反对称部分） | 1 追 2、2 躲 1 | 决定转多快 |

### 符号表

| 符号 | 含义 |
| --- | --- |
| $i$ | $i^2=-1$ |
| $a+bi$ | 复特征值，$\mathrm{Re}=a$，$\mathrm{Im}=b$（F[462]） |
| $\mathrm{Abs}[j]=\sqrt{a^2+b^2}$ | 复数的模（F[451]） |
| $z_1=x,\ z_2=\dot x$ | 把二阶方程化成一阶系统时引入的新变量（F[469]） |
| $M,\ \vec c$ | 化成一阶后的系统矩阵和常数项（F[471]） |

### 主线

**1 先算**：$\operatorname{tr}A=-\tfrac12$，$\det A=\tfrac1{16}+1=\tfrac{17}{16}$，$a^2+\tfrac12a+\tfrac{17}{16}=0$（F[123]：$16a^2+8a+17=0$）⇒ $a=-\tfrac14\pm i$。

**2 复指数是什么**（F[487]–F[499]）：$\frac{d}{dt}e^{i\omega t}=i\omega e^{i\omega t}$，再求一次导得 $-\omega^2e^{i\omega t}$，和 $\cos,\sin$ 满足同一个方程；验证 $\frac{d}{dt}(\cos\omega t+i\sin\omega t)=i\omega(\cos\omega t+i\sin\omega t)$，所以

$$\boxed{e^{i\omega t}=\cos\omega t+i\sin\omega t}\quad\Rightarrow\quad e^{(-\frac14+i)t}=e^{-t/4}(\cos t+i\sin t)$$

实部 $e^{-t/4}$ 管大小，虚部的 $\cos t,\sin t$ 管转圈。

**3 本例的解**：$A=-\tfrac14\mathbb I+\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，两部分可交换，$e^{At}=e^{-t/4}\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$。从 $(1,0)$ 出发：

$$\vec x[t]=e^{-t/4}\{\cos t,\ -\sin t\}$$

验算 $t=1$：$e^{-0.25}=0.7788$，$(0.7788\times0.5403,\ -0.7788\times0.8415)=(0.4208,\ -0.6553)$ ✓。

〔教具 vector-field-flow〕 figs/U5-spiral.html · figs/U5-spiral.svg
读图：稳态 x* = (0, 0)；λ = −0.25 ± 1i；从 (1, 0) 出发：t=1 (0.4208, −0.6553) → t=2 (−0.2524, −0.5515) → t=3 (−0.4676, −0.06666)。

看图：轨迹顺时针绕原点转，每转一圈（$2\pi\approx6.28$ 个时间单位）半径乘 $e^{-\pi/2}\approx0.208$。转的速度来自虚部 1，缩的速度来自实部 $-\tfrac14$。

**4 分情况**（ODE；F[503]、AMET p.106）：

| 特征值 | 相图 | intuition |
| --- | --- | --- |
| $a\pm bi$，$a<0$ | 向内螺旋，stable | 一边追躲一边各自冷静 |
| $a\pm bi$，$a>0$ | 向外螺旋，unstable | 追躲越来越激烈 |
| $\pm bi$（纯虚） | 同心圆，quasi-stable，一直转 | 只有追躲，没有冷静（harmonic oscillator） |

差分版：看 $|1+j|$，例如 F[450] 的 $j=\pm i/\sqrt6$：ODE 版纯虚（一直转），差分版 $|1\pm i/\sqrt6|=\sqrt{7/6}\approx1.080>1$，向外螺旋。

**5 harmonic oscillator**（F[466]–F[519]）：$\ddot x=-\omega^2x+c_0$，令 $z_1=x,\ z_2=\dot x$：$\frac{d}{dt}\vec z=M\vec z+\vec c$，$M=\begin{pmatrix}0&1\\-\omega^2&0\end{pmatrix}$，$\vec c=\{0,c_0\}$。特征值 $\pm i\omega$（F[475] 只写了 $+i\omega$）。稳态 $\vec z_*=-M^{-1}\vec c=\{c_0/\omega^2,\ 0\}$：$x$ 停在 $c_0/\omega^2$ 时加速度为 0。（F[516] 写成 $M^{-1}\vec c$、得 $-c_0/\omega^2$，符号错了，见 SCOPE。）解 $x[t]=\frac{c_0}{\omega^2}+a\cos\omega t+b\sin\omega t$，绕稳态一直转。

### 教具提示

- `vector-field-flow`：已做好 `figs/U5-spiral.html`，在主线第 3 步。想现场加交互：同一张图加一个滑块控制对角线 $a\in[-0.5,0.5]$（两个对角元一起变），实时显示 $a\pm i$ 和「向内 / 圆 / 向外」。

### 没懂时

只看纯转圈部分 $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$：在 $(1,0)$ 速度是 $(0,-1)$，往下；在 $(0,-1)$ 速度是 $(-1,0)$，往左；在 $(-1,0)$ 速度是 $(0,1)$，往上。速度总和位置垂直 → 绕圈。再加 $-\tfrac14\mathbb I$：每点多一个指向原点的小速度 → 一边转一边往里收。

### 例题

> （F[501]）把 $e^{-t/4+2it}$ 写成只含实数指数和三角函数的形式，并说出它的模怎样随 $t$ 变化。

1. 拆指数：$e^{-t/4+2it}=e^{-t/4}\cdot e^{2it}$。
2. Euler：$e^{2it}=\cos2t+i\sin2t$。
3. 结果：$e^{-t/4}\cos2t+i\,e^{-t/4}\sin2t$。
4. 模：$\sqrt{(e^{-t/4}\cos2t)^2+(e^{-t/4}\sin2t)^2}=e^{-t/4}$，按 $e^{-t/4}$ 衰减；每 $\pi$ 个时间单位转一圈。
5. 验算 $t=0$：$1+0i=e^0$ ✓。

> 核心原则：复特征值 $a\pm bi$ 里，$a$ 决定稳不稳（ODE 看 $a$ 的正负），$b$ 决定转多快；不要用 $|a+bi|$ 判断 ODE 的稳定性。

### 易错点

1. ODE 用 $|j|<1$ 判断：$-\tfrac14\pm i$ 的模是 $1.031>1$，就说不稳定 → ODE 看实部 → $\mathrm{Re}=-\tfrac14<0$，稳定。
2. 差分版只看实部 → 差分看 $|1+j|$ → $j=\pm i/\sqrt6$ 时 $|1+j|\approx1.080$，不稳定。
3. harmonic oscillator 稳态写 $-c_0/\omega^2$ → 令 $\ddot x=0$ 得 $x=c_0/\omega^2$ → 用 $-M^{-1}\vec c$。

### 变式

$\ddot x=-4x+8$，$x(0)=3,\ \dot x(0)=0$。写出 $x[t]$ 和 $\vec z[0]$。**答**：稳态 $x_*=8/4=2$；$x[t]=2+\cos2t$；$\vec z[0]=\{3,0\}$。

### 诊断

1. $j=2\pm3i$ 的 ODE 稳态是什么类型？（向外螺旋，unstable。）
2. 为什么对称矩阵不会给出转圈？（对称矩阵的特征值都是实数，没有虚部，F[129]、AMET p.98。）

### 考试怎么问

F[117] 明确说反对称那一节不考 January exam；Cyclical processes 一节原件没写，F[453] 说 ECON0010 的复数在 Term 2 还会再讲。按「不确定」处理：会用 $\mathrm{Re}$ / $|1+j|$ 分类复特征值、会用 Euler formula 改写，即可。往年题待补。
