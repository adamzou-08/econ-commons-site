# PRACTICE · ECON0010 Week 7

每题标了来源：「原件练习」= Frank notebook 里的 Exercise / Exploration Task；「改编」= 在原件基础上改了数或问法；「原创」= 新出的题。答案在 `ANSWERS.md`，题号一一对应。

---

**Q1**（U1 · 改编自 F[052]–F[060] Exploration Task 1）
两个人，$\sigma_j=\pm1$，网络 $A=\begin{pmatrix}0&A_{12}\\A_{21}&0\end{pmatrix}$，$A_{ij}\in\{+1,0,-1\}$，允许 $A_{12}\ne A_{21}$。
(a) 一共有几种网络？
(b) 对 $A_{12},A_{21}$ 都不为 0 的四种网络，列出 4 种意见分布的 $u_S=\sigma\cdot A\cdot\sigma$ 和个人满意度 $u_j=\sigma_j(A\sigma)_j$。
(c) 哪些网络有稳定状态（没人能靠单独翻转变好）？哪些没有？
提示：令 $s=\sigma_1\sigma_2$（一致为 $+1$），$u_1=A_{12}s$，$u_2=A_{21}s$。

**Q2**（U1 · 改编自 F[069]–F[076] Exploration Task 2）
$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，现在每人可以选 $\sigma_j\in\{-1,0,+1\}$（0 = 中立）。
(a) 列出 9 种意见分布的 $u_S$。
(b) $(0,0)$ 是稳定状态吗？它和 $(1,1)$ 的稳定有什么区别？
提示：对方是 0 时，你怎么选满意度都一样。

**Q3**（U2 · 原创）
$\frac{d}{dt}\vec x=A\vec x+\vec b$，$A=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}$，$\vec b=\{1,1\}$，$\vec x[0]=\{3,1\}$。
(a) 求稳态 $\vec x_s$。
(b) 求 $A$ 的特征值、特征向量，写出 $\vec x[t]$。
(c) 稳态稳定吗？$t=1$ 时 $\vec x$ 是多少（保留三位小数）？
提示：先把 $\vec x[0]-\vec x_s$ 拆到两个特征向量上。

**Q4**（U3 · 原创）
同一个 $A$ 和 $\vec b$，改成差分方程 $\vec x[t+1]-\vec x[t]=A\vec x[t]+\vec b$，$\vec x[0]=\{3,1\}$。
(a) 求 $\mathbb I+A$ 的特征值，写出 $\vec x[t]$。
(b) 直接迭代算 $\vec x[1],\vec x[2]$，和 (a) 对照。
(c) 稳定吗？和 Q3 比，为什么同一个 $A$ 结论不同？
(d) 把方程改成 $\vec x[t+1]-\vec x[t]=h(A\vec x[t]+\vec b)$（$h>0$ 是步长）。$h$ 在什么范围内稳态稳定？
提示：$h A$ 的特征值是 $h a_j$。

**Q5**（U4 · 原件练习 F[418]、F[425]、F[430]、F[454]、F[463]、F[521]）
$\vec K[\vec f]=\{f_1^2-6f_1f_2+4f_2^2,\ f_1f_2+f_2-3f_1-3\}$。
(a) 求所有 stationary states $\vec f_*$（写精确值）。
(b) 写出 Jacobian $J=\nabla\otimes\vec K$（Frank 的排法）。
(c) 对每个稳态求 $J$ 的特征值，分别按微分方程 $\frac{d}{dt}\vec f=\vec K[\vec f]$ 和差分方程 $\vec f[t+1]-\vec f[t]=\vec K[\vec f[t]]$ 分类。
(d) 哪个稳态的特征值是复数？附近的解长什么样？
提示：第二个分量可以因式分解。

**Q6**（U4/U5 · 原件练习 F[450]）
某个稳态处 $J=\begin{pmatrix}0&1/3\\-1/2&0\end{pmatrix}$。
(a) 证明特征值是纯虚数。
(b) 如果系统是微分方程，稳态是哪一类？如果是差分方程呢？

**Q7**（U5 · 原件练习 F[452]、F[501]）
(a) $z_1=3+2i$，$z_2=2-3i$，求 $|z_1|$、$|z_2|$、$z_1z_2$。
(b) 把 $e^{-t/4+2it}$ 写成实数指数和三角函数的形式。

**Q8**（U5 · 改编自 F[466]–F[519]）
$\ddot x=-\omega^2x+c_0$，取 $\omega=2$，$c_0=8$。
(a) 化成 $\frac{d}{dt}\vec z=M\vec z+\vec c$，写出 $M,\vec c$。
(b) 手算 $M^{-1}$，求稳态 $\vec z_*$。
(c) 解是 $x[t]=x_*+a\cos2t+b\sin2t$ 时，$\vec z[0]$ 是什么？

**Q9**（U4 · 原创）
两家咖啡店 $\vec K[x,y]=\{x(2-x-y),\ y(3-x-2y)\}$（U4 情景）。
(a) 在共存稳态 $(1,1)$，把方程改成每周调整一次的差分方程 $\vec f[t+1]-\vec f[t]=\vec K[\vec f[t]]$。稳定吗？
(b) 如果每周只调整一半，$\vec f[t+1]-\vec f[t]=\tfrac12\vec K[\vec f[t]]$，$(1,1)$ 稳定吗？
提示：只需要 $(1,1)$ 处 $J$ 的特征值 $-0.382,\ -2.618$。
