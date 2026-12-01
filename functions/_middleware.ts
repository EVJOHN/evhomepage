/**
 * Content negotiation for agents: `Accept: text/markdown` gets Markdown.
 *
 * This is the free-tier equivalent of Cloudflare's "agent-oriented Markdown"
 * Pro feature, with one deliberate difference: instead of converting the
 * rendered HTML back to Markdown at request time, we serve a `.md` twin that
 * was emitted at build time from the original Markdown source. Nothing has to
 * be re-derived, so nothing is lost.
 *
 * Design rules:
 * - Fail open. If there is no `.md` twin, or anything goes wrong, serve the
 *   normal HTML response. An agent asking for Markdown should never get a
 *   worse result than a browser would.
 * - Only touch GET/HEAD. Never interfere with other methods.
 * - Always set `Vary: Accept` so caches do not serve Markdown to a browser
 *   (or HTML to an agent) from the same cache entry.
 */

const wantsMarkdown = (accept: string): boolean => {
  if (!accept) return false
  // Ignore the `*/*` that every browser sends; require Markdown to be asked
  // for by name.
  return accept
    .split(',')
    .map(part => part.split(';')[0].trim().toLowerCase())
    .some(type => type === 'text/markdown' || type === 'text/x-markdown')
}

/** `/posts/foo/` and `/posts/foo` both map to `/posts/foo.md`. */
const markdownPathFor = (pathname: string): string | null => {
  if (pathname.endsWith('.md')) return null // already the twin
  const trimmed = pathname.replace(/\/+$/, '')
  if (trimmed === '') return null // homepage has no twin
  return `${trimmed}.md`
}

const withMarkdownHeaders = (response: Response): Response => {
  const headers = new Headers(response.headers)
  headers.set('Content-Type', 'text/markdown; charset=utf-8')
  headers.set('Vary', 'Accept')
  headers.set('X-Content-Negotiated', 'markdown')
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

const withVary = (response: Response): Response => {
  const headers = new Headers(response.headers)
  const existing = headers.get('Vary')
  if (!existing) headers.set('Vary', 'Accept')
  else if (!/\baccept\b/i.test(existing))
    headers.set('Vary', `${existing}, Accept`)
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export const onRequest: PagesFunction = async context => {
  const { request, next } = context

  if (request.method !== 'GET' && request.method !== 'HEAD') return next()

  const accept = request.headers.get('Accept') ?? ''
  if (!wantsMarkdown(accept)) return withVary(await next())

  const url = new URL(request.url)
  const mdPath = markdownPathFor(url.pathname)
  if (!mdPath) return withVary(await next())

  try {
    const mdURL = new URL(mdPath, url.origin)
    const mdResponse = await next(new Request(mdURL, request))
    if (mdResponse.ok) return withMarkdownHeaders(mdResponse)
  } catch {
    // fall through to HTML
  }

  return withVary(await next())
}
