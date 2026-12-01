import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'
import { profileConfig } from '@/config'

/**
 * Markdown twin of every post.
 *
 * Cloudflare's "agent-oriented Markdown" converts the rendered HTML back into
 * Markdown at request time, which is lossy — it has to re-derive structure that
 * we already have. These posts are authored in Markdown, so the honest thing to
 * serve an agent is the source itself, plus a short provenance header telling it
 * where the canonical HTML lives and who wrote it.
 */
export const getStaticPaths = (async () => {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  )
  return posts.map(entry => ({
    params: { slug: entry.slug },
    props: { entry },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute = ({ props, site }) => {
  const { entry } = props as {
    entry: Awaited<ReturnType<typeof getCollection<'posts'>>>[number]
  }
  const { data, body } = entry
  const canonical = new URL(
    `/posts/${entry.slug}/`,
    site ?? 'https://evjohn.icu',
  ).href

  const published = data.published
    ? new Date(data.published).toISOString().slice(0, 10)
    : ''

  const header = [
    `# ${data.title}`,
    '',
    data.description ? `> ${data.description}` : null,
    data.description ? '' : null,
    `- 作者：${profileConfig.name}`,
    published ? `- 发布日期：${published}` : null,
    data.category ? `- 分类：${data.category}` : null,
    data.tags.length > 0 ? `- 标签：${data.tags.join('、')}` : null,
    `- 原文：${canonical}`,
    '',
    '---',
    '',
  ]
    .filter(line => line !== null)
    .join('\n')

  return new Response(`${header}${body.trim()}\n`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
