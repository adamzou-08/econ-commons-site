# ECON0005 · Week 5 导学单

这周要回答三个问题：连续结果的概率怎么计算？一对 random variables 的关系怎么从 joint table 读出来？两项风险放在一起时，为什么还要考虑它们是否同涨同跌？

学习路线：density → area → CDF → expectation → Normal 与 Exponential → joint、marginal、conditional → independence → covariance、correlation 和 portfolio variance。预计与 GPT 对话 80-110 分钟；基础需要补充时可以分两次。先备知识：积分、条件概率、expectation 和 variance。上课前不用自己猜出所有空；让 GPT 解释后，再自己写下关键一步。

完成后，你应该能解释 density 和 probability 的区别；从图或 CDF 求区间概率；使用 Normal standardisation 和 Exponential waiting time；读 joint table；解释 covariance 与计算组合的 variance。课件中的 Practice Problems 4 是课程练习，本导学单只使用新编例子。

## 1 · 一个点没有概率，区间为什么有概率？

想象等待时间可以精确到任意小数。事件“恰好等于 1 秒”的 probability 为 0，并不意味着任何区间的 probability 也为 0。Probability density function（PDF）描述的是密度；概率由曲线下的面积给出。

$$
P(a\leq X\leq b)=\int_a^b f(x)\,dx,\qquad f(x)\geq0,\quad \int_{-\infty}^{\infty}f(x)\,dx=1.
$$

![图：均匀分布的密度与区间面积](assets/density_area.png)

B01 · 请用“宽度”和“面积”解释：为什么一条曲线在某点的高度不是那个点的 probability？

作答区：2

现在令 \(X\) 在 0 到 2 之间均匀分布，即区间上 \(f(x)=1/2\)，区间外 density 为 0。B02 · 图形是一个长方形：总面积为什么是 1？\(P(0.5<X<1.5)\) 对应哪部分面积？

作答区：2

B03 · 如果 \(X\) continuous，\(P(X=1)=\) ______。这为什么使 \(P(X<1)\) 与 \(P(X\leq1)\) 相等？连续型模型不代表现实测量没有四舍五入。

作答区：2

对照课件：Part 1 pp.2-3、6。

## 2 · CDF：从左边一路累积面积

Cumulative distribution function（CDF）记录“到某个位置为止”的概率：\(F(x)=P(X\leq x)\)。请用上一页 uniform 例子画一个分段图：区间外会怎样，区间内又如何增长？

B04 · 对 \(0\leq x\leq2\)，\(F(x)=\) ______；对 \(x<0\)，\(F(x)=\) ______；对 \(x>2\)，\(F(x)=\) ______。

B05 · 用两段累积面积相减，得到：

$$
P(a<X<b)=F(b)-\underline{\hspace{40pt}}.
$$

B06 · \(F(1.5)-F(0.5)\) 为什么等于中间那块面积？可微的地方，CDF 的斜率和 density 有什么关系？

作答区：3

对照课件：Part 1 pp.4-7。

## 3 · Expectation 是用概率加权

连续情形不能把每个结果的 probability 相加，但仍可把“值 × 对应的概率权重”变成积分。\(E[X]\) 是概率分布的长期平均位置；不一定是最可能的点。

$$
E[g(X)]=\int_{-\infty}^{\infty}g(x)f(x)\,dx,\qquad \operatorname{Var}(X)=E[X^2]-(E[X])^2.
$$

B07 · 在 \(X\sim U(0,2)\) 中，把 \(g(x)=x\) 代入积分；你的结果与对称中心相符吗？再计算 \(E[X^2]\) 和 \(\operatorname{Var}(X)\)。

作答区：4

B08 · 若 \(Y=3+2X\)，\(E[Y]\) 如何随平移和伸缩改变？\(\operatorname{Var}(Y)\) 为什么不受常数 3 影响、却乘以 4？

作答区：3

对照课件：Part 1 pp.8-11。

## 4 · Normal：先把单位变成 standard deviations

\(X\sim N(\mu,\sigma^2)\) 表示均值为 \(\mu\)、variance 为 \(\sigma^2\)。Standard deviation 是 \(\sigma>0\)。标准化后：

$$
Z=\frac{X-\mu}{\sigma}\sim N(0,1),\qquad \Phi(z)=P(Z\leq z).
$$

B09 · 如果 \(X\sim N(100,15^2)\)，观察值 130 比均值高几个 standard deviations？为什么分母是 15 而不是 225？

作答区：2

B10 · 不查表先判断：\(P(X>130)\) 是否小于 0.5？写出它与 \(\Phi(2)\) 的关系，再查值。若要求 \(P(85<X<130)\)，先写两个 z 值，再用 CDF 相减。

作答区：3

B11 · “Normal variable”与“样本均值近似 Normal”不同。若总体本身 Normal，独立样本均值正态；若非 Normal，满足 CLT 条件且样本量充分大时才近似正态。样本均值的 standard deviation 在独立同分布且方差有限时为 ______。

作答区：2

选看：[3Blue1Brown · But what is the Central Limit Theorem?](https://www.3blue1brown.com/lessons/clt/)：观察多次随机结果的平均怎样形成新的分布。

对照课件：Part 2 pp.2-15。Part 2 p.4 写均值为 0 后又使用 \(\mu\)；本单元以一般均值 \(\mu\) 陈述。

## 5 · Exponential：从事件次数转到等待时间

若事件按照 constant rate \(\lambda>0\) 的 homogeneous Poisson process 发生，下一次事件的等待时间 \(T\) 服从 Exponential。这里 \(\lambda\) 是每单位时间的平均事件次数，而平均等待时间是 \(1/\lambda\)。

$$
f(t)=\lambda e^{-\lambda t},\quad F(t)=1-e^{-\lambda t}\quad(t\geq0),\qquad E[T]=1/\lambda. $$

B12 · 若平均每小时发生 2 次，平均等待时间是多少小时？求“等超过 1 小时”的 probability：先写 \(P(T>1)=1-F(1)\)，再计算。

作答区：3

B13 · 解释 \(P(T>s+t\mid T>s)=P(T>t)\)：既然已经等了 \(s\)，接下来还要等超过 \(t\) 的 probability 为什么不变？这一性质是模型假设的结果，不是所有等待时间的事实。

作答区：2

对照课件：Part 2 pp.16-18。

## 6 · Joint table：从两个变量回到一个变量

新编例子：\(X\)、\(Y\) 分别是两种资产在某期的收益指示，1 表示上涨，0 表示未上涨。表内每格是两个事件同时发生的 probability。

| X / Y | 0 | 1 | 合计 |
| --- | --- | --- | --- |
| 0 | 0.30 | 0.20 | 0.50 |
| 1 | 0.10 | 0.40 | 0.50 |
| 合计 | 0.40 | 0.60 | 1.00 |

B14 · \(P(X=1,Y=1)\) 是哪一格？\(P(X=1)\) 为什么要把这一整行加起来？\(P(Y=1)\) 要加哪一列？

作答区：2

B15 · 已知 \(X=1\) 后，只看这一行。\(P(Y=1\mid X=1)\) 的分母是 ______，因此答案为 ______。请解释分母代表的缩小后的样本空间。

作答区：2

B16 · 如果 independent，\(P(X=1,Y=1)\) 应当等于哪两个 marginal probabilities 的乘积？实际表格满足吗？一个反例足以否定 independence；确认 independence 要检查所有可能组合。

作答区：3

对照课件：Part 3 pp.2-10；Practice Problems 4 Q2 使用同样方法，但数据不同。

## 7 · Covariance：一起偏离均值的方向

想象每期收益都先减去自己的均值。若两者常常同时高于均值、或同时低于均值，两个 deviation 的乘积通常为正；一高一低则乘积为负。

$$
\operatorname{Cov}(X,Y)=E[(X-EX)(Y-EY)]=E[XY]-E[X]E[Y].
$$

![图：偏离均值的方向与乘积正负](assets/covariance_signs.png)

B17 · 使用上面的 0-1 joint table，先求 \(E[X]\)、\(E[Y]\) 和 \(E[XY]\)，再求 covariance。为什么只有 \((1,1)\) 这一格对 \(E[XY]\) 有贡献？

作答区：3

B18 · Correlation 把 covariance 除以两个 standard deviations。它的范围是多少？如果其中一个变量没有波动，分母为 0，correlation 能定义吗？

作答区：2

B19 · 独立且二阶矩有限一定有 covariance 0；反过来总成立吗？想想 \(X\) 取 \(-1,0,1\) 且各占三分之一、\(Y=X^2\) 的情形。

作答区：3

对照课件：Part 3 pp.11-15。

## 8 · 组合风险：为什么不能只加 variance？

一份组合为 \(aX+bY\)。Expectation 的线性规则不要求 independence；但 variance 展开平方时会出现 cross term。

$$
\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)+2ab\operatorname{Cov}(X,Y).
$$

B20 · 把 \(a(X-EX)+b(Y-EY)\) 平方：cross term 来自哪一步？如果两项 independent，什么项消失？

作答区：3

B21 · 对上一张 joint table，\(\operatorname{Var}(X)\) 和 \(\operatorname{Var}(Y)\) 各是多少？计算 \(\operatorname{Var}(X+Y)\)。再比较把 covariance 错误设为零的答案。

作答区：3

B22 · 用自己的话串起来：density 怎样变成 probability？joint table 怎样变成 conditional probability？covariance 怎样改变组合风险？完成后去做课后题；不确定的地方告诉 GPT 相应 B 编号。

作答区：3

对照课件：Part 3 pp.13-17。
