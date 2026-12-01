export type ProjectStatus = 'active' | 'maintained' | 'stable'

export type Project = {
  slug: string
  name: string
  summary: string
  status: ProjectStatus
  type: string
  tags: string[]
  href?: string
  repoUrl?: string
  source?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'aside',
    name: '旁注 · Aside',
    summary:
      'Listening becomes understanding. macOS 原生课堂与会议实时知识地图：实时转录、安静生长的稳定主题树与带来源概念旁注，支持 Apple 本地 ASR / Qwen3-ASR / 火山多引擎切换，Local-First 拒绝订阅。',
    status: 'active',
    type: '主推 · macOS 原生',
    tags: ['Swift / AppKit', '本地 ASR', '知识地图', 'Local-First'],
    href: 'https://aside.evjohn.icu',
    repoUrl: 'https://github.com/evjohn-icu/aside',
    source: 'README',
    featured: true,
  },
  {
    slug: 'recording-mcp',
    name: 'recording-mcp',
    summary:
      'Go + SQLite 本地录音记忆与 Agent 上下文工具：可修订、可追溯的混合检索记忆库，提供 MCP 与本地 Web UI，正在推进 AMD XDNA2（NPU）、高通 X1E 与 NVIDIA GPU 本地推理适配。',
    status: 'active',
    type: 'Agent 记忆工具',
    tags: ['Go', 'MCP', 'SQLite', 'XDNA2 / X1E / CUDA'],
    href: 'https://github.com/evjohn-icu/recording-mcp',
    source: 'README',
  },
  {
    slug: 'nexusgate',
    name: 'nexusgate',
    summary:
      'Go 本地优先视频镜头级检索（仅 9 个直接依赖）：只读扫描原片库，适配本地推理与 Qwen / Gemini / StepFun / OpenAI 兼容视频模型及火山 ASR，支持 Hub/Worker 分布式转码、证据门禁与 MCP。',
    status: 'active',
    type: '视频智能检索',
    tags: ['Go', '视频理解', 'Multi-Model', 'MCP'],
    href: 'https://github.com/evjohn-icu/nexusgate',
    source: 'README',
  },
  {
    slug: 'dsh-rtk-bridge',
    name: 'dsh-rtk-bridge',
    summary:
      'DeepSeek Harness 插件（已上架 DSH Market / npm）：零侵入将 Shell 命令经本地 rtk 压缩输出，实测减少 34–77% 工具输出 Token，支持 fail-open 与 Windows 别名保护。',
    status: 'maintained',
    type: 'Agent 基础设施插件',
    tags: ['DSH Market', 'Token 压缩', 'Plugin'],
    href: 'https://github.com/evjohn-icu/dsh-rtk-bridge',
    source: 'README',
  },
  {
    slug: 'neuraxis',
    name: 'Neuraxis',
    summary: '给 ADHD 大脑造的执行脚手架：乱麻原样丢进去，AI 摊开成草案，点头才算数，提醒交给 Apple。目前唯一的真实用户是我自己。',
    status: 'active',
    type: '执行系统',
    tags: ['ADHD', 'AI 拆解', 'Go/SwiftUI'],
    href: '/neuraxis/',
  },
  {
    slug: 'money-anchor-hermes-pack',
    name: '钱锚',
    summary: '帮我管住钱和消费冲动的小工具：账单、想买的东西、复盘和 ADHD Tax 都放到一个地方。',
    status: 'active',
    type: 'Hermes 包',
    tags: ['记账', '消费复盘', 'Hermes'],
    href: 'https://github.com/evjohn-icu/money-anchor-hermes-pack',
    source: 'README',
  },
  {
    slug: 'medpolicy-pathway-demo',
    name: '政策迷宫',
    summary: '把一堆政策条件拆成能走的路线图：输入规则和案例，看看哪条路径可能走得通。',
    status: 'maintained',
    type: '规则演示',
    tags: ['政策规则', '路径判断', 'Go'],
    href: 'https://github.com/evjohn-icu/medpolicy-pathway-demo',
    source: 'README',
  },
  {
    slug: 'jibuxia',
    name: '记不下',
    summary: '脑子装不下的时候先丢到这里：链接、资料、碎碎念，之后再整理成能搜索、能问答的外脑。',
    status: 'stable',
    type: '外脑工具',
    tags: ['链接收纳', '资料整理', 'LLM'],
    href: 'https://github.com/evjohn-icu/jibuxia',
    source: 'README',
  },
]

export type ProjectStats = {
  projects: number
  demos: number
  tools: number
  needsReadme: number
}

export const projectStats: ProjectStats = {
  projects: projects.length,
  demos: projects.filter(project => project.type.includes('演示')).length,
  tools: projects.filter(
    project =>
      project.type.includes('工具') ||
      project.type.includes('包') ||
      project.type.includes('插件') ||
      project.type.includes('检索'),
  ).length,
  needsReadme: projects.filter(project => project.source !== 'README').length,
}
