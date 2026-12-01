import fs from 'node:fs'
import path from 'node:path'

// Helper: parse exported JS/TS array/object literal safely by stripping TS types and evaluating in Function
function loadTsExports(relPath) {
  let code = fs.readFileSync(relPath, 'utf8')
  // Strip import lines
  code = code.replace(/^import\s+.*$/gm, '')
  // Strip export type blocks
  code = code.replace(/export\s+type\s+\w+\s*=\s*[\s\S]*?(?=\n\n|\nexport\s)/g, '')
  // Strip type annotations on exported consts
  code = code.replace(/export\s+const\s+(\w+)\s*:\s*[^=]+=/g, 'const $1 =')
  code = code.replace(/export\s+const\s+(\w+)\s*=/g, 'const $1 =')
  // Strip exported helper functions at bottom if any
  code = code.replace(/export\s+function\s+[\s\S]*$/m, '')
  const names = [...code.matchAll(/^const\s+(\w+)\s*=/gm)].map(m => m[1])
  const fn = new Function(`${code}\nreturn { ${names.join(', ')} };`)
  return fn()
}

const { projects } = loadTsExports('src/data/projects.ts')
const { adhdWeeklyPicks, musicCrates } = loadTsExports('src/data/music-shelf.ts')
const { resumeProfile, resumeSkills, resumeProjects, resumeExperiences } = loadTsExports('src/data/resume.ts')
const { foodMapRecommendations } = loadTsExports('src/data/food-map-recommendations.ts')

// Read foodMaps from src/data/food-maps.ts cleanly
const foodMapsCode = fs.readFileSync('src/data/food-maps.ts', 'utf8')
const foodMapsMatch = foodMapsCode.match(/export const foodMaps: FoodMap\[\] = (\[[\s\S]*?\n\])/)
const foodMaps = foodMapsMatch ? new Function(`return ${foodMapsMatch[1]}`)() : []

const zh = {
  // Navigation & Footer
  'nav.home': '首页',
  'nav.writing': '文章',
  'nav.projects': 'Projects',
  'nav.foodMaps': '吃喝地图',
  'nav.music': '唱片架',
  'nav.resume': '简历',
  'nav.shares': '想分享的东西',
  'footer.xiaohongshu': '小红书',
  'common.open': 'Open ->',

  // Homepage
  'home.location': 'Foshan, China',
  'home.kicker': 'AI 应用 / Go 全栈 · Local-First 端侧多模态',
  'home.title': '爱吃爱玩爱听歌，不能白来世上走一遭。',
  'home.description': '正在深入钻研端侧开源模型、本地 ASR 与小规模视频理解（及 AMD XDNA2 / 高通 X1E / NVIDIA 本地推理适配），做一点给自己减负的小工具，也认真维护广府半径里的吃喝与歌单。',
  'home.chip.aside': '主推：旁注 · Aside ↗',
  'home.chip.resume': '简历 / Resume →',
  'home.projects.caption': '全部项目 →',
  'home.playlist.title': '唱片架 · Playlist 推荐',
  'home.playlist.caption': '打开全部唱片架 →',
  'home.weekly.play': '▶ 试听 30s',
  'home.weekly.pause': '⏸ 暂停试听',
  'home.weekly.openShelf': '打开唱片架 →',

  // Writing
  'writing.kicker': 'Writing',
  'writing.title': '先把想认真写的东西放在这里。',
  'writing.description': '这里收纳已经写完的 Markdown 文章。现在不做复杂分类，先让文章能好好被读到。',
  'writing.countLabel': '篇文章',
  'writing.markdown': 'Markdown',
  'writing.recent': 'recent first',
  'writing.empty': '文章区已经准备好了，等我开始往里面认真写。',
  'writing.emptyNote': '直接把 Markdown 放进 src/content/posts/，这里就会自动出现。',
  'writing.read': '读这篇 ->',

  // Projects page
  'projects.kicker': 'Projects',
  'projects.title': '最近在做、也一直在用的四个项目。',
  'projects.description': '围绕端侧开源模型、本地 ASR、小规模视频理解与 Agent 基础设施，点进每个项目可查看架构说明与上手方式。',
  'projects.stat.projects': '个项目',
  'projects.stat.flagship': '主推应用',
  'projects.stat.oss': '开源项目',
  'projects.flagship.pill': '主推项目 · Flagship',
  'projects.flagship.sub': 'macOS 原生 · Local-First · Quietly Alive',
  'projects.flagship.visit': '访问 aside.evjohn.icu ↗',
  'projects.flagship.repo': 'GitHub 仓库 ↗',
  'projects.objects': '项目说明',
  'projects.side.flagship': '主推原生应用',
  'projects.side.oss': '开源工具与插件',
  'projects.side.guides': '含架构图与上手指南',
  'projects.side.all': '全部',
  'projects.note': '点击任意项目卡片即可打开独立介绍页，查看架构图、核心设计与快速上手命令。',
  'project.status.active': '在用',
  'project.status.maintained': '维护中',
  'project.status.stable': '稳定',

  // Music page & Record Shelf
  'music.crumb': '/ shares / 唱片架',
  'music.title': '唱片架 · 想分享的音乐',
  'music.description': 'Something I like & something I want to share —— 不是榜单，只是最近想递给你的歌。',
  'music.chip.weekly': '期周推',
  'music.chip.crates': '主题盒',
  'music.chip.tracks': 'tracks',
  'music.platform.apple': 'Apple Music',
  'music.platform.spotify': 'Spotify',
  'music.platform.netease': '网易云',
  'music.weekly.prev': '← 上一期',
  'music.weekly.next': '下一期 →',
  'music.weekly.play30s': '▶ 试听 30s',
  'music.weekly.pause': '暂停试听',
  'music.weekly.openSpotify': '在 Spotify 打开 ↗',
  'music.weekly.openNetease': '网易云音乐 ↗',
  'music.crates.kicker': 'Curated Crates · 深度专题',
  'music.crates.title': '主题唱片盒',
  'music.crates.viewAllPrefix': '查看完整歌单 · 共',
  'music.crates.viewAllSuffix': '首',
  'music.crates.modalTracksSuffix': '首曲目',
  'music.timeline.kicker': 'Liked Archive · 全部收藏',
  'music.timeline.title': '想分享的音乐时间线',
  'music.timeline.order': '按发现时间倒序',
  'music.timeline.play': '▶ 试听',
  'music.timeline.pause': '暂停',
  'music.timeline.listen': '收听',

  // Food map
  'food.kicker': '吃喝地图',
  'food.title': 'EV的美食地图',
  'food.description': '广府口味，不喜勿喷，去之前看好营业时间。',
  'food.collection': '吃喝集',
  'food.preview.title': 'EV的美食地图',
  'food.preview.open': 'Open ->',
  'food.preview.collections': '个吃喝集',
  'food.preview.places': '个店铺',
  'food.unit.cities': '城',
  'food.unit.places.short': '店',
  'food.unit.shops': '家店',
  'food.preview.openFull': '打开完整美食地图',
  'food.index.byProvince': '按省份打开',
  'food.view.all': '全部视角',
  'food.view.prd': '珠三角聚焦',
  'food.source': 'Apple Maps Guides · 点击点位预览',
  'food.openAppleMaps': '在 Apple Maps 打开 ↗',
  'food.reco.kicker': '城市推荐',
  'food.reco.title': '哪些城市推荐吃什么',
  'food.reco.openPrefix': '打开',
  'food.reco.openSuffix': '吃喝集',
  'food.reco.points': '个精选点',
  'region.guangdong': '广东',
  'region.hk-macau-taiwan': '港澳台',
  'region.zhejiang': '浙江',
  'region.jiangsu': '江苏',
  'region.anhui': '安徽',
  'region.fujian': '福建',
  'region.jiangxi': '江西',
  'region.hainan': '海南',

  // Resume static labels
  'resume.badge.remote': '可接远程 / 广佛深',
  'resume.section.summary': '个人概述 · Summary',
  'resume.section.skills': '技术能力 · Skills',
  'resume.section.projects': '代表项目 · Selected Projects',
  'resume.section.experience': '工作经历 · Experience',
  'resume.role': resumeProfile.role,
  'resume.location': resumeProfile.location,
  'resume.summary': resumeProfile.summary,
}

// Projects
for (const p of projects) {
  zh[`project.${p.slug}.name`] = p.name
  zh[`project.${p.slug}.summary`] = p.summary
  zh[`project.${p.slug}.type`] = p.type
  p.tags.forEach((tag, i) => {
    zh[`project.${p.slug}.tag.${i}`] = tag
  })
}

// ADHD Weekly picks
adhdWeeklyPicks.forEach((pick, i) => {
  zh[`weekly.${i}.mood`] = pick.mood
  zh[`weekly.${i}.genre`] = pick.genre
  zh[`weekly.${i}.note`] = pick.note
})

// Music Crates
for (const crate of musicCrates) {
  zh[`crate.${crate.id}.title`] = crate.title
  zh[`crate.${crate.id}.subtitle`] = crate.subtitle
  zh[`crate.${crate.id}.description`] = crate.description
  crate.tags.forEach((tag, i) => {
    zh[`crate.${crate.id}.tag.${i}`] = tag
  })
}

// Food map cities & summaries
for (const m of foodMaps) {
  zh[`food.city.${m.id}.name`] = m.city
  zh[`food.city.${m.id}.region`] = m.region
  zh[`food.city.${m.id}.summary`] = m.summary
}

// Food map recommendations
for (const rec of foodMapRecommendations) {
  zh[`food.reco.${rec.mapId}.city`] = rec.city
  zh[`food.reco.${rec.mapId}.province`] = rec.province
  zh[`food.reco.${rec.mapId}.title`] = rec.title
  zh[`food.reco.${rec.mapId}.description`] = rec.description
  rec.tags.forEach((tag, i) => {
    zh[`food.reco.${rec.mapId}.tag.${i}`] = tag
  })
}

// Resume skills, projects, experiences
resumeSkills.forEach((g, i) => {
  zh[`resume.skill.${i}.label`] = g.label
  zh[`resume.skill.${i}.items`] = g.items
})

resumeProjects.forEach((p, i) => {
  zh[`resume.project.${i}.name`] = p.name
  zh[`resume.project.${i}.subtitle`] = p.subtitle
  zh[`resume.project.${i}.period`] = p.period
  zh[`resume.project.${i}.badge`] = p.badge
  p.bullets.forEach((b, j) => {
    zh[`resume.project.${i}.bullet.${j}`] = b
  })
})

resumeExperiences.forEach((e, i) => {
  zh[`resume.exp.${i}.company`] = e.company
  zh[`resume.exp.${i}.role`] = e.role
  zh[`resume.exp.${i}.period`] = e.period
  if (e.warning) zh[`resume.exp.${i}.warning`] = e.warning
  e.bullets.forEach((b, j) => {
    zh[`resume.exp.${i}.bullet.${j}`] = b
  })
})

fs.mkdirSync('src/data/i18n', { recursive: true })
fs.writeFileSync('src/data/i18n/zh.json', JSON.stringify(zh, null, 2) + '\n', 'utf8')
console.log(`Generated src/data/i18n/zh.json with ${Object.keys(zh).length} keys.`)
