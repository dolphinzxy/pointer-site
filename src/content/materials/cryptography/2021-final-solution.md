---
title: "密码学原理｜2021-Final-Solution"
description: "密码学原理 期末答案与解析。"
pubDate: 2026-12-08
course: "密码学原理"
courseSlug: "cryptography"
category: "期末答案与解析"
year: 2021
originalName: "2021-Final-Solution.pdf"
fileUrl: "/materials/cryptography/2021-final-solution.pdf"
previewUrl: "/materials/cryptography/2021-final-solution.pdf"
fileFormat: "pdf"
pageCount: 3
textMode: "full"
knowledgeTags:
  - "分组密码"
  - "公钥密码"
  - "数字签名"
---
## 第 1 页

<div class="paper-text">
<p>Nanjing University Introduction to Cryptography Fall 2023 Solution of Homework 5 1. A group of a prime order. Consider the set of squares modulo p, denoted as G = {a2 mod p | a ∈Z∗ p}, where Z∗ p is the reduced residue group of p. To show G is a group, we need to verify the three group criteria: · Closure: For any x, y ∈G, xy must also be in G. Let x = a2 and y = b2 for some a, b ∈Z∗ p. Then, (ab)2 = a2b2 mod p, which is also a square modulo p, and therefore xy ∈G. · Identity: 12 = 1 mod p, so the identity element is in G. · Inverse: For any x ∈G, its inverse x−1 must also be in G. If x = a2, then a−2 = (a−1)2 is the inverse of x, and a−1 is in Z∗ p because a is. The order of G is the number of distinct squares modulo p. Clearly, x2 = (−x)2 mod p. Furthermore, x̸ = −x mod p. Therefore |G| = |Z∗ p|/2 = q. Hence, G is a group of order q. 2. Quadratic residue group. G is a group of prime order q, then G is cyclic by COROLLARY 8.55. Furthermore, all elements of G except the identity are generators of G. Here, we provide a brief proof, for a detailed proof, please refer to COROLLARY 8.55 in the textbook. For arbitrary g ∈G, consider the generated subgroup ⟨g⟩, and let i ≤q be the smallest positive integer for which gi = 1. def = {g0, g1, · · · gi−1}. ⟨g⟩ Because q = |G| and g ∈G, gq = 1. Therefore, i | q. Since q is prime, i = 1 or i = q. Only the identity has order 1, and so all other elements have order q and generate G. 3. Exercise 11.7. There appears to be a typo in the textbook where it states ”m ∈Zq” It should be ”m ∈Zp” instead. This scheme is not secure. In particular, consider an adversary A that gives m0 = 0 and m1 uniformly chosen from Zp and then receives the challenge ciphertext ⟨c1, c2⟩.</p>
</div>

## 第 2 页

<div class="paper-text">
<p>Solution of Homework 5 Observe that since c2 = hy + m mod p it is not necessarily the case that c2 ∈G (since addition is not the group operation). However, when b = 0, it is guaranteed that c2 is in G. The question remains as to the probability that c2 is also in G when b = 1. As we know, G includes exactly half of the elements of Z∗ p. Since m1 is a random value, it follows that c2 ∈G with probability only 1/2 when b = 1. Thus, A’s strategy is to check if c2 ∈G. If so, then A outputs b′ = 0. Otherwise, it outputs b′ = 1. The probability of success is 1/2+1/2·1/2 = 3/4, which is non-negligible. Therefore, the scheme is not CPA-secure. For a more detailed answer, please refer to the discussion on Adversary for attack on one variant of elgamal. 4. Computing by hand. (a) To ﬁnd the greatest common divisor of 589 and 722, we can use the Euclidean algorithm. Therefore, the greatest common divisor of 589 and 722 is 19. (b) The decryption exponent d = e−1 mod φ(N) = 31−1 mod 60. Using the ex- tended Euclidean algorithm to solve 31x+60y = 1, where x = 31. Therefore the decryption exponent d = 31. The ciphertext c = me mod N = 431 mod 77 ↔ ([431 mod 11], [431 mod 7]) = ([4 mod 11], [4 mod 7]) ↔4 mod 77. 5. Exercise 11.20. def = [2−1 mod N]. The intuition is that xe · γe = (xγ)e mod N; thus, multipli- cation by γe can be used to eﬀect a bitwise right-shift, which can in turn be used to learn all the bits of x one-by-one. Let γ For a more detailed answer, please refer to the solution on this link. Algorithm 1: GetBits Data: ⟨N, e⟩; c ∈Z∗ N; ℓ Result: the ℓleast signiﬁcant bits of [c1/e mod N] if ℓ= 1 then return A(N, e, c) else γ := [2−1 mod N] x0 := A(N, e, c) x′ := GetBits(N, e, [c · γe mod N], ℓ−1) if x0 = 0 then return x′||x0 else return 2x′ −N mod 2ℓ When lsb(x) = 0 then [γ·x mod N] is indeed just a right-shift of x (since x, viewed as an integer, is divisible by 2). But when lsb(x) = 1, then [γ ·x mod N] = x+N 2 .(Note that N is odd.) We take this into account in Algorithm 1, which is described recursively. 2</p>
</div>

## 第 3 页

<div class="paper-text">
<p>Solution of Homework 5 The algorithm relies on the assumed algorithm A for computing lsb(x). When called with ℓ= ||N|| it returns all the bits of x = [c1/e mod N]. 6. Security of signature schemes. (a) The modiﬁed signature scheme remains secure. If the adversary A can forge a valid (message, signature) pair (m, σ) for the modiﬁed scheme with a prob- ability of ϵ(n), then another adversary A′ can compromise the security of the original signature scheme with A. This can be achieved by randomly select- ing a preﬁx pre from {0, 1}2 and concatenating it with σ, (m, pre||sigma) is a valid (message, signature) pair for the original scheme with a probability of 1/4 · ϵ(n). (b) The modiﬁed signature scheme remains secure. Because c is a constant, the number of possible permutations is also a constant. If the adversary A can forge a valid (message, signature) pair (m, σ) for the modiﬁed scheme with a probability of ϵ(n), then another adversary A′ can compromise the security of the original signature scheme with A. This can be achieved by randomly selecting a permutation π from the set of all possible permutations and applying π to σ, (m, π(σ)) is a valid (message, signature) pair for the original scheme with a probability of 1/c! · ϵ(n). 3</p>
</div>
