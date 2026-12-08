---
title: "密码学原理｜2019-Final"
description: "密码学原理 期末真题。"
pubDate: 2026-12-08
course: "密码学原理"
courseSlug: "cryptography"
category: "期末真题"
year: 2019
originalName: "2019-Final.pdf"
fileUrl: "/materials/cryptography/2019-final.pdf"
previewUrl: "/materials/cryptography/2019-final.pdf"
fileFormat: "pdf"
pageCount: 4
textMode: "full"
knowledgeTags:
  - "公钥密码"
  - "数字签名"
  - "密码协议"
---
## 第 1 页

<div class="paper-text">
<p>《密码学原理》期末考试 姓名__________ 学号__________ 得分__________ 1. 计算题(20 分) (1) N = 7 ∗13, a = 5, a−1 mod N = ____(a 模N 的乘法逆元). (2) 在Diff-Hellman 密钥交换协议中, Alice 和Bob 默认在模N 的乘法群中交换密钥. Alice 生成的群为 N = 17, g = 5, 她的秘密x = 3, 那么她送给Bob 的信息为(N = 17, q = ____, g = 5, hA = ____). 之 后她收到Bob 发回的信息为hB = 10, 那么他们最终得到的密钥k = ____. (3) 在ElGamal 加密系统中, 设G 为模P = 19 的乘法群, 生成元g = 3, 若私钥中的x = 5, 公钥中的 h = ____. 若加密m = 3 时的随机数y = 7, 那么对应的密文c = ____. 若密文c = ⟨5, 6⟩, 那么密文 m = ____. (4) 在plain RSA 签名中, 令N = 299, 公钥e = 7, 请问σ = 5 是对m = 5 的签名么?____. 已知σ = 141 是对m = 2 的签名, 请再给出一对合法的签名m′ = ____(m′̸ = 2), σ′ = ____ 2. 基于ElGama 加密系统的密钥生成算法Gen, 构造了如下一个新的1-bit 加密方法: 若公钥为(G, q, g, h), 私钥为x. 对于明文b ∈{0, 1} (1) 若b = 0, 则等概率选取相互独立的随机数y, z ∈Zq, 并计算c1 := gy, c2 := gz. 密文为⟨c1, c2⟩. (2) 若b = 1, 则等概率选取一个随机数y ∈Zq, 并计算c1 := gy, c2 := hy. 密文为⟨c1, c2⟩. 请回答以下问题(20 分): (1) 写出ElGama 加密系统的密钥生成算法Gen, 其中群生成算法为G. (2) 写出该加密算法的解密算法. 在什么情况下Decsk(Encpk(b))! = b 可能发生? (3) 证明若DDH 问题关于G(Gen 中的群生成算法) 是困难的, 那么该加密系统是CPA 安全的. (hard relative to 可以参照以下定义) 1</p>
</div>

## 第 2 页

<div class="paper-text">
<p>3. 单次安全签名系统的定义如下 请证明若H 是单向函数(one-way function), 那么如下构造的签名系统是单次安全的(20 分, 若只考虑 l = 1 的情况可以得到一部分分数): 2</p>
</div>

## 第 3 页

<div class="paper-text">
<p>p, y2 = x}(25 4. 考虑模p 的乘法群Z∗ p, 其中p = 2q + 1 且p, q 都是素数. 令集合G = {x ∈Z∗ p : ∃y ∈Z∗ 分). (1) 请证明G 在模p 乘法下也构成群, 计算集合G 的大小|G|. p, h ∈G 等价于hq = 1 mod p. (2) 证明对h ∈Z∗ (3) 请证明decisional Diffie-Hellman 假设在Z∗ p 中不成立. 3</p>
</div>

## 第 4 页

<div class="paper-text">
<p>5. 设加密系统Π 是一个加密1-bit 信息的公钥加密系统, 设当其密钥生成函数Gen 输入安全参数为1n 时, 该加密算法的密文长度为l(n). 请证明(15 分): 若Π 是CPA 安全的, 则对任意常数c, 存在自然数N, 对所有n &gt; N, l(n) &gt; c log n. 4</p>
</div>
