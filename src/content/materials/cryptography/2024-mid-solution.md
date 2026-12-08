---
title: "密码学原理｜2024-Mid-Solution"
description: "密码学原理 期中答案与解析。"
pubDate: 2026-12-08
course: "密码学原理"
courseSlug: "cryptography"
category: "期中答案与解析"
year: 2024
originalName: "2024-Mid-Solution.pdf"
fileUrl: "/materials/cryptography/2024-mid-solution.pdf"
previewUrl: "/materials/cryptography/2024-mid-solution.pdf"
fileFormat: "pdf"
pageCount: 18
textMode: "full"
knowledgeTags:
  - "完美保密"
  - "分组密码"
  - "公钥密码"
---
## 第 1 页

<div class="paper-text">
<p>期中试卷讲解 Wenhao Wang Nanjing University Wenhao Wang (CS@NJU) 1 / 18</p>
</div>

## 第 2 页

<div class="paper-text">
<p>期中试卷讲解- Q1 Q1 (15 points) Is the following cipher a perfectly secret encryption? Prove your answer. (下述密码算法是完美保密加密吗？请证明你的答案。) M = {1, 2, 3}, K = {1, 2, 3}; Gen: Pick k uniformly at random from K; Enc(m): c = m ∗k mod 4; (∗means multiply with) No. We can determine whether a cipher is perfectly secrecy based on the Definition 2.3 (Page 27) or the Lemma 2.5 (Page 28). We calculate the conditional probability Pr{M = m|C = 0}: When c = 0: Only m = 2 can produce c = 0, so Pr{M = 2|C = 0} = 1. This means that the ciphertext c = 0 completely reveals the plaintext m = 2. Since there exists a ciphertext c = 0 that fully exposes the corresponding plaintext, the encryption scheme does not satisfy perfect secrecy. Wenhao Wang (CS@NJU) 2 / 18</p>
</div>

## 第 3 页

<div class="paper-text">
<p>期中试卷讲解- Q2 Q2 (15 points) Which of the following functions are negligible function in λ? (以下哪些是 关于λ 的可忽略函数？) 1 1 2λ/2 2 1 2log(λ2) 3 1 λlog(λ) 4 1 λ2 5 1 2(logλ)2 A function f(λ) is negligible if, for every positive polynomial p(λ), there exists some λ0 such that for all λ &gt; λ0, f(λ) &lt; 1 p(λ). Yes, No, Yes, No, Yes Wenhao Wang (CS@NJU) 3 / 18</p>
</div>

## 第 4 页

<div class="paper-text">
<p>期中试卷讲解- Q2 - 5 To prove that f(λ) = 1 2(logλ)2 is a negligible function, we need to show that: f(λ) &lt; 1 λc , for any constant c&gt;0, when λ is suﬀiciently large. 1 2(logλ)2 &lt; 1 λc 2(logλ)2 &gt; λc. (logλ)2 &gt; c · logλ logλ · (logλ −c) &gt; 0 The inequality holds when: logλ &gt; c. We choose λ0 = 2c: For all λ &gt; λ0, we have: (logλ)2 &gt; c · logλ This proves that f(λ) = 1 2(logλ)2 &lt; 1 λc for any constant c &gt; 0, as long as λ is suﬀiciently large. Wenhao Wang (CS@NJU) 4 / 18</p>
</div>

## 第 5 页

<div class="paper-text">
<p>期中试卷讲解- Q3-1 Q3-1 (10 points) Let F be a PRF with input length 2λ, and let G be a length-doubling PRG of input length λ. Let F′(k, x) = F(k, G(x)). Is F′ necessarily a PRF? Prove your claim.(F′ 一定是PRF 吗？证明 你的结论) No. We give a counterexample: Define 2 blocks x1, x2 with length = λ and they are different with each other. Let G(x1) = G(x2). We construct a distinguisher D′ to distinguish an oracle for F′ from an oracle for f, where f is a random function, as follows: Wenhao Wang (CS@NJU) 5 / 18</p>
</div>

## 第 6 页

<div class="paper-text">
<p>期中试卷讲解- Q3-1 First, D′ ask its oracle on x1 and get the output y1, then use x2 to ask its oracle and get the output y2. D′ outputs 1 when it receives y1 = y2 and output 0 otherwise. When the oracle is F′, D′ always outputs 1; When the oracle is a random function f, D′ outputs 1 with the probability 1 22λ . Therefore, we have Pr i = 1 −1 h i h DF′(·)(12λ) = 1 Df(·)(12λ) = 1 −Pr 22λ = 1 + negl(λ) &gt; 1 2 + negl(λ), which means F′ is not a PRF. Wenhao Wang (CS@NJU) 6 / 18</p>
</div>

## 第 7 页

<div class="paper-text">
<p>期中试卷讲解- Q3-2 Q3-2 (10 points) Let F be a PRF with input length 2λ, and let G be a length-doubling PRG of input length λ. Let F′(k, x) = F(k, G(x)). If G is injective (i.e. G(x) = G(y) implies x = y), is F′ necessarily a PRF? Prove your claim. (如果G 是单射，F′ 一定是PRF 吗？证明 你的结论) Yes. We prove it by reduction. Setup: Assuming F′ is not a secure PRF, there is a distinguisher D′ to distinguish an oracle for F′ from an oracle for f : {0, 1}λ →{0, 1}2λ which wins with non-negligible probability: Pr i = ε(λ) (1) h D′F′(·)  1λ = 1 i h D′f(·)  1λ = 1 −Pr Wenhao Wang (CS@NJU) 7 / 18</p>
</div>

## 第 8 页

<div class="paper-text">
<p>期中试卷讲解- Q3-2 Queries: We construct a distinguisher D to distinguish an oracle for F from an oracle for f by invoking D′. D is given input 1λ and access to an oracle O : {0, 1}2λ →{0, 1}2λ. For every query x that D′ makes to its oracle, D computes G(x), query O(·) at G(x), and return the answer O(G(x)) to D′. Analysis: Finally, D output the same bit with D′. When D’s oracle is F, by query its oracle on x, D′ gets the answer F(k, (G(x))). The view of D′ is identical to its view when it is given an oracle for F′. Thus, h i h i D′F′(·)(1λ) = 1 DF(·)(12λ) = 1 Pr = Pr . (2) Wenhao Wang (CS@NJU) 8 / 18</p>
</div>

## 第 9 页

<div class="paper-text">
<p>期中试卷讲解- Q3-2 When D’s oracle is a random function, the answer of x is f′(G(x)), where f′ : {0, 1}2λ →{0, 1}2λ. Suppose that q(n) is a bound on the number of queries made by D′. When D′ is given an oracle for f, the view of D′ is f(x1),f(x2),...,f(xq(n)). In the simulation of D, the view of D′ is f′(G(x1)), f′(G(x2)),...,f′(G(xq(n))). Because G is injective, both views are the outputs of f at q(n) different points with the same probability distribution. Thus, h D′f(·)  1λ = 1 i h Df′(·)  12λ = 1 i Pr = Pr (3) And, Pr i = ε(λ), (4) h DF(·)  12λ = 1 i h Df′(·)  12λ = 1 −Pr where ε(·) is non-negligible. D breaks the security of F which contradicts to the condition. Therefore, F′ is a secure PRF. Wenhao Wang (CS@NJU) 9 / 18</p>
</div>

## 第 10 页

<div class="paper-text">
<p>期中试卷讲解- Q4 Q4 (30 points) Assume a toy block cipher e() for encryption of 5-bit blocks. The encryption function is a bit permutation, which depends on the key. We assume that for a given key the encryption (permutation) is as follows: e (b1b2b3b4b5) = (b2b5b4b1b3) Encrypt the message x = 01101 11011 11010 00110 with the four different modes of operation ECB, CBC, OFB and CTR, and provide the corresponding ciphertext y. Use IV = 11001 as initialization vector. Wenhao Wang (CS@NJU) 10 / 18</p>
</div>

## 第 11 页

<div class="paper-text">
<p>期中试卷讲解- Q4 - ECB (Electronic Codebook Mode) In ECB, each plaintext block is independently encrypted: yi = e(xi), for each block xi. Using the permutation function e(): 1 e(01101) = 11001 2 e(11011) = 11110 3 e(11010) = 10110 4 e(00110) = 00101 Wenhao Wang (CS@NJU) 11 / 18</p>
</div>

## 第 12 页

<div class="paper-text">
<p>期中试卷讲解- Q4 - CBC Cipher Block Chaining Mode In CBC, each plaintext block is XORed with the previous ciphertext block before encryption: y1 = e (x1 ⊕IV) , yi = e (xi ⊕yi−1) for i ≥2 Here, ⊕denotes bitwise XOR. y1 = IV = 11001. x2 ⊕y1 = 01101 ⊕11001 = 10100, then e(10100) = 00011. So y2 = 00011. x3 ⊕y2 = 11011 ⊕00011 = 11000, then e(11000) = 10010. So y3 = 10010. x4 ⊕y3 = 11010 ⊕10010 = 01000, then e(01000) = 10001. So y4 = 10000. x5 ⊕y4 = 00110 ⊕10000 = 10110, then e(10110) = 00111. So y5 = 00111. Ciphertext (CBC): y = 11001 00011 10010 10000 00111 Wenhao Wang (CS@NJU) 12 / 18</p>
</div>

## 第 13 页

<div class="paper-text">
<p>期中试卷讲解- Q4 - OFB (Output Feedback Mode) In OFB, the output of the cipher is fed back as input, and the plaintext is XORed with the output: zi = e (zi−1) , yi = xi−1 ⊕zi for i ≥2. y1 = z1 = IV = 11001. z2 = e (z1) = e(11001) = 11010, y2 = x1 ⊕z2 = 01101 ⊕11010 = 10111. z3 = e (z2) = e(11010) = 10110, y3 = x2 ⊕z3 = 11011 ⊕10110 = 01101. z4 = e (z3) = e(10110) = 00111, y4 = x3 ⊕z4 = 11010 ⊕00111 = 11101. z5 = e (z4) = e(00111) = 01101, y5 = x4 ⊕z5 = 00110 ⊕01101 = 01011. Ciphertext (OFB): y = 11001 10111 01101 11101 01011 Wenhao Wang (CS@NJU) 13 / 18</p>
</div>

## 第 14 页

<div class="paper-text">
<p>期中试卷讲解- Q4 - CTR (Counter Mode) In CTR, a counter value is encrypted and XORed with the plaintext: zi = e (CTRi) , yi+1 = xi ⊕zi Assume the initial counter value is CTR1 = IV = 11001, and subsequent counters increment by 1 . y1 = CTR1 = CTR = 11001. CTR2 = 11010, z1 = e(11010) = 10110, y2 = x1 ⊕z1 = 01101 ⊕10110 = 11011. CTR3 = 11011, z2 = e(11011) = 11110, y3 = x2 ⊕z2 = 11011 ⊕11110 = 00101. CTR4 = 11100, z3 = e(11100) = 10011, y4 = x3 ⊕z3 = 11010 ⊕10011 = 01001. CTR5 = 11101, z4 = e(11101) = 11011, y5 = x4 ⊕z4 = 00110 ⊕11011 = 11101. Ciphertext (CTR): y = 11001 11011 00101 01001 11101 Wenhao Wang (CS@NJU) 14 / 18</p>
</div>

## 第 15 页

<div class="paper-text">
<p>期中试卷讲解- Q5-1 Q5-1 (10 points) Let Π = (E, D) be a cipher. Consider a cipher Π′ = (E′, D′), where E′(k, m) = E(k, E(k, m)). Show that there is an EAV-secure cipher Π such that Π′ is NOT EAV-secure. (请找出一个EAV 安全的密码Π 使得相应的Π′ 不是 EAV 安全的。) Let Construction 3.17 in textbook (Page 67) be Π, and then E(k, m) = G(k) ⊕m, where G(·) is a PRG. We have proved this construction is a EAV-secure scheme. In the scheme Π′, E(k, m) = E(k, E(k, m)) = G(k) ⊕G(k) ⊕m = m. Obviously, Π′ is not EAV-secure. Wenhao Wang (CS@NJU) 15 / 18</p>
</div>

## 第 16 页

<div class="paper-text">
<p>期中试卷讲解- Q5-2 Q5-2 (10 points) Let Π = (E, D) be a cipher. Consider a cipher Π′ = (E′, D′), where E′(k, m) = E(k, E(k, m)). Prove if Π is CPA secure, then Π′ is also CPA secure. (请证明如果Π 是CPA 安全, Π′ 一定也是CPA 安全。) We prove this by contradiction: Assuming Π′ is not CPA-secure, we will find a PPT adversary A to break the CPA-security of Π. Setup: Since Π′ is not CPA-secure, there exists a PPT adversary A′ and a non-negligible function ε(n) such that: h i = 1 PrivKCPA Pr A′,Π′(n) = 1 2 + ε(n). Wenhao Wang (CS@NJU) 16 / 18</p>
</div>

## 第 17 页

<div class="paper-text">
<p>Queries: Using the adversary A′, construct the adversary A attacking Π as follows: For every query m that A′ makes to its encryption oracle, A asks for an encryption of m from its oracle (let c be the response), asks its oracle again for the encryption of c, and returns the second result to A′. When A′ outputs a pair m0, m1, A asks for the encryption of m0 and m1, and outputs the encrypted pair. Then, upon receiving back a challenge ciphertext, A hands A′ the challenge ciphertext directly. When A′ outputs a bit b′, adversary A outputs b′ as well and halts. Analysis: We observe that the view of A′ in this game by A is identical to its view in an execution of experiment PrivKCPA A′,Π′. We have that h i h i PrivKCPA PrivKCPA Pr A,Π (n) = 1|b = 0 = Pr A′,Π′(n) = 1|b = 0 . and likewise for b = 1. Therefore, h i h i = 1 PrivKCPA PrivKCPA Pr A,Π (n) = 1 = Pr A′,Π′(n) = 1 2 + ε(n). A breaks the CPA-security of Π which contradicts to the condition, so for every CPA-secure schemes Π, the scheme Π′ is also CPA-secure. Wenhao Wang (CS@NJU) 17 / 18</p>
</div>

## 第 18 页

<div class="paper-text">
<p>The End Wenhao Wang (CS@NJU) 18 / 18</p>
</div>
