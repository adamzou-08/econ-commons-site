# ECON0005 Week 6 · Chat 授课指令

## 这份文件怎样使用

这是给 GPT 的自包含授课材料。学生使用中文讲解、English 专业术语；只看过 sample mean、variance 和 Normal 的基础，不能假设已经理解 sampling distribution。把它与 《Week 6 导学单.pdf》 一起上传，从 U1 开始，也可按学生指定的 B 编号继续。每次围绕一个小问题，先用完整自然语言说明，再让学生预测或填写相应 B；等待回答，根据回答决定下一步。学生要求直接答案或更细推导时直接响应。

对这个学生特别重要：之前他问过“\(X_i\) 不就是一次 observation 吗”“\(\bar X\) 不就是 \(\mu\) 吗”“取 n 个然后除以 n，为什么 expectation 仍是 \(\mu\)”和“n 是不是 sample space 的大小”。不要用“显然”跨过这些问题，也不要只说符号不同；给一个小样本空间，把抽样前的 random variable、抽样后的值、对所有可能样本取 expectation 三层分开。

学习节奏约 100–140 分钟，可分 2–3 次。课堂先解释必要的概念与算例，再让学生补 B01–B27；家庭作业 Q1–Q13 在单独 PDF，提示与完整解答后置。学生看过答案与独立完成要分开记录。学生上传这一文件不意味着 GPT 能自动播放本机视频；由学生打开视频、暂停并告诉你看到的内容。无法播放时用下方数字、文字和导学单关键帧。

## 「看见」与「做题」（2026-11-23 加入）

每个 U 单元末尾加了两块，放在 B 空之后使用。

**「看见」：这一单元值得画的一张图。** 它写明：
- 要回答的问题；
- 画什么、怎么动；
- 颜色含义；
- 每个数来自哪条公式；
- 停在哪一帧提问；
- 用什么载体。

用法：先提问，学生回答后再显示或描述图。不能作图时，按其中的数值用文字讲。

**「做题」：一张做题卡。** 它写明识别信号、设未知量、步骤、核心原则、易错点和快速检查。学生完成对应 B 空后，用它把做法收束成步骤；学生问“这类题怎么做”时也可以用。不要在学生作答前用它揭示 B 空答案。

**参考片段。** 两块里的“参考片段”是可选的外部视频时间段，学生想看再给链接，不替代讲解。随包的三段本地视频照旧按上文使用。

**颜色约定。** 自己作图时按下表上色。随包视频和关键帧生成较早，颜色不同，以各单元写明的为准。

| 颜色 | 含义 |
| --- | --- |
| accent（蓝） | 正在变化或被跟踪的对象 |
| violet（紫） | 不变的结构或参考曲线 |
| peach（橙） | 变化量、尾部、误差或提醒 |
| 灰虚线 | 固定参照，如 \(\mu\)、阈值 |
| mint（绿） | 条件满足 |

## 依据 syllabus 与本周范围

课程 syllabus（提供的 Econ 0005 syllabus.docx）介绍从 probability 和 distributions 走向 sampling distributions、estimation、hypothesis testing；明确教学材料包括 lectures、tutorials、assignments，不能只靠额外拓展推断考试范围。第 8 版教材 Newbold、Carlson & Thorne 的章节对应由 slides Part 3 p.13 指明为 NCT8 6.1–6.4；Pearson 目录确认第 6 章标题为 Sampling and Sampling Distributions。当前没有取得可确认授权的完整教材正文，因此详细讲法以 35 页 Week 6 slides、已保存的本地课程笔记和独立自写例子为基础，不声称逐页读过该教材。

来源定位：Part 1 pp.3–15 抽样、sampling distribution、sample mean、Normal；Part 2 pp.2–7 CLT 与 coffee income 例子；Part 3 pp.2–5 proportion，pp.6–12 sample variance 与 chi-square，p.13 阅读范围。Slide 图片中的公式符号已核看。特别注意 Part 1 p.6 的“simple random sample guarantees representative”过强：概率抽样可以使设计公平并在合适条件下带来无偏性质，不保证某一次样本足够接近总体；不放回 SRS 每个固定大小的子集等可能，但各次抽取并不独立。Part 2 p.3 的 \(n>30\) 与 Part 3 p.5 的 \(np(1-p)>9\) 是经验判断，不是普适精度保证。

## U1 · Population、sample、random variable、observation：B01–B02

可以这样开口：我们想知道所有学生平均每周花多少交通费，但现实中只能问部分人。我们把所有目标学生构成的整体叫 population，把实际选中的人叫 sample。总体平均数 \(\mu\) 在模型中是固定的、通常未知的数；问到的数据会随抽中的人不同而变。

抽样前的 \(X_1\) 是“第一个抽中的人的支出”这一规则；可能是 8、12 或其他值，所以它是 random variable。抽样后 \(x_1=8\) 是这个变量本次实现的值。\(E[X_1]\) 是按随机机制对可能结果做 probability-weighted average；它不是本次的 8。即使问的是“第一个人”，我们仍可以想象重新执行一次抽样，第一位可能变成另一个人。B01 答案：抽样前未知／抽样后已观测；expectation 对所有可能结果加权。

举一次样本 8、12、10，\(\bar x=10\)。若再抽到 5、6、13，\(\bar x=8\)。两个数字都是一次 sample mean，而不是自动等于固定的 \(\mu\)。B02 答案 10、换样本可能改变、二者不同。追问：如果只知道 \(E[\bar X]=\mu\)，是否能断定刚才的样本均值就等于总体均值？不能。允许学生直接说自己的现实抽样情境，再对照它的 selection mechanism。

### Sampling 的补充条件

Slides 用 independent and equally likely draws 作为 random sample 的简化模型；用放回独立抽样与后面的 iid 公式一致。有限 population 的不放回 simple random sampling 指每个大小为 n 的 subset 概率相同，此时个体的 inclusion probability 相同，但抽选之间通常相关。相等 inclusion probability 单独也不足以保证每个 subset 等可能。概率抽样不等于每次样本都典型；coverage、nonresponse 和 sampling variability 仍要分辨。本课主算式先固定为 iid，有兴趣再说无放回修正。

**「看见」**

- 要回答的问题：同一个“第一个抽中的人的支出” \(X_1\)，为什么抽样前有很多可能值，抽样后只有一个 \(x_1\)？
- 画什么：
  - 左边：一排 population 卡片，每张是一位学生和他的交通费；
  - 中间：一个写着“抽取规则 \(X_1,X_2,X_3\)”的框；
  - 右边：两次独立抽样的结果。
- 怎么动：重放两次抽样。每次在 population 中高亮被抽中的卡片，卡片移到右边成为 \(x_1,x_2,x_3\)，再算出 \(\bar x\)。第一次抽到 8、12、10，第二次抽到 5、6、13。\(\bar x\) 从 10 变成 8，population 和 \(\mu\) 不动。
- 颜色：
  - population 与 \(\mu\)：灰色，固定参照；
  - 每次被抽中的卡片、实现值 \(x_i\) 与 \(\bar x\)：accent；
  - “抽取规则”框：violet，表示每次都按同一规则抽，这个结构不变。
- 数从哪来：正文的两份样本，\((8+12+10)/3=10\)，\((5+6+13)/3=8\)。
- 停在哪一帧、问什么：第二次抽样刚开始、卡片还没移出时停，问“这次 \(x_1\) 一定还是 8 吗？”答：不一定。\(X_1\) 是规则，8 只是上一次的实现值。
- 载体：文字，或用 Data Analysis 画两行表即可；本单元不需要动画。
- 参考片段（选看）：3Blue1Brown《But what is the Central Limit Theorem?》[28:15–31:14](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=1695s)：最后逐条揭示 iid 与有限 variance 等前提，并用开头的 Galton 板当反例检查。

**「做题」**

- 识别信号：
  - 题目出现“随机抽取 n 个”“每个个体的某个量” → 先分清 population、sample、parameter、statistic；
  - 题目问“抽样前 / 抽样后” → 区分 \(X_i\) 与 \(x_i\)。
- 设未知量：用固定句式，“设第 \(i\) 个被抽到的个体的（某量）为 \(X_i\)（\(i=1,\dots,n\)）”，再写出 iid 假设，以及 \(E X_i=\mu\)、\(\operatorname{Var}X_i=\sigma^2\)。
- 步骤：
  1. 写出 population，以及要估计的 parameter（\(\mu\)、\(p\)、\(\sigma^2\)）。
  2. 用固定句式设 \(X_i\)。
  3. 写出抽样方式：iid（放回或近似放回），还是不放回 SRS。
  4. 写出要用的 statistic（\(\bar X\)、\(\hat p\)、\(S^2\)）。
  5. 写结论句，注明哪些是固定的 parameter，哪些是随机的 statistic。
- 核心原则：大写是抽样前的 random variable，小写是本次观测值；parameter 固定，statistic 随样本变。
- 易错点：
  - 写“\(\bar X=\mu\)” → 把 statistic 和 parameter 混为一谈 → 应写 \(E[\bar X]=\mu\)。
  - 把 \(n\) 当成 sample space 的大小 → \(n\) 是一份样本里的观测数。
  - 认为 simple random sample 保证样本有代表性 → 概率抽样只让设计公平，不保证这一次样本接近总体。
  - 把不放回 SRS 直接当 iid → 各次抽取通常相关 → 本课主算式按 iid 处理，有限总体修正见 U4。
- 快速检查：对每个符号问一句“抽样前它是随机的吗？”\(\mu\)、\(\sigma\)、\(p\) 不是；\(X_i\)、\(\bar X\)、\(\hat p\)、\(S^2\) 是。
- 参考片段（选看）：一高数《条件概率》[17:30–21:44](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=8&t=1050)：示范“设 \(A_i\) 为第 \(i\) 次……”的书写规范。

## U2 · 一个 sample mean 与它的 sampling distribution：B03–B05

先固定一张小总体卡片 \(\{1,3,5,7\}\)：每次等概率抽一个数、放回，再独立抽一个数。样本大小是 \(n=2\)，但每次有 4 种可能，所以有序样本空间有 \(4\times4=16\) 个等可能 pairs。这里 n 数的是“一个样本里有几个 observations”，16 数的是“抽样前可能出现多少种有序样本”。B03 为 2、16。

一份样本 \((1,7)\) 给出一次均值 4；\((1,1)\) 给 1；\((3,5)\) 又给 4。把 16 对分别求平均并统计每个平均值出现的次数，就得到 sample mean 的 sampling distribution；这是“一样本一个 mean”的分布。与它相比，原始 population distribution 只有 1、3、5、7 四个等概率值。B04：每个可能样本的 mean；前者是 statistic 的分布，后者是 observation 的分布。

值 \(1,2,3,4,5,6,7\) 的次数分别为 \(1,2,3,4,3,2,1\)，各次序概率 1/16。B05：\(P(\bar X=4)=4/16=1/4\)，并非每次都是 4。总体均值 4、以分母 4 定义的总体 variance 为 5；平均值的 exact distribution 也以 4 为中心，但 variance 为 5/2。

### 视频 01：先预测再逐步数

`videos/01-sampling-distribution.mp4`，42 秒，中文字幕、无配音。0–7 秒先问“sample mean 一定是 4 吗”；7–23 秒每秒列一个等概率的有序样本，把相同 mean 合并；24 秒后显示均值的 expectation 与 variance。柱高是“多少个有序样本”，不是原始 observation 的频率；本例每个样本等概率，因此除以 16 得 probability。用导学单的关键帧和上面枚举作为不能播放时的替代。

**「看见」**

- 要回答的问题：从 \(\{1,3,5,7\}\) 放回抽两次，sample mean 一定是 4 吗？它的 distribution 长什么样？
- 画什么：
  - 左边：4×4 网格，行是第一次抽到的数，列是第二次，每格写这一对的均值；
  - 右边：横轴 1–7 的柱状图，柱高为有序样本个数。
- 怎么动：一格一格点亮网格，每点亮一格，就把它的均值放进右边对应的柱子。最后把均值相同的格子连起来，它们落在同一条反对角线上。
- 颜色：
  - 自己作图时：population 卡片与 \(\mu=4\) 参考线用灰色；当前点亮的格子和它落入的柱子用 accent；同一条对角线（同一个均值）用 violet 虚线描边。
  - 随包视频 01 与 **assets/sampling-still.png**：深色底、青绿色柱，均值 4 的柱高亮。
- 数从哪来：
  - 16 个等可能的有序样本。
  - 均值 1–7 的个数分别为 1, 2, 3, 4, 3, 2, 1，所以 \(P(\bar X=4)=4/16\)。
  - \(\mu=4,\ \sigma^2=5,\ \operatorname{Var}(\bar X)=5/2\)。
- 停在哪一帧、问什么：点亮约 6 格时停，问“哪一根柱子会最高？为什么？”答：均值 4 那根，因为反对角线 \(a+b=8\) 上的格子最多，有 4 格。
- 载体：随包视频 `videos/01-sampling-distribution.mp4` 和 **assets/sampling-still.png**；Data Analysis 画网格与柱图；无工具时直接列出 4×4 表。
- 参考片段（选看）：3Blue1Brown《Convolutions | Why X+Y in probability is a beautiful mess》[4:07–6:06](https://www.youtube.com/watch?v=IaSGqQa5O-M&t=247s)：把所有结果摆成 6×6 表，同一个和落在一条对角线上，并点名独立性假设。

**「做题」**

- 识别信号：“population 只有几个值、放回抽 n 次”“写出 \(\bar X\) 的所有可能值及概率” → 枚举有序样本。
- 设未知量：有序样本 \((X_1,X_2)\)；样本空间大小 =（population 值的个数）\(^n\)。
- 步骤：
  1. 确认 population 的值与各自概率、sample size \(n\)、是否放回。
  2. 列出全部有序样本，本例 \(4\times4=16\) 个。
  3. 每个样本算一次 \(\bar x\)。
  4. 合并相同的 \(\bar x\)，次数除以总数得概率。
  5. 写结论：写出 \(\bar X\) 的分布表，核对概率和为 1。
- 核心原则：有序样本个个等可能，所以“全部看成不同”再数，\((1,3)\) 与 \((3,1)\) 算两个。这样分子分母就在同一个样本空间里。
- 易错点：
  - 把 \((1,3)\) 和 \((3,1)\) 只算一次 → 无序样本不等可能 → 按有序计数。
  - 把 \(n=2\) 当成样本空间大小 → 16 才是有序样本数。
  - 把 population distribution 和 sampling distribution 画成同一张图 → 前者是单个 observation 的分布，后者是“每个样本一个 mean”的分布。
- 快速检查：次数加起来等于 16；分布关于 \(\mu\) 对称时，均值应等于 \(\mu\)。
- 参考片段（选看）：一高数《古典概型》[29:00–32:51](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=5&t=1740)：“全部看成不同”的窍门，以及它为什么保证分子分母在同一个样本空间。

## U3 · \(E[\bar X]=\mu\) 不等于 \(\bar X=\mu\)：B06–B07

先不要马上写恒等式。问学生：\((1,1)\) 会给 sample mean 几？\((7,7)\) 会给几？这些可能输出不一样，所以 \(\bar X\) 是 random variable。再把每个输出按该样本的 probability 加权：

\[
E[\bar X]=\frac{1(1)+2(2)+3(3)+4(4)+5(3)+6(2)+7(1)}{16}=4=\mu.
\]

这不是每次都为 4；例如前两个例子分别为 1 和 7。另一个算式通过 linearity 给同一结论：\(E[(X_1+\cdots+X_n)/n]=(E X_1+\cdots+E X_n)/n=(n\mu)/n=\mu\)。这里的“n 项”是**一份样本中的 n 个 random variables**，不是 sample space 一共 n 个结果。Linearity 不要求它们独立，但每项 expectation 存在并相同。B06：n 个、sample size；B07：\(\mu\)、不代表每次等于 \(\mu\)。

如果学生仍说“一个 \(X_1\) 只有一个值”，回到每次重新抽第一人：具体实现值每次一个，抽样前的随机规则有多个可能值。再让学生用自己的话解释 \(x_1\)、\(X_1\)、\(E[X_1]\)。

**「看见」**

- 要回答的问题：\(\bar X\) 的可能值从 1 到 7 都有，为什么它的 expectation 恰好是 4？
- 画什么：沿用 U2 的柱状图，在横轴下方放一个三角形支点。
- 怎么动：
  - 支点从 1 滑到 7，旁边实时显示左右两侧的“力矩” \(\sum(\bar x-c)\times\)次数。
  - 支点停在 4 时两侧平衡。
  - 再单独高亮 \((1,1)\)、\((7,7)\) 两格，说明个别样本可以远离 4。
- 颜色：
  - 柱子：accent；
  - 支点和平衡位置：mint；
  - \(\mu=4\) 参考线：灰虚线；
  - 单独高亮的 \((1,1)\)、\((7,7)\)：peach。
- 数从哪来：\(E[\bar X]=[1(1)+2(2)+3(3)+4(4)+5(3)+6(2)+7(1)]/16=64/16=4\)。
- 停在哪一帧、问什么：支点在 3 时停，问“往哪边移才能平衡？”答：往右，4 右边的柱子更重。
- 载体：Data Analysis 或手画；无工具时用上面的加权和。
- 参考片段（选看）：暂无合适的视频片段。

**「做题」**

- 识别信号：
  - “求 \(E[\bar X]\)”或求一个 linear combination 的 expectation → 用 linearity；
  - 问“\(\bar X\) 是否等于 \(\mu\)” → 区分 expectation 与实现值。
- 设未知量：\(X_1,\dots,X_n\) 是一份样本中的 n 个 random variables，\(E X_i=\mu\)。
- 步骤：
  1. 写 \(\bar X=\tfrac1n\sum X_i\)。
  2. 用 linearity：\(E[\bar X]=\tfrac1n\sum E X_i\)。
  3. 代入 \(E X_i=\mu\)，得 \(\tfrac1n\cdot n\mu=\mu\)。
  4. 若要核对，用 U2 的分布表算加权平均。
  5. 写结论句：“平均意义上等于 \(\mu\)，单次样本不一定等于。”
- 核心原则：linearity 不需要独立，只需要每项的 expectation 存在且相同。
- 易错点：
  - 把“\(n\) 项”理解成 sample space 有 \(n\) 个结果 → 它是一份样本中的 n 个 random variables。
  - 由 \(E[\bar X]=\mu\) 推出“这次 \(\bar x=\mu\)” → expectation 是跨样本的加权平均。
  - 以为求 expectation 必须独立 → 要到 U4 求 variance 时才用到独立。
- 快速检查：用 U2 的表计算，64/16=4。
- 参考片段（选看）：一高数《正态总体抽样分布》[16:00–17:40](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=960)：用背下的结论 \(E\bar X=\mu\)、\(D\bar X=\sigma^2/n\) 转求别的 expectation（进阶）。

## U4 · Mean 的 variance、SE 与 independence：B08–B09

iid、有限 variance \(\sigma^2\) 时，

\[
\operatorname{Var}(\bar X)=\operatorname{Var}\left(\frac1n\sum_i X_i\right)
=\frac1{n^2}\sum_i\operatorname{Var}(X_i)=\frac{\sigma^2}{n}.
\]

除以 \(n\) 后再求 variance 要平方变成 \(1/n^2\)；independence 使 cross-covariances 为零。Standard deviation 才是开平方后的 \(\sigma/\sqrt n\)，也叫 sample mean 的 standard error。B08：12、2、1/2。B09：如果 \(X_1=X_2=X_3=X_4=Z\)，平均仍是 \(Z\)，variance 还是 \(\operatorname{Var}(Z)\)，没有独立信息带来的抵消。

更一般：\(\operatorname{Var}(\bar X)=n^{-2}[\sum_i\operatorname{Var}(X_i)+2\sum_{i<j}\operatorname{Cov}(X_i,X_j)]\)。这是为什么实际独立性值得核对。有限 population 大小 N、简单随机不放回抽样时，若 \(\sigma_N^2=N^{-1}\sum_j(y_j-\mu)^2\)，则 \(\operatorname{Var}(\bar X)=\sigma_N^2(n^{-1})(N-n)/(N-1)\)，N>1、n≤N。它作为选做边界说明，不替代 slides 的 iid 算法。样本 variance 在有限总体抽样中的无偏对象通常是以 N−1 为分母的有限总体 variance；不要与上述分母 N 定义混同。

**「看见」**

- 要回答的问题：样本量从 36 变成 144，sample mean 的波动缩小一半，还是缩小到四分之一？
- 画什么：
  - 一列 \(\bar X\) 的分布曲线，\(n=1,4,36,144\)，中心都是 \(\mu\)；
  - 另一侧并排两种情形：4 个独立 draws 的平均，以及“4 条记录都是同一个 \(Z\)”的平均。
- 怎么动：\(n\) 从 1 增大到 144，曲线变窄。旁边的读数同时显示 variance \(\sigma^2/n\) 与 SE \(\sigma/\sqrt n\)，让学生看到前者按 \(1/n\) 缩小，后者按 \(1/\sqrt n\) 缩小。
- 颜色：
  - \(\mu\) 参考线：灰虚线；
  - 当前 \(n\) 的曲线：accent；
  - variance 与 SE 的读数：peach；
  - “同一个 \(Z\)”的情形：violet，表示它不随 n 变。
- 数从哪来：
  - \(\sigma=12\) 时，\(n=36\) 的 SE 为 2，\(n=144\) 的 SE 为 1：样本变成 4 倍，SE 减半。
  - 若 \(\operatorname{Var}(Z)=9\)：4 个独立 draws 的平均，variance 为 \(9/4\)；4 条记录都是同一个 \(Z\) 时，variance 仍是 9。
- 停在哪一帧、问什么：\(n=36\) 时停，问“变成 144 后 SE 是多少？”答：1，不是 0.5。
- 载体：网站 `widget:clt-sampler`（改 n，看 “Sample SD of means” 与 “Theoretical SE” 两个读数）；Data Analysis；无工具时用上面的数。
- 参考片段（选看）：
  - 3Blue1Brown《But what is the Central Limit Theorem?》[13:30–15:08](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=810s)：相加的是方差，不是标准差，所以标准差只按 \(\sqrt n\) 增长；
  - 同一视频 [27:07–28:15](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=1627s)：除以 n 得到平均，SE 变成 \(\sigma/\sqrt n\)。

**「做题」**

- 识别信号：
  - “求 \(\operatorname{Var}(\bar X)\)、SE”或“sample size 变成 k 倍” → \(\sigma^2/n\)、\(\sigma/\sqrt n\)；
  - “记录重复 / 相关” → 写出 covariance 项。
- 设未知量：iid，\(\operatorname{Var}X_i=\sigma^2\)。
- 步骤：
  1. 常数平方提出：\(\operatorname{Var}(\tfrac1n\sum X_i)=\tfrac1{n^2}\operatorname{Var}(\sum X_i)\)。
  2. 用独立去掉 covariance：\(\operatorname{Var}(\sum X_i)=\sum\operatorname{Var}X_i=n\sigma^2\)。
  3. 得到 \(\sigma^2/n\)。
  4. 开方得 SE \(=\sigma/\sqrt n\)。
  5. 写结论：说清是 variance 还是 SD，以及用到了独立性。
- 核心原则：
  - 常数提出要平方；独立才能删 covariance。
  - Covariance 化简按顺序：先删常数，再删独立项，只留同名项。
  - 备选：不独立时，用 \(n^{-2}[\sum\operatorname{Var}X_i+2\sum_{i<j}\operatorname{Cov}(X_i,X_j)]\)。
- 易错点：
  - 写成 \(\sigma^2/n^2\) 或 \(\sigma/n\) → 系数平方后，与 n 项相加抵消一个 n → 应为 \(\sigma^2/n\)。
  - 把 variance 和 SD 混写 → 4 倍样本让 variance 变成 1/4、SE 变成 1/2。
  - 默认 \(X_1\) 与 \(\bar X\) 独立 → 其实 \(\operatorname{Cov}(X_1,\bar X)=\sigma^2/n\)，\(\operatorname{Var}(X_1-\bar X)=(n-1)\sigma^2/n\)。
  - 记录重复也除以 n → 同一个 \(Z\) 时没有抵消，variance 不变。
- 快速检查：\(n=1\) 时公式应退回 \(\sigma^2\)；SE 与 \(X\) 同单位。
- 参考片段（选看）：
  - 一高数《协方差》[7:22–13:30](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=47&t=442)：化简顺序“删常数 → 独立删 → 留同名”；
  - 同一视频 [22:59–29:00](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=47&t=1379)：\(\operatorname{Cov}(X_i,\bar X)=\sigma^2/n\)。

## U5 · Exact Normal 与 SE：B10–B11

在 iid Normal population 下，每一个 X 的 distribution 是 \(N(\mu,\sigma^2)\)，任意 n 的 \(\bar X\) exact 是 \(N(\mu,\sigma^2/n)\)。Normal notation 的第二个参数是 variance，不是 SD。B10：variance；\(N(100,4)\) 或 \(N(100,2^2)\)。

B11：对 \(\bar X\)，分母是 \(12/\sqrt{36}=2\)，z=1.5，右尾 \(1-\Phi(1.5)\approx0.0668\)。同样的阈值对单个 X 要除以 12，z=0.25，右尾约 0.4013。画两条同中心不同宽度的 Normal curves：population 是 X 的分布，窄曲线是 n=36 的 sample mean distribution。真实曲线的 exact 形状建立在 iid Normal 假设上，不可据图倒推出总体一定 Normal。

**「看见」**

- 要回答的问题：同一个阈值 103，单个 \(X\) 超过它和 \(\bar X\) 超过它，哪个更常见？差多少？
- 画什么：横轴 \(64\le x\le136\)。画出：
  - 两条中心都是 100 的 Normal 曲线：宽的是 population \(N(100,12^2)\)，窄的是 \(n=36\) 时的 \(\bar X\sim N(100,2^2)\)；
  - 竖线 \(x=103\)，以及两条曲线在它右侧的阴影。
- 怎么动：让 \(n\) 从 1 到 36，宽曲线连续收窄成窄曲线（SD 为 \(12/\sqrt n\)），阴影面积的读数同步变化。
- 颜色：
  - population 曲线：灰色，固定参照；
  - \(\bar X\) 的曲线：accent；
  - 阈值 103 和右尾阴影：peach。
- 数从哪来：
  - \(\bar X\)：\(z=(103-100)/2=1.5\)，右尾 \(1-\Phi(1.5)\approx0.0668\)。
  - 单个 \(X\)：\(z=3/12=0.25\)，右尾约 0.4013。
- 停在哪一帧、问什么：收窄开始前停，问“曲线变窄后，103 右边的面积变大还是变小？”答：变小，从约 0.40 降到约 0.067。
- 载体：Data Analysis 画两条曲线；无工具时比较两个 z 值和两个面积。
- 参考片段（选看，超出本课要求）：3Blue1Brown《Convolutions》[0:00–2:04](https://www.youtube.com/watch?v=IaSGqQa5O-M&t=0s)：两个 Normal 变量相加为什么仍是 Normal。

**「做题」**

- 识别信号：
  - “population 是 Normal”“求 \(\bar X\) 落在某区间的概率” → exact \(N(\mu,\sigma^2/n)\)，任意 n 都成立；
  - “问单个 observation” → 分母用 \(\sigma\)。
- 设未知量：\(X_i\sim N(\mu,\sigma^2)\) iid，\(\bar X\sim N(\mu,\sigma^2/n)\)。
- 步骤：
  1. 判断问的是单个 \(X\) 还是 \(\bar X\)。
  2. 写出对应分布，第二个参数写 variance。
  3. 标准化：\(z=(\text{阈值}-\mu)/(\sigma/\sqrt n)\)。
  4. 查 \(\Phi\)，“大于”取右尾 \(1-\Phi(z)\)。
  5. 写结论句，注明 exact 结果依赖 Normal population。
- 核心原则：
  - 分母跟着对象走：问 \(\bar X\) 用 \(\sigma/\sqrt n\)，问 \(X\) 用 \(\sigma\)。
  - 备选：对称区间可用 \(P(|\bar X-\mu|\le a)=2\Phi(a\sqrt n/\sigma)-1\)。
- 易错点：
  - 把 \(N(100,4)\) 读成 SD=4 → 第二个参数是 variance → SD=2。
  - 标准化系数写成 n → 应为 \(\sqrt n\)。
  - 右尾写成 \(\Phi(z)\) → “大于”要用 \(1-\Phi(z)\)。
- 快速检查：\(\bar X\) 的尾部概率应小于单个 \(X\) 的（0.0668 < 0.4013）。
- 参考片段（选看）：一高数《正态总体抽样分布》[2:40–4:00](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=160)：\(n=36\) 的直接应用题，以及对称区间公式。

## U6 · CLT 与“n>30”：B12–B13

让学生预测：一次投票仍是 0 或 1，如果每次调查更多人，它会不会慢慢变成小数？不会；变化的是每次调查计算得到的 \(\hat p\) 或 \(\bar X\) 的 distribution。iid、均值有限、\(0<\sigma^2<\infty\) 时，

\[
Z_n=\frac{\bar X-\mu}{\sigma/\sqrt n}\xrightarrow{d}N(0,1).
\]

通常把大 n 时的 \(\bar X\) 近似成 \(N(\mu,\sigma^2/n)\)。B12：标准化 sample mean（或等价标准化 sum），不是原始 individual X。B13：n>30 是实用的经验规则，近似好坏与偏态、离群、目标尾部有关；强相关或无限 variance 会违反本版 iid finite-variance 条件。不能说原始 observations 随 n 变 Normal。

### 视频 03：同一个 Bernoulli population

`videos/03-clt.mp4`，42 秒。Population 一直是 Bernoulli(0.2)，视频依次展示 n=1、5、20、100 时 standardized sample mean 的 exact binomial probabilities；金色曲线是 standard Normal。柱高为 probability 除以相邻标准化取值的间距，所以与连续 density 的面积可比较；看作近似的视觉参照，不是说离散变量变成连续变量。播放前问“哪一个 distribution 会变”，到 n=20 暂停；结束让学生解释 n=100 仍有离散格点。视频仅演示一个具体 iid 例子，并不证明一般 CLT。也可选看 [3Blue1Brown CLT](https://www.3blue1brown.com/lessons/clt/) 或 [MIT OCW Lecture 20](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-20-video-1/)。

**「看见」**

- 要回答的问题：population 是 0/1 的 Bernoulli，每份样本取更多人时，什么在变？是每个 observation 变成小数，还是 \(\bar X\) 的 distribution 变了？
- 画什么：
  - 上方：population 分布，Bernoulli(0.3)，0 和 1 两根柱；
  - 下方：\(\bar X\) 的直方图和 \(N(\mu,\sigma^2/n)\) 曲线。
- 怎么动：
  - \(n\) 取 1、5、30、100，每个 \(n\) 抽 1000 份样本，先看下方直方图变窄、变对称。
  - 再把它标准化（平移到 0、缩放到 SD=1），看不同 \(n\) 的形状逐渐重合。
- 颜色：
  - 自己作图时：population 柱用灰色；\(\bar X\) 的直方图用 accent；Normal 曲线用 violet；标准化的“平移 + 缩放”箭头用 peach。
  - 随包视频 03 和 **assets/clt-still.png**：深色底、青绿色柱、金色 standard Normal 曲线，population 为 Bernoulli(0.2)。
- 数从哪来：
  - Bernoulli(0.3)：\(\mu=0.3\)，\(\sigma=\sqrt{0.21}\approx0.458\)。\(n=30\) 时 SE 约 0.084，\(n=100\) 时约 0.046。
  - 视频 03 用 Bernoulli(0.2)，标准化后相邻格点间距为 \(1/\sqrt{0.16n}\)。\(n=100\) 时为 0.25，所以仍是离散格点。
- 停在哪一帧、问什么：
  - \(n=5\) 时停，问“直方图像 Normal 吗？哪里不像？”答：还偏，也还很离散。
  - \(n=100\) 时再停，问“为什么还有格点？”答：\(\bar X\) 只能取 \(k/n\)。
- 载体：
  - 网站 `widget:clt-sampler`：选 Bernoulli(p = 0.3)，调 n，比较直方图与 Normal(μ, σ²/n)；可换成 Exponential 再比较；
  - 随包视频 03；
  - 无工具时，用上面的 SE 和格点间距说明。
- 参考片段（选看）：
  - 3Blue1Brown《But what is the Central Limit Theorem?》[15:08–16:15](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=908s)：均值对齐、SD 缩放到 1，就趋向同一个形状；
  - 同一视频 [19:29–23:51](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=1169s)：换掉起始分布，\(n=3\) 时形状大变，\(n=50\) 时几乎不变。

**「做题」**

- 识别信号：
  - “大量 / 求和 / 求平均”“population 分布未知但 variance 有限”“n 较大” → 用 CLT 近似；
  - “population 是 Normal” → 用 U5 的 exact 结果，不必说 CLT。
- 设未知量：设第 \(i\) 个 observation 为 \(X_i\)，iid，\(E X_i=\mu\)，\(\operatorname{Var}X_i=\sigma^2\)，且 \(0<\sigma^2<\infty\)。
- 步骤：
  1. 检查 iid 与有限 variance。
  2. 写 \(\bar X\overset{\text{approx}}{\sim}N(\mu,\sigma^2/n)\)，或 \(\sum X_i\overset{\text{approx}}{\sim}N(n\mu,n\sigma^2)\)。参数自己算。
  3. 标准化。
  4. 查表。
  5. 写结论句，写明“approximately”，并说明近似依赖的条件。
- 核心原则：“和近似正态，参数自己求”。对象是 \(\bar X\) 或和，不是单个 observation。
- 易错点：
  - 说“原始数据随 n 变成 Normal” → 变化的是 \(\bar X\) 的 distribution。
  - 把 \(n>30\) 当成保证 → 它只是经验规则；偏态、离群值、远尾都会影响精度。
  - 忘写 approximately → CLT 给的是近似，不是 exact。
  - 相关数据或无限 variance 仍套 CLT → 本版 CLT 要求 iid 且 variance 有限。
- 快速检查：z 应等于“离均值几个 SE”；\(n=1\) 时 SE 退回 \(\sigma\)。
- 参考片段（选看）：一高数《中心极限定理》[1:28–4:25](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=51&t=88)：“和近似正态，参数自己求，别瞎猜”。

## U7 · 用参考情境计算 sample mean 右尾：B14–B15

设参考情境为 \(\mu=60,000\)、\(\sigma=5,000\)、\(n=36\)；问在该参考情境下 \(\bar X\ge62,300\) 的 probability。B14：sample mean；SE=5,000/6≈833.33。B15：\(z=2300/833.33=2.76\)，右尾约 0.00289。只要从图看 shade 在 62,300 的右边，即可防止把左尾 0.9971 当答案。

解释对象：这个概率以 \(\mu=60,000\) 为假设条件，描述该假设下可能样本均值的尾部；它不是“假设为真的概率”。如果把它用于正式 hypothesis test，还需说明事先的 null、alternative、significance threshold 与方法；本周先认识 sampling distributions，不将额外过程当作老师已完整讲授。

**「看见」**

- 要回答的问题：在参考情境 \(\mu=60{,}000\) 下，样本均值至少 62,300 有多罕见？答案是左尾还是右尾？
- 画什么：
  - \(\bar X\) 的 Normal 曲线，中心 60,000，SE 约 833；
  - 竖线 62,300 及其右侧阴影；
  - 横轴下方同时标出 z 刻度：0, 1, 2, 2.76。
- 怎么动：竖线从 60,000 推到 62,300，阴影随之缩小；下方 z 读数同步从 0 增到 2.76。
- 颜色：
  - 中心 60,000：灰虚线；
  - 曲线：accent；
  - 竖线和右尾阴影：peach。
- 数从哪来：
  - SE \(=5000/\sqrt{36}\approx833.33\)；
  - \(z=2300/833.33=2.76\)；
  - 右尾 \(1-\Phi(2.76)\approx0.00289\)；左侧面积 0.9971 是常见错答。
- 停在哪一帧、问什么：竖线停在 62,300、阴影还没画时，问“要的是哪一边的面积？大概多大？”答：右边，很小，不到 1%。
- 载体：Data Analysis；无工具时画一条数轴，标出 60,000、62,300 和 z。
- 参考片段（选看）：3Blue1Brown《But what is the Central Limit Theorem?》[24:55–27:07](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=1495s)：回到目标题，先算单个 \(\mu,\sigma\)，再算和的 \(\mu,\sigma\)，最后用经验法则。

**「做题」**

- 识别信号：“在假设 \(\mu=\dots\) 下，求 \(\bar X\ge\dots\) 的概率”“样本平均至少 / 至多” → 求 sample mean 的尾部概率。
- 设未知量：设第 \(i\) 个被抽到的个体的收入为 \(X_i\)（\(i=1,\dots,36\)），iid，\(E X_i=\mu\)，\(\operatorname{Var}X_i=\sigma^2\)。
- 步骤：
  1. 确认问的是 \(\bar X\)，不是单个 \(X_i\)。
  2. 算 SE \(=\sigma/\sqrt n\)。
  3. 算 \(z=(\text{阈值}-\mu)/\text{SE}\)。
  4. “至少”取右尾 \(1-\Phi(z)\)。
  5. 写结论句：“若 \(\mu=60{,}000\)，样本均值至少 62,300 的概率约为……”。不要说成“假设为真的概率”。
- 核心原则：先画图，标出要的那一边，再查表。
- 易错点：
  - 分母用 \(\sigma\) 而不是 SE → 问的是 \(\bar X\)。
  - 把 0.9971 当答案 → 那是左侧面积。
  - 把尾部概率说成“\(\mu=60{,}000\) 为真的概率” → 它是在该假设下的条件概率。
  - 把总体规模当成公式里的数 → SE 只用样本量 n。
- 快速检查：z 约 2.76，右尾应在 0.5% 以下。
- 参考片段（选看）：一高数《中心极限定理》[7:15–13:03](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=51&t=435)：读出“大量求和 / 求平均”的信号，排除干扰数字，并规定“设第 \(i\) 包重量为 \(X_i\)”的写法。

## U8 · Sample proportion 作为 Bernoulli mean：B16–B17

一位被调查者：赞成为 1，不赞成为 0。iid Bernoulli(p) 时 \(E X_i=p\)、\(\operatorname{Var}X_i=p(1-p)\)。对 n 个观测取 average 得 \(\hat p\)，因此 \(E\hat p=p\)、\(\operatorname{Var}\hat p=p(1-p)/n\)。课件使用 \(\pi\)，我们使用 \(p\)。

B16：28/100=0.28；不代表总体 p 必定为 0.28。B17：给定模型 p=0.3、n=100，expectation=0.3，SE=\(\sqrt{0.3(0.7)/100}\approx0.04583\)。p 是固定 population parameter；随机选样本前 \(\hat p\) 是 statistic，观察之后得到具体 \(\hat p=0.28\)。

**「看见」**

- 要回答的问题：sample proportion 也是一个 sample mean 吗？
- 画什么：一排 100 个小方块，赞成为 1（实心），不赞成为 0（空心）；下方显示这排数的平均 \(\hat p\)。
- 怎么动：
  - 换一份样本，方块重新随机填充，\(\hat p\) 读数跟着变。例如第一份是 0.28。
  - 多次重复后，把 \(\hat p\) 堆成一个直方图，中心在 0.3，宽度约 0.046。
- 颜色：
  - 实心方块和 \(\hat p\) 读数：accent；
  - 参数 \(p=0.3\) 的参考线：灰虚线；
  - SE 的宽度标记：peach。
- 数从哪来：\(E\hat p=p=0.3\)；SE \(=\sqrt{0.3(0.7)/100}\approx0.0458\)；一次样本 28/100=0.28。
- 停在哪一帧、问什么：第一份样本给出 0.28 时停，问“这说明 \(p=0.28\) 吗？”答：不能。0.28 只是一次 statistic 的值。
- 载体：网站 `widget:clt-sampler`（选 Bernoulli(p = 0.3)、n = 100）；无工具时用上面的 E 与 SE。
- 参考片段（选看）：3Blue1Brown《Binomial distributions | Probabilities of probabilities, part 1》[0:00–0:58](https://www.youtube.com/watch?v=8idr1WZ1A7Q&t=0s)：10/10、48/50、186/200 三组数据，比例和样本量两条线索互相冲突。

**「做题」**

- 识别信号：“赞成 / 不赞成”“成功 / 失败”“比例” → Bernoulli；\(\hat p\) 就是 0/1 变量的平均。
- 设未知量：设第 \(i\) 个被调查者赞成时 \(X_i=1\)，否则 \(X_i=0\)；\(X_i\) iid Bernoulli(\(p\))。
- 步骤：
  1. 写 \(E X_i=p\)，\(\operatorname{Var}X_i=p(1-p)\)。
  2. 写 \(\hat p=\bar X\)。
  3. 套用 U3、U4：\(E\hat p=p\)，\(\operatorname{Var}\hat p=p(1-p)/n\)。
  4. 算 SE \(=\sqrt{p(1-p)/n}\)。
  5. 写结论句，分清 parameter \(p\) 与 statistic \(\hat p\)。
- 核心原则：0/1 变量的平均就是比例，所以 sample mean 的所有结论都可以直接用。
- 易错点：
  - 课件写 \(\pi\)，本课写 \(p\) → 两者是同一个 parameter，不是圆周率。
  - SE 用 \(\sqrt{np(1-p)}\) → 那是 count 的 SD。
  - 题目给定模型的 \(p\)，却用观测到的 \(\hat p\) 算 SE → 应该用给定的 \(p\)。
- 快速检查：\(p(1-p)\le0.25\)，所以 \(n=100\) 时 SE 不超过 0.05。
- 参考片段（选看）：一高数《离散型随机变量》[1:22–4:08](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=14&t=82)：分布律就是“所有可能取值 + 各自的概率”两要素。

## U9 · Proportion 的 Normal approximation：B18–B19

令 count \(K=\sum_iX_i\sim\operatorname{Bin}(n,p)\)，则 \(\hat p=K/n\)。B18：\(K/100\)、40、0.40。对于 n=100、p=.3，\(K\) 的 mean=30、SD=\(\sqrt{21}\)；因 \(K\) 离散，\(P(K\ge40)\) 用 continuity-corrected \(P(Y>39.5)\) 近似，z≈2.073、右尾≈0.0191；exact binomial≈0.02099。Normal approximation 是近似，不需要假设 \(K\) 本身是 continuous。

B19：\(np(1-p)>9\) 是课件经验条件，不是对任意 p、n 和偏远尾部的误差保证。可解释二项分布强偏态时正态尾部误差明显。对照 \(\hat p\) 标准化时用分母 \(\sqrt{p(1-p)/n}\)，不要把 count 的 SD \(\sqrt{np(1-p)}\) 直接代进 proportion。

**「看见」**

- 要回答的问题：\(K\sim\operatorname{Bin}(100,0.3)\)，用 Normal 曲线近似 \(P(K\ge40)\) 时，面积从 40 开始算，还是从 39.5 开始算？
- 画什么：
  - \(K=20,\dots,45\) 的 binomial 柱，每根宽 1、以整数为中心；
  - 叠加 \(N(30,21)\) 曲线；
  - 竖线 39.5 和 40。
- 怎么动：把视角拉近到 \(K=38\)–42；把竖线从 40 移到 39.5，看 40 这根柱子的左半边被纳入阴影。
- 颜色：
  - binomial 柱：accent；
  - Normal 曲线：violet；
  - 阴影和 39.5 的竖线：peach；
  - 40 的竖线：灰虚线。
- 数从哪来：
  - mean 30，SD \(\sqrt{21}\approx4.583\)。
  - 从 39.5 算：\(z\approx2.073\)，右尾约 0.0191。
  - 从 40 算：\(z\approx2.182\)，右尾约 0.0145。
  - exact binomial 约 0.0210。
- 停在哪一帧、问什么：拉近到 40 那根柱子时停，问“这根柱子从哪里开始？”答：它覆盖 39.5 到 40.5，所以“至少 40”要从 39.5 开始算。
- 载体：Data Analysis 画柱与曲线；无工具时比较上面三个数。
- 参考片段（选看）：3Blue1Brown《But what is the Central Limit Theorem?》[19:29–23:51](https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=1169s)：标准化后，不同起始分布在大 n 时重合。

**「做题」**

- 识别信号：“n 次独立试验、每次成功概率 p，求成功次数至少 / 至多多少” → 先认出 binomial（固定 n、试验独立、p 相同），n 大时用 Normal approximation。
- 设未知量：\(K=\sum X_i\sim\operatorname{Bin}(n,p)\)，\(\hat p=K/n\)。
- 步骤：
  1. 认出 binomial 的三个特征。
  2. 算 \(E K=np\)、\(\operatorname{SD}(K)=\sqrt{np(1-p)}\)，检查课件的经验条件 \(np(1-p)>9\)。
  3. 做 continuity correction：\(P(K\ge40)\approx P(Y>39.5)\)。
  4. 标准化并查表。
  5. 写结论句，写明“approximately”；必要时与 exact 值比较。
- 核心原则：像二项分布题一样建模，只在计算概率那一步换成 Normal。
- 易错点：
  - 忘做 continuity correction → 从 40 算会低估（0.0145，对比 0.0191）。一高数这段示范没有做 continuity correction，本课要做。
  - 混用 count 和 proportion 的 SD → \(K\) 用 \(\sqrt{np(1-p)}\)，\(\hat p\) 用 \(\sqrt{p(1-p)/n}\)。
  - 把经验条件当成误差保证 → 偏态或远尾时，误差仍可能明显。
- 快速检查：用 \(\hat p\) 重算一次。\(P(\hat p\ge0.395)\) 中，SE 约 0.0458，\(z=(0.395-0.3)/0.0458\approx2.07\)，应与 count 版本一致。
- 参考片段（选看）：一高数《中心极限定理》[19:28–23:27](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=51&t=1168)：先用三条特征认出二项分布，再在计算环节换成正态近似。

## U10 · Sample variance：B20–B21

对实际数据 1、4、7，\(\bar x=4\)，偏差 −3、0、3，平方和 18，\(s^2=18/(3-1)=9\)。B20：2、9、会变化。下一份 sample 1、1、1 则 sample variance 为 0；观察这两个 \(s^2\) 不同，就明白抽样前 \(S^2\) 是 random variable。

B21：在抽样前 \(X_i\) 和 \(\bar X=(\sum X_i)/n\) 都随机，因而 \(X_i-\bar X\) 随样本变。\(E\bar X=\mu\) 只讲跨样本概率加权平均，不给出 \(\bar X=\mu\)。这正是先前学生的卡点；如果仍不清楚，返回 U2 的 16 个样本，指出 \((1,1)\) 的 mean 1 和 \((7,7)\) 的 mean 7。

### 视频 02：degrees of freedom 与 unbiasedness 分开

`videos/02-sample-variance.mp4`，45 秒。0–8 秒先用数字 1、4、7 算 mean；8–22 秒画相对 mean 的偏差。固定 sample mean=4 且前两个数为 1、4 时，最后一个数必须为 7；n=3 的三个 deviations 满足和为 0，只有 n−1 个可自由改变。22–35 秒算本次 s²=9；35 秒后解释 \(E[S^2]=\sigma^2\) 是跨样本的性质。固定 sample mean 是用来说明一次给定残差向量的约束，实际重复抽样时 mean 仍可改变。下方 U11 的推导才证明 unbiasedness。

**「看见」**

- 要回答的问题：两份样本 1、4、7 和 1、1、1，各自离自己的均值多远？
- 画什么：三个点 \(x_1,x_2,x_3\) 按竖直方向画出；均值是一条水平线；每个点到均值线画一根竖直的偏差线段。
- 怎么动：
  - 先画样本 1、4、7，偏差分别为 −3、0、3。
  - 再把每根线段“平方”成一个正方形，面积 9、0、9，把面积加起来。
  - 最后换成样本 1、1、1，所有线段缩为 0。
- 颜色：
  - 自己作图时：均值线用 accent（它也随样本变化）；偏差线段与正方形用 peach；“和为 0”的提示用 mint。
  - 随包视频 02 与 **assets/variance-still.png**：深色底、青绿色均值线、橙色偏差箭头。
- 数从哪来：\(\bar x=4\)，偏差 −3、0、3，平方和 18，\(s^2=18/2=9\)；样本 1、1、1 的 \(s^2=0\)。
- 停在哪一帧、问什么：偏差线段画出、正方形还没出现时停，问“三个偏差加起来是多少？”答：0。所以只要知道前两个，第三个就定了。
- 载体：随包视频 `videos/02-sample-variance.mp4` 与 **assets/variance-still.png**；无工具时用一张三列表：\(x_i\)、\(x_i-\bar x\)、\((x_i-\bar x)^2\)。
- 参考片段（选看）：暂无合适的视频片段。

**「做题」**

- 识别信号：“给一组数据，求 sample variance / sample SD” → 先求 \(\bar x\)，再求偏差平方和，除以 \(n-1\)。
- 设未知量：数据 \(x_1,\dots,x_n\)，均值 \(\bar x\)。
- 步骤：
  1. 算 \(\bar x\)。
  2. 列出偏差 \(x_i-\bar x\)，检查和为 0。
  3. 平方并求和。
  4. 除以 \(n-1\) 得 \(s^2\)；问 SD 再开方。
  5. 写结论句，说明这只是本次样本的值；抽样前 \(S^2\) 是 random variable。
- 核心原则：偏差和为 0 是现成的计算检查。
- 易错点：
  - 除以 \(n\) → 得到的是另一个量，期望偏低（见 U11）；sample variance 用 \(n-1\)。
  - 用 \(\mu\) 代替 \(\bar x\) 求偏差 → 题目只给数据时 \(\mu\) 未知。
  - 先求和再平方 → 要先平方再求和。
- 快速检查：偏差和为 0；\(s^2\ge0\)，数据全相同时为 0。
- 参考片段（选看）：暂无合适的视频片段。

## U11 · 为什么分母 n−1：B22–B23

对任意一次样本，\(\sum_i(X_i-\bar X)=0\)。B22：第三个 deviation 为 3。仅仅数自由度给结构直觉；现在用恒等式回答“为什么恰好除 n−1 是 unbiased”。

第一步把每个偏差拆开：\(X_i-\bar X=(X_i-\mu)-(\bar X-\mu)\)。将其平方并对 i 求和。由于 \(\sum_i(X_i-\mu)=n(\bar X-\mu)\)，合并交叉项可得：

\[
\sum_i(X_i-\bar X)^2
=\sum_i(X_i-\mu)^2-n(\bar X-\mu)^2.
\]

第二步取 expectation。iid、有限 variance 时，左边是想研究的残差平方和；右边第一项的 expectation 为 \(n\sigma^2\)，第二项的 expectation 是 \(nE[(\bar X-\mu)^2]=n(\sigma^2/n)=\sigma^2\)。因此残差平方和的 expectation 是 \((n-1)\sigma^2\)。

第三步：\(S^2=\sum_i(X_i-\bar X)^2/(n-1)\) 得 \(E[S^2]=\sigma^2\)。如果除以 n，其 expectation 为 \((n-1)\sigma^2/n\)，系统性偏低；这说的是**平均**而非每一次。B23：\(n-1\)、\(\sigma^2\)、\((n-1)\sigma^2/n\)。不要因为 \(S^2\) 无偏就声称 \(S\) 也是 \(\sigma\) 的无偏估计。

可选连接 ECON0010：把一组 observations 看成 \(\mathbb R^n\) 的向量；sample mean 对应沿全 1 vector 的分量，residual vector 位于它的正交补，维数 n−1。这个 geometry 解释约束的形状；它是理解扩展，不额外假设每个残差彼此独立，也不代替以上 expectation 推导。

**「看见」**

- 要回答的问题：除以 \(n\) 为什么平均来说偏低？低多少？
- 画什么：沿用 U2 的 16 个有序样本（population \(\{1,3,5,7\}\)，\(\sigma^2=5\)，\(n=2\)）。把每个样本的 \(S^2=(a-b)^2/2\) 画成柱状图，取值为 0、2、8、18。
- 怎么动：
  - 先画分母为 \(n-1\) 的 \(S^2\) 直方图，支点（期望）停在 5。
  - 再把每个值除以 2，即改用分母 \(n\)。整张图向左压缩，支点移到 2.5。
- 颜色：
  - \(\sigma^2=5\) 参考线：灰虚线；
  - 分母 \(n-1\) 的柱和期望：accent；
  - 改用 \(n\) 后的柱和期望：peach；
  - 期望落在 5 上时，用 mint 标出“unbiased”。
- 数从哪来：
  - \(S^2\) 取 0、2、8、18 的样本数分别为 4、6、4、2。
  - \(E[S^2]=(0+12+32+36)/16=5=\sigma^2\)。
  - 改用分母 \(n\) 后，期望为 \(2.5=(n-1)\sigma^2/n\)。
- 停在哪一帧、问什么：看到期望 5 后、压缩开始前停，问“除以 \(n=2\) 后，期望会变成多少？”答：2.5，正好差一个因子 \((n-1)/n\)。
- 载体：Data Analysis 枚举 16 个样本；无工具时用上面的 4 行表。
- 参考片段（选看）：一高数《正态总体抽样分布》[6:25–8:44](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=385)：用 \(\sum(X_i-\bar X)=0\) 这一约束解释为什么是 \(n-1\)。

**「做题」**

- 识别信号：“证明 \(S^2\) unbiased”“为什么除以 \(n-1\)”“求 \(E[\sum(X_i-\bar X)^2]\)” → 用分解恒等式。
- 设未知量：iid，\(E X_i=\mu\)，\(\operatorname{Var}X_i=\sigma^2\)。
- 步骤：
  1. 拆偏差：\(X_i-\bar X=(X_i-\mu)-(\bar X-\mu)\)。
  2. 平方求和，用 \(\sum(X_i-\mu)=n(\bar X-\mu)\) 合并交叉项，得 \(\sum(X_i-\mu)^2-n(\bar X-\mu)^2\)。
  3. 取 expectation：\(n\sigma^2-n\cdot\sigma^2/n=(n-1)\sigma^2\)。
  4. 除以 \(n-1\)，得 \(E[S^2]=\sigma^2\)。
  5. 写结论：“平均意义上无偏”。不说每次都等于 \(\sigma^2\)，也不说 \(S\) 无偏。
- 核心原则：自由度是直觉，expectation 等式才是证明。
- 易错点：
  - 只写“少了一个自由度”就当作证明 → 要写出 expectation 等式。
  - 由 \(E[S^2]=\sigma^2\) 推出 \(E[S]=\sigma\) → 开方不保持 expectation。
  - 第二项的 expectation 写成 \(n\sigma^2\) → \(E[(\bar X-\mu)^2]=\operatorname{Var}\bar X=\sigma^2/n\)，乘 n 得 \(\sigma^2\)。
- 快速检查：\(n=1\) 时左边恒为 0，右边 \((1-1)\sigma^2=0\)，一致；U2 的 16 个样本给出 \(E[S^2]=5\)。
- 参考片段（选看）：一高数《协方差》[22:59–29:00](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=47&t=1379)：\(D(X_1-\bar X)=(n-1)\sigma^2/n\)，是通向同一结论的另一条计算路线。

## U12 · Chi-square：B24–B25

若 \(Z_j\) 是 \(\nu\) 个 independent standard Normal variables，\(\sum_{j=1}^{\nu} Z_j^2\sim\chi^2_\nu\)。课件的 exact result 是 iid Normal、n≥2、\(\sigma^2>0\) 时：

\[
Q=\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},\quad
E(Q)=n-1,\quad\operatorname{Var}(Q)=2(n-1).
\]

从缩放得 \(\operatorname{Var}(S^2)=2\sigma^4/(n-1)\)。B24：9、\(9(6)/4=13.5\)。B25：总体 Normal；对于非 Normal population，\(S^2\) 可以仍无偏，但此 exact chi-square 结论不自动成立。举 Q11 的 iid ±1 反例：n=2 时 S² 只有 0 和 2，各概率 1/2，期望 1，但不可能有 continuous chi-square distribution。CLT 对 sample mean 的近似不意味着此 chi-square 关系对任意分布精确成立。

如学生问“残差为何能变成 n−1 个独立 Normal 的平方？”可用 U11 的正交投影作直觉：normal vector 在 orthonormal coordinate change 后的方向坐标仍有相应独立性，均值方向被移除，剩余 n−1 个 standard Normal components。此为需要 Normal 的补充解释，课件给结果，不把它当没有条件的普遍事实。

**「看见」**

- 要回答的问题：\(\chi^2\) 是从哪里来的？为什么 \((n-1)S^2/\sigma^2\) 的自由度是 \(n-1\) 而不是 \(n\)？
- 画什么：
  - 一条推导链：\(Z\sim N(0,1)\) → \(Z^2\sim\chi^2_1\) → \(\sum_{j=1}^{\nu}Z_j^2\sim\chi^2_\nu\) → \((n-1)S^2/\sigma^2\sim\chi^2_{n-1}\)；
  - 链下方以 \(n=10\) 为例，画 \(\chi^2_{9}\) 的 density。
- 怎么动：从左到右逐个点亮链条上的环节。最后一环出现时，旁边写“减去 \(\bar X\)：少一个自由度”，同时把 \(\chi^2_{10}\)（用 \(\mu\) 时）的曲线向左挪成 \(\chi^2_9\)。
- 颜色：
  - 链条上当前点亮的环节：accent；
  - “需要 Normal population”的条件框：peach；
  - \(\chi^2_9\) 曲线：accent；被替换的 \(\chi^2_{10}\)：灰虚线。
- 数从哪来：
  - \(E\chi^2_k=k\)，\(\operatorname{Var}\chi^2_k=2k\)。
  - \(n=10,\ \sigma^2=4,\ s^2=6\) 时，统计量为 \(9\times6/4=13.5\)，自由度 9。
  - \(\operatorname{Var}(S^2)=2\sigma^4/(n-1)\)。
- 停在哪一帧、问什么：最后一环出现前停，问“如果用 \(\mu\) 而不是 \(\bar X\)，自由度是多少？”答：用 \(\mu\) 时是 \(n\)，用 \(\bar X\) 时是 \(n-1\)。
- 载体：Data Analysis 画两条 density；无工具时只写推导链。
- 参考片段（选看）：一高数《正态总体抽样分布》[1:27–2:40](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=87)：把结论串成一条线，标准化后的正态平方就是 \(\chi^2(1)\)。

**「做题」**

- 识别信号：
  - “Normal population + \(S^2\)”“求 \(P(S^2>c)\)”“\(\sum(X_i-\bar X)^2/\sigma^2\)” → \(\chi^2_{n-1}\)；
  - “\(\sum(X_i-\mu)^2/\sigma^2\)” → \(\chi^2_n\)；
  - “求正态平方的 variance” → 想到 \(\chi^2\)，\(\operatorname{Var}\chi^2_k=2k\)。
- 设未知量：\(Q=(n-1)S^2/\sigma^2\)。
- 步骤：
  1. 检查条件：iid、Normal population、\(n\ge2\)、\(\sigma^2>0\)。
  2. 写 \(Q\sim\chi^2_{n-1}\)。
  3. 把关于 \(S^2\) 的事件改写成关于 \(Q\) 的事件：两边乘 \((n-1)/\sigma^2\)。
  4. 查表，或用 \(E Q=n-1\)、\(\operatorname{Var}Q=2(n-1)\)。
  5. 写结论句，注明依赖 Normal population。
- 核心原则：看到结构先说分布：减 \(\bar X\) 得 \(n-1\)，减 \(\mu\) 得 \(n\)。
- 易错点：
  - 减 \(\bar X\) 却写 \(\chi^2_n\) → 样本方差不会给出自由度 n。
  - 非 Normal population 也套 \(\chi^2\) → \(S^2\) 仍可无偏，但 exact \(\chi^2\) 不成立（见 Q11 的 ±1 反例）。
  - 把 \(\operatorname{Var}(Q)=2(n-1)\) 直接当成 \(\operatorname{Var}(S^2)\) → 要乘 \((\sigma^2/(n-1))^2\)，得 \(2\sigma^4/(n-1)\)。
  - 以为 n 大时就“精确服从 \(\chi^2\)” → CLT 管的是 \(\bar X\)，不会让这个 \(\chi^2\) 关系变精确。
- 快速检查：\(Q\) 的观察值应落在 \(n-1\) 附近几个 \(\sqrt{2(n-1)}\) 之内。本例 13.5 与 9 相差约 1.06 个 SD（\(\sqrt{18}\approx4.24\)）。
- 参考片段（选看）：
  - 一高数《正态总体抽样分布》[8:44–10:00](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=524)：减 \(\mu\) 与减 \(\bar X\) 两个结论并排对照；
  - 同一视频 [12:40–16:00](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=760)：系数差一点都不行。

## U13 · 总结、联系与下课：B26–B27

B26：\(\sigma\) 是一个 population observation 的 SD；\(\sigma/\sqrt n\) 是 iid sample mean 的 SE；\(S^2\) 是 sample variance（抽样前是随机 statistic）；\(\hat p\) 是 sample proportion（抽样前是随机 statistic）。\(S^2\) 不是 SE，\(\hat p\) 也不是其 distribution 的 SD。

B27 期待学生自己说：每份样本可能不同→\(\bar X\) 不同；平均是 \(\mu\) 不意味着每次都等于；独立波动相加后平均使 variance 除 n；\(E[S^2]=\sigma^2\) 只需 iid finite variance，但 exact chi-square 还需 Normal。若答错，回到相关具体样本重做，不立即判定未掌握全部章节。

**「看见」**

- 要回答的问题：\(\sigma\)、\(\sigma/\sqrt n\)、\(S^2\)、\(\hat p\) 各是谁的什么？
- 画什么：一张三列关系图。
  - 左列 population，固定：\(\mu,\sigma^2,p\)；
  - 中列一份样本，随机：\(X_i\)；
  - 右列 statistic，随机：\(\bar X,\hat p,S^2\)；每个 statistic 下方挂它的 sampling distribution（中心、SE、形状及成立条件）。
- 怎么动：从左到右逐列出现。每条箭头上写出所需条件（iid、有限 variance、Normal），最后依次点亮右列的条件框。
- 颜色：
  - population 列：灰色；
  - 样本与 statistic：accent；
  - 条件框：peach；
  - 已经讲透的结论：mint 打勾。
- 数从哪来：本周的四个结论。
  - \(E\bar X=\mu\)，\(\operatorname{SE}=\sigma/\sqrt n\)；
  - \(E\hat p=p\)，\(\operatorname{SE}=\sqrt{p(1-p)/n}\)；
  - \(E S^2=\sigma^2\)；
  - Normal population 时，\((n-1)S^2/\sigma^2\sim\chi^2_{n-1}\)。
- 停在哪一帧、问什么：条件框点亮前停，问“\(E[S^2]=\sigma^2\) 和 \(\chi^2_{n-1}\)，哪个需要 Normal？”答：后者。
- 载体：文字或手画即可。
- 参考片段（选看）：暂无合适的视频片段。

**「做题」**

- 识别信号：题目给一个符号，问“这是什么 / 它的 distribution 是什么” → 先问“它是 parameter 还是 statistic？描述的是单个 observation 还是一份样本？”
- 设未知量：无。
- 步骤：
  1. 判断符号是固定的 parameter，还是随机的 statistic。
  2. 判断它描述单个 observation，还是一份样本。
  3. 写出对应的中心和 SE。
  4. 写出形状和成立条件：exact Normal、CLT 近似，或 \(\chi^2\)。
  5. 用一句话说出它回答的问题。
- 核心原则：每个结论都带着条件说。
- 易错点：
  - 把 \(S^2\) 当成 SE → \(S^2\) 估计的是 \(\sigma^2\)；SE 描述的是 \(\bar X\) 的波动。
  - 把 \(\hat p\) 当成它自己 distribution 的 SD → \(\hat p\) 是比例，它的 SD 是 \(\sqrt{p(1-p)/n}\)。
  - 把 CLT 的条件和 \(\chi^2\) 的条件混在一起 → CLT 不要求 Normal，\(\chi^2\) 结论要求 Normal。
- 快速检查：每个结论都能说出“需要什么假设”。
- 参考片段（选看）：一高数《正态总体抽样分布》[0:00–1:27](https://www.bilibili.com/video/BV1T6VFzAE1c/?p=58&t=0)：开头先说清“只要把四个公式记熟”，需要记的只有几条。

## 课后与续课

使用 《Week 6 课后练习.pdf》 Q1–Q12；Q13 是不放回抽样选做。提示和答案在题目之后。课程以后会转向 estimation 与 hypothesis testing，但这次不将 confidence intervals、t inference 或 formal tests 当成本周必会内容。结束可让学生保存：当前 U/B，哪些独立解释，哪些看过提示或答案，以及下次从哪里继续。

## 外部参考与范围

- [Pearson 8th-edition catalogue](https://www.pearson.com/en-us/subject-catalog/p/Newbold-Statistics-for-Business-and-Economics-8th-Edition/P200000006304/9780133071375)：官方目录确认书名和 Chapter 6；未把目录页当成教材全文。
- [3Blue1Brown · CLT](https://www.3blue1brown.com/lessons/clt/)：选看，辅助可视化标准化平均值。
- [MIT OCW · Lecture 20](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-20-video-1/)：选看，更正式地复习 CLT。
- [MIT OCW · Sampling distributions notes](https://ocw.mit.edu/courses/15-075j-statistical-thinking-and-data-analysis-fall-2011/9b2bc0992dc98056a903c1c9d5797d73_MIT15_075JF11_chpt05.pdf)：公开讲义，辅助核对 CLT 与 Normal 样本的 chi-square。


## 课后题完整文本与参考解答（供老师使用）

请不要一次向学生展示答案；学生做完后再按需核对。

# ECON0005 · Week 6 课后练习

建议用时 70-100 分钟，先独立完成 Q1-Q12，再看后面的分级提示与解答。Q13 是选做扩展。题目都是新编练习；本周提供的文件夹没有 practice sheet，因此不会假装这些是老师原题。

## Q1-Q2 · 一个统计量的 distribution

**Q1** 每次从 \(\{1,3,5\}\) 中等概率、有放回地抽两次，得到 \(X_1,X_2\)。写出 sample mean 的所有可能值及其概率；求 \(E[\bar X]\)、\(P(\bar X=3)\) 和 \(\operatorname{Var}(\bar X)\)。说明 sample size 与可能有序样本数各是多少。

作答区：8

**Q2** \(X_1,\ldots,X_4\) 是 iid Bernoulli(0.3)，\(\bar X\) 是 sample proportion。求 \(E[X_1]\)、\(E[\bar X]\)、\(P(\bar X=1/4)\)。\(E[\bar X]=0.3\) 是否意味着每次样本比例都是 0.3？

作答区：6

## Q3-Q4 · Sample mean 的分布与独立性

**Q3** 假设 iid observations 来自 \(N(100,12^2)\)，sample size 为 36。求 \(P(\bar X>103)\)，并与 \(P(X_1>103)\) 比较。已知 \(\Phi(1.5)\approx0.9332\)、\(\Phi(0.25)\approx0.5987\)。说明为什么两个分母不同。

作答区：7

**Q4** 一个 random variable \(Z\) 的 variance 为 9。第一种情形中 \(X_1,\ldots,X_4\) 是互相独立、都与 \(Z\) 同分布的 draws；第二种情形中，四条记录其实都是同一个 \(Z\)。分别求 sample mean 的 variance 和 standard deviation。

作答区：6

## Q5-Q6 · CLT 与 proportion

**Q5** 一组 iid observations 的 population mean 为 50、SD 为 10；population distribution 未知但 variance 有限。取 \(n=100\)，用 CLT 估计 \(P(\bar X>52.5)\)，并解释为什么结果是 approximation。已知 \(\Phi(2.5)\approx0.9938\)。

作答区：6

**Q6** 设 100 个 independent Bernoulli observations 的 success probability 是 0.30。若 \(K\) 为 success count，求 \(P(K\ge40)\) 的 Normal approximation，并使用 continuity correction。已知 \(\Phi(2.073)\approx0.9809\)。解释随机 count 与 sample proportion 的关系。

作答区：7

## Q7-Q8 · Sample variance 与 n−1

**Q7** 样本数据是 \(1,4,7\)。求 sample mean、deviations、平方和、除以 \(n\) 的数和除以 \(n-1\) 的 sample variance。为什么不能由这一次结果断言 population variance 是多少？

作答区：6

**Q8** 一份样本有三个 observations，已知 sample mean 等于 4，前两个 observations 分别是 1 和 4。第三个必须是多少？若 observations 来自 iid、variance 为 \(\sigma^2\) 的 population，为什么固定分母用 \(n-1\) 后的 sample variance 是 unbiased？请用一句关于 expectation 的话解释，而不只写“少了一个自由度”。

作答区：6

## Q9-Q10 · Chi-square：先确认条件

**Q9** \(X_1,\ldots,X_{10}\) iid Normal，population variance 为 4；某次样本算得 \(s^2=6\)。写出 \((n-1)S^2/\sigma^2\) 的 distribution，计算这一次观察值；再求 \(\operatorname{Var}(S^2)\)。

作答区：6

**Q10** 从 Normal population 独立抽取 \(n=5\) 个 observations，且 \(\sigma^2=4\)。已知 \(P(\chi^2_4\le9.488)=0.95\)。求 \(P(S^2>9.488)\)，并写出对应的 chi-square 事件。

作答区：6

## Q11-Q12 · 解释与迁移

**Q11** \(X_1,X_2\) iid，各自以概率 1/2 取 \(-1\) 或 \(1\)。列出 sample variance \(S^2\) 的所有可能值及其概率，算 \(E[S^2]\)。这是否说明 \(S^2\) 的 sampling distribution 是 continuous chi-square？

作答区：7

**Q12** 某研究在参考情境下假设 \(\mu=200\)、\(\sigma=30\)。独立随机抽取 36 个 observations，得到 \(\bar x=212\)。如果 Normal approximation 合适，求在该参考情境下 \(P(\bar X\ge212)\)。这个右尾概率是不是“\(\mu=200\) 为真的 probability”？已知 \(\Phi(2.4)\approx0.9918\)。

作答区：6

## Q13 · 选做：不放回与独立抽取

有限总体为 \(\{1,3,5,7\}\)，等概率抽取两个**不同个体**，不放回。总体 variance 采用分母 \(N\)，所以 \(\sigma_N^2=5\)。求 sample mean 的 variance；比较有放回时的 \(5/2\)。提示：可列出六个无序样本，或用下面的有限总体修正公式。

$$
\operatorname{Var}(\bar X)=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
$$

作答区：6

## 分级提示 · 先做，再看

Q1-Q2：每一次抽样包含 n 个 observations；所有可能样本的数量由抽样机制决定。先列对偶，再合并相同 mean；Bernoulli count 用 binomial probability。

Q3-Q6：先判断对象是 \(X_i\)、\(\bar X\) 还是 count；确定中心与 SD。对 \(K\ge40\) 的连续近似，在 39.5 处作切分。

Q7-Q8：实际数字用小写 \(x_i,\bar x,s^2\)，抽样前的 random objects 用大写。无偏是跨所有可能样本的 expectation。

Q9-Q13：chi-square exact distribution 要 Normal iid。对 Q11 直接列四个等概率的有序样本；Q13 的样本不能重复抽同一个个体。

## 参考解答 · Q1-Q3

**Q1** 一共 \(3^2=9\) 个等可能有序样本，sample size 是 2。Mean 的可能值 1、2、3、4、5 分别由 1、2、3、2、1 个样本产生，所以概率为 \(1/9,2/9,3/9,2/9,1/9\)。总体 \(\mu=3\)、\(\sigma^2=8/3\)，故 \(E[\bar X]=3\)，\(P(\bar X=3)=1/3\)，\(\operatorname{Var}(\bar X)=(8/3)/2=4/3\)。

**Q2** \(E[X_1]=E[\bar X]=0.3\)。\(P(\bar X=1/4)=P(K=1)=\binom41(0.3)(0.7)^3=0.4116\)。\(\bar X\) 只能取 0、1/4、1/2、3/4、1，不一定等于 0.3；0.3 是其概率加权平均。

**Q3** \(\bar X\sim N(100,2^2)\)，因此 \(P(\bar X>103)=1-\Phi(1.5)\approx0.0668\)。对于单次 \(X_1\)，SD 为 12，所以 \(P(X_1>103)=1-\Phi(0.25)\approx0.4013\)。平均值的随机波动比单次 observation 小。

## 参考解答 · Q4-Q6

**Q4** 独立 draws：\(\operatorname{Var}(\bar X)=9/4\)，SD \(=3/2\)。四条记录相同时，\(\bar X=Z\)，variance 仍为 9、SD 仍为 3；不能把相同的随机波动当成四个独立信息。

**Q5** \(E[\bar X]=50\)，\(SE=10/\sqrt{100}=1\)。标准化后 \(P(\bar X>52.5)\approx1-\Phi(2.5)=0.0062\)。总体未给定 Normal，因此这里是 CLT 近似，不是 exact equality；\(n=100\) 也不保证任意总体或尾部都近似得很好。

**Q6** \(K\sim\operatorname{Bin}(100,0.3)\)，\(\hat p=K/100\)，中心 30、SD \(\sqrt{21}\)。使用 continuity correction：

$$
P(K\ge40)\approx 1-\Phi\!\left(\frac{39.5-30}{\sqrt{21}}\right)
=1-\Phi(2.073)\approx0.0191.
$$

Exact binomial probability 约为 0.02099，说明近似并非完全相等。课件经验条件 \(np(1-p)=21>9\) 满足，但仍需注意精度。

## 参考解答 · Q7-Q9

**Q7** \(\bar x=4\)，deviations 为 \(-3,0,3\)，平方和 18。除以 n 得 6；除以 \(n-1\) 得 \(s^2=9\)。总体 variance 是未知的 population parameter；一次样本的统计量会随样本改变，不能保证正好等于它。

**Q8** 样本总和必须是 \(3(4)=12\)，因此第三个 observation 是 7。iid 且二阶矩有限时 \(E[\sum (X_i-\bar X)^2]=(n-1)\sigma^2\)，所以 \(E[S^2]=\sigma^2\)。偏差和为 0 的自由度直觉帮助理解结构；expectation 等式才直接说明无偏。

**Q9** 在 Normal iid 且 \(\sigma^2>0\) 下，\(9S^2/4\sim\chi^2_9\)。此次数值为 \(9(6)/4=13.5\)。\(\operatorname{Var}(S^2)=2\sigma^4/(n-1)=2(16)/9=32/9\)。

## 参考解答 · Q10-Q13

**Q10** \((n-1)S^2/\sigma^2=4S^2/4=S^2\sim\chi^2_4\)。所以 \(P(S^2>9.488)=P(\chi^2_4>9.488)=0.05\)。

**Q11** 四个有序样本等概率。\((-1,-1)\)、\((1,1)\) 的 \(S^2=0\)；\((-1,1)\)、\((1,-1)\) 的 \(S^2=2\)。因此各以概率 1/2 出现，\(E[S^2]=1=\sigma^2\)。虽然无偏，这里的 distribution 是离散的，并非 continuous chi-square；Normal population 是 exact chi-square 结论的关键条件。

**Q12** \(SE=30/6=5\)，\(z=(212-200)/5=2.4\)，右尾约 \(1-\Phi(2.4)=0.0082\)。这是**假设** \(\mu=200\) 时取得至少如此大的 sample mean 的概率，不是给定数据后该参数为真的概率；后一种判断需要另外的统计框架。

**Q13 · 选做** 六个无序样本的 means 分别为 2、3、4、4、5、6，平均为 4；平方偏差平均为 \((4+1+0+0+1+4)/6=5/3\)。也可使用 \((5/2)(2/3)=5/3\)。不放回导致 observations 负相关，因此 variance 小于有放回的 \(5/2\)。
