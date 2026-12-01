export type ShelfTrack = {
  title: string
  artist: string
  album: string
  coverImageUrl: string
  previewUrl?: string
  spotifyUrl: string
  note?: string
}

export type WeeklyRecommendPick = ShelfTrack & {
  issue: string
  weekLabel: string
  mood: string
  genre: string
  note: string
}

export type MusicCrate = {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  tracks: ShelfTrack[]
}

export const adhdWeeklyPicks: WeeklyRecommendPick[] = [
  {
    issue: 'WEEK #03',
    weekLabel: '2026.11 W4',
    mood: '专注稳态 · 轻律动',
    genre: '华语 R&B / Indie',
    title: 'Look at You!',
    artist: '薛詒丹',
    album: '孤獨金魚圖鑑',
    coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b2733235890dae93fca13906620a',
    previewUrl:
      'https://p.scdn.co/mp3-preview/12f68eef3c0f7d42fd303806c7d01899ec7d3e12?cid=9950ac751e34487dbbe027c4fd7f8e99',
    spotifyUrl: 'https://open.spotify.com/track/5pqi0yM40JWp5KtWMKR64Y',
    note: '最近红心第一位。鼓点干脆、人声松弛，下午脑子开始发散时放一遍很管用。',
  },
  {
    issue: 'WEEK #02',
    weekLabel: '2026.11 W3',
    mood: '夜间多巴胺 · 丝滑',
    genre: 'Japanese Urban R&B',
    title: 'Candy',
    artist: '具島直子',
    album: 'URBAN BLUES Presents BEST OF NAOKO GUSHIMA',
    coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273ba9d3d1bf1711c22915b68b8',
    previewUrl:
      'https://p.scdn.co/mp3-preview/f522c208408fc65a7590ed1b532c113b8ab7a91f?cid=9950ac751e34487dbbe027c4fd7f8e99',
    spotifyUrl: 'https://open.spotify.com/track/5OUnJyo4Cb9bFPzDWb5GAK',
    note: '历年最爱常驻选手。90 年代日系 Urban R&B 的质感，深夜写代码循环完全不腻。',
  },
  {
    issue: 'WEEK #01',
    weekLabel: '2026.11 W2',
    mood: '脑雾清空 · Groove',
    genre: 'Broken Beat / Neo-Soul',
    title: 'Affection',
    artist: 'grooveman Spot, Ahu',
    album: 'Change Situations',
    coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b27348dbf8db89a39e9019e4866c',
    previewUrl:
      'https://p.scdn.co/mp3-preview/49b128df7160df9bd01b41dc02b5c647e12a78b8?cid=9950ac751e34487dbbe027c4fd7f8e99',
    spotifyUrl: 'https://open.spotify.com/track/3h5Iu8nfcfU34yAMBd6GeQ',
    note: '节奏层次很细但不吵，适合在思路打结时把注意力重新拉回手头的事。',
  },
]

export const musicCrates: MusicCrate[] = [
  {
    id: 'brazil-boogie',
    number: 'CRATE 01',
    title: '80s 巴西 Boogie & MPB',
    subtitle: '阳光、合成器与松弛的南美律动',
    description: '最近挖到停不下来的一批 80 年代巴西老歌，编曲丰满又带着热带松弛感，特别适合周末开车或午后提神。',
    tags: ['Brazilian Boogie', 'MPB', '1980s'],
    tracks: [
      {
        title: 'Frisson',
        artist: 'Tunai',
        album: 'Em Cartaz...',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b2733ec61b22e2e9d68ff28ecd41',
        previewUrl:
          'https://p.scdn.co/mp3-preview/40056f38513e7dce21ed6f63b9c38f7f3ae3784b?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/3L3R5s3kaz3heUdPQijWtA',
      },
      {
        title: 'O melhor vai começar',
        artist: 'Guilherme Arantes',
        album: 'Guilherme Arantes (1982)',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b2732f7b83b49766d008361c35fd',
        previewUrl:
          'https://p.scdn.co/mp3-preview/c570314daefc87b5343b635a137f6df8afa0d314?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/4KTuIjLsRmZMUjvJuSk6ko',
      },
      {
        title: 'Noite do prazer',
        artist: 'Brylho',
        album: 'Brylho',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273c40966679cbd96fa47e0e59c',
        previewUrl:
          'https://p.scdn.co/mp3-preview/b9ed30f5b2942216ec9334649758c6db3c135643?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/6Cw10XBz3GOwJzxnObDKIX',
      },
    ],
  },
  {
    id: 'hk-tw-indie',
    number: 'CRATE 02',
    title: '港台独立与老派私藏',
    subtitle: '从潘迪華、At17 到椅子樂團与 9m88',
    description: '横跨几十年的华语好味道：既有老香港的摩登戏谑，也有台湾独立乐队和 Neo-Soul 的清爽律动。',
    tags: ['粤语', '台湾独立', 'Retro'],
    tracks: [
      {
        title: '三分鐘後',
        artist: 'At17',
        album: 'Threesome',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273b14fef74c0afe9287b768ccc',
        previewUrl:
          'https://p.scdn.co/mp3-preview/f708ae8c8d371df55e5bebf1adaf19b1d79cf2c4?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/61XA34VzAv6p8GIwXuS8Gn',
      },
      {
        title: "She's Moving Out Of Town",
        artist: '椅子樂團',
        album: 'The Great Escape Of Our Time',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b2735b56b6945fd35fe58dc6426f',
        previewUrl:
          'https://p.scdn.co/mp3-preview/e2594876d87cc00b59447378d13bbf199a007930?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/5tPKSnaLpXuh2BwNwM4pm7',
      },
      {
        title: '怪天氣',
        artist: 'YELLOW黃宣, 9m88',
        album: '怪天氣',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273822795f41a8b195faae60102',
        previewUrl:
          'https://p.scdn.co/mp3-preview/91bf87da3ff9b15f1c988660089d52594ee3219d?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/5jzg774Qb6yM7Khqe5euvc',
      },
      {
        title: 'Pepito Cha Cha',
        artist: '潘迪華',
        album: '我的心',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b27342d9d7a1c60752622eb42507',
        previewUrl:
          'https://p.scdn.co/mp3-preview/4d02cb074c02eb27f3c070aadaad754f12c928bf?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/3PJSkvfN6IrGTz46WqjyNY',
      },
    ],
  },
  {
    id: 'late-night-jazzy',
    number: 'CRATE 03',
    title: '深夜写代码 · 爵士说唱',
    subtitle: '蛋堡、Lu1 与晚风里的稳定节拍',
    description: '需要长时间专注又不想太安静的时候，这一盒爵士说唱和 Chill 律动是我最常反复放的底噪。',
    tags: ['Jazz Hip-Hop', 'Focus', '深夜'],
    tracks: [
      {
        title: '偷偷',
        artist: '蛋堡, 閻韋伶',
        album: 'Winter Sweet',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b2734d08d81e867a0ea169a5dbe1',
        previewUrl:
          'https://p.scdn.co/mp3-preview/a97415a2c4b0c056f8649de35aeb6d6bdc62b1ed?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/2PkWIxSiFjTiCUZrtDWqoz',
      },
      {
        title: '收斂水',
        artist: '蛋堡',
        album: '收斂水',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273002a9043bf1e4c11126e30c9',
        previewUrl:
          'https://p.scdn.co/mp3-preview/770c426862f69e6ad3f628a04b02904526661412?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/10EbcvamEVm3t32nUj8lX1',
      },
      {
        title: 'Bonjour & Goodnight',
        artist: 'Lu1',
        album: '男孩（劃破）',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273ae43aff94d7acea8e7f05a7d',
        previewUrl:
          'https://p.scdn.co/mp3-preview/57b7225fa468e3baec9d4d3c99ff9808edf80626?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/6OOymiof4dcjmXodFyuMXR',
      },
      {
        title: '夏夜晚風',
        artist: 'Layton Wu',
        album: '夏夜晚風',
        coverImageUrl: 'https://i.scdn.co/image/ab67616d0000b273220c8c47c603ae8e7221bed6',
        previewUrl:
          'https://p.scdn.co/mp3-preview/67e37eb22f69a553443ea648a2123b744aa44706?cid=9950ac751e34487dbbe027c4fd7f8e99',
        spotifyUrl: 'https://open.spotify.com/track/4PYzRKJF5qJUD2JAstC5p4',
      },
    ],
  },
]
