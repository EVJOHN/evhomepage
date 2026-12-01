import fs from 'node:fs'
import { spawn } from 'node:child_process'

const PI_BIN = '/opt/homebrew/bin/pi'
const MODELS = [
  'auto/deepseek-v4.1-flash',
  'auto/glm-5.3-flash',
  'auto/gpt-6.1-terra',
]
const CONCURRENCY = 10
const CHUNK_SIZE = 65

const TARGET_LANGS = [
  { code: 'en', name: 'English', style: 'natural, concise, warm indie-developer English (not robotic)' },
  { code: 'ja', name: 'Japanese (日本語)', style: 'natural, clean modern Japanese suitable for a personal developer/music/food site' },
  { code: 'es', name: 'Spanish (Español)', style: 'natural, idiomatic Spanish suitable for a personal developer/music/food site' },
  { code: 'ko', name: 'Korean (한국어)', style: 'natural, clean modern Korean suitable for a personal developer/music/food site' },
]

const zh = JSON.parse(fs.readFileSync('src/data/i18n/zh.json', 'utf8'))
const entries = Object.entries(zh)

// Split entries into chunks
const chunks = []
for (let i = 0; i < entries.length; i += CHUNK_SIZE) {
  chunks.push(Object.fromEntries(entries.slice(i, i + CHUNK_SIZE)))
}

function runPi(model, prompt) {
  return new Promise((resolve, reject) => {
    const args = [
      '-p',
      '--no-session',
      '--no-tools',
      '--no-extensions',
      '--no-mcp',
      '--no-skills',
      '--model',
      model,
      prompt,
    ]
    const child = spawn(PI_BIN, args, {
      env: { ...process.env, PATH: `/opt/homebrew/bin:/usr/local/bin:${process.env.PATH || ''}` },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', d => { stdout += d.toString() })
    child.stderr.on('data', d => { stderr += d.toString() })
    child.on('error', reject)
    child.on('close', code => {
      if (code !== 0) {
        reject(new Error(`pi exited ${code}: ${stderr.slice(0, 300)}`))
      } else {
        resolve(stdout.trim())
      }
    })
  })
}

function extractJson(text) {
  let cleaned = text.trim()
  // Strip markdown code fences if present
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fenceMatch) cleaned = fenceMatch[1].trim()
  const firstBrace = cleaned.indexOf('{')
  const lastBrace = cleaned.lastIndexOf('}')
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1)
  }
  return JSON.parse(cleaned)
}

async function translateChunk(lang, chunkIdx, chunkObj, modelIdx) {
  const keys = Object.keys(chunkObj)
  const prompt = [
    `Translate the JSON string values below from Chinese into ${lang.name}.`,
    `Style: ${lang.style}.`,
    `Rules:`,
    `1. Return ONLY a valid JSON object with the EXACT same ${keys.length} keys.`,
    `2. Do NOT wrap in markdown or add any explanation.`,
    `3. Keep technical/brand/product names intact: EV, Aside, recording-mcp, nexusgate, dsh-rtk-bridge, Atrium, Spotify, Apple Music, Apple Maps, Go, SQLite, MCP, Swift, AppKit, React, TypeScript, AMD XDNA2, Snapdragon X Elite (X1E), NVIDIA, RK3566, EasyTier, NATS JetStream, MinerU, Qwen3-ASR, DSH Market, ADHD.`,
    `4. Keep arrow/emoji markers (→, ←, ↗, ▶, ⏸, ⚠️) consistent with the source.`,
    `5. For "旁注 · Aside", keep "Aside" clearly visible (e.g. "Aside" or localized subtitle + Aside).`,
    ``,
    JSON.stringify(chunkObj, null, 2),
  ].join('\n')

  for (let attempt = 0; attempt < 3; attempt++) {
    const model = MODELS[(modelIdx + attempt) % MODELS.length]
    const t0 = Date.now()
    try {
      const raw = await runPi(model, prompt)
      const parsed = extractJson(raw)
      const missing = keys.filter(k => typeof parsed[k] !== 'string' || !parsed[k].trim())
      if (missing.length > 0) {
        // Fill any single missing key with fallback or retry
        if (attempt < 2) {
          console.warn(`[${lang.code}#${chunkIdx}] ${model} missing ${missing.length} keys, retrying...`)
          continue
        }
        for (const k of missing) parsed[k] = chunkObj[k]
      }
      const result = {}
      for (const k of keys) result[k] = parsed[k]
      console.log(`✓ [${lang.code}#${chunkIdx}] ${keys.length} keys via ${model} in ${((Date.now() - t0) / 1000).toFixed(1)}s`)
      return result
    } catch (err) {
      console.warn(`✗ [${lang.code}#${chunkIdx}] ${model} attempt ${attempt + 1} failed: ${err.message.slice(0, 140)}`)
    }
  }
  throw new Error(`Failed [${lang.code}#${chunkIdx}] after 3 attempts`)
}

async function main() {
  const tasks = []
  let jobIndex = 0
  for (const lang of TARGET_LANGS) {
    chunks.forEach((chunkObj, chunkIdx) => {
      const idx = jobIndex++
      tasks.push({ lang, chunkIdx, chunkObj, modelIdx: idx })
    })
  }

  console.log(`Dispatching ${tasks.length} translation jobs across ${MODELS.length} Magpie models (concurrency=${CONCURRENCY})...`)
  const resultsByLang = Object.fromEntries(TARGET_LANGS.map(l => [l.code, new Array(chunks.length)]))

  let cursor = 0
  async function worker() {
    while (cursor < tasks.length) {
      const task = tasks[cursor++]
      const translated = await translateChunk(task.lang, task.chunkIdx, task.chunkObj, task.modelIdx)
      resultsByLang[task.lang.code][task.chunkIdx] = translated
    }
  }

  const tStart = Date.now()
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, tasks.length) }, () => worker()))

  for (const lang of TARGET_LANGS) {
    const merged = Object.assign({}, ...resultsByLang[lang.code])
    const outPath = `src/data/i18n/${lang.code}.json`
    fs.writeFileSync(outPath, JSON.stringify(merged, null, 2) + '\n', 'utf8')
    console.log(`Saved ${outPath} (${Object.keys(merged).length}/${entries.length} keys)`)
  }
  console.log(`All translations completed in ${((Date.now() - tStart) / 1000).toFixed(1)}s.`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
