---
title: "密码学原理｜Solution for Midterm 2025"
description: "密码学原理 期中答案与解析。"
pubDate: 2026-12-08
course: "密码学原理"
courseSlug: "cryptography"
category: "期中答案与解析"
year: 2025
originalName: "Solution for Midterm 2025.pdf"
fileUrl: "/materials/cryptography/solution-for-midterm-2025.pdf"
previewUrl: "/materials/cryptography/solution-for-midterm-2025.pdf"
fileFormat: "pdf"
pageCount: 16
textMode: "full"
knowledgeTags:
  - "完美保密"
  - "密码协议"
---
## 第 1 页

<div class="paper-text">
<p>2025 期中试卷讲解 Assistants Nanjing University Assistants (CS@NJU) 1 / 16</p>
</div>

## 第 2 页

<div class="paper-text">
<p>期中试卷讲解- Q1 Q1 (10 points) 1) 什么是柯克霍夫准则(Kerckhoff’s Principle)？（5 分） 2) 请举出一个完美保密的加密算法的例子。为什么实际生活中，人们通 常不会使用完美保密加密算法来保护数据？（5 分） 1) Kerckhoff’s Principle: The cipher method must not be required to be secret, and it must be able to fall into the hands of the enemy without inconvenience. 2) 完美保密举例: One-time pad (一次一密): 密钥长度= 明文长度；密 钥是真随机且只能使用一次；加密按位异或。 不常用的原因： 密钥管理困难：每次通信需要共享与消息等长的随机密钥，且不能 重用； 密钥分发问题：安全传送大密钥需要安全信道； 存储与带宽开销大：传输和存储密钥的成本高。 Assistants (CS@NJU) 2 / 16</p>
</div>

## 第 3 页

<div class="paper-text">
<p>期中试卷讲解- Q2 Q2 (10 points) 若g,h 都是可忽略函数，则以下哪些函数f 一定是可忽略的 (negligible)？请直接给出结论，不需要说明理由。（10 分） 1 f(n) = (logn)−logn ( )−1 2 f(n) = (Cc n)−1 = n! c!(n−c)! { ( n 3 ) , if n = 0 (mod 3) 3−n, otherwise f 3 f(n) = 4 f(n) = g(n) + h(n) 5 f(n) = g(n)/h(n) Note that, ” 一定是”。 A function f(λ) is negligible if, for every positive polynomial p(λ), there exists some λ0 such that for all λ &gt; λ0, f(λ) &lt; 1 p(λ). Yes, No, No, Yes, No Assistants (CS@NJU) 3 / 16</p>
</div>

## 第 4 页

<div class="paper-text">
<p>期中试卷讲解- Q2-1 To prove that f(n) = (logn)−logn is a negligible function, we need to show that: f(λ) &lt; 1 λc , for any constant c&gt;0, when λ is suﬀiciently large. (logλ)−logλ &lt; 1 λc (logλ)logλ &gt; λc. elogλ·loglogλ &gt; ec·logλ logλ · loglogλ &gt; c · logλ logλ(loglogλ −c) &gt; 0 The inequality holds when: loglogλ &gt; c. We choose λ0 = eec: For all λ &gt; λ0, the above inequality holds. This proves that f(λ) = (logλ)−logλ &lt; 1 λc for any constant c &gt; 0, as long as λ is suﬀiciently large. Assistants (CS@NJU) 4 / 16</p>
</div>

## 第 5 页

<div class="paper-text">
<p>期中试卷讲解- Q3 Q3 (20 points) 假设G 是一个伪随机数发生器，请问以下函数是否一定是伪随机数发生 器？请简要说明理由。其中|a| 符号表示a 的比特长度。(20 分) 1 定义G′(s) def = G(s1s2 · · · s|s|−1)∥s|s|，其中∥表示比特串拼接。 2 定义G′(s) def = G(s) ⊕(s∥0|G(s)|−|s|)，其中⊕表示按位异或运算。 3 定义G′(s) 如下：若二进制串s 中1 的个数恰好为⌊|s| 2 ⌋，则 G′(s) def = 0|G(s)|，否则G′(s) def = G(s)。 4 定义G′(s) = G(s ⊕1|s|). 1) 是。由于s 均匀随机，s1s2 · · · s|s|−1 也均匀随机，因此 G(s1s2 · · · s|s|−1) 是伪随机的。而拼接上的s|s| 是均匀随机且独立的比特， 因此整体输出与均匀随机字符串不可区分。 2) 不一定。一个反例是，G 会直接暴露s 的第一位，G(s)1 = s1，这样 G′(s) 的第一位一定是0，显然不是PRG。 Assistants (CS@NJU) 5 / 16</p>
</div>

## 第 6 页

<div class="paper-text">
<p>期中试卷讲解- Q3 ( ) 3) 不一定。根据斯特林公式s! ≈ √ 2πs ( s )s，有 ( s ⌊s/2⌋ ) 2s √s ，进而 ( s ⌊s/2⌋) = Θ e ( ) ，这意味着G′(s) = 0|G(s)| 的概率不可忽略。 1 √s 2s = Θ 4) 是。由于s 均匀随机，s ⊕1|s| 也均匀随机，因此G′(s) 的分布与G(s) 相同。若G 是PRG，则G′ 也是PRG。 Assistants (CS@NJU) 6 / 16</p>
</div>

## 第 7 页

<div class="paper-text">
<p>期中试卷讲解- Q4 Q4 (20 points) 已知F 是一个伪随机函数，请问下面的F′ 是否一定是伪随机函数，请 简要说明理由。(20 分) 1 F′(k, x) = F(k, x)∥F(k,¯x) ，∥表示比特串拼接，¯x 表示x 按位取反. 2 F′(k, x) = F(k, G(x)) ，F 是输入长度为2λ 的伪随机函数，G 是扩展 因子l(n) = 2n 的伪随机数发生器. 1) 不一定(No)。 F′ 的输出具有明显的对称结构。 Distinguisher: 敌手选择输入x ，查询得到y1 = F′(k, x) = a∥b 。然后查 询x 的反码¯x ，得到y2 = F′(k,¯x) = b∥a 。若y1 的后半段等于y2 的前 半段，则输出1。对于真随机函数，此情况发生概率为2−λ (可忽略)。 Assistants (CS@NJU) 7 / 16</p>
</div>

## 第 8 页

<div class="paper-text">
<p>期中试卷讲解- Q4 2) 不一定(No)。 理由：PRG 的定义仅保证针对均匀随机输入的输出不可区分，并不保证 对特定输入无碰撞（Collision Resistance）。 Counterexample: 题目中说G 是一个安全的PRG，我们可以构造G′： 当x = 0n 或x = 1n 时，G′(x) = 02n，其余情况G′(x) = G(x)。 G′ 仍是PRG：因为随机输入命中0n 或1n 的概率可忽略。 F′ 不是PRF：敌手特意查询x1 = 0n, x2 = 1n。 F′(k, 0n) = F′(k, 1n) = F(k, 02n) 输出发生必定碰撞，而真随机函数碰撞概率极低。 Assistants (CS@NJU) 8 / 16</p>
</div>

## 第 9 页

<div class="paper-text">
<p>期中试卷讲解- Q5 Q5 (20 points) 已知F 是一个安全的伪随机函数，请证明F′(k, x) = F(k, x) ⊕x 也是一 个安全的伪随机函数. Assistants (CS@NJU) 9 / 16</p>
</div>

## 第 10 页

<div class="paper-text">
<p>期中试卷讲解- Q5 使用反证法. 为叙述方便，我们使用F′ k, Fk 分别代指F′(k, x), F(k, x). 假 设存在多项式时间的敌手A 能够区分F′ k 和一个真正随机函数f. 即， k = 1] −Pr[Af = 1]| &gt; negl(n) (1) | Pr[AF′ 那么我们构造敌手B 以区分Fk 和真正随机函数f. 敌手B 具体算法如 下： Input: Oracle OB Output: 0 或1 模拟Oracle O′ A, 其中O′ A(x) = OB(x) ⊕x 作为敌手A 算法的输入 将A 的运行结果b 直接输出作为结果 Assistants (CS@NJU) 10 / 16</p>
</div>

## 第 11 页

<div class="paper-text">
<p>期中试卷讲解- Q5 此时我们有 Pr[BFk = 1] = Pr[AF′ k = 1] (2) Pr[Bf = 1] = Pr[Af⊕x = 1] (3) 由于f 是真正的随机函数，f 和f ⊕x 的概率分布一致，我们有 Pr[Af⊕x = 1] = Pr[Af = 1] (4) 综合(1)(2)(3)(4), 得到 | Pr[BFk = 1] −Pr[Bf = 1]| &gt; negl(n) 即得到了一个多项式时间可区分Fk 与f 的敌手，与题设矛盾. 故假设不 成立，F′ k 是伪随机函数. Assistants (CS@NJU) 11 / 16</p>
</div>

## 第 12 页

<div class="paper-text">
<p>期中试卷讲解- Q6 Q6 (20 points) 证明以下方案不是CPA 安全的。给出一个攻击方案，并计算该方案在 CPA 不可区分实验中的具体获胜概率。（20 分） Assistants (CS@NJU) 12 / 16</p>
</div>

## 第 13 页

<div class="paper-text">
<p>期中试卷讲解- Q6 直观的讲，CBC 模式之所以是安全的，是因为每一个block 在输入Fk 前都会和前一个block 的密文进行异或，因此所有bit 都具有随机性； 而在本题的方案中，最后一个block 的前半部分是可以被敌手完全控制 的。虽然我们不能完全指定最后一个Fk 的实际输入，但是可以通过多 次查询，知道一个指定前缀的明文集合对应的密文集合。 Assistants (CS@NJU) 13 / 16</p>
</div>

## 第 14 页

<div class="paper-text">
<p>期中试卷讲解- Q6 我们设计一个敌手A 如下： A 随机选择两个长度为blen ∗(l −1) + blen −1 的bit 串作为输入，记作 M0 = m01||m02|| · · · ||m0l，M1 = m11||m12|| · · · ||m1l，并保证m0l̸ = m1l， 即最后一个长度为blen −1 的block 不相等。挑战者挑选b $←−{0, 1}， 因此最后一个Fk 的实际输入只有两种情况，mbl||0 和mbl||1。 接下来A 进行查询，每次查询时，保证最后一个block 为m0l，前l −1 个block 随机选择。记第一次查询时，最后一个block 的输出为cl0。当 A 观察到最后一个block 出现不等于cl0 的输出（记为cl1），或者查询 次数达到q(n) 时，查询停止。 定义A 收到的挑战者发回来的密文为c1||c2|| · ||cl， 1 若cl = cl0，A 输出0； 2 若查询中找到了cl1，且cl = cl1，A 输出0； 3 否则，A 输出1. Assistants (CS@NJU) 14 / 16</p>
</div>

## 第 15 页

<div class="paper-text">
<p>期中试卷讲解- Q6 一个示例如下，假设blen = 4，m0 的最后一个block 为000，m1 的最 后一个block 为001，那么查询时令最后一个block 为000，通过多次查 询，我们有很大概率知道{0000, 0001} 对应的Fk 的输出集合： A,Π = 1] = 1 2(Pr[b′ = b|b = 0] + Pr[b′ = b|b = 1]) Pr[PrivKCPA =1 2(Pr[cl = cl0] Pr[b′ = b|cl = cl0] + Pr[cl = cl1] Pr[b′ = b|cl = cl1]) + 1 2 =1 2(1 2 · 1 + 1 2(1 − 1 2q(n)−1 )) + 1 2 =1 − 1 2q(n)+1 Assistants (CS@NJU) 15 / 16</p>
</div>

## 第 16 页

<div class="paper-text">
<p>The End Assistants (CS@NJU) 16 / 16</p>
</div>
