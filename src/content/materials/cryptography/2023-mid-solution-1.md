---
title: "密码学原理｜2023-Mid-Solution (1)"
description: "密码学原理 期中答案与解析。"
pubDate: 2026-12-08
course: "密码学原理"
courseSlug: "cryptography"
category: "期中答案与解析"
year: 2023
originalName: "2023-Mid-Solution (1).pdf"
fileUrl: "/materials/cryptography/2023-mid-solution-1.pdf"
previewUrl: "/materials/cryptography/2023-mid-solution-1.pdf"
fileFormat: "pdf"
pageCount: 3
textMode: "full"
knowledgeTags:
  - "公钥密码"
---
## 第 1 页

<div class="paper-text">
<p>Solutions to Crypto Midterm 1. (a) (b) We select the keys with probability and other keys with probability , then the shift cipher is still perfectly secure. Actually, you just need to guarantee that = = = = = = = holds. 2. (a) No. When , , . is non-negligible. Therefore, is non-negligible. (b) Yes. For all constants , we have for all satisfies ( all . By Squeeze Lemma: (c) Yes. With Stirling&#x27;s approximation, we know Therefore, For all constants , we have (d) No. Suppose that , which satisfies the requirements that for all , is non-negligible, because (e) No. Because is negligible, when but when the negligible function may not be negligible. For example, when , for any 3. is a PRG. Firstly, we define , where is a random -bit string. Since is a PRG, For any PPT Algorithm , there is a negligible function such that Otherwise, we can construct a distinguisher based on a : ​ such that is non-negligible, which contradicts that is a PRG. Similarly, we can prove that for ant PPT Algorithm , there is a negligible function ​ such that</p>
</div>

## 第 2 页

<div class="paper-text">
<p>where is a random -bit string. In conclusion, for ant PPT Algorithm , there are negligible functions and such that is negligible, which means that is also a PRG. 4. is CPA secure. Suppose that is not CPA secure and there is an adversary that can win the CPA-game of with non-negligible probability. We construct an adversary to break based on : 1. run for the first time and receive ; 2. send to ; 3. uniformly choose a bit and send to ; 4. choose a random bit and send to ; 5. send a guess to ; 6. run for the second time and receive ; 7. query &#x27;s oracle for message and get the ciphertext ; 8. sends to ; 9. sends a guess to . 10. If then outputs , otherwise it outputs . We denote and . In this way,</p>
</div>

## 第 3 页

<div class="paper-text">
<p>where is non-negligible, which contradicts is CPA secure. 5. (a) We can simply query a message of one block to the oracle . The oracle returns the value . Hence, is found by computing (b) Set and We then have and Thus,</p>
</div>
