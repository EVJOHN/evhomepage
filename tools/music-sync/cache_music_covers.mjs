import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import sharp from 'sharp'

const TARGET_FILES = [
  'src/data/music-shares.ts',
  'src/data/music-shelf.ts',
]
const OUT_DIR = 'public/covers'
const CONCURRENCY = 12
const SIZE = 160
const QUALITY = 78

const URL_REGEX = /https:\/\/i\.scdn\.co\/image\/[a-zA-Z0-9_-]+/g

function hashFor(url) {
  return crypto.createHash('sha1').update(url).digest('hex').slice(0, 12)
}

function preferMediumSpotify(url) {
  // Spotify CDN: b273 = 640px, 1e02 = 300px (faster download, identical aspect ratio)
  return url.replace('/ab67616d0000b273', '/ab67616d00001e02')
}

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'evjohn-cover-cache/1.0' },
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

async function cacheOne(url) {
  const id = hashFor(url)
  const outPath = path.join(OUT_DIR, `${id}.webp`)
  const publicPath = `/covers/${id}.webp`

  try {
    await fs.access(outPath)
    return { url, publicPath, cached: true }
  } catch {
    // not yet cached
  }

  let buf
  try {
    buf = await fetchBuffer(preferMediumSpotify(url))
  } catch {
    buf = await fetchBuffer(url)
  }

  await sharp(buf)
    .resize(SIZE, SIZE, { fit: 'cover' })
    .webp({ quality: QUALITY })
    .toFile(outPath)

  return { url, publicPath, cached: false }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length)
  let next = 0

  async function loop() {
    while (next < items.length) {
      const idx = next++
      try {
        results[idx] = await worker(items[idx])
      } catch (err) {
        results[idx] = { url: items[idx], error: String(err) }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, loop))
  return results
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true })

  const contents = await Promise.all(
    TARGET_FILES.map(async file => ({
      file,
      text: await fs.readFile(file, 'utf-8'),
    })),
  )

  const uniqueUrls = new Set()
  for (const { text } of contents) {
    for (const match of text.matchAll(URL_REGEX)) {
      uniqueUrls.add(match[0])
    }
  }

  const urls = Array.from(uniqueUrls)
  console.log(`Found ${urls.length} unique Spotify cover URLs. Caching as ${SIZE}x${SIZE} WebP...`)

  const results = await runPool(urls, CONCURRENCY, cacheOne)
  const map = new Map()
  let ok = 0
  let reused = 0
  let failed = 0

  for (const r of results) {
    if (r?.publicPath) {
      map.set(r.url, r.publicPath)
      ok++
      if (r.cached) reused++
    } else {
      failed++
    }
  }

  for (const { file, text } of contents) {
    const updated = text.replace(URL_REGEX, match => map.get(match) ?? match)
    if (updated !== text) {
      await fs.writeFile(file, updated, 'utf-8')
      console.log(`Updated ${file}`)
    }
  }

  console.log(`Done: cached=${ok} (reused=${reused}), failed=${failed}`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
