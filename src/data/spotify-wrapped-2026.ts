/**
 * [TEMPORARY MODULE - 3 MONTHS]
 * 2026 Spotify Wrapped 年度听歌报告数据。
 * 展示周期：2026-12-03 至 2027-03-03（约 3 个月）。
 * 到期后可直接从 src/pages/shares/music.astro 移除 <Wrapped2026Card />，归档或保留博客文章即可。
 */
import { musicShareItems, type MusicShareItem } from '@/data/music-shares'

export type WrappedTopSong = {
  rank: number
  title: string
  artist: string
  plays: number
  note?: string
  coverImageUrl?: string
  previewUrl?: string | null
  spotifyUrl: string
  appleUrl: string
  neteaseUrl: string
}

export type WrappedShareCard = {
  id: string
  title: string
  caption: string
  src: string
}

export const wrapped2026Summary = {
  year: 2026,
  rangeLabel: '1 月 1 日 – 11 月 15 日',
  totalMinutes: 50240,
  percentileText: '排名前 4% 的听众，超越了 9.6 亿人',
  listeningAge: 63,
  listeningAgeDelta: '比去年成熟了 3 岁',
  genreCount: 427,
  languageCount: 14,
  listeningStatus: '异地恋',
  listeningStatusDesc: '我对音乐的热爱不分国界。收听了 14 种语言的歌曲，涵盖世界各地的曲风。',
  firstSong: {
    title: 'Gimme! Gimme! Gimme! (A Man After Midnight)',
    artist: 'ABBA',
    album: 'Voulez-Vous',
    playedAt: '2026 年 1 月 1 日 01:16',
  },
  topGenres: [
    '粤语流行',
    '城市流行音乐',
    '日本独立音乐',
    '复古灵魂乐',
    '台湾独立音乐',
  ],
}

export const wrapped2026Cards: WrappedShareCard[] = [
  {
    id: 'first-song',
    title: '2026 第一首歌',
    caption: 'ABBA · Gimme! Gimme! Gimme!（1月1日 01:16）',
    src: '/wrapped/2026/01-first-song.webp',
  },
  {
    id: 'minutes',
    title: '收听分钟数',
    caption: '50,240 分钟 · 前 4%',
    src: '/wrapped/2026/02-minutes.webp',
  },
  {
    id: 'age',
    title: '收听年龄',
    caption: '63 岁 · 比去年成熟了 3 岁',
    src: '/wrapped/2026/03-listening-age.webp',
  },
  {
    id: 'genres',
    title: '最爱曲风 Top 5',
    caption: '427 种曲风里最常驻的 5 种',
    src: '/wrapped/2026/04-top-genres.webp',
  },
  {
    id: 'status',
    title: '收听状态：异地恋',
    caption: '跨越 14 种语言的歌单',
    src: '/wrapped/2026/05-listening-status.webp',
  },
  {
    id: 'top-song',
    title: '年度单曲 #1',
    caption: '王菲 · Miss You Night & Day（40 次）',
    src: '/wrapped/2026/06-top-song.webp',
  },
  {
    id: 'top-5',
    title: '最爱歌曲 Top 5',
    caption: '王菲 / 蛋堡 / 陳嫻靜 / 國蛋',
    src: '/wrapped/2026/07-top-5-songs.webp',
  },
]

type RawWrappedTopSong = {
  rank: number
  title: string
  artist: string
  plays: number
  note?: string
  coverImageUrl?: string
  previewUrl?: string | null
  appleUrl?: string
  neteaseUrl?: string
}

const rawTopSongs: RawWrappedTopSong[] = [
  {
    rank: 1,
    title: 'Miss You Night & Day',
    artist: '王菲',
    plays: 40,
    note: '三月首次播放，之后足足听了 40 次',
    coverImageUrl: '/wrapped/2026/covers/rank-1.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/03/7d/83/037d83e7-dd5a-6f4a-11df-be43ba68a027/mzaf_1422983061562299689.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/miss-you-night-day/1463501453?i=1463501767&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=25769499',
  },
  {
    rank: 2,
    title: '偷偷',
    artist: '蛋堡, 閻韋伶',
    plays: 25,
    note: '连续播放 5 天，欲罢不能',
    coverImageUrl: '/wrapped/2026/covers/rank-2.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/f8/3b/34f83b25-3a73-3099-13df-b326cfe26e86/mzaf_14989622369784103202.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E5%A4%9C%E9%96%93%E6%BC%AB%E9%81%8A/1069241103?i=1069242170&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=76852',
  },
  {
    rank: 3,
    title: 'New notes',
    artist: '陳嫻靜',
    plays: 25,
    note: '播放天数最多的一首，一触即播的快捷键',
    coverImageUrl: '/wrapped/2026/covers/rank-3.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/16/3d/b9/163db9fb-0ffa-3591-d736-894173d87424/mzaf_17189509230561262306.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/new-notes/1799903617?i=1799903620&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=2681067724',
  },
  { rank: 4, title: '季候風', artist: '王菲', plays: 23 },
  {
    rank: 5,
    title: 'Painkiller',
    artist: '國蛋, Karencici',
    plays: 23,
    coverImageUrl: '/wrapped/2026/covers/rank-5.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/34/1a/cd341a00-c32b-2e38-025a-73e75518cc0e/mzaf_3455478613298325876.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/painkiller-feat-karencici/1671993254?i=1671993714&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=2022408750',
  },
  {
    rank: 6,
    title: '愛總時刻盛開',
    artist: 'Dizkar',
    plays: 23,
    coverImageUrl: '/wrapped/2026/covers/rank-6.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/77/11/2e/77112e0f-373c-fdf3-f832-9ad6893e303a/mzaf_3529445538888404877.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E6%84%9B%E7%B8%BD%E6%99%82%E5%88%BB%E7%9B%9B%E9%96%8B/1785334956?i=1785335217&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=2655897679',
  },
  { rank: 7, title: 'Bonjour & Goodnight', artist: 'Lu1, 李丁丁', plays: 22 },
  {
    rank: 8,
    title: "It's Gonna Be Alright",
    artist: '顺子',
    plays: 22,
    coverImageUrl: '/wrapped/2026/covers/rank-8.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/0c/3c/bd/0c3cbdc2-7077-208f-1d67-8ca6f4497879/mzaf_17262962111042317765.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/its-gonna-be-alright/905230348?i=905230354&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=287324',
  },
  { rank: 9, title: 'Timeless', artist: 'Sérgio Mendes, India.Arie', plays: 22 },
  {
    rank: 10,
    title: 'Last Summer Whisper',
    artist: '杏里',
    plays: 20,
    coverImageUrl: '/wrapped/2026/covers/rank-10.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0e/ec/60/0eec6009-592f-d497-a544-5d1dc76f9091/mzaf_9382514705372830217.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/last-summer-whisper/6775340859?i=6775340860&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=22818003',
  },
  { rank: 11, title: 'Together Again', artist: 'Janet Jackson', plays: 20 },
  {
    rank: 12,
    title: '老爺車',
    artist: '馬念先',
    plays: 20,
    coverImageUrl: '/wrapped/2026/covers/rank-12.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/97/57/fd9757eb-53f6-3f7a-0752-7cc1523d658e/mzaf_10289409439376400012.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E8%80%81%E7%88%BA%E8%BB%8A/6774485943?i=6774485955&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=3389393539',
  },
  {
    rank: 13,
    title: '說,你愛我',
    artist: '陳淑樺',
    plays: 19,
    coverImageUrl: '/wrapped/2026/covers/rank-13.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/5f/b5/215fb5ab-327a-9003-d71d-530e4a7e1561/mzaf_7170943023898919494.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E8%AA%AA-%E4%BD%A0%E6%84%9B%E6%88%91/1046468759?i=1046470331&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=211155',
  },
  {
    rank: 14,
    title: '寂寞是什麼',
    artist: '馬念先, 陳嫻靜',
    plays: 19,
    coverImageUrl: '/wrapped/2026/covers/rank-14.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/82/72/0f8272db-02c7-d40b-8192-e7224c33e513/mzaf_720039222773467393.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E5%AF%82%E5%AF%9E%E6%98%AF%E4%BB%80%E9%BA%BC-feat-%E9%99%B3%E5%AB%BA%E9%9D%9C/6774485943?i=6774485952&uo=4',
    neteaseUrl: 'https://music.163.com/song?id=3389394097',
  },
  {
    rank: 15,
    title: '食等睡等',
    artist: '陳以諾Sarah',
    plays: 19,
    coverImageUrl: '/wrapped/2026/covers/rank-15.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/31/d0/3a31d065-2d32-cbf9-da42-f6dd0761d00d/mzaf_9131397715134226862.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E9%A3%9F%E7%AD%89%E7%9D%A1%E7%AD%89/1860618501?i=1860618506&uo=4',
  },
  { rank: 16, title: '花之色', artist: '林憶蓮', plays: 18 },
  {
    rank: 17,
    title: '關於小熊',
    artist: '蛋堡',
    plays: 17,
    coverImageUrl: '/wrapped/2026/covers/rank-17.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e4/70/af/e470af83-d4a9-39cb-cac6-1f6150e45f94/mzaf_3184868265084430350.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E8%8B%A5%E4%B8%8D%E9%97%9C%E6%96%BC%E5%B0%8F%E7%86%8A/1746288296?i=1746288298&uo=4',
  },
  {
    rank: 18,
    title: '睡吧寶貝',
    artist: '國蛋',
    plays: 17,
    coverImageUrl: '/wrapped/2026/covers/rank-18.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/db/14/fa/db14fae1-049e-f3f2-bcba-005ff53cd5ba/mzaf_12101238431753868860.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/%E7%9D%A1%E5%90%A7%E5%AF%B6%E8%B2%9D/1446722906?i=1446722909&uo=4',
  },
  { rank: 19, title: 'Yesterday', artist: '國蛋', plays: 17 },
  {
    rank: 20,
    title: 'Highlight',
    artist: 'Lu1, Cee, 蛋堡',
    plays: 17,
    coverImageUrl: '/wrapped/2026/covers/rank-20.jpg',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/ff/16/d7ff1673-31e1-26d9-6b95-c22ac2a691f9/mzaf_3669007777802081240.plus.aac.p.m4a',
    appleUrl: 'https://music.apple.com/hk/album/highlight-feat-%E8%9B%8B%E5%A0%A1/1822586230?i=1822586611&uo=4',
  },
]

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

const shareItemByTitle = new Map<string, MusicShareItem>()
for (const item of musicShareItems) {
  const key = normalizeKey(item.title)
  if (!shareItemByTitle.has(key)) {
    shareItemByTitle.set(key, item)
  }
}

export const wrapped2026TopSongs: WrappedTopSong[] = rawTopSongs.map(song => {
  const matched = shareItemByTitle.get(normalizeKey(song.title))
  const searchTerm = encodeURIComponent(`${song.title} ${song.artist}`)
  return {
    ...song,
    coverImageUrl: matched?.coverImageUrl || song.coverImageUrl,
    previewUrl: matched?.previewUrl || song.previewUrl || null,
    spotifyUrl: matched?.links.spotify || `https://open.spotify.com/search/${searchTerm}`,
    appleUrl: matched?.links.apple || song.appleUrl || `https://music.apple.com/hk/search?term=${searchTerm}`,
    neteaseUrl: matched?.links.netease || song.neteaseUrl || `https://music.163.com/#/search/m/?s=${searchTerm}`,
  }
})
