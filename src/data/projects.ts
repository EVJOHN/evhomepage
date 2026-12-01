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
      '为非本土语言课堂打造的原生 macOS 安静伴读：实时双语、术语旁注、边听边长的主题树与课后复习笔记。',
    status: 'active',
    type: '主推 · macOS 原生',
    tags: ['Swift / AppKit', '本地 ASR', '知识地图', 'Local-First'],
    href: 'https://aside.evjohn.icu/',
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
    href: '/projects/recording-mcp/',
    repoUrl: 'https://github.com/evjohn-icu/recording-mcp',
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
    href: '/projects/nexusgate/',
    repoUrl: 'https://github.com/evjohn-icu/nexusgate',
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
    href: '/projects/dsh-rtk-bridge/',
    repoUrl: 'https://github.com/evjohn-icu/dsh-rtk-bridge',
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
      project.type.includes('插件') ||
      project.type.includes('检索') ||
      project.type.includes('原生'),
  ).length,
  needsReadme: projects.filter(project => project.source !== 'README').length,
}
