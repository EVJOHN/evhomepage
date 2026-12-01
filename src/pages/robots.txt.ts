import type { APIRoute } from 'astro'

/**
 * Note: if this site sits behind Cloudflare with the managed "AI Scrapers and
 * Crawlers" rule enabled, Cloudflare prepends its own block (Content-Signal
 * directives plus Disallow rules for training crawlers) to whatever the origin
 * returns. What is written here is the origin's intent; the served file may be
 * more restrictive. Check the deployed /robots.txt after changing anything.
 *
 * The distinction that matters: training crawlers (GPTBot, Google-Extended,
 * CCBot, ClaudeBot) only affect model training, while *search* crawlers
 * (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Googlebot) decide whether
 * this site can be cited in AI answers at all. The allows below are explicit so
 * that intent survives future edits.
 */
const searchCrawlers = [
  'OAI-SearchBot',
  'PerplexityBot',
  'Claude-SearchBot',
  'Googlebot',
  'Bingbot',
  'Baiduspider',
]

const robotsTxt = `
${searchCrawlers.map(ua => `User-agent: ${ua}\nAllow: /`).join('\n\n')}

User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', import.meta.env.SITE).href}
`.trim()

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
