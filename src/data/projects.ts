export type ProjectStatus = 'active' | 'maintained' | 'stable'

export type Project = {
  slug: string
  name: string
  summary: string
  status: ProjectStatus
  type: string
  tags: string[]
  href?: string
  source?: string
}

export const projects: Project[] = [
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
  tools: projects.filter(project => project.type.includes('工具') || project.type.includes('包')).length,
  needsReadme: projects.filter(project => project.source !== 'README').length,
}
