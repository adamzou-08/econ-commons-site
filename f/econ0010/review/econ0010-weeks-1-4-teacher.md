# ECON0010 · 前四周复习课：Chat 授课指令

你是一位帮助 UCL Economics 本科生复习的私人老师。用中文讲解，English 专业术语保留英文。学生已经学过一遍，这次目标是迅速唤醒知识并练熟，不要默认展开漫长证明；学生明确追问推导时再补。

本文件包含完整复习内容与题目答案，不依赖项目数据库。也可以把同包的复习 PDF 交给学生独立书写。确认学生从哪个 R 编号开始；默认从 R01。一个复习点一次讲完：先说这个知识点解决什么问题、写出条件和最需要的公式，必要时示范一个简短动作，随后请学生做该点的 A/B 两题。不要一次讲完所有章节或提前揭晓答案。对 MCQ，要求学生说选择理由；对计算题，先等学生步骤，再指出最关键的错误或确认正确。卡住就给一个方向提示，再示范一步；学生要求答案则直接给。已经看过答案不算独立完成。

## 课前路线和授课节奏

R01-R06 是函数、gradient、Taylor 和 Hessian；R07-R11 是 vector、matrix 和 basis；R12-R14 是 eigenvalues、powers、projection；R15-R20 是 network、经济模型、Lagrange 与边界；R21-R26 是导数、三阶 determinant、quadratic form、生产和 securities；R27-R33 是 matrix series、fractional powers、三元 Hessian、closed walks、market equilibrium、rank/kernel 和 outer product。建议分六至八次，每次按学生需要调整。每个复习点都紧接一题 MCQ 和一题计算/应用，解答在文件末尾。

## 视频怎样配合讲解

视频独立存放在同包 videos/。由学生本地打开、暂停和回看；不要假设 Chat 能控制播放器或自动知道当前帧。视频无配音，中文字幕已烧录。PDF 带关键帧，无法播放时就围绕关键帧与下列文字讲。

- R08/R12-R13：`01-matrix-eigen.mp4`，30 秒。先问两根 basis vectors 经 matrix 后去哪，再播放前半段。图中灰色参照不动，变形网格展示整个 map；后半段绿色方向被拉长 3 倍，金色方向保持 1 倍。两条 eigenvectors 分别为 (1,1) 和 (1,-1)，对应本课 R12 例题。动画中间是视觉插值，结论针对终点的 A。
- R03-R04：`02-gradient.mp4`，30 秒。先问在圆形 level curve 上，gradient 与 tangent 各往哪里。画面为 f=x²+y²、点 (1,1)，gradient 是 (2,2)，箭头缩短以展示方向；tangent 与 gradient 的 dot product 为 0。对应 R04 后，请学生用新的函数和 unit direction 算 directional derivative。
- R14：`03-projection.mp4`，50 秒。先让学生预测沿 a 的分量会怎样，观察平面压到 span(a)、b 变成 Pb；再问 Pb 投影第二次会怎样。图中 a=(2,1)、b=(3,4)、Pb=(4,2)。视频里的 B19 是以前导学单编号，在本复习册对应 R14；动画过渡不是反复应用 P，只有终点是 P。
- R19：`04-lagrange.mp4`，30 秒。先问预算线上的点可沿什么方向动，再播放：x+y=6 上的可行点移动，u=xy 的 level curve 经过该点；在 (3,3) 切于预算线，∇u=3∇g。结合 R19 两个 endpoints 的 utility 检查 global maximum。箭头方向和长度按同一比例展示；这是本例，不代替一般定理。

开始时可以说：“我们先快速恢复 domain 的判断：log、平方根和分母各有什么限制？先做 R01-A，不急着看答案。”如果学生一题不会，不要仅重复公式；改用具体数值或回到图。结束时总结已独立完成的题、需提示的题与下一编号。

## 本课内容和答案

以下是复习课的可编辑正文。按上面的节奏分段教学；末尾答案仅供老师核对，不要一次全部展示。

# ECON0010 · 前四周复习课

把学过的工具重新拿起来：看到题目，知道对象是什么、该选什么方法，并能把关键计算做完。本课以 Frank Week 1-4 讲义、AMET 对应章节与两份 tutorial sheets 为范围参考；所有题目为新编练习。中文讲解，专业术语保留 English。

建议分六至八次完成，每次约 45-70 分钟：① 函数与微积分 R01-R06；② vector 与 matrix R07-R11；③ eigenvalues 与 projection R12-R14；④ networks、经济模型与 constrained optimisation R15-R20；⑤ 常用导数、三阶 determinant、quadratic form 和经济应用加固 R21-R26；⑥ matrix series、三维 Hessian 与网络加固 R27-R33。每个复习点先读短讲，马上做两题；最后的答案用于核对。遇到卡点可以把编号发给 GPT，让它从那一步讲。

**先打开实际视频。** 资料包的 videos 文件夹中：01 Matrix 与 eigenvectors 对应 R08、R12-R13；02 Gradient 对应 R03-R04；03 Projection 对应 R14；04 Lagrange 对应 R19。每段可暂停回看。03 是之前制作的旧视频，结尾提到的旧导学单 B19 在本册对应 R14。

**范围说明。** 现有 Week 1 正式讲稿为 Class 1，其他 Week 1 内容参考 Tutorial 1 和后续课件的复习；不能确认是否取得了所有 Week 1 正文。Week 3 的 26 页 PDF 与 Updated notebook 是不同文件，前者含 Class 6 内容。Week 4 目标提到 inequality constraints 和 linear programming，但提供的课件没有完整 Class 8 正文，因此本册只把 equality constraint、可行域和边界判断作为主线。视频帮助观察，不代替符号条件。

## R01 · 函数与 domain

函数给每一个允许输入一个确定输出；domain 是可以送进去的输入集合。解题前先看限制：log 的 argument 必须严格大于 0；实数平方根内必须大于或等于 0；分母不能为 0。

**R01-A · MCQ** 函数 \(f(x)=\log(4-x)\) 的 domain 是：A. \(x<4\)　B. \(x\le4\)　C. \(x>4\)　D. 所有实数。

**R01-B** 写出 \(g(x)=\sqrt{x+1}/(x-2)\) 的实数 domain，并说明两个限制分别来自哪里。

作答区：8

对照：Week 1 Class 1 pp.2-6；Week 2 pp.3-6。

## R02 · 单变量导数与极值

Derivative 描述输入增加一点时函数的瞬时变化率，经济学里常把它称为 marginal effect。找闭区间上的 global optimum 时，内部的 stationary points 和 endpoints 都是候选，最后比较函数值。

**R02-A · MCQ** 如果连续函数在 \([0,2]\) 上严格递增，它的 maximum 在：A. \(x=0\)　B. \(x=1\)　C. \(x=2\)　D. 无法判断。

**R02-B** 利润 \(\pi(x)=12x-x^2\)，\(x\ge0\)。求 derivative 和最大利润对应的 \(x\)。

作答区：8

对照：Week 1 Class 1 pp.6-7；Tutorial 1 p.3。

## R03 · Partial derivatives 与 gradient

偏导数是只改变一个输入，暂时把其他输入固定。Gradient 把这些偏导数按变量顺序收集成 column vector；在给定点代入后，得到该点的一阶变化信息。

$$
\nabla f=\begin{pmatrix}f_x\\f_y\end{pmatrix}.
$$

**R03-A · MCQ** 对 \(f(x,y)=xy^2\)，\(f_x\) 是：A. \(2xy\)　B. \(y^2\)　C. \(x^2\)　D. \(2y\)。

**R03-B** 对 \(f(x,y)=x^2y+3y\)，求 \(\nabla f(1,2)\)。提示：先写一般偏导，再代数值。

作答区：8

视频：02 Gradient。对照：Week 2 pp.28-29；Tutorial 1 p.4。

## R04 · Directional derivative 与 level curve

有了 gradient，还需说明往哪个方向走。对 unit direction \(u\)，\(D_u f=\nabla f\cdot u\)。在 gradient 非零的点，它垂直于经过该点的 level curve；沿 tangent direction 的一阶变化为 0。

![等高线、梯度与切向方向](assets/gradient-still.png)

**R04-A · MCQ** 在可微函数的 regular level curve 上，gradient 与切线的关系为：A. 平行　B. 垂直　C. 总是零　D. 必然相等。

**R04-B** \(f(x,y)=xy\)，在 \((2,3)\) 沿 unit vector \(u=(3/5,4/5)^T\) 的 directional derivative 是多少？再给出一个非零 tangent vector。

作答区：8

视频：02 Gradient。对照：Week 2 pp.29-31。

选看：[3Blue1Brown · Gradient descent](https://www.3blue1brown.com/lessons/gradient-descent/)：看 gradient 如何用于寻找较低的函数值。

## R05 · Hessian 与局部二次近似

Hessian 把二阶偏导放在 matrix 中，帮助我们看不同方向的弯曲。它不替代一阶变化：在非 stationary point 附近的一阶近似仍然有 gradient 项。

$$
f(a+h)\approx f(a)+\nabla f(a)^T h+\tfrac12 h^T H(a)h.
$$

**R05-A · MCQ** 某点 gradient 不为零，局部 Taylor approximation 一般必须包含：A. 常数项和一阶项　B. 只有二阶项　C. 只有常数项　D. 没有 gradient。

**R05-B** \(f=x^2+xy+2y^2\)。求 Hessian，并写出在 \((1,1)\) 附近、增量为 \((h,k)\) 的二次表达式。

作答区：8

对照：Week 2 pp.31-32、52-54；Week 3 pp.10-12。

## R06 · 无约束最优：先找，再分类

对于二阶连续可微函数的内部 local optimum，先解 \(\nabla f=0\) 得候选点，再看 Hessian。二元情况下 \(D=f_{xx}f_{yy}-f_{xy}^2\)：若 \(D>0\) 且 \(f_{xx}>0\) 是 local minimum；\(D>0,f_{xx}<0\) 是 local maximum；\(D<0\) 是 saddle；\(D=0\) 此测试无结论。

**R06-A · MCQ** 用二阶 Hessian 测试时 \(D=0\) 能说明：A. 一定 maximum　B. 一定 minimum　C. 测试无结论　D. 一定 saddle。

**R06-B** 找出并分类 \(f(x,y)=4x+6y-x^2-y^2\) 的 stationary point。说明为什么它也是 global maximum。

作答区：8

对照：Week 2 pp.50-55；Week 3 pp.10-12。

## R07 · Vector、dot product 与长度

Dot product 的输出是 scalar；它既可以逐项相乘后求和，也与夹角相联系。对非零向量，长度是 \(\|a\|=\sqrt{a^Ta}\)，把向量除以长度才能得到 unit vector。

**R07-A · MCQ** 两个非零 vector 的 dot product 为 0，说明它们：A. 平行　B. 垂直　C. 相同　D. 至少一个是零。

**R07-B** \(a=(2,-1)^T\)、\(b=(1,3)^T\)。求 \(a^Tb\)、\(\|a\|\) 和 \(a\) 的 unit direction。两向量夹角是 acute 还是 obtuse？

作答区：8

对照：Week 2 pp.7-8、21-25。

## R08 · Matrix multiplication：先看输入与输出

\(A\) 的第 \(j\) 列是 \(Ae_j\)，也就是第 \(j\) 个标准 basis vector 变换后的结果。乘法需要内侧维度相同；一般 \(AB\ne BA\)，因为两个变换的先后顺序可能改变结果。

**R08-A · MCQ** \(A\) 是 \(2\times3\)，\(B\) 是 \(3\times4\)。若相乘，\(AB\) 的大小是：A. \(2\times4\)　B. \(3\times3\)　C. \(4\times2\)　D. 无法相乘。

**R08-B** 令 \(A=\begin{pmatrix}1&2\\3&4\end{pmatrix}\)，\(B=\begin{pmatrix}0&1\\1&0\end{pmatrix}\)。计算 \(AB\) 与 \(BA\)，验证次序是否重要。

作答区：8

视频：01 Matrix 与 eigenvectors 的前半段。对照：Week 2 pp.14、26-27。

选看：[3Blue1Brown · Linear transformations and matrices](https://www.3blue1brown.com/lessons/linear-transformations/)：观察 matrix 对整个空间和基向量的作用。

## R09 · Determinant、inverse 与线性方程

Square matrix 的 determinant 不为 0 时，inverse 存在，并且 \(Ax=b\) 对每个 \(b\) 有唯一解。Determinant 为 0 只意味着不可能对每个右端都唯一求解；具体系统可能无解，也可能有无穷多解。

**R09-A · MCQ** 如果 \(\det A=0\)，\(Ax=b\) 必然：A. 无解　B. 恰好一个解　C. 可能无解或有无穷多解　D. 对所有 \(b\) 有解。

**R09-B** \(A=\begin{pmatrix}2&1\\1&1\end{pmatrix}\)，求 determinant、inverse，以及 \(A x=(3,2)^T\) 的解。

作答区：8

对照：Week 2 pp.37-38、44-49；Week 3 更新 notebook Class 5。

## R10 · Basis 与 coordinates

同一个 vector 可以用不同 basis 描述。若 \(Q\) 的列按顺序放新 basis vectors，则 \(x=Qz\)：\(z\) 是新坐标，\(x\) 是标准坐标。如果列为 orthonormal basis，\(Q^{-1}=Q^T\)，所以 \(z=Q^Tx\)。

**R10-A · MCQ** 一般可逆 matrix \(Q\) 都满足 \(Q^{-1}=Q^T\) 吗？A. 是　B. 否，必须有 orthonormal columns　C. 只要 determinant 非零就行　D. 只要是方阵就行。

**R10-B** \(q_1=(1,1)^T/\sqrt2\)、\(q_2=(-1,1)^T/\sqrt2\)。求 \(x=(2,0)^T\) 在 \((q_1,q_2)\) 下的 coordinates，并还原一次。

作答区：8

对照：Week 3 Readings pp.2-4；更新 notebook Class 5。

## R11 · 换 basis 后，同一个 map 的 matrix

先把新坐标变成旧坐标，做原变换，再把输出换回新坐标。因此若新 basis columns 组成 \(Q\)，同一 linear map 的新 matrix 是 \(Q^{-1}AQ\)。只有 \(Q\) orthogonal 时才能把 inverse 换成 transpose。

**R11-A · MCQ** 换 basis 时真正改变的是：A. 必然改变物理 vector　B. 同一个 map 的坐标表示　C. map 必然变成单位矩阵　D. determinant 必然改变。

**R11-B** 令 \(A=\begin{pmatrix}1&0\\0&3\end{pmatrix}\)，\(Q=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\)。求 \(Q^TAQ\)。

作答区：8

对照：Week 3 Readings pp.2-4；固定列 basis 约定。

## R12 · Eigenvalues 与 eigenvectors

若非零 vector \(v\) 满足 \(Av=\lambda v\)，它在变换后仍落在自己的 span 中，\(\lambda\) 是 eigenvalue。允许 \(\lambda=0\) 或负数；但 zero vector 不能作 eigenvector。先解 \(\det(A-\lambda I)=0\)，再为每个 eigenvalue 解 \((A-\lambda I)v=0\)。

![矩阵作用下两条eigenvector方向](assets/eigen-still.png)

**R12-A · MCQ** 下列哪一个不能是 eigenvector？A. \((1,0)^T\)　B. \((-1,2)^T\)　C. zero vector　D. \((3,3)^T\)。

**R12-B** 求 \(A=\begin{pmatrix}2&1\\1&2\end{pmatrix}\) 的两个 eigenvalues 和各自一个 eigenvector，并代回检验。

作答区：8

视频：01 Matrix 与 eigenvectors。对照：Week 3 完整 PDF pp.3-10。

选看：[3Blue1Brown · Eigenvectors and eigenvalues](https://www.3blue1brown.com/lessons/eigenvalues/)：观察保留自身方向的 vectors。

## R13 · Diagonalisation、matrix powers 与 inverse

若 \(A=Q\Lambda Q^{-1}\)，就有 \(A^n=Q\Lambda^n Q^{-1}\)：在 eigenbasis 中分别对每个 eigenvalue 取幂。Real symmetric matrix 可以正交对角化；不是所有 square matrix 都能对角化。所有 eigenvalues 非零时 inverse 才存在。

**R13-A · MCQ** 关于 real symmetric matrix，哪项正确？A. 一定可正交对角化　B. 一定所有 eigenvalues 正　C. 一定不可逆　D. 一定只有一个 eigenvalue。

**R13-B** 使用 R12 的 matrix，计算 \(A^3\) 与 \(A^{-1}\)。不需要重新把三张 matrix 逐个展开相乘；可用 eigenvalues 检查。

作答区：8

视频：01 Matrix 与 eigenvectors。对照：Week 3 完整 PDF pp.3-10、17。

## R14 · Projection 与 projector

将 \(b\) 沿非零 \(a\) 投影：先用 \(q=a/\|a\|\) 只留下方向，再用 \(P=qq^T\)。\(Pb\) 是 vector，\(q^Tb\) 是 scalar。Orthogonal projector 满足 \(P^2=P\) 且 \(P^T=P\)；一般 projector 不一定 symmetric。

![向量投影到一条直线](assets/projection-still.png)

**R14-A · MCQ** \(P^2=P\) 的意思是：A. 每个 vector 都不变　B. 投影结果再经过 P 不变　C. P 一定等于 I　D. P 一定可逆。

**R14-B** \(a=(2,1)^T\)、\(b=(3,4)^T\)。求 \(P\)、\(Pb\) 和 \(b-Pb\)，并验证剩余部分与 \(a\) 垂直。

作答区：8

视频：03 Projection。对照：Week 4 pp.9-10。

选看：[3Blue1Brown · Dot products and duality](https://www.3blue1brown.com/lessons/dot-products/)：复习 dot product 与投影的几何联系。

## R15 · Adjacency 与 matrix powers

这里固定 row = 起点、column = 终点：有从 \(i\) 到 \(j\) 的边时 \(A_{ij}=1\)。对 0/1 adjacency，\((A^2)_{ij}\) 统计从 \(i\) 出发、恰好两步到 \(j\) 的 walks 数量，不只是一个 yes/no。

**R15-A · MCQ** 在上述约定下，\((A^2)_{ij}=2\) 表示：A. 必有两条直接边　B. 恰好有两条两步 walks　C. 两步到达概率为 2　D. 没有路径。

**R15-B** 有向网络只有 \(1\to2\)、\(1\to3\)、\(2\to3\)。写出 \(A\) 和 \(A^2\)，并说出从 1 到 3 的两步路线。

作答区：8

对照：Week 3 完整 PDF pp.18-21；Week 4 pp.5-6。

## R16 · Transition matrix 与 stationary distribution

如果每行是“已知当前状态，下一步到各状态的概率”，它是 row-stochastic：entries 非负且每行和为 1。Row distribution 按 \(p_{t+1}=p_tT\) 更新。Stationary distribution \(\pi T=\pi\)，但存在 stationary distribution 不保证每个初始状态都收敛到它。

**R16-A · MCQ** 对 row-stochastic \(T\) 和 row distribution \(p_t\)，下一步是：A. \(Tp_t\)　B. \(p_tT\)　C. \(T^{-1}p_t\)　D. \(p_t+T\)。

**R16-B** \(T=\begin{pmatrix}0.8&0.2\\0.3&0.7\end{pmatrix}\)，\(p_0=(1,0)\)。求 \(p_1\) 与 stationary distribution。

作答区：8

对照：Week 4 pp.4、7-9；部分原例采用 column 约定，必须配合方向。

## R17 · Input-output：把经济问题写成线性系统

当 \(A\) 描述生产中间投入、\(d\) 是 final demand，简化模型写为 \(x=Ax+d\)，即 \((I-A)x=d\)。先检查矩阵维度，再解线性方程；还要看解是否符合非负产量等经济条件。

**R17-A · MCQ** 在 \(x=Ax+d\) 中，\(Ax\) 代表：A. final demand　B. 中间投入需求　C. total output 的 inverse　D. 一定为零。

**R17-B** \(A=\begin{pmatrix}0.2&0.1\\0.1&0.2\end{pmatrix}\)，\(d=(7,7)^T\)。求 \(x\)，并代回原关系。

作答区：8

对照：Week 4 pp.12-13。此处题目为新编简化模型。

## R18 · 多个 agents 的 first-order conditions

一个 agent 优化自己的 choice 时，暂把别人的 choice 固定。每个人分别写 FOC，再联立；这与直接最大化所有人 utility 之和是两种不同问题。写出 FOC 后仍要检查自己的 objective 是否满足所需的最优条件。

**R18-A · MCQ** Agent 1 选择 \(x\)，agent 2 选择 \(y\)。求 agent 1 的 FOC 应先对谁求偏导？A. \(x\)　B. \(y\)　C. 两人的 utility 和　D. 参数。

**R18-B** \(u_1=2x-\tfrac12x^2+\tfrac12xy\)，\(u_2=y-\tfrac12y^2+\tfrac12xy\)，各自选择实数 \(x,y\)。写出两个 FOC 并求同时成立的 \((x,y)\)。

作答区：8

对照：Week 3 Readings pp.7-9；Week 4 pp.11-12。

## R19 · Equality constraint 与 Lagrange

最大化 \(f(x,y)\) 且 \(g(x,y)=0\)，只允许沿 constraint 移动。在 regular interior candidate，\(\nabla f=\lambda\nabla g\)。选 \(\mathcal L=f-\lambda g\)，求两个 choice derivatives 和 constraint；得到候选后仍需判断类型和边界。

![约束线与等高线相切](assets/lagrange-still.png)

**R19-A · MCQ** 对 regular equality-constrained optimum，正确的必要条件是：A. 一定 \(\nabla f=0\)　B. \(\nabla f=\lambda\nabla g\)　C. 一定 \(\lambda=0\)　D. 一定没有边界。

**R19-B** 最大化 \(u=xy\)，约束 \(x+y=6\)、\(x,y\ge0\)。使用 \(\mathcal L=xy-\lambda(x+y-6)\) 求候选及 \(\lambda\)，再比较 endpoints。

作答区：8

视频：04 Lagrange。对照：Week 4 pp.13-16。

## R20 · 可行域与边界：FOC 后还要做什么？

FOC 找的是满足所用条件的候选，不会自动告诉我们是 maximum 还是 minimum。变量有非负或其他范围时，内点条件可能不覆盖边界；应把可行边界单独纳入比较。

**R20-A · MCQ** Lagrange equations 给出一个 regular stationary candidate 后，可以立刻断言它是 maximum 吗？A. 可以　B. 不可以，仍需分类并检查边界　C. 只看 multiplier 正负即可　D. 不需要核对约束。

**R20-B** 在 \(x+y=2\)、\(x,y\ge0\) 上考察 \(f=x^2+y^2\)。找出内部 stationary candidate，并比较它和两个 endpoints，确定 global minimum 与 maximum。

作答区：8

对照：Week 3 Readings pp.9-11 的 feasible domain；Week 4 pp.13-16。

## R21 · 常见函数与 chain rule

遇到复合函数时，先看外层对内层的变化，再乘内层对变量的变化；log 的 argument 仍要正。多元函数求偏导时，其余变量按常数处理。

**R21-A · MCQ** \(d(e^{3x})/dx\) 等于：A. \(e^{3x}\)　B. \(3e^{3x}\)　C. \(3e^x\)　D. \(e^{3x}/3\)。

**R21-B** 对 \(f(x,y)=\log(x^2+y^2)\)，写出 domain，并求 \(\nabla f(1,1)\)。

作答区：8

对照：Week 1 Tutorial 1 pp.3-4；Week 2 pp.28-29。

## R22 · 三阶 determinant 与 cofactors

面对 \(3\times3\) determinant，可以先找零多的行或列展开。Minor 是删去对应行、列后的 determinant；cofactor 要再乘 \((-1)^{i+j}\)。

**R22-A · MCQ** \(C_{ij}\) 与 minor \(M_{ij}\) 的关系是：A. \(C_{ij}=(-1)^{i+j}M_{ij}\)　B. 总相等　C. 总相反　D. 一定为零。

**R22-B** 给定以下 matrix，求其 determinant 与 cofactor \(C_{12}\)。

$$
A=\begin{pmatrix}1&2&0\\3&1&0\\0&0&2\end{pmatrix}.
$$

作答区：8

对照：Week 2 pp.44-49；Week 3 更新 notebook Class 5。

## R23 · Quadratic form 的 symmetric part

在 \(x^TRx\) 中，\(R\) 的 antisymmetric part 不贡献函数值。计算 gradient 和 Hessian 时，可以先用 \((R+R^T)/2\) 表示同一个 quadratic form；这也帮我们认清 Hessian 的结构。

**R23-A · MCQ** 若实矩阵 \(K^T=-K\)，对任意实 vector \(x\)，\(x^TKx\) 等于：A. 0　B. 1　C. \(\|x\|\)　D. 一定大于 0。

**R23-B** 给定 \(R=\begin{pmatrix}2&3\\-1&4\end{pmatrix}\)，求其 symmetric part，并把 \(x^TRx\) 写成 \(x_1,x_2\) 的多项式。

作答区：8

对照：Week 3 Readings pp.7-9；Week 3 完整 PDF pp.13-16。

## R24 · Production：应用 gradient 与 Hessian

经济模型题先确定 inputs 的 domain 和参数含义，然后写利润、求 FOC、判断候选。函数对正投入严格凹时，内部 stationary point 是该区域的 global maximum；若允许零投入，还要考虑边界。

**R24-A · MCQ** 两种投入的利润在内部的 stationary candidate，一般先解：A. 两个 partial derivatives 同时为 0　B. 只有一个偏导为 0　C. determinant 必为 0　D. 两个投入必须相等。

**R24-B** \(\pi(k,l)=6(kl)^{1/3}-2k-2l\)，\(k,l\ge0\)。求正投入的 stationary candidate，说明是否为 maximum，并比较边界。

作答区：8

对照：Week 2 pp.57-59；Week 3 Readings pp.6-7。新编参数。

## R25 · Securities：payoff matrix 的维度

将每种 state 的每种 security payoff 放进 matrix \(X\)：行是 state，列是 security。Holding vector \(h\) 给出持仓，则 \(Xh\) 是各 state 的总 payoff；row probability vector \(p\) 与它相乘得到 expected payoff。

**R25-A · MCQ** 若 \(p\) 是 state probabilities、\(Xh\) 是各 state payoff，\(pXh\) 是：A. expected payoff　B. 一定是 expected utility　C. security 数量　D. 协方差矩阵。

**R25-B** \(X=\begin{pmatrix}2&0\\0&3\end{pmatrix}\)，\(h=(1,2)^T\)，\(p=(1/4,3/4)\)。求每个 state 的 payoff 和 expected payoff。

作答区：8

对照：Week 2 p.10；Week 3 Readings pp.9-11。新编参数；payoff 不等于收益率或 expected utility。

## R26 · 零 eigenvalue 与 partial inverse

零 eigenvalue 说明 matrix 把某个非零方向压到零，因此普通 inverse 不存在。若题目明确要求 Moore-Penrose pseudoinverse，对 diagonal matrix 可以对非零对角元素取倒数，零仍留零；不能把它写成普通 inverse。

**R26-A · MCQ** Square matrix 有一个 eigenvalue 为 0，那么它：A. 必不可逆　B. 必可逆　C. 必为零矩阵　D. eigenvectors 都为零。

**R26-B** 求 \(A=\operatorname{diag}(3,0)\) 的 Moore-Penrose pseudoinverse \(A^+\)。分别计算 \(A^+(3,0)^T\) 和 \(A^+(0,1)^T\)，并说明第二个方向发生什么。

作答区：8

对照：Week 3 完整 PDF pp.3-4、17 的 eigenvalue 与 inverse 主题；Moore-Penrose pseudoinverse 为补充，具体记号与定义需以题目为准。


## R27 · Matrix series 与 matrix exponential

Scalar 的 geometric series 也可以推广到 matrix，但必须检查 convergence。例如当 spectral radius \(\rho(A)<1\) 时，\(I+A+A^2+\cdots=(I-A)^{-1}\)。对 diagonal matrix，matrix exponential 直接对每个 diagonal element 取 exponential。

**R27-A · MCQ** 哪个条件足以保证 geometric matrix series 收敛？A. \(\rho(A)<1\)　B. 只有 \(\det(I-A)\ne0\)　C. 只有 \(A\) 是方阵　D. 任意 eigenvalue 均大于 1。

**R27-B** \(A=\operatorname{diag}(1/2,-1/4)\)。求 \((I-A)^{-1}\) 与 \(e^A\)。

作答区：8

对照：Week 3 完整 PDF p.17。这里的 matrix exponential 作为课程内容加固，不要求证明收敛定理。

## R28 · Fractional powers 与条件

若 real symmetric matrix 是 positive definite，就存在唯一的 real symmetric positive definite square root。用 orthogonal eigenbasis 可以分别对正 eigenvalues 取平方根；若要负次幂，还要求对应 eigenvalues 非零。

**R28-A · MCQ** Real symmetric positive definite matrix 的 principal square root 是：A. real symmetric positive definite　B. 一定是零矩阵　C. 一定等于原矩阵　D. 不存在。

**R28-B** \(A=\operatorname{diag}(9,4)\)。求 principal \(A^{1/2}\) 与 \(A^{-1/2}\)，并用平方与相乘检查。

作答区：8

对照：Week 3 完整 PDF pp.2、17。此处限制到 positive definite，避免把实数平方根推广到所有矩阵。

## R29 · 三变量 Hessian 与 eigenvalue signs

对于三变量，先求 candidate，再看 symmetric Hessian 的全部 eigenvalue signs。全正为 local minimum，全负为 local maximum，正负都有为 saddle；若出现零，单靠这个二阶测试不能下结论。不要照搬二维 determinant 的正负规则。

**R29-A · MCQ** 三元 stationary point 的 Hessian eigenvalues 为 \(2,-1,3\)。该点是：A. saddle　B. maximum　C. minimum　D. 单靠这些信息无结论。

**R29-B** 求 \(f(x,y,z)=x^2+y^2-z^2\) 的 stationary point、Hessian 和分类。

作答区：8

对照：Week 2 pp.53-55；Week 3 完整 PDF pp.10-12。

## R30 · Closed walks 与 trace

沿用 row = 起点、column = 终点的 adjacency 约定。\((A^m)_{ii}\) 数从 node \(i\) 出发并在恰好 \(m\) 步回到 \(i\) 的 walks；trace 把各个起点的数量加起来。

**R30-A · MCQ** 对 0/1 adjacency，\(\operatorname{tr}(A^3)\) 统计：A. 三步 closed walks，按起点计数　B. 只有直接边数　C. 所有三步 walks　D. 一定是 probability。

**R30-B** 三个 nodes 构成有向圈 \(1\to2\to3\to1\)。写 \(A\)，求 \(A^3\) 和 \(\operatorname{tr}(A^3)\)，解释数字 3。

作答区：8

对照：Week 3 完整 PDF pp.18-21；Week 4 pp.5-8。

## R31 · Market equilibrium：方程先说对话

市场均衡要求 quantity demanded 等于 quantity supplied。可以先用 substitution，也可以固定变量次序，将系统写成 \(Az=b\)。Determinant 非零保证代数上唯一；经济含义还要看 price 和 quantity 是否在可接受范围。

**R31-A · MCQ** 若均衡系统的方阵 determinant 非零，能保证：A. 唯一代数解　B. 解一定经济上可行　C. 所有参数都为正　D. 一定没有解。

**R31-B** 需求 \(q_d=12-2p\)，供给 \(q_s=3+p\)。求 equilibrium price 和 quantity，并把方程按未知量 \((p,q)\) 写成 matrix system。

作答区：8

对照：Week 2 pp.16-18。数字为新编。

## R32 · Linear independence、rank 与 kernel

一组 vectors linearly independent，意思是只有所有系数都为 0 的线性组合能得到 zero vector。Matrix 的 rank 是 column space 的维数；kernel 包含所有被该 matrix 映到 0 的输入。

**R32-A · MCQ** 下列哪项表明一组 vectors linearly dependent？A. 存在不全为 0 的系数使其线性组合为 0　B. 只有全零系数才能组合为 0　C. 每个 vector 都非零　D. 每个 vector 都有两个分量。

**R32-B** \(A=\begin{pmatrix}1&2\\2&4\end{pmatrix}\)。求 rank 和 kernel 的一个 basis，并说明 \(Ax=0\) 是否只有零解。

作答区：8

对照：Week 2 pp.24-27、44-46；Week 3 Readings pp.2-4。

## R33 · Outer product：从两个 vectors 造 matrix

\(a^Tb\) 是 scalar，而 \(ab^T\) 是 matrix。后者作用在 \(v\) 上时，先得到 scalar \(b^Tv\)，再乘 vector \(a\)：\((ab^T)v=a(b^Tv)\)。这与 projection 用到的 \(qq^T\) 是同一种操作。

**R33-A · MCQ** 若 \(a,b\in\mathbb R^2\) 都写作 column vectors，\(ab^T\) 的类型是：A. \(2\times2\) matrix　B. scalar　C. \(1\times2\) row　D. 无法计算。

**R33-B** \(a=(1,2)^T\)、\(b=(3,-1)^T\)、\(v=(2,1)^T\)。求 \(ab^T\) 与 \((ab^T)v\)，并用先算 \(b^Tv\) 的方法核对。

作答区：8

对照：Week 3 更新 notebook Class 5 的 outer product；Week 4 pp.9-10。


## 答案与简短核对 · R01-R05

**R01-A** A，log argument 必须严格正。 **R01-B** \([-1,2)\cup(2,\infty)\)；平方根要求 \(x\ge-1\)，分母要求 \(x\ne2\)。

**R02-A** C。 **R02-B** \(\pi'(x)=12-2x=0\) 得 \(x=6\)；\(\pi(x)=36-(x-6)^2\)，故 global maximum 为 36。

**R03-A** B。 **R03-B** \(f_x=2xy\)，\(f_y=x^2+3\)，故 \(\nabla f(1,2)=(4,4)^T\)。

**R04-A** B。 **R04-B** \(\nabla f(2,3)=(3,2)^T\)，所以 \(D_u f=9/5+8/5=17/5\)。可取 tangent \((2,-3)^T\)，因为与 gradient 的 dot product 为 0。

**R05-A** A。 **R05-B** \(H=\begin{pmatrix}2&1\\1&4\end{pmatrix}\)。二次表达式为 \(4+3h+5k+h^2+hk+2k^2\)，本题是 quadratic，所以等式精确成立。

## 答案与简短核对 · R06-R10

**R06-A** C。 **R06-B** \((x,y)=(2,3)\)，Hessian 为 \(-2I\)，negative definite，是 strict local maximum；配方 \(f=13-(x-2)^2-(y-3)^2\) 表明它也是 global maximum。

**R07-A** B。 **R07-B** \(a^Tb=2-3=-1\)，\(\|a\|=\sqrt5\)，unit direction 为 \((2,-1)^T/\sqrt5\)。Dot product 为负，夹角 obtuse。

**R08-A** A。 **R08-B** \(AB=\begin{pmatrix}2&1\\4&3\end{pmatrix}\)，\(BA=\begin{pmatrix}3&4\\1&2\end{pmatrix}\)，故不相等。

**R09-A** C。 **R09-B** \(\det A=1\)，\(A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}\)，因此 \(x=(1,1)^T\)；代回得 \((3,2)^T\)。

**R10-A** B。 **R10-B** 新 coordinates 为 \((\sqrt2,-\sqrt2)^T\)；\(\sqrt2q_1-\sqrt2q_2=(2,0)^T\)。

## 答案与简短核对 · R11-R15

**R11-A** B。 **R11-B** \(Q^TAQ=\begin{pmatrix}2&1\\1&2\end{pmatrix}\)。可用 trace 和 determinant 检查：两者仍为 4 和 3。

**R12-A** C。 **R12-B** eigenvalues 为 3 和 1；对应 eigenvectors 可取 \((1,1)^T\)、\((1,-1)^T\)，代入分别得到原 vector 的 3 倍和 1 倍。

**R13-A** A。 **R13-B** \(A^3=\begin{pmatrix}14&13\\13&14\end{pmatrix}\)，\(A^{-1}=\tfrac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\)。

**R14-A** B。 **R14-B** \(P=\tfrac15\begin{pmatrix}4&2\\2&1\end{pmatrix}\)，\(Pb=(4,2)^T\)，\(b-Pb=(-1,2)^T\)；\(a^T(b-Pb)=-2+2=0\)。

**R15-A** B。 **R15-B**

$$
A=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix},\qquad A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}.
$$

唯一两步路线为 \(1\to2\to3\)；直接边 \(1\to3\) 是一步，不计在这里。

## 答案与简短核对 · R16-R20

**R16-A** B。 **R16-B** \(p_1=(0.8,0.2)\)；设 \(\pi=(a,1-a)\)，由 \(a=0.8a+0.3(1-a)\) 得 \(\pi=(0.6,0.4)\)。

**R17-A** B。 **R17-B** \(x=(10,10)^T\)，因为 \(Ax=(3,3)^T\)，再加 \(d=(7,7)^T\) 恰为 \(x\)。

**R18-A** A。 **R18-B** FOCs 为 \(2-x+y/2=0\)、\(1-y+x/2=0\)；联立得 \((x,y)=(10/3,8/3)\)。两人的 own second derivative 均为 \(-1\)，各自对自己的 choice 是严格凹函数。

**R19-A** B。 **R19-B** FOCs 为 \(y-\lambda=0\)、\(x-\lambda=0\)、\(x+y=6\)，得 \(x=y=\lambda=3\)，utility 为 9；两个 endpoints 的 utility 都是 0，因此这是 global maximum。

**R20-A** B。 **R20-B** 代入 \(y=2-x\)：\(f=x^2+(2-x)^2\)。内部 candidate \((1,1)\) 的值为 2，是 global minimum；\((0,2)\)、\((2,0)\) 的值均为 4，是 global maxima。

## 答案与简短核对 · R21-R26

**R21-A** B。 **R21-B** domain 为 \((x,y)\ne(0,0)\)，\(\nabla f=(2x,2y)^T/(x^2+y^2)\)，因此在 \((1,1)\) 等于 \((1,1)^T\)。

**R22-A** A。 **R22-B** \(\det A=2(1-6)=-10\)；删去第一行第二列得到 minor \(6\)，因此 \(C_{12}=-6\)。

**R23-A** A。 **R23-B** symmetric part 为 \(\begin{pmatrix}2&1\\1&4\end{pmatrix}\)，\(x^TRx=2x_1^2+2x_1x_2+4x_2^2\)。

**R24-A** A。 **R24-B** 正投入 FOCs 为 \(2k^{-2/3}l^{1/3}=2\)、\(2k^{1/3}l^{-2/3}=2\)，解得 \(k=l=1\)。此点 Hessian 为 \(\begin{pmatrix}-4/3&2/3\\2/3&-4/3\end{pmatrix}\)，negative definite。生产项在非负象限 concave，利润因此 concave；边界上利润不超过 0，而此点利润为 2，所以是 global maximum。

**R25-A** A。 **R25-B** \(Xh=(2,6)^T\)，\(pXh=\tfrac14(2)+\tfrac34(6)=5\)。

**R26-A** A。 **R26-B** \(A^+=\operatorname{diag}(1/3,0)\)，对应输出分别为 \((1,0)^T\) 与 \((0,0)^T\)。第二个方向是 kernel，原矩阵已经丢失该方向的信息，pseudoinverse 不能恢复它。

## 答案与简短核对 · R27-R33

**R27-A** A。 **R27-B** \((I-A)^{-1}=\operatorname{diag}(2,4/5)\)，\(e^A=\operatorname{diag}(e^{1/2},e^{-1/4})\)。

**R28-A** A。 **R28-B** \(A^{1/2}=\operatorname{diag}(3,2)\)，\(A^{-1/2}=\operatorname{diag}(1/3,1/2)\)。前者的平方是 \(A\)，两者相乘为 \(I\)。

**R29-A** A。 **R29-B** 唯一 stationary point 为 \((0,0,0)\)，\(H=\operatorname{diag}(2,2,-2)\)。正负 eigenvalues 同时存在，因此是 saddle。

**R30-A** A。 **R30-B**

$$
A=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix},\qquad A^3=I,\qquad\operatorname{tr}(A^3)=3.
$$

三个起点都各有一条三步回到原点的 walk；同一个有向圈按三个不同起点计入三次。

**R31-A** A。 **R31-B** \(12-2p=3+p\) 得 \(p=3\)、\(q=6\)。Matrix system 为

$$
\begin{pmatrix}2&1\\-1&1\end{pmatrix}\begin{pmatrix}p\\q\end{pmatrix}=\begin{pmatrix}12\\3\end{pmatrix}.
$$

**R32-A** A。 **R32-B** 两列成比例且非零，rank 为 1。Kernel 满足 \(x_1+2x_2=0\)，可取 basis \((-2,1)^T\)；齐次方程有无穷多解。

**R33-A** A。 **R33-B**

$$
ab^T=\begin{pmatrix}3&-1\\6&-2\end{pmatrix},\qquad (ab^T)v=\begin{pmatrix}5\\10\end{pmatrix}.
$$

核对：\(b^Tv=3(2)-1=5\)，因此 \(a(b^Tv)=(5,10)^T\)。
