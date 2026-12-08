---
title: "密码学原理｜2023-Final"
description: "密码学原理 期末真题。"
pubDate: 2026-12-08
course: "密码学原理"
courseSlug: "cryptography"
category: "期末真题"
year: 2023
originalName: "2023-Final.pdf"
fileUrl: "/materials/cryptography/2023-final.pdf"
previewUrl: "/materials/cryptography/2023-final.pdf"
fileFormat: "pdf"
pageCount: 4
textMode: "full"
knowledgeTags:
  - "分组密码"
  - "公钥密码"
  - "哈希与MAC"
  - "数字签名"
---
## 第 1 页

<div class="paper-text">
<p>23年秋《密码学原理》期末考试 姓名 学号 得分 Problem 1. (10 points) Hash function. Let H : M →T be a collision resistant hash where M = {0, 1}ℓand T = {0, 1}n. For each of the following, explain why it is collision resistant, or describe an efficient way to find collisions: 假设H : M →T 是一个抗碰撞哈希, 其中M = {0, 1}ℓ且T = {0, 1}n. 对于以下每个情况, 请解释为 什么它具有抗碰撞性质, 或者描述一种有效的寻找碰撞的方法： (1) For a fixed 0ℓ̸ = ∆∈M, define H1(m) := H(m) ⊕H(m ⊕∆). 对于固定的0ℓ̸ = ∆∈M, 定义H1(m) := H(m) ⊕H(m ⊕∆). (2) For a fixed 0n̸ = ∆∈T , define H2(m) := H(m) ⊕∆. 对于固定的0n̸ = ∆∈T , 定义H2(m) := H(m) ⊕∆. Problem 2. (10 points) Euler theorem. Let p be a prime with p = 2 mod 3. Show an efficient algorithm that takes α ∈Z∗ p as input and outputs the cube root of α in Zp. That is, show how to efficiently solve the equation x3 −α = 0 in Zp. 设p 是一个满足p = 2 mod 3 的质数. 请给出一个高效的算法, 该算法以α ∈Z∗ p 为输入, 并输出Zp 中 的α 的立方根. 也就是说, 在Zp 中高效求解方程x3 −α = 0. Hint: Euler theorem shows that xp−1 = 1 mod p. 提示：欧拉定理表明xp−1 = 1 mod p. 1</p>
</div>

## 第 2 页

<div class="paper-text">
<p>Problem 3. (20 points) Chinese remainder theorem. The number of students in a school is unknown. If we group them into groups of 9, there are 6 students left. If we group them into groups of 7, there are 2 students left. If we group them into groups of 5, there are 3 students left. What is the minimum number of students in the school? (please provide detailed calculations) 某学校的学生人数未知, 按每组9人进行分组, 剩下6人. 每组7人, 剩下2人. 每组5人, 剩下3人. 请问这个 学校至少有多少学生? (请给出详细的计算过程) Problem 4. (20 points) RSA encryption. In the RSA encryption scheme, the public key is ⟨N, e⟩. Can e equal 2 in practice? Explain your answer. 在RSA加密方案中, 公钥为⟨N, e⟩. 在实际应用中, e 是否可以等于2? 请解释你的判断. 2</p>
</div>

## 第 3 页

<div class="paper-text">
<p>Problem 5. (20 points) ElGamal encryption. Given a public key pk = ⟨G, q, g, h⟩, a ciphertext cA = ⟨gy, hy · ga⟩, where y is uniformly chosen from Zq and a is uniformly chosen from {0, 1}. 给定公钥pk = ⟨G, q, g, h⟩和密文cA = ⟨gy, hy · ga⟩, 其中y 从Zq 中均匀选择, a 从{0, 1} 中均匀选择. (Please note that you only know cA = ⟨gy, hy · ga⟩, not y and a) (请注意, 你只知道cA = ⟨gy, hy · ga⟩, 而不知道y 和a) (1) Can you efficiently construct such a cipher text cB(̸= cA) such that cB is the encryption of gb, where b ∈{0, 1} and a ⊕b = 0? If yes, please construct it. 你能否有效构造这样一个密文cB(̸= cA), 使得cB 是gb 的加密结果, 其中b ∈{0, 1} 且a ⊕b = 0? 如果可以, 请给出构造过程. (2) Can you efficiently construct such a cipher text cB(̸= cA) such that cB is the encryption of gb, where b ∈{0, 1} and a ⊕b = 1? If yes, please construct it. 你能否有效构造这样一个密文cB(̸= cA), 使得cB 是gb 的加密结果, 其中b ∈{0, 1} 且a ⊕b = 1? 如果可以, 请给出构造过程. 3</p>
</div>

## 第 4 页

<div class="paper-text">
<p>Problem 6. (20 points) Signature scheme. Let (G, S, V ) be a secure signature scheme with message space {0, 1}ℓ(n). Generate two signing / verification key pairs (pk0, sk0) ←G(1n) and (pk1, sk1) ←G(1n). Which of the following are secure signature schemes? Show an attack or explain why it is secure briefly. 设(G, S, V ) 是一个消息空间为{0, 1}ℓ(n) 的安全签名方案. 生成两对签名/验证密钥(pk0, sk0) ←G(1n) 和(pk1, sk1) ←G(1n). 以下的签名方案是否安全? 请展示一种攻击或简要解释为何是安全的. (1) Accept one valid: This scheme accepts a signature if at least one of the two signatures is valid. 该方案在两个签名中至少有一个有效时接受签名. S1((sk0, sk1), m) := (S(sk0, m), S(sk1, m)) = (σ0, σ1) V1((pk0, pk1), m, (σ0, σ1)) = 1 ⇔[V (pk0, m, σ0) = 1 or V (pk1, m, σ1) = 1] (2) Sign halves: This scheme signs the left and right halves of the message separately with the respective private keys and verifies each signature. 该方案使用两个签名私钥对消息的左半部分和右半部分分别进行签名, 并验证每个签名. S2((sk0, sk1), (mL, mR)) := S(sk0, mL), S(sk1, mR) = (σ0, σ1) V2((pk0, pk1), (mL, mR), (σ0, σ1)) = 1 ⇔V (pk0, mL, σ0) = V (pk1, mR, σ1) = 1 (3) Sign with randomness: In this scheme, the message m is XORed with a random value r. Verification checks the validity of the signatures with the modified message m ⊕r and the random value r. 在该方案中, 消息m 与一个随机值r 进行异或, 并对修改后消息m ⊕r 和随机值r 分别签名. $←−{0, 1}ℓ(n), output (r, S(sk0, m ⊕r), S(sk0, r))] S3(sk0, m) := [r V3(pk0, m, (r, σ0, σ1)) = 1 ⇔V (pk0, m ⊕r, σ0) = V (pk0, r, σ1) = 1 4</p>
</div>
