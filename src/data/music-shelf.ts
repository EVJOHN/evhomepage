export type ShelfTrack = {
  title: string
  artist: string
  album: string
  coverImageUrl: string
  previewUrl?: string | null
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
    "issue": "WEEK #06",
    "weekLabel": "2026.11 W4",
    "mood": "专注稳态 · 轻律动",
    "genre": "华语 R&B / Indie",
    "title": "Look at You!",
    "artist": "薛詒丹",
    "album": "孤獨金魚圖鑑",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733235890dae93fca13906620a",
    "previewUrl": "https://p.scdn.co/mp3-preview/12f68eef3c0f7d42fd303806c7d01899ec7d3e12?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/5pqi0yM40JWp5KtWMKR64Y",
    "note": "最近红心第一位。鼓点干脆、人声松弛，下午脑子开始发散时放一遍很管用。"
  },
  {
    "issue": "WEEK #05",
    "weekLabel": "2026.11 W3",
    "mood": "夜间多巴胺 · 丝滑",
    "genre": "Japanese Urban R&B",
    "title": "Candy",
    "artist": "具島直子",
    "album": "URBAN BLUES Presents BEST OF NAOKO GUSHIMA",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ba9d3d1bf1711c22915b68b8",
    "previewUrl": "https://p.scdn.co/mp3-preview/f522c208408fc65a7590ed1b532c113b8ab7a91f?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/5OUnJyo4Cb9bFPzDWb5GAK",
    "note": "历年最爱常驻选手。90 年代日系 Urban R&B 的质感，深夜写代码循环完全不腻。"
  },
  {
    "issue": "WEEK #04",
    "weekLabel": "2026.11 W2",
    "mood": "脑雾清空 · Groove",
    "genre": "Broken Beat / Neo-Soul",
    "title": "Affection",
    "artist": "grooveman Spot, Ahu",
    "album": "Change Situations",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27348dbf8db89a39e9019e4866c",
    "previewUrl": "https://p.scdn.co/mp3-preview/49b128df7160df9bd01b41dc02b5c647e12a78b8?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/3h5Iu8nfcfU34yAMBd6GeQ",
    "note": "节奏层次很细但不吵，适合在思路打结时把注意力重新拉回手头的事。"
  },
  {
    "issue": "WEEK #03",
    "weekLabel": "2026.11 W1",
    "mood": "热带松弛 · 提神",
    "genre": "Brazilian Boogie / MPB",
    "title": "Frisson",
    "artist": "Tunai",
    "album": "Em Cartaz...",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733ec61b22e2e9d68ff28ecd41",
    "previewUrl": "https://p.scdn.co/mp3-preview/40056f38513e7dce21ed6f63b9c38f7f3ae3784b?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/3L3R5s3kaz3heUdPQijWtA",
    "note": "80 年代巴西合成器与律动的黄金质感，一听就想开车去吹风。"
  },
  {
    "issue": "WEEK #02",
    "weekLabel": "2026.10 W4",
    "mood": "深夜专注 · 稳拍",
    "genre": "Jazz Hip-Hop",
    "title": "偷偷",
    "artist": "蛋堡, 閻韋伶",
    "album": "Winter Sweet",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734d08d81e867a0ea169a5dbe1",
    "previewUrl": "https://p.scdn.co/mp3-preview/a97415a2c4b0c056f8649de35aeb6d6bdc62b1ed?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/2PkWIxSiFjTiCUZrtDWqoz",
    "note": "冬夜写代码的最佳背景底噪，节拍稳得像呼吸一样。"
  },
  {
    "issue": "WEEK #01",
    "weekLabel": "2026.10 W3",
    "mood": "老派摇摆 · 开心",
    "genre": "70s Soul / Boogie",
    "title": "Circles",
    "artist": "Atlantic Starr",
    "album": "Brilliance",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273e36ee92208cb20044a12fa86",
    "previewUrl": "https://p.scdn.co/mp3-preview/72acd7067ed220d3ffbfd7201f96422f3990ca6b?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/1kn2cNXUNVTS7dI1CVeEtR",
    "note": "情绪低电量时的强心剂，副歌一起直接进入好心情。"
  }
]

export const musicCrates: MusicCrate[] = [
  {
    "id": "brazil-boogie",
    "number": "CRATE 01",
    "title": "80s 巴西 Boogie & MPB",
    "subtitle": "阳光、合成器与松弛的南美律动",
    "description": "最近挖到停不下来的一批 80 年代巴西老歌，编曲丰满又带着热带松弛感，特别适合周末开车或午后提神。",
    "tags": [
      "Brazilian Boogie",
      "MPB",
      "1980s"
    ],
    "tracks": [
      {
        "title": "Frisson",
        "artist": "Tunai",
        "album": "Em Cartaz...",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733ec61b22e2e9d68ff28ecd41",
        "previewUrl": "https://p.scdn.co/mp3-preview/40056f38513e7dce21ed6f63b9c38f7f3ae3784b?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3L3R5s3kaz3heUdPQijWtA"
      },
      {
        "title": "O melhor vai começar",
        "artist": "Guilherme Arantes",
        "album": "Guilherme Arantes (1982)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732f7b83b49766d008361c35fd",
        "previewUrl": "https://p.scdn.co/mp3-preview/c570314daefc87b5343b635a137f6df8afa0d314?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4KTuIjLsRmZMUjvJuSk6ko"
      },
      {
        "title": "Noite do prazer",
        "artist": "Brylho",
        "album": "Brylho",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c40966679cbd96fa47e0e59c",
        "previewUrl": "https://p.scdn.co/mp3-preview/b9ed30f5b2942216ec9334649758c6db3c135643?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6Cw10XBz3GOwJzxnObDKIX"
      },
      {
        "title": "Paixão",
        "artist": "Kleiton & Kledir",
        "album": "Kleiton & Kledir (Audio)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731304062bf20a1bf3912ed30a",
        "previewUrl": "https://p.scdn.co/mp3-preview/4cd4e63c12cb20ecc0e706105c667dc21e844486?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6NiugGGuHE4dyt2hB0YPLH"
      },
      {
        "title": "A Transa",
        "artist": "Taiguara",
        "album": "Viagem",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ff5174ae1bb17e1c26129e7c",
        "previewUrl": "https://p.scdn.co/mp3-preview/93657f37f80c1a40aeba16c43c211501668b75d1?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5GFwxqmK25SzqnNR1KwyJZ"
      },
      {
        "title": "Lamento (No Morro)",
        "artist": "Sérgio Mendes, Maogani Quartet",
        "album": "Timeless",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cb620a2c234c0ac2ff39d0cf",
        "previewUrl": "https://p.scdn.co/mp3-preview/3b8897c84421525eb1224952a850bb17d612536d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1ycqdNMuBsw0dW5P7F27nn"
      }
    ]
  },
  {
    "id": "hk-tw-indie",
    "number": "CRATE 02",
    "title": "港台独立与老派私藏",
    "subtitle": "从潘迪華、林憶蓮到 At17 与椅子樂團",
    "description": "横跨几十年的华语好味道：既有老香港的摩登戏谑，也有台湾独立乐队和 Neo-Soul 的清爽律动。",
    "tags": [
      "粤语",
      "台湾独立",
      "Retro"
    ],
    "tracks": [
      {
        "title": "Look at You!",
        "artist": "薛詒丹",
        "album": "孤獨金魚圖鑑",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733235890dae93fca13906620a",
        "previewUrl": "https://p.scdn.co/mp3-preview/12f68eef3c0f7d42fd303806c7d01899ec7d3e12?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5pqi0yM40JWp5KtWMKR64Y"
      },
      {
        "title": "Pepito Cha Cha",
        "artist": "潘迪華",
        "album": "我的心",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27342d9d7a1c60752622eb42507",
        "previewUrl": "https://p.scdn.co/mp3-preview/4d02cb074c02eb27f3c070aadaad754f12c928bf?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3PJSkvfN6IrGTz46WqjyNY"
      },
      {
        "title": "三分鐘後",
        "artist": "At17",
        "album": "Threesome",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273b14fef74c0afe9287b768ccc",
        "previewUrl": "https://p.scdn.co/mp3-preview/f708ae8c8d371df55e5bebf1adaf19b1d79cf2c4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/61XA34VzAv6p8GIwXuS8Gn"
      },
      {
        "title": "She's Moving Out Of Town",
        "artist": "椅子樂團",
        "album": "The Great Escape Of Our Time",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735b56b6945fd35fe58dc6426f",
        "previewUrl": "https://p.scdn.co/mp3-preview/e2594876d87cc00b59447378d13bbf199a007930?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5tPKSnaLpXuh2BwNwM4pm7"
      },
      {
        "title": "女扮男生",
        "artist": "At17",
        "album": "Threesome",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273b14fef74c0afe9287b768ccc",
        "previewUrl": "https://p.scdn.co/mp3-preview/155ea25d2694c7b5a41902293e21604b7e423d4d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0pujceqmx9uhErQDU7Zo50"
      },
      {
        "title": "花之色",
        "artist": "林憶蓮",
        "album": "野花",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732639a58e534f337dc541054e",
        "previewUrl": "https://p.scdn.co/mp3-preview/c505015166b1f0719cab652a4fea338856454317?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2h7KqfxIjLZa1oPHWHKMYN"
      }
    ]
  },
  {
    "id": "late-night-jazzy",
    "number": "CRATE 03",
    "title": "深夜写代码 · 爵士说唱",
    "subtitle": "蛋堡、Lu1、9m88 与晚风里的稳定节拍",
    "description": "需要长时间专注又不想太安静的时候，这一盒爵士说唱和 Chill 律动是我最常反复放的底噪。",
    "tags": [
      "Jazz Hip-Hop",
      "Focus",
      "深夜"
    ],
    "tracks": [
      {
        "title": "偷偷",
        "artist": "蛋堡, 閻韋伶",
        "album": "Winter Sweet",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734d08d81e867a0ea169a5dbe1",
        "previewUrl": "https://p.scdn.co/mp3-preview/a97415a2c4b0c056f8649de35aeb6d6bdc62b1ed?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2PkWIxSiFjTiCUZrtDWqoz"
      },
      {
        "title": "怪天氣",
        "artist": "YELLOW黃宣, 9m88",
        "album": "怪天氣",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273822795f41a8b195faae60102",
        "previewUrl": "https://p.scdn.co/mp3-preview/91bf87da3ff9b15f1c988660089d52594ee3219d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5jzg774Qb6yM7Khqe5euvc"
      },
      {
        "title": "陪妳過假日",
        "artist": "Leo王, 9m88",
        "album": "藝術家脾氣",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27398cf08eb7be3f3faaed30909",
        "previewUrl": "https://p.scdn.co/mp3-preview/3d9e9b160236f868717cca75b8c7cba17c474173?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4w99eXGKJ64oxJSNF9tPNs"
      },
      {
        "title": "收斂水",
        "artist": "蛋堡",
        "album": "收斂水",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273002a9043bf1e4c11126e30c9",
        "previewUrl": "https://p.scdn.co/mp3-preview/770c426862f69e6ad3f628a04b02904526661412?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/10EbcvamEVm3t32nUj8lX1"
      },
      {
        "title": "夏夜晚風",
        "artist": "Layton Wu",
        "album": "夏夜晚風",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273220c8c47c603ae8e7221bed6",
        "previewUrl": "https://p.scdn.co/mp3-preview/67e37eb22f69a553443ea648a2123b744aa44706?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4PYzRKJF5qJUD2JAstC5p4"
      },
      {
        "title": "Bonjour & Goodnight",
        "artist": "Lu1",
        "album": "男孩（劃破）",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ae43aff94d7acea8e7f05a7d",
        "previewUrl": "https://p.scdn.co/mp3-preview/57b7225fa468e3baec9d4d3c99ff9808edf80626?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6OOymiof4dcjmXodFyuMXR"
      }
    ]
  },
  {
    "id": "jp-citypop-urban",
    "number": "CRATE 04",
    "title": "日系 City Pop & Urban R&B",
    "subtitle": "吉田美奈子、具島直子、mei ehara 与夜色东京",
    "description": "从 80 年代都会灵魂乐到当代日本独立律动，每一首都自带霓虹夜色与高级编曲细节。",
    "tags": [
      "City Pop",
      "J-R&B",
      "深夜"
    ],
    "tracks": [
      {
        "title": "頬に夜の灯",
        "artist": "吉田美奈子",
        "album": "LIGHT'N UP",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734dad65819b72ff8d71fb3633",
        "previewUrl": "https://p.scdn.co/mp3-preview/49afeb5b32802e110cae8bba97246a93f0ed474d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/58UIRfejEHyRbe4T0Xb4Qu"
      },
      {
        "title": "あなたを・もっと・知りたくて",
        "artist": "藥師丸博子",
        "album": "歌物語",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27389109f1faedb38763553a060",
        "previewUrl": "https://p.scdn.co/mp3-preview/98f868ed52babb4ac12e4a9d4408bb22ad40df7e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6Mi53Ih5CDHU1IK9Hx9Vkb"
      },
      {
        "title": "蓋なしの彼",
        "artist": "mei ehara",
        "album": "Sway",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2730efc30c211a1ebcc148c0c6a",
        "previewUrl": "https://p.scdn.co/mp3-preview/e85ec23fe058d74a49303288c18bef81557cd3ac?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7MzKmI0Ep4dFRfTeQ9RtpZ"
      },
      {
        "title": "One Summer Day (feat. mei ehara)",
        "artist": "CHS, mei ehara",
        "album": "SWELTERING NIGHT",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27375c9db74dff673b9c8943339",
        "previewUrl": "https://p.scdn.co/mp3-preview/8b67501c1f2e0ec72619d4e2c8d2243423695f92?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/75NDt6YwStctgaU5yotXAx"
      },
      {
        "title": "恋の手ほどき",
        "artist": "吉田美奈子",
        "album": "Let's Do It",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27329db5e149f9e78824a351bd1",
        "previewUrl": "https://p.scdn.co/mp3-preview/92db5de679d45700ecf768976c51489383b95f59?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6mTagLDBdJXvsORcWRpKMR"
      },
      {
        "title": "かげろう",
        "artist": "具島直子",
        "album": "Quiet Emotion",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273bf01892e7e7fcf5cc2a57c4e",
        "previewUrl": null,
        "spotifyUrl": "https://open.spotify.com/track/4mbbYFEx82HHGuEXTeB6r6"
      }
    ]
  },
  {
    "id": "soul-funk-disco",
    "number": "CRATE 05",
    "title": "70s–90s Soul, Funk & Disco",
    "subtitle": "Atlantic Starr、Odyssey 与永不过时的放克贝斯",
    "description": "多巴胺低谷时的急救盒：饱满的铜管、律动感拉满的贝斯线与纯正老派 Soul 人声。",
    "tags": [
      "Soul",
      "Funk",
      "Disco"
    ],
    "tracks": [
      {
        "title": "How Could It Be",
        "artist": "The Esquires",
        "album": "Get On Up And Get Away",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cae01357bbd5d53d0dd505a9",
        "previewUrl": "https://p.scdn.co/mp3-preview/93128e24b1458be90d5d401ff7afceb280f49993?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3G4mFI41TGGTg3mod8XN38"
      },
      {
        "title": "Circles",
        "artist": "Atlantic Starr",
        "album": "Brilliance",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273e36ee92208cb20044a12fa86",
        "previewUrl": "https://p.scdn.co/mp3-preview/72acd7067ed220d3ffbfd7201f96422f3990ca6b?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1kn2cNXUNVTS7dI1CVeEtR"
      },
      {
        "title": "All Night Long",
        "artist": "Mary Jane Girls",
        "album": "In My House",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c384b7ff7d7f78868f67fd27",
        "previewUrl": "https://p.scdn.co/mp3-preview/d4b94336eac506d41d5b8a362ae49103629bb3eb?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7iyjZ4paFWpTrJJenM0yZb"
      },
      {
        "title": "Native New Yorker - 12\" Disco Mix",
        "artist": "Odyssey",
        "album": "Odyssey (Expanded Edition)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733c8cb1c41b25d18e728d01dc",
        "previewUrl": "https://p.scdn.co/mp3-preview/de6233522d4202845ed2248d0521bb0b210e105c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1jR4bgFyL3ut5ExAKDDNEZ"
      },
      {
        "title": "The Show Is Over",
        "artist": "Evelyn \"Champagne\" King",
        "album": "Smooth Talk (Expanded Edition)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731f0d0d55c740956c60ccd861",
        "previewUrl": "https://p.scdn.co/mp3-preview/bd2b563fb6ecd1cb516b2be2ea2de08fdad315ba?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3XP3yLlVLC5gxh2oUnWhVl"
      },
      {
        "title": "Flavour Of The Old School",
        "artist": "Beverley Knight",
        "album": "The B-Funk",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735999894a627ce46f8f33822c",
        "previewUrl": "https://p.scdn.co/mp3-preview/1fa56df114bd224addaf7f21c4f7e47b6499e5c6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2ZyPDJMF9338tAnK6JgxIa"
      }
    ]
  },
  {
    "id": "study-jazz-trio",
    "number": "CRATE 06",
    "title": "专注与放空 · 器乐爵士",
    "subtitle": "无歌词干扰的钢琴三重奏与轻爵士",
    "description": "读长文档、写架构设计或需要彻底静下来时打开的一盒纯器乐爵士。",
    "tags": [
      "Jazz Trio",
      "Instrumental",
      "Deep Work"
    ],
    "tracks": [
      {
        "title": "Ease Up",
        "artist": "The Super Smart Trio",
        "album": "Ease Up",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734beeb92b0080e11dcfcda2b3",
        "previewUrl": "https://p.scdn.co/mp3-preview/0283210ed055b56ad6a125463041d0720d627ca1?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5ncuMqqLJnYhmXrN49ok5z"
      },
      {
        "title": "My Love",
        "artist": "Arta Porting",
        "album": "My Love",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27320156a0bf85beba1dcb7ee5b",
        "previewUrl": "https://p.scdn.co/mp3-preview/ca57122084bef0f1f50760925c21af21c1c6a56e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7IVYcE5ah4f7VJBzkAgGo3"
      },
      {
        "title": "The Still Sea",
        "artist": "The Sweetgreens",
        "album": "The Still Sea",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739138a5dddbbb7d4ddb0a0a03",
        "previewUrl": "https://p.scdn.co/mp3-preview/5e82ff1471cf7537df0ebea0266559792fb25423?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4uPFUk6X8UtLgzMO3NknL2"
      },
      {
        "title": "Last Call",
        "artist": "Nighthawks Revisited",
        "album": "Last Call",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733a179cf0e0857574bdcac751",
        "previewUrl": "https://p.scdn.co/mp3-preview/38e281ff7ee3c8779e0d4b75227f630ce33ca37f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0h18e2XB4kamKRD7Mlo2Fk"
      },
      {
        "title": "When I Was Yours",
        "artist": "Douglas Ruby Trio",
        "album": "When I Was Yours",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273bc29d65d4cd51aeeda3c34c7",
        "previewUrl": "https://p.scdn.co/mp3-preview/348e09d588f8abfcd48b8e3ae81ab73745683b9e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4xoijX1lySMC1oeffLMwxy"
      },
      {
        "title": "Madeleine",
        "artist": "Eric Merlino",
        "album": "Madeleine",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273190ba874cb3cf09ea10efe70",
        "previewUrl": "https://p.scdn.co/mp3-preview/6f220073dbf93626a0e00049a32cd532b1156957?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/10eWBjPakFgyhcXzC3pNYf"
      }
    ]
  }
]
