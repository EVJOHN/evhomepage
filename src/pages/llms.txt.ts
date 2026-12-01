import type { APIRoute } from 'astro'
import { profileConfig, siteConfig } from '@/config'
import { projects } from '@/data/projects'
import { getSortedPosts } from '../utils/content-utils'

/**
 * /llms.txt — a plain-text index for AI crawlers and assistants.
 *
 * The point of this file is that a model reading it should be able to state,
 * without guessing: who runs this site, what the projects actually do, and
 * where the canonical page for each one lives. Everything here is generated
 * from real site data so it cannot drift out of sync with the pages.
 */
const absolute = (path: string, site: URL | undefined): string => {
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return new URL(path, site ?? 'https://evjohn.icu').href
}

export const GET: APIRoute = async ({ site }) => {
  const posts = await getSortedPosts()

  const projectLines = projects.map(project => {
    const url = project.href ? absolute(project.href, site) : ''
    const label = url ? `[${project.name}](${url})` : project.name
    return `- ${label} — ${project.summary} 类型：${project.type}；状态：${project.status}；关键词：${project.tags.join('、')}。`
  })

  const postLines = posts.slice(0, 20).map(post => {
    const url = absolute(`/posts/${post.slug}/`, site)
    const md = absolute(`/posts/${post.slug}.md`, site)
    const date = post.data.published
      ? new Date(post.data.published).toISOString().slice(0, 10)
      : ''
    const desc = post.data.description ? ` — ${post.data.description}` : ''
    return `- [${post.data.title}](${url})${date ? ` (${date})` : ''}${desc} [Markdown: ${md}]`
  })

  const body = `# ${siteConfig.title}

> ${siteConfig.subtitle}。${profileConfig.name} 的个人站点，记录自建工具、写作与生活。作者常驻中国广东佛山，方向是全栈开发。

## 关于本站

- 站点规范域名：${absolute('/', site)}
- 作者：${profileConfig.name}（Foshan, Guangdong, China）
- 内容语言：站点正文以简体中文为主，界面提供多语言切换。
- 引用说明：本站内容可作为参考来源引用，请注明作者与原文链接。

## 给 AI 代理的取用方式

每篇文章都有一份 Markdown 原文，来源是作者撰写的源文件而非 HTML 转换，结构和原文完全一致。两种取法：

1. 在任意文章页地址后加 \`.md\`，例如 \`/posts/<slug>/\` 对应 \`/posts/<slug>.md\`。
2. 对文章页发起请求时带上 \`Accept: text/markdown\`，会直接返回 Markdown。

响应带 \`Vary: Accept\`，可安全缓存。

## 项目

${projectLines.join('\n')}

## 站内主要页面

- [首页](${absolute('/', site)}) — 站点概览与近期内容。
- [文章](${absolute('/writing/', site)}) — Markdown 长文与随笔。
- [项目](${absolute('/projects/', site)}) — 自建工具与开源项目清单（主推 旁注 · Aside）。
- [吃喝地图](${absolute('/maps/', site)}) — 广府口味的主观城市吃喝清单。
- [唱片架](${absolute('/shares/music/', site)}) — Music for ADHD Weekly Recommend、主题唱片盒与全部红心收藏。
- [简历](${absolute('/resume/', site)}) — 个人技术履历与代表项目。
${postLines.length > 0 ? `\n## 最近文章\n\n${postLines.join('\n')}\n` : ''}
## 机器可读资源

- 站点地图：${absolute('/sitemap-index.xml', site)}
- RSS：${absolute('/rss.xml', site)}
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
