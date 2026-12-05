---
template: client
title: Shadowrocket 小火箭使用百科：iOS 订阅导入、节点测速与更新失败排查
description: 面向 iPhone 与 iPad 的 Shadowrocket 小火箭机场推荐与订阅配置指南，详解 URL-Test 延迟测速、防跳 IP 设置与小火箭订阅更新失败怎么解决。
platforms:
  - iOS (iPhone)
  - iPadOS
  - Apple Silicon macOS
cores:
  - Shadowrocket 独立轻量内核
updatedAt: 2026-12-05
troubleshootSteps:
  - 遇到“小火箭订阅更新失败”或提示 SSL/超时，先将顶部开关暂时关闭，或打开“设置 -> 订阅 -> 通过代理更新”切换测试。
  - 若提示节点协议不支持，请检查 App Store 外区账号是否已将 Shadowrocket 更新至最新版本。
  - 晚高峰测试节点延迟时，进入“设置 -> 延迟测试方法”，优先选用 CONNECT 或 URL 探测，避免 ICMP Ping 被中转防火墙屏蔽误判超时。
  - 打开“全局路由 -> 配置”而非“代理”，保证国内 App 走直连不白白烧流量。
---

## 一、为什么 iOS 用户普遍把小火箭作为入门首选？

在 **手机梯子推荐** 与 **iOS 客户端推荐** 中，**Shadowrocket（小火箭）** 凭借一次买断授权、极低的后台内存占用以及对 Shadowsocks、Trojan、VLESS、Hysteria 2 等几乎全部主流机场订阅格式的原生通吃能力，长期占据苹果移动端装机量前列。无论您订阅的是 [环球梯](/dossier/brands/huanqiuti.html)、[闪电鼠](/dossier/brands/shandianshu.html) 还是 [云界线](/dossier/brands/yunjiexian.html)，都能直接识别导入。

## 二、小火箭订阅推荐导入与关键设置

### 2.1 开启“打开时自动更新”与流量显示
在 Shadowrocket 底部“设置” -> “订阅”中，开启 **打开时更新**，以便服务商在晚高峰动态替换或新增入口节点时，您的本地列表能够同步刷新节点 IP，同时直接看到剩余流量与到期日。

### 2.2 把“全局路由”设为“配置（Config）”
新手最容易犯的错误是把首页“全局路由”选成“代理”，导致微信语音、国内网盘和淘宝高清图全部绕道海外机场，瞬间跑空月度流量甚至拖慢国内网速。请确保选中 **配置**，并配合内置或常见的中文分流规则文件。

### 2.3 晚高峰节点测速与 AI 防风控技巧
点击首页“连通性测试”时，如果全部显示超时，多半是中转入口禁止了默认 ICMP Ping 探测。建议把测试方式改为 `CONNECT`（TCP 握手）或 `URL` 测试。此外，若在手机端频繁使用 ChatGPT App，切勿开启小火箭首页的“负载均衡/自动测速切换”，建议手动固定单一区域节点，减少跨区跳 IP 触发风控。

> 若您遇到订阅始终无法拉取或出现证书错误，请对照 [订阅导入失败完整排查清单](/clients/subscription-errors.html) 逐项排除。
