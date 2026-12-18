# ECON0005 · Week 6 导学单

这周我们要回答一个很自然的问题：如果每次只能抽到一部分人，怎样知道我们算出的 average 有多可靠？主线不是再学一种单独的 distribution，而是研究**统计量本身在反复抽样时怎样变化**。

先看总体与样本、random variable 与 observation；再把所有可能的 sample means 排成 sampling distribution；接着学习 standard error、Normal 与 CLT、sample proportion；最后回到你以前问过的 sample variance、\(n-1\) 和 chi-square。建议分 2-3 次与 GPT 对话，总计约 100-140 分钟。遇到困难可以只发当前 B 编号，让 GPT 从那一步解释。

**和课程的关系。** Syllabus 将 sampling distributions 放在 probability/distributions 与 estimation、hypothesis testing 之间；本周课件最后指定 Newbold、Carlson & Thorne 第 8 版的 §§6.1-6.4。下面以本周三份 slides 为主要范围；所需前置是 expectation、variance、independence 和 Normal CDF。这里的课堂例子均为新编。

**学习方式。** 导学单留空用于跟着 GPT 写逻辑；不要求课前猜对。把本单和 TEACHER.md 上传到自己的 GPT，对它说：“请从 U1 开始，一次讲一个概念，等我回答后再继续。”课件中的三段视频需要在本地打开，可暂停、回看。

## U1 · 我们究竟在抽什么？

假设我们想了解所有 UCL 学生的每周交通支出；研究对象的整体叫 population。一个 population parameter，例如 mean \(\mu\)，描述整个总体。因为通常无法询问所有人，我们抽取 sample，用样本统计量去了解总体。

抽样之前，用 \(X_1\) 表示“第一个被抽到的人的支出”；它的值尚不确定，因此是 random variable。抽到后，假设看到 8 镑，8 是这次的 observation，记作 \(x_1=8\)。

**B01** 为什么 \(X_1\) 是 random variable，但 \(x_1=8\) 是已经观察到的一个数？\(E[X_1]\) 是这一次的 8，还是按抽样机制对所有可能结果做概率加权？

作答区：3

**B02** 样本是 8、12、10 镑时，\(\bar x=\)________ 镑。若换一批人，这个数一定不变吗？________。Population mean \(\mu\) 与这一次 sample mean 是不是同一个对象？________。

作答区：3

对照课件：Part 1 pp.3-9；如卡在 B01，可以问 GPT：“为什么一次 observation 也来自一个 random variable？”

## U2 · 一个 sample 的 mean，和 sample means 的 distribution

现在换一个可以完整列举的小总体：每次有放回、独立地从 \(\{1,3,5,7\}\) 中等概率抽两次。一次 sample 是一对数，例如 \((1,7)\)，它产生一个 sample mean \(4\)。另一对 \((1,1)\) 产生 mean \(1\)。

**B03** 本题的 sample size 是 \(n=\)________；可能的有序样本共有 ________ 个。为什么这两个数字不用相同？

**B04** 要构造 sampling distribution，我们对每一种可能样本分别计算 ________，再按抽样 probability 看这些结果如何分布。它与“一个样本内部观察值的分布”有什么不同？

作答区：3

![所有可能样本的均值组成分布](assets/sampling-still.png)

视频 01：先看一次抽样，再看 16 个等概率的有序样本如何积累成 sample mean 的 distribution。图中的每次抽取都**有放回**，所以 \((1,1)\) 也可能出现。

**B05** Sample mean 可以取 1、2、3、4、5、6、7；分别有 1、2、3、4、3、2、1 个有序样本产生这些值。所以 \(P(\bar X=4)=\)________。总体 mean 是 4；这是否说明每次 \(\bar X\) 都等于 4？________。

作答区：3

对照课件：Part 1 pp.8-12。视频为原创新例，和老师使用的 10 人总体不同。

## U3 · 为什么 sample mean 的 expectation 等于 population mean？

设 \(X_1,\ldots,X_n\) 每一个都来自均值为 \(\mu\) 的同一个 population。抽样之前，sample mean 本身仍然是 random variable：

$$
\bar X=\frac{X_1+\cdots+X_n}{n}.
$$

Expectation 是对“可能的样本结果”按概率加权；它不是把这一次观察到的 \(\bar x\) 再除以 \(n\)。Linearity of expectation 给出：

$$
E[\bar X]=\frac{E[X_1]+\cdots+E[X_n]}{n}=\mu.
$$

**B06** 分子里有 ________ 个 \(\mu\)，所以除以 \(n\) 仍为 \(\mu\)。这里的 \(n\) 是 sample size，还是“所有可能样本的个数”？________。

**B07** \(E[\bar X]=\mu\) 的意思是：若反复按同一规则抽样，很多个 sample means 的概率加权平均为 ________。它是否意味着这一次抽到的 \(\bar x\) 一定等于 \(\mu\)？________。

作答区：4

对照课件：Part 1 pp.13-14；这个均值等式不需要 independence，但各项 expectation 必须存在且相同。

## U4 · Variance 与 standard error：平均后为什么更稳定？

如果 observations 相互 independent、每项 variance 都是 \(\sigma^2\)，n 个随机波动相加再除以 n，会得到：

$$
\operatorname{Var}(\bar X)=\frac{\sigma^2}{n},\qquad
\operatorname{SD}(\bar X)=\frac{\sigma}{\sqrt n}.
$$

Sample mean 的 standard deviation 也称它的 **standard error**（SE）。这里的 SE 描述反复抽样得到的 mean 有多分散；\(\sigma\) 描述一个 observation 的总体分散程度。

**B08** 如果 \(\sigma=12\)，\(n=36\)，一个 observation 的 SD 是 ________，而 \(\bar X\) 的 SE 是 ________。如果 sample size 变成 4 倍，SE 会变成原来的 ________。

**B09** 为什么独立性重要？若 4 条记录其实都是同一个随机数 \(Z\)，那么 \(\bar X=\)________，它的 variance 会自动缩为 \(\operatorname{Var}(Z)/4\) 吗？________。

作答区：4

对照课件：Part 1 pp.13-15。课件把 random sample 的独立抽取作为模型假设。有限总体不放回抽样的各次 observations 通常不独立；其方差修正见授课指令的选读，不直接套本式。

## U5 · Normal：先判断哪个随机对象是 Normal

如果 \(X_1,\ldots,X_n\) 是 independent draws，且每个都来自同一个 Normal population，那么对任何 \(n\)：

$$
X_i\sim N(\mu,\sigma^2)\quad\Longrightarrow\quad
\bar X\sim N\!\left(\mu,\frac{\sigma^2}{n}\right).
$$

**B10** 上式中 \(N\) 的第二个参数是 variance，还是 standard deviation？________。如果 \(X_i\sim N(100,12^2)\)、\(n=36\)，\(\bar X\) 的 distribution 是 ________。

**B11** 现在问题是 \(P(\bar X>103)\)。先标准化：\(z=(103-100)/\)________。它与 \(P(X_1>103)\) 使用的分母相同吗？为什么？

作答区：4

对照课件：Part 1 p.15；独立与相同分布条件不能省略。

## U6 · Central Limit Theorem：改变的是谁的 distribution？

原始 population 不一定是 Normal。例如单次 observation 可以只有 0 和 1。

在满足以下条件时，标准化的 sample mean 随着 sample size 增大，会接近 standard Normal：

$$
\frac{\sqrt n(\bar X-\mu)}{\sigma}\xrightarrow{d}N(0,1).
$$

这个版本要求 iid 且 \(0<\sigma^2<\infty\)。

![CLT：不同样本量下标准化样本均值的分布](assets/clt-still.png)

视频 03：同一个 Bernoulli population，分别观察 n=1、5、20、100 时标准化 sample mean 的分布。条形来自 exact binomial probabilities；曲线是 standard Normal。

**B12** CLT 所描述的是 ________ 的 distribution 接近 Normal，而不是说每个原始 \(X_i\) 都变成 Normal。

**B13** 老师给出 \(n>30\) 的 rule of thumb。为什么它有帮助，但不能保证每一个 population、每个尾部概率都近似得很好？如果数据强烈相关，还能直接当作 iid 吗？

作答区：4

选看：[3Blue1Brown · But what is the Central Limit Theorem?](https://www.3blue1brown.com/lessons/clt/)：观察“重复求和或平均”怎样改变分布；观看后告诉 GPT 视频里变化的对象是什么。

对照课件：Part 2 pp.2-3。

## U7 · 一道 Normal approximation 题要先写什么？

一家咖啡店考虑某地人均收入。假设在一个参考情境中 \(\mu=60{,}000\) 镑、\(\sigma=5{,}000\) 镑，独立抽取 \(n=36\) 人。我们问：在这个参考情境下，\(\bar X\) 至少为 62,300 镑有多常见？

**B14** 题目问的是一个人 \(X_i\)，还是 sample mean \(\bar X\)？________。它的 SE 约是 ________ 镑。

**B15** 代入 \(z=(62{,}300-60{,}000)/(5{,}000/6)\)，得到 ________。根据 standard Normal，右尾概率约为 ________。这表示假设 \(\mu=60{,}000\) 时该结果有多罕见；它是否等于“\(\mu=60{,}000\) 为真的概率”？________。

作答区：4

对照课件：Part 2 pp.4-7。这里借用课件的研究情境讲 sampling distribution，不把这一周当成完整 hypothesis testing 教程；近似有效性仍依赖抽样与分布条件。

## U8 · Sample proportion 其实也是 sample mean

调查一位学生是否赞成某项政策，用 indicator \(X_i=1\) 表示赞成、\(X_i=0\) 表示不赞成。如果每个人的 success probability 都是 \(p\)，则 sample proportion 等于这些 0/1 的 average：

$$
\hat p=\frac1n\sum_{i=1}^n X_i,\qquad
E[\hat p]=p,\qquad \operatorname{Var}(\hat p)=\frac{p(1-p)}n.
$$

**B16** 如果 100 人中有 28 人赞成，那么这次 \(\hat p=\)________；真正的 population proportion \(p\) 是否因此必然等于 0.28？________。

**B17** 如果模型给定 \(p=0.30,n=100\)，\(E[\hat p]=\)________，\(SE(\hat p)=\)________。说清楚哪个是 model parameter，哪个是这次样本算出的 statistic。

作答区：4

对照课件：Part 3 pp.2-4。课件用 \(\pi\) 表示 population proportion；本单用 \(p\)，避免与圆周率混淆。

## U9 · Sample proportion 的 Normal approximation

当 Bernoulli observations 独立同分布、样本足够大且 \(0<p<1\) 时，可以近似使用：

$$
Z=\frac{\hat p-p}{\sqrt{p(1-p)/n}}\approx N(0,1).
$$

**B18** 如果问“100 人中至少 40 人赞成”，随机 count \(K\) 与 proportion 的关系是 \(\hat p=\)________，事件可以写成 \(K\ge\)________ 或 \(\hat p\ge\)________。

**B19** \(K\) 是 discrete，Normal approximation 是 continuous。若对 count 作 continuity correction，\(P(K\ge40)\) 用界限 39.5 近似。课件给出的 \(np(1-p)>9\) 是经验判断；为什么它不能保证每个情境、特别是极端尾部都很精确？

作答区：4

对照课件：Part 3 p.5。Continuity correction 是计算改进；先写清 exact binomial 问题，再标注 approximate。

## U10 · 回到样本方差：每个偏差都相对谁？

一次实际样本为 1、4、7，因此 \(\bar x=4\)。三个 deviations 是 \(-3,0,3\)，平方后求和为 18。Sample variance 使用：

$$
S^2=\frac{\sum_{i=1}^n(X_i-\bar X)^2}{n-1},\qquad n\ge2.
$$

![一次样本的偏差与自由度](assets/variance-still.png)

**B20** 对这一次数据，\(s^2=18/\)________ \(=\)________。它是一次观察结果；换一组样本后 \(S^2\) 是否也可能变化？________。

**B21** 为什么 \(X_i-\bar X\) 里的 \(\bar X\) 仍然是 random variable？它的 expectation 等于 \(\mu\)，是否意味着它每次都等于 \(\mu\)？

作答区：4

视频 02：观察三个 deviations 的和为什么总是 0；再区分本次 \(s^2\) 与反复抽样得到的 \(E[S^2]\)。

对照课件：Part 3 pp.6-7。

## U11 · 为什么分母是 n-1，而不是 n？

不论这次数据是什么，它们相对于自己的 sample mean 的 deviations 都满足：

$$
\sum_{i=1}^n(X_i-\bar X)=0.
$$

所以如果已经知道前 \(n-1\) 个 deviations，最后一个必须使总和为 0。我们说这里有 \(n-1\) 个 degrees of freedom。这个几何直觉有助于记忆，但“为什么得到无偏估计”还需要看 expectation。

**B22** 本例 \((-3,0,3)\) 的前两个偏差是 \(-3,0\)，第三个为什么被迫是 ________？

**B23** 在 iid 且 variance 有限时，残差平方和的 expectation 为 \((n-1)\sigma^2\)。所以除以 ________ 后，\(E[S^2]=\)________；如果除以 n，则 expectation 为 ________。这些是多次可能样本的平均，不保证这一次 \(s^2\) 正好等于总体 variance。

作答区：4

对照课件：Part 3 pp.6-7。想看为什么残差平方和的 expectation 是 \((n-1)\sigma^2\)，请 GPT 用平方和恒等式一步一步推；不把“少一个自由度”当成完整证明。

## U12 · Chi-square：样本方差的 distribution

接下来问题从“\(E[S^2]\) 是多少”转向“\(S^2\) 可能怎样波动”。如果 \(X_i\) 是来自 Normal population 的 independent sample，\(n\ge2\) 且 \(\sigma^2>0\)：

$$
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},\qquad
E[\chi^2_\nu]=\nu,\quad \operatorname{Var}(\chi^2_\nu)=2\nu.
$$

**B24** 如果 \(n=10\)，则 chi-square 的 degrees of freedom 是 ________。如果 \(\sigma^2=4\) 且本次 \(s^2=6\)，对应统计量的观察值是 ________。

**B25** \(E[S^2]=\sigma^2\) 需要 iid 与有限 variance；上面的 exact chi-square 结论另外需要什么 population 条件？________。为什么不能仅因 sample size 大就说它必定精确服从 chi-square？

作答区：4

对照课件：Part 3 pp.8-12。更进一步，在 Normal 模型下 \(\operatorname{Var}(S^2)=2\sigma^4/(n-1)\)；不要与 \(\operatorname{Var}(\bar X)\) 混淆。

## U13 · 结束时：你能自己选方法吗？

先问“现在的随机对象是谁”：一个 observation、sample mean、sample proportion，还是 sample variance？再确认 sampling assumptions、中心、尺度与 exact/approximate，最后才查表或计算。

**B26** 对以下对象，各写出它描述的是谁的波动：\(\sigma\)、\(\sigma/\sqrt n\)、\(S^2\)、\(\hat p\)。

**B27** 连续回答四句：为什么 \(\bar X\) 是 random variable？为什么 \(E[\bar X]=\mu\) 不代表每次等于 \(\mu\)？为什么 mean 的 SE 通常比单个 observation 的 SD 小？为什么一般的 unbiasedness 与 Normal 样本下的 exact chi-square 不是同一条件？

作答区：6

准备好后做课后题 Q1-Q12；Q13 是选做。再和 GPT 讨论时，直接说“我在 U__、B__ 卡住，我的思路是……”。
