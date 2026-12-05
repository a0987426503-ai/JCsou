---
template: entity
title: VLESS / Trojan / Shadowsocks / Hysteria 2 协议原理与晚高峰抗丢包差异
description: 深度拆解 VLESS、Trojan、Shadowsocks 与 Hysteria 2 四大核心代理协议的工作机制、拥塞控制模型与客户端兼容边界。
definition: 代理传输协议决定了客户端与服务节点之间的数据封装方式、TLS 握手开销及底层拥塞重传行为；协议本身并不创造物理带宽，但在高丢包晚高峰环境下决定了链路的抗衰减能力。
relatedEntities:
  - label: Mihomo (Clash Meta) 内核
    role: 统一兼容 SS / Trojan / VLESS / Hysteria 2 的主流规则核心
    href: /clients/clash-verge-meta.html
  - label: Sing-box 内核
    role: 新一代跨平台高性能协议引擎
    href: /clients/v2rayn-singbox.html
  - label: IEPL / BGP 中转承载
    role: 决定物理路径拥塞概率的底层网络底座
    href: /telemetry/transit-vs-iepl.html
boundaryNote: 切勿迷信“换一个协议名就能让垃圾直连线路起死回生”。在严重超售或国内入口彻底拥塞时，任何协议都无法突破物理丢包极限；协议优化必须建立在优质中转或专线承载之上。
updatedAt: 2026-12-05
---

## 一、四大主流协议机制拆解

### 1. Shadowsocks（SS / AEAD 2022）
- **核心特征**：轻量对称加密，数据包头部极简，加解密几乎不消耗移动设备额外 CPU 电量，握手延迟极低。
- **晚高峰适配**：配合国内优质中转或 IEPL 专线入口时，因无需反复做厚重的多层 TLS 嵌套，网页开启极为干脆；几乎所有机场（如环球梯、大佬云、闪电鼠、云界线等）均将其列为基础协议。

### 2. Trojan
- **核心特征**：将代理流量伪装为标准的 HTTPS (TLS 1.3) 网站访问流量，由服务端反代验证密码。
- **晚高峰适配**：在严格审查非标加密特征的网络环境（如校园网、部分企业防火墙）中穿透力更稳；缺点是若未做好多路复用（Mux），首次建连需要完成完整的 TCP + TLS 握手。

### 3. VLESS（常搭配 XTLS-Vision / Reality）
- **核心特征**：去除传统 VMess 繁琐冗余加密头部的轻量无状态协议，结合 XTLS-Vision 或 Reality 技术可消除“TLS 套 TLS”特征。
- **晚高峰适配**：适合高并发多连接与抗主动探测场景，要求本地系统时钟精准（误差需在 90 秒内）且客户端使用较新的 Xray-core、Mihomo 或 Sing-box 内核。

### 4. Hysteria 2（基于 QUIC / UDP）
- **核心特征**：放弃传统 TCP 拥塞窗口，改走基于 UDP 的改进型 Brutal 拥塞控制，在较高物理丢包率下仍能暴力维持吞吐。
- **晚高峰适配与边界**：对于晚高峰跨网高丢包直连路线往往有立竿见影的提速感知；**但注意边界**：国内部分省份宽带或校园网在晚间会对大流量 UDP 实施 QoS 限速或直接丢弃，若发现 Hysteria 2 反而断流，应立即切回基于 TCP 的 Trojan 或 Shadowsocks 中转节点。
