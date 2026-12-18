# Week 4 · 跟着问题把逻辑补全

ECON0010 / 导学单 / 中文讲解 · English terminology

### 本课概览

这周反复在做一件事：先弄清对象和方向，再让 matrix 帮我们处理。前半节用 matrix 描述网络中的传播，中间用它分解向量、整理经济方程，最后问：只能沿预算线移动时，怎样判断已经最优？

| 单元与页码 | 从什么问题出发 | 最后能解释什么 |
| --- | --- | --- |
| U1-U3 · pp.2-4 | 从一个 node 出发，数或概率怎样流向下一处？ | Adjacency、walks、transition 的区别 |
| U4 · p.5 | 反复作用后稳定，还是一直绕圈？ | Stationary、periodicity、complex modes |
| U5-U6 · pp.6-7 | 一个向量沿某个方向有多少部分？ | Projection 与 projector |
| U7-U9 · pp.8-10 | 多条经济关系怎样同时成立？ | Income、opinions、input-output |
| U10-U11 · pp.11-12 | 有约束时，为什么不直接设 gradient 为零？ | Feasible direction、Lagrange、最优核验 |

前置：matrix multiplication、transpose、dot product、eigenvector、partial derivative。记不清时让 GPT 当场补，不必先读完整本教材。可分几次上课，没有必须一次学完的限制。

用法：将本单与 TEACHER.md、图片一起交给 GPT，发送“按导学单带我上课，从 U1 开始，一次推进一个概念”。B01 等编号是讨论定位；空不要求预先填，会随讲解逐步完成。每页另留一块位置写“因为……所以……”。

范围：依据 Frank 本周16页，含 Reading 7、Class 7、Reading 8。完整 constrained SOC、inequality constraints、linear programming 尚待后续正文。本单不要求提前学 KKT。

## U1 · 先说清：matrix 的行和列是谁？

![有向网络：1分别指向2和3，2与3指向4，4再指向1。](assets/network.png)

我们固定 node 顺序为1、2、3、4。约定 row 是出发点，column 是终点；有一条边就写1，否则写0。下列问题都按这个约定讨论。

**B01** 从图读 matrix：第一行应为（________）；其中第3个数回答的问题是：________________。

**B02** 令 row vector \(r=(10,0,0,0)\) 表示各 node 当前的量。每条边把出发点的量完整复制过去。请填下一期 \(rA=\)________。总量是否必须还是10？为什么？________________。

**B03** 若把同一份量改写成 column vector \(z=r^{\mathsf T}\)，与上一条等价的更新式是 \(z_{\mathrm{new}}=\)________。转置改的是记录方式，还是网络箭头？________________。

Adjacency 是 node×node；incidence 通常是 node×edge。**B04** 本图有4个 nodes、5条 edges，按这个 incidence 约定，矩阵尺寸应为________，所以不能默认把它平方来数 walks。

作答区：3 行

对照课件：pp.2-6、p.9 Practice 14；图为自绘。

## U2 · 为什么乘一次 A，就多走一步？

我们不先算完整张 \(A^2\)。只看“从1出发，恰好两步到4”：第一次可以到2或3，之后都能到4。

$$
(A^2)_{14}=A_{12}A_{24}+A_{13}A_{34}=1+1.
$$

**B05** 一般式 \((A^2)_{ij}=\sum_k A_{ik}A_{kj}\) 中，\(k\) 是________；乘积表示________，求和表示________。

**B06** \((A^m)_{ij}\) 统计的是________步的 walks；它允许重复经过 node 吗？________。它是否只回答“有/没有”？________。

**B07** \(\operatorname{tr}(A^3)\) 把哪些 walks 相加？________。同一圈换一个起点，会不会另计？________。

回到10份信息：第一步到2与3各10份，第二步到4共________份。如果你觉得“不守恒”，请说出这里的边在做什么：________________。

作答区：5 行

对照课件：p.6。这里讨论0/1 adjacency 的 walk counts；weights 若改为 probability，解释也要跟着改。

## U3 · 同一张网络，怎样改成 probability？

现在不是复制信息，而是一位学生在 nodes 之间随机移动。从1出发以相同 probability 选2或3；从2、3都去4，从4回1。row 仍代表出发点。

$$
M=\begin{pmatrix}0&1/2&1/2&0\\0&0&0&1\\0&0&0&1\\1&0&0&0\end{pmatrix},\qquad p_0=(1,0,0,0).
$$

**B08** 要让每一行描述“已知当前在此处，下一步去哪”，entries 必须________，每行的和必须________。Column sums 是否也必须为1？________。

**B09** \(p_1=\)________，\(p_2=\)________，\(p_3=\)________。为什么这里总 probability 保持为1，而上一页的份数可以增加？________________。

**B10** 如果原资料给的是 column-stochastic matrix \(N\)，又希望 column distribution \(x\) 更新，应写________；若改成 row distribution，应使用________。

Frank p.7 数值例子是 column-stochastic，不能直接套 row convention。负 entries 的一般向量也不能解释为 probabilities。

作答区：5 行

对照课件：pp.4、7；原稿方向差异已经核对，不需把记号不一致归咎于自己。

## U4 · 有 stationary distribution，就一定收敛吗？

先换一个更小的例子，让“长期状态”不再是抽象词。

$$
T=\begin{pmatrix}0.8&0.2\\0.3&0.7\end{pmatrix},\qquad p_0=(1,0).
$$

**B11** Stationary row distribution \(\pi\) 满足________，另外还须满足________。它对应 eigenvalue________ 的 left/right 中哪一种 eigenvector？________。

**B12** 写 \(\pi=(a,1-a)\)，解得 \(a=\)________。如果有一个偏离 stationary 的方向每步乘 \(0.5\)，经过 \(t\) 步偏离会乘________，所以会怎样？________。

**B13** 回到上一页三步就回到起点的过程：它是否收敛？________。这说明 stationary 与 convergence 有什么区别？________________。

三节点有向圈的 adjacency \(C\) 满足 \(C^3=I\)。**B14** 因此 eigenvalues 满足________。Complex eigenvalues 是否意味着原来的实数网络没有意义？________。另一个非零 matrix \(D\) 满足 \(D^3=0\)，它的 eigenvalues 全为________；它还能 diagonalise 吗？说明理由：________。

选看：[3Blue1Brown · Eigenvectors and eigenvalues（含视频）](https://www.3blue1brown.com/lessons/eigenvalues/)。观看目的：把 eigenvector 重新理解成一次变换保留下来的方向，再回来看反复作用。

作答区：4 行

对照课件：pp.7-9。不要用“最大 real eigenvalue”无条件判断收敛。

## U5 · Projection：先把“方向”与“长度”分开

![待分解向量b=(3,4)与方向a=(2,1)：只给出两个箭头，不预先标出projection的数值。](assets/projection_start.png)

给定 \(a=(2,1)^{\mathsf T}\)、\(b=(3,4)^{\mathsf T}\)。我们要找 \(b\) 沿 \(a\) 方向的那一部分。先想：把 \(a\) 放大十倍，方向并没改变，最终 projection 应不应该变？

**B15** 用来表示纯方向的 unit vector 是 \(q=\)________；\(q^{\mathsf T}b\) 是 scalar 还是 vector？________，它表示________。

**B16** 沿该方向的 vector part 是 \(b_{\parallel}=\)________。请先写操作，再代数值，结果为________。

**B17** 剩余部分 \(b_{\perp}=\)________。我可以用________验证它确实 perpendicular，而不是只凭画得像直角。

作答区：6 行

对照课件：pp.9-10。图只给初始信息；计算后让 GPT 显示带分解箭头的第二张图。

## U6 · 把同一个操作写成 projector

上一页每次都先做 dot product，再乘回方向。如果输入换成任意 \(b\)，我们希望只用一个 matrix 完成这两步。

$$
Pb=q(q^{\mathsf T}b).
$$

**B18** 因而 \(P=\)________；对 \(a=(2,1)^{\mathsf T}\)，请写出完整的 \(2\times2\) matrix：________。

**B19** \(P^2=P\) 的人话意思是________。证明时用到 \(q^{\mathsf T}q=\)________；请补出关键等号：________________。

**B20** 提取 perpendicular part 的 matrix 是________。一般 projector 只要求________；orthogonal projector 还要求________。所以“所有 projectors 都 symmetric”对吗？________。

选看：[MIT · Projections onto Subspaces（课程视频页）](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projections-onto-subspaces/)。观看目的：看清“留下某部分、去掉另一部分”的几何动作；本课只需一维方向投影。

作答区：6 行

对照课件：p.10。

## U7 · Income model：先让每一行说对话

Frank 的四条关系如下。先读含义，再决定未知量的次序；不要先背一张 matrix。

$$
\begin{aligned}Y&=C+I+T,\\C&=C_0+b(Y-T),\\I&=I_0+sT,\\T&=T_0+tC.\end{aligned}
$$

固定 \(z=(Y,C,I,T)^{\mathsf T}\)，右侧 \(d=(0,C_0,I_0,T_0)^{\mathsf T}\)，写成 \(Rz=d\)。这里 \(b,s,t\) 是 parameters；\(C_0,I_0,T_0\) 是 base values。

**B21** 请按上述变量次序写出 \(R\) 的四行：________________。怎样把其中任一行读回原方程，检验自己没换错位置？________________。

由代入可得到 \(Y=C+I_0+(1+s)T\)。**B22** 继续代入 consumption 与 tax，得到 \((1-b-bst)C=\)________。这也说明 \(\det R=\)________。

**B23** \(\det R\ne0\) 保证________。若等于0，是否一定无解？________。一个 algebraic solution 还需不需要检查经济含义？________。

取 \(b=s=1/2,t=2/5,C_0=5,I_0=T_0=4\)。请随 GPT 完整求解一次；最后代回哪四条关系？________________。

作答区：5 行

对照课件：pp.10-11；原打印 matrix 与所列关系不完全一致，本单按原四式重建。

## U8 · 两个 agents，不是在求一个人的总效用

每个人只改变自己的 choice，暂时把对方的 choice 当作给定。

$$
u_1=\eta_1\sigma_1-\frac12R_1\sigma_1^2+c_1\sigma_1\sigma_2,\qquad u_2=\eta_2\sigma_2-\frac12R_2\sigma_2^2+c_2\sigma_2\sigma_1.
$$

**B24** Agent 1 对________求导，得到________；Agent 2 对________求导，得到________。

**B25** 同时成立时写成 \(M_2\sigma=\eta\)，则 \(M_2=\)________。这个 matrix 是否必须 symmetric？________；它是不是某个共同 objective 的 Hessian？________。

**B26** 固定对方后，own second derivative 为________；若 \(R_j>0\)，FOC 给自己的________。若效用写为 \(u_j=\eta_j\sigma_j-\frac12\sigma_j\sum_kB_{jk}\sigma_k\)，off-diagonal \(B_{jk}\) 与 \(c_j\) 的关系是________，不能直接把 \(B\) 当 \(M_2\)。

取 \(R_1=R_2=2,c_1=1,c_2=-1,\eta=(1,0)^{\mathsf T}\)。先预测：matrix 有 complex eigenvalues，会不会阻止 real choices 满足 FOCs？把理由留在下面。

作答区：5 行

对照课件：pp.11-12。这里 choice 暂按全体 real numbers；额外边界需另查。

## U9 · Input-output：一部分产出会回到生产里

\(x\) 是各部门 total output，\(A_{ij}\) 是生产一单位部门 \(j\) 产出时需要的部门 \(i\) 投入，\(d\) 是 final demand。因此这里仍有一套新的行列含义，不能套用 transition 的解释。

$$
x=Ax+d,\qquad A=\begin{pmatrix}0.2&0.1\\0.3&0.2\end{pmatrix},\qquad d=\begin{pmatrix}7\\5\end{pmatrix}.
$$

**B27** 把未知量移到左边：________。在什么条件下可写成 inverse 的形式？________。

**B28** 请解释 \(Ax\) 与 \(d\) 分别是谁的需求；为什么这里的 row sums 没有必须等于1？________________。

**B29** 若 \(d=0\)，非零产出满足________，因而1必须是 \(A\) 的________。仅有这个 algebraic condition 是否保证产出经济上可行？________。

现在让 GPT 带你算 \(x\)，再检查每个部门的总产出等于 intermediate demand 加 final demand。

作答区：6 行

对照课件：pp.12-13。此处 A 是 input coefficients，不是上一页的 network adjacency。

## U10 · 在预算线上，什么方向才算能走？

![预算可行三角形与utility level curves：边界为x+2y=14，暂不标最优点。](assets/budget_start.png)

目标 \(u(x,y)=\sqrt{xy}\)，预算 \(x+2y\le14\)，且 \(x,y\ge0\)。在正的 interior，增加任一商品都会提高 utility，因此最优点会用完预算。我们先研究预算线上的局部移动。

**B30** 令 \(g(x,y)=14-x-2y\)。留在预算线上，小位移 \(h\) 满足________；\(\nabla g=\)________ 是 tangent 还是 normal direction？________。

**B31** 设 \(q=\nabla g/\|\nabla g\|\)，将 utility gradient 留在 tangent direction 的部分是________。若它不为0，为什么说明还能提高 utility？________________。

**B32** 所以在 regular、relative-interior 的 constrained optimum，tangent part 应为________。这推出 \(\nabla u\) 与 \(\nabla g\)________，却不要求 \(\nabla u=0\)。

**B33** 将这个关系写成 \(\nabla u=-\lambda\nabla g\)。本例两支箭头是同向还是反向？________。为何不能说所有问题都如此？________________。

作答区：5 行

对照课件：pp.13-16。Projection-to-tangent 的衔接为自写讲解；预算线是线性约束。

## U11 · Lagrange 算完，还差哪一步？

全程统一 plus convention，\(g=14-x-2y\)。先在 \(x,y>0\) 求 candidate，再核验边界与全局最优。

$$
\mathcal L(x,y,\lambda)=\sqrt{xy}+\lambda(14-x-2y).
$$

**B34** 三条 FOCs 为________________。前两条为什么能推出 \(x=\)________？再合上预算得到 candidate \((x,y)=\)________。

**B35** 为何 FOC 解出来还不能直接写“已证明 maximum”？________。用 \(x=14-2y\) 代入：在 \(0\le y\le7\) 上，最大化 \(u\) 等价于最大化 \(u^2=\)________，其 second derivative 为________；两个端点的 utility 为________。

**B36** 现在不抄公式，用自己的话填完本课逻辑：普通网络的 edge 在________，probability 的 edge 在________；projection 帮我________；经济 matrix 帮我________；Lagrange 则在所有________上检查目标是否还能提高。

选看：[MIT · Lagrange Multipliers（含视频）](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/resources/lagrange-multipliers/)。观看目的：从 constraint 写出 candidate，再检查 domain 与极值性质。

作答区：5 行

下课前：请 GPT 换一个未见过的小例子，检查你能否解释方法选择。课后习题PDF的题目在前、提示与解答后置。完整Class8内容尚待补充。
