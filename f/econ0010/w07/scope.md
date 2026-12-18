# SCOPE · ECON0010 Week 7

## 收到的文件

| 文件 | 来源 | 用途 |
| --- | --- | --- |
| `ECON0006-0010_2026-2027_week_7.nb`（522 个 cell） | 本次对话上传 | 本周主原件：Class 15、Class 16 |
| `amet.pdf`（256 页） | 本次对话上传，Project 里也有 | 教材对照，切页放 `course-sources/amet/` |
| `syllabus.pdf` | Project | 课程位置：Term 1 objective (iii)「simple first-order differential and difference equations」；Term 2 才有 eigenvalues、linear / nonlinear systems 的完整版 |
| `Term 1 theme.pdf` | Project | Term 1 四大主题之一「Dynamical Systems analysis」；**不是 Moodle 每周目标页** |
| `Problem Set 1 print.pdf` | Project | 题型和 Jan exam 格式；没有本周动态系统的题 |

**未对照 Moodle**：Project 里没有 Moodle 课程页，周目标用 notebook 自己写的 Learning aims（F[009]–F[012]、F[015]–F[020]、F[259]–F[263]）代替；也没有第 6 周的文件，无法检查和上周的重复。

## 范围核对

- Class 编号：本周是 Class 15、Class 16，Reading 15、16 都写「No reading prior to the next class required」。没有上周文件，看不出是否断档。
- 标题和正文：notebook 标题「7: Non-linear dynamical systems」，正文确实有 non-linear 一节（F[397]–F[521]），包括 linearization，相符。
- 有目标没正文：Class 15 §4「Large networks II」里 F[227]–F[228]「The most influential agent: Calculate Katz-out distributions」和 F[254]–F[255]「Solving the system…」只有标题和「...」；F[180]–F[182]、F[195]–F[196] 是留空让课上填的。这些不是本周主要目标，本包在 U2 例题里补上 F[182] 的空，其余写进缺口。
- 本周主要目标（线性 ODE / 差分系统的求解和稳定性、非线性系统线性化）在 notebook 里都有正文，**没有停下来**。

## 范围表

| 要求（notebook 的 Learning aims） | 原件位置 | U | Q | 状态 |
| --- | --- | --- | --- | --- |
| matrix algebra 的进一步应用（社会稳定性） | F[016]、F[021]–F[090] | U1 | Q1、Q2 | 部分：原件只有 Mathematica 图，数由本包重算；AMET 无对应 |
| 解线性一阶 ODE 系统 | F[017]、F[091]–F[115] | U2 | Q3 | 两份都确认（AMET p.96–97、p.50–51） |
| stationary state | F[018]、F[136]–F[167]、F[327]–F[339] | U2、U3 | Q3、Q4 | 两份都确认（AMET p.94–95、p.90–91） |
| asymptotic state | F[019]、F[183]–F[197]、F[392]–F[396] | U2、U3 | Q4 | 部分：原件 F[195]–F[196] 留空；AMET p.88、p.95 只有定义 |
| 用特征值、特征向量分析常系数线性系统 | F[020]、F[262]、F[264]–F[316] | U2、U3 | Q3、Q4 | 两份都确认（AMET p.95–96） |
| 线性差分系统的稳定判据 | F[261]、F[381]–F[391] | U3 | Q4 | 两份都确认（AMET p.91、p.104–105） |
| 用线性化研究非线性系统 | F[012]、F[263]、F[397]–F[463] | U4 | Q5、Q6、Q9 | 两份都确认（AMET §4.4 p.102–105；§8.7 p.200–201） |
| 复特征值与周期解 | F[116]–F[135]、F[464]–F[521] | U5 | Q6、Q7、Q8 | 部分：AMET p.98、p.106 只有几句；**F[117]：反对称那一节不考 January exam** |
| gradient learning（意见学习） | F[242]–F[253] | U2、U3 情景 | — | 两份都确认（AMET §4.5 p.107–108） |
| Katz centrality、大网络特征值 | F[198]–F[241] | — | — | 课外：Mathematica 探索，复习上次 practical；本包不单独讲 |

## 原件里的错误

| 位置 | 原文 | 应为 | 影响 |
| --- | --- | --- | --- |
| F[154] | `xs = Inverse[A].bv` | `xs = -Inverse[A].bv`（和 F[144] 一致） | 稳态算成 $(1.2,0.4)$，正确是 $(-1.2,-0.4)$；F[165]、F[167] 的图跟着错。U2 例题 |
| F[179] | Meta-Stable：「negative real-parts … stable」（照抄了 stable 那一条） | 应是实部为 0 的情形（对照 F[448]、F[461]） | U2 主线第 8 步 |
| F[250] | $\vec\sigma_s=(R-\zeta A)\cdot\vec\eta$ | $(R-\zeta A)^{-1}\cdot\vec\eta$（F[206]） | U2 主线第 2 步 |
| F[267] | 「Consider a differential equation」 | difference equation | 只是用词 |
| F[299] | $\hat r_1=\tfrac1{\sqrt2}\{1,1\}$ 写了两次 | 第二个是 $\hat r_2=\tfrac1{\sqrt2}\{1,-1\}$ | — |
| F[376] | 两个都叫 $\hat r_1$ | $\hat r_1=\tfrac1{\sqrt2}\{1,-1\}$（$\alpha=-3/2$），$\hat r_2=\tfrac1{\sqrt2}\{1,1\}$（$\alpha=1/2$） | U3 |
| F[378]、F[380] | $(\mathbb I+A)^t$ 右下角 $(-3)^t-1$ | $(-3)^t+1$（代码核对 $t=0\dots4$） | U3 易错点 3 |
| F[386] | $\lim(1/2)^t\to$（空） | $\to0$ | — |
| F[391] | 「$-1>\alpha>1$」 | $-1<\alpha<1$（后半句 $-2<a<0$ 是对的） | U3 主线第 7 步 |
| F[429] | ODE 解写 $e^J$ | $e^{Jx}$（F[457] 是对的） | U4 主线第 4 步 |
| F[454]、F[463] | 「$\vec f[t+1]=\vec f[t]=\vec K$」；F[463] 在 ODE 一节却写 difference equation | $\vec f[t+1]-\vec f[t]=\vec K$；F[463] 应是 $\frac{d}{dt}\vec f=\vec K$ | Q5 |
| F[461] | Quasi stable：「all others satisfy $\mathrm{Re}[j_k]<1$」 | $<0$ | U4 分类表 |
| F[475] | $m=\sqrt{-\omega^2}=i\omega$ | $m=\pm i\omega$ | U5 |
| F[516] | $\vec z_*=M^{-1}\cdot\vec c\Rightarrow x_*=-c_0/\omega^2$ | $\vec z_*=-M^{-1}\cdot\vec c$，$x_*=c_0/\omega^2$ | U5、Q8 |
| AMET p.107 Example 4.9 | 差分系统 $\begin{pmatrix}1&-8\\2&0\end{pmatrix}$ 称为 saddle；稳态写 $(-1,-\tfrac12)$ | 差分系统看 $1+a=5.53,\ -2.53$，两个方向都发散，不是 saddle；稳态 $-M^{-1}\vec b=(1,\tfrac12)$ | 用 AMET 时提醒 |
| AMET p.105–106 §4.4.1 | 对差分系统按 $A$ 的特征值正负画六种相图 | 那六种是 ODE 的分类；差分系统要看 $|1+a|$ | U3 易错点 1 |
| AMET p.105 | quasi-stable：「at least one eigenvalue satisfies $1+j_k=1$」 | $|1+j_k|=1$ | — |

## 缺口清单

1. **没有 Moodle 第 7 周（和第 6 周）的目标页**：范围按 notebook 自己的 Learning aims 定，复习程度按 F[092] 推断。下次可以把 Moodle 课程页存成 PDF 放进 Project。
2. **没有 Tutorial Sheet、本周 practice problems 的答案、往年 Jan exam**：各单元「考试怎么问」只能对照 PS1 的格式，具体题型待补。
3. **notebook 的 Mathematica 输出大多没保存**（F[048]–F[051]、F[065]–F[068]、F[113]–F[115]、F[150]–F[167] 等只有输入）：本包的数都用 Python 重算。如果你有带输出的版本或课上的 Slido 答案，可以补进来。
4. **F[195]–F[196]、F[227]–F[228]、F[254]–F[255] 原件留空或只有「...」**：前两处在 U2 补了一种答案（不是原件给的），后两处（Katz-out 分布、逐步解学习方程）没有正文，本包没讲。
5. **U5 的考试范围不确定**：F[117] 说反对称那一节不考 January exam，Cyclical processes 一节没有说明。
