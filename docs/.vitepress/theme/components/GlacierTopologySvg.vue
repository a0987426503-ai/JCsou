<script setup lang="ts">
import { ref } from 'vue';

interface TopoNode {
  id: string;
  label: string;
  role: string;
  peakImpact: string;
  tip: string;
  x: number;
  y: number;
}

const nodes: TopoNode[] = [
  {
    id: 'local',
    label: '本地宽带端',
    role: '电信 / 联通 / 移动家庭或办公网关',
    peakImpact: '20:00—23:00 城域网并发攀升',
    tip: '排障第一步：先核实本地光猫桥接、Wi-Fi 信道与 DNS 是否存在本地拥塞，避免误判为远端线路故障。',
    x: 82,
    y: 95,
  },
  {
    id: 'ingress',
    label: '国内入口中继',
    role: 'BGP 多线 / 同省就近接入节点',
    peakImpact: '吸收跨网丢包与晚高峰路由绕行',
    tip: '优选与自身宽带同运营商或 BGP 均衡入口，可显著削减首跳跨网排队抖动。',
    x: 272,
    y: 95,
  },
  {
    id: 'backbone',
    label: '专线 / 骨干转发',
    role: 'IEPL / IPLC 通道或优化公网中转',
    peakImpact: '决定晚高峰连续吞吐与重传率',
    tip: '专线通道独立隔离公网拥堵队列，适合对长连接与低抖动要求高的晚间生产力场景。',
    x: 472,
    y: 95,
  },
  {
    id: 'egress',
    label: '海外落地节点',
    role: '港 / 日 / 新 / 美区域出口 IP',
    peakImpact: '影响 AI 接口风控与流媒体区服',
    tip: '按业务分流：AI 工具固定单一干净区域节点，流媒体与下载分流到对应高带宽落地。',
    x: 668,
    y: 95,
  },
];

const activeNode = ref<TopoNode>(nodes[1]);
</script>

<template>
  <div class="glacier-panel glacier-panel-compact">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 10px;">
      <div>
        <strong style="font-size: 14.5px; color: var(--glacier-ink);">晚高峰 20:00—23:00 链路分段观测拓扑</strong>
        <span style="font-size: 12.5px; color: var(--glacier-ink-soft); margin-left: 8px;">点击或悬停节点查看分段排查要点</span>
      </div>
      <span class="glacier-badge glacier-badge-cyan">矢量路径示意</span>
    </div>

    <div style="width: 100%; overflow-x: auto;">
      <svg
        viewBox="0 0 760 190"
        width="100%"
        height="190"
        style="min-width: 580px; display: block; background: #f8fbfd; border: 1px solid var(--glacier-border); border-radius: 10px;"
        role="img"
        aria-label="晚高峰链路分段观测拓扑图：本地宽带端、国内入口中继、专线骨干转发、海外落地节点"
      >
        <defs>
          <linearGradient id="glacierLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0b6aa2" />
            <stop offset="100%" stop-color="#0b8a9e" />
          </linearGradient>
        </defs>

        <!-- Base static track -->
        <line x1="82" y1="95" x2="668" y2="95" stroke="#c5dae8" stroke-width="4" stroke-linecap="round" />
        <!-- Animated packet flow track -->
        <line
          x1="82"
          y1="95"
          x2="668"
          y2="95"
          stroke="url(#glacierLineGrad)"
          stroke-width="3"
          class="glacier-flow-path"
        />

        <!-- Segment labels directly in DOM -->
        <text x="177" y="78" text-anchor="middle" font-size="11" fill="#456075">第1跳：本地与城域接入</text>
        <text x="372" y="78" text-anchor="middle" font-size="11" fill="#456075">第2跳：跨境干线传输</text>
        <text x="570" y="78" text-anchor="middle" font-size="11" fill="#456075">第3跳：目标应用出口</text>

        <g
          v-for="node in nodes"
          :key="node.id"
          style="cursor: pointer;"
          tabindex="0"
          role="button"
          :aria-label="node.label + '：' + node.role"
          @mouseenter="activeNode = node"
          @focus="activeNode = node"
          @click="activeNode = node"
        >
          <circle
            :cx="node.x"
            :cy="node.y"
            r="22"
            :fill="activeNode.id === node.id ? '#0b6aa2' : '#ffffff'"
            :stroke="activeNode.id === node.id ? '#084f7a' : '#0b6aa2'"
            stroke-width="2.5"
          />
          <text
            :x="node.x"
            :y="node.y + 4"
            text-anchor="middle"
            font-size="11.5"
            font-weight="700"
            :fill="activeNode.id === node.id ? '#ffffff' : '#0c2336'"
          >
            {{ node.id.toUpperCase() }}
          </text>
          <text :x="node.x" :y="node.y + 40" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0c2336">
            {{ node.label }}
          </text>
          <text :x="node.x" :y="node.y + 57" text-anchor="middle" font-size="10.5" fill="#647f94">
            {{ node.peakImpact }}
          </text>
        </g>
      </svg>
    </div>

    <div
      style="margin-top: 12px; padding: 12px 14px; background: var(--glacier-surface-tint); border: 1px solid var(--glacier-border); border-radius: 8px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;"
    >
      <div>
        <strong style="color: var(--glacier-accent); font-size: 13.5px;">{{ activeNode.label }}</strong>
        <span style="font-size: 12.5px; color: var(--glacier-ink-soft); margin-left: 8px;">{{ activeNode.role }}</span>
        <div style="font-size: 13px; color: var(--glacier-ink); margin-top: 4px;">{{ activeNode.tip }}</div>
      </div>
    </div>
  </div>
</template>
