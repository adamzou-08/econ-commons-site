# ECON0010 Week 6 · Frank × AMET 范围与题型对照

2026/27 · Simple dynamical systems。按 2026-10-17 保存的 Moodle 导出 pp.10-11、Frank Week 6 的 36 页和 AMET v2.0 正文核对。下文均使用原 PDF 页码。U 是授课单元，Q 是本包的原创练习。表中的 Frank 练习号来自讲义，和本包 Q 编号各自独立。

| Frank 位置 | AMET 对应内容 | 课堂处理与做题方法 |
| --- | --- | --- |
| p.1 封面、p.2 上半图与动机 | §4.1 pp.85-87 | 用一个资本存量问题开场。先分清 stationary state 和到达它的路径。封面与课程信息留作来源。 |
| Reading 11，pp.2-5，练习 1-5（隐函数、isoquant、vector field、零点、gradient test） | §3.1.3 pp.60-62、§3.4 pp.69-70 | U1 / Q01。沿约束做 total derivative，检查分母和所在分支。按分量写 Jacobian，在区域内核对交叉偏导。 |
| Class 11，p.5 末至 p.11 上半（对称矩阵 characteristic equation、eigenvectors、normalisation、outer products、inverse、powers、matrix exponential） | §§2.8-2.11 pp.41-52 | U4 / Q04。保留 Frank 明示可考的手算步骤及 workings box 要点。Mathematica 展开是检查手算的示范。 |
| Class 11，p.11 后半至 p.15（ER networks、communities、in/out-degree、Katz/eigenvector centrality、opinion 示例、代码与图） | §2.2 pp.18-20 与 §11.1.6 pp.242-243 支持矩阵乘积、逆、matrix geometric series。同一套 ER/Katz 建模正文未找到。 | 部分重合。通用矩阵方法由 U4/U7 覆盖。Frank p.11 明示本段计算和模型展示非考项，作备查。 |
| Reading 12，p.15 末至 p.17 上半，练习 6-8（向量场一阶近似） | §2.7 pp.38-40、§3.2 pp.62-64、§3.4 pp.69-70 | U1 / Q01。明确 Jacobian 行列约定，用 \(v(x_0)+J(x_0)h\) 近似，说明 \(v=\nabla f\) 时 \(J\) 就是 Hessian。 |
| Class 12 §1，pp.17-20，练习 9-10（comparative statics、单个与多个参数） | §2.7 pp.38-40、§11.1.5 pp.241-242 | 单参数的系统题 U2 / Q02。找基点、固定其他参数、解 \(J_x x_b=-G_b\)。p.18 明示同时处理多个 exogenous parameters 的版本不考，留作背景。 |
| Class 12 §2，pp.20-21，练习 11-15（预算 multiplier、envelope） | §§7.1-7.2 pp.152-155 | U3 / Q03。写 Lagrangian 的符号约定，从当下 \(\lambda^*\) 读 \(V'(B)\)，用直接算出的 value function 验算。Frank 说 general envelope theorem 推导不要求，可能考应用。 |
| Class 12 §3，pp.22-23，练习 16-18（术语、步长、降阶） | §4.1 pp.85-87、§4.2.2 p.91、§4.2.4 pp.93-94 | U5/U6/U8 / Q05/Q06/Q09。先分类，比较有限步长与导数，定义 state \((y,y')^\mathsf T\) 并写初值。 |
| 同节 pp.23-24，练习 19-22（scalar difference 与 scalar ODE） | §§4.2.1-4.2.3 pp.88-93、§8.5 pp.196-197 | U5/U6 / Q05/Q06。解平衡、减去平衡、求 deviation、用初值定常数，区分 \(\lvert 1+a\rvert<1\) 和 \(a<0\)。 |
| 同节 pp.24-26，练习 23-32（vector difference/ODE，\(I+A\) 的幂、\(e^{tA}\)、对称谱） | §§2.9-2.11 pp.44-52、§4.3 pp.95-99、§8.6 pp.198-200 | U4/U7 / Q04/Q07/Q08。先解 \(Ax_s=-b\)，再按初始偏差做 eigendecomposition。分别在 \(n=0\)、\(t=0\) 和原更新规则 / ODE 验算。 |
| 同节 pp.26-30，练习 33-40（迭代、pseudo-code、精确与数值解、轨迹、非对称矩阵的 eigenvalues） | §4.2.1 pp.88-89、§4.3 pp.95-98 核对离散更新，§4.2.2 p.91 核对步长，§8.6 pp.198-200 核对精确解，§2.8.1 pp.43-44 核对特征多项式 | U6/U7/U9 / Q06/Q08/Q10。AMET 支持递推和有限差分，Frank 补足 pseudo-code 的考试形式。前向 Euler 用这两项共同的关系推出来。Frank 说不要求编写数值求解程序。Mathematica 的命令细节与非对称系统的一般解析解留作背景。 |
| Class 12 §4，pp.31-34，练习 41-45（opinion 动态、critical mode、gradient learning） | §4.3 pp.95-99、§4.5 p.108、§8.6 pp.198-200 | U10 / Q12。按两份材料共有的做法计算线性系统的 steady state、mode 与 step-size 条件。Frank 的 Katz 指标、ER 数值实验和 LLM 类比单列为原章背景。 |
| §4，pp.34-35，练习 46-47（Solow、logistic harvest） | §4.1.1 p.87 的 stationary state、§4.6.1 pp.109-110 的 logistic equation、§11.1.7 pp.243-244 的增长例子 | U10 / Q11。Solow 背景从 Frank 来，用共同的 \(g(x)=0\) 方法。Logistic 模型同时有 AMET 对照。区分 0 根与正根，检查可行条件。 |
| p.36，练习 48（从 stationary condition 或 FOC 做 comparative statics） | §2.7 pp.38-40、§11.1.5 pp.241-242、§4.6.1 pp.109-110 | U2/U10 / Q02/Q11。用 Jacobian 或 scalar 隐式导数算一个参数改变的影响，报告局部性。Frank 写明单参数、多 endogenous variables 可作为小问。 |

## Moodle 的十项 Week 6 主题

| Moodle p.10 | 授课位置 | 练习 |
| --- | --- | --- |
| Linear difference equations of a single component | U5 | Q05 |
| Homogeneous vs inhomogeneous equations | U5 / U6 | Q05 / Q06 |
| Stationary states | U5 / U6 / U7 | Q05-Q08 |
| Systems of linear difference equations | U7 | Q07 |
| From difference to differential equation | U6 | Q06 |
| Linear differential equations of a single component | U6 | Q06 |
| Systems of linear differential equations | U7 | Q08 |
| Higher-order differential equations | U8 | Q09 |
| Numerical vs exact solutions | U9 | Q10 |
| Examples and applications | U10 | Q11-Q12 |

十项周目标均已定位到 Frank 正文、AMET 的共同知识或方法，以及对应练习。Week 6 notes 同时包含 Week 5 的课堂补讲，保留显式可考方法。Moodle p.10 明示 Tutorial Sheet 3 是 Weeks 4-5 加先备工具，Problem Set 1 是 Weeks 1-4。因此 Week 6 方法用 Frank 本讲义练习校准，本轮未取得覆盖 Week 6 的正式试卷或评分样本。做题覆盖与实际试卷范围分别记录。

## 影响计算的原页核对

- Frank p.16 的 Jacobian 按输入成行、输出成列排列。课内统一用列向量，\(J_{ij}=\partial v_i/\partial x_j\)，所以是该页的转置。\(J\) 对称须在整个相关区域成立，且从它推出全局 potential 时要检查定义域（例如 simply connected 开集以及 \(C^1\)）。只在一个点检验对称不够。
- Frank p.24 的 \(-2<a<0\) 对应所有初值的 deviation 都趋零。如果已经从 stationary state 起步，不能靠这一条轨迹倒推出 \(a\) 的范围。两份材料有 \(+b\) 和 \(-b\) 的写法。授课先从变化等于零列式。
- Frank p.27 第一次更新应使用 \(g(0,f_0)\)。p.28 的 Sol3 代码把印出的 \(Af+g\) 写成 \(-Af+g\)，且该页标题的 scalar 例子实际是 constant state coefficient 加 time-dependent forcing。按题面从旧状态一次性更新所有分量。
- Frank pp.31-34 的 opinion 例子从 \(\dot\sigma=\gamma[\eta-(R-\zeta A)\sigma]\) 出发。p.34 的 stationary 公式漏写 inverse。近零 eigenvalue 的 mode 只有在 forcing 在该方向有非零投影时才会出现 \(1/m\) 的发散。若分析个体 utility 沿博弈均衡的变化，其他人的反应一般仍应计入 chain rule。这里用原模型支持已确认的线性代数和动态方法。
- AMET pp.97-98、198-200 的通式按原方程复算。奇异 \(A\) 时先查 \(Ax_s=-b\) 是否相容，不能直接删去 \(0\) eigenvalue 所在方向。零模式有非零 forcing 时可能产生 drift。
