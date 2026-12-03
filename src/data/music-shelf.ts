export type ShelfTrack = {
  title: string
  artist: string
  album: string
  coverImageUrl: string
  previewUrl?: string | null
  spotifyUrl: string
  appleUrl?: string
  neteaseUrl?: string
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
    "issue": "WEEK #08",
    "weekLabel": "2026.11 W4",
    "mood": "专注稳态 · 轻律动",
    "genre": "华语 R&B / Indie",
    "title": "Look at You!",
    "artist": "薛詒丹",
    "album": "孤獨金魚圖鑑",
    "coverImageUrl": "/covers/3f4b1f2c2cea.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/12f68eef3c0f7d42fd303806c7d01899ec7d3e12?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/5pqi0yM40JWp5KtWMKR64Y",
    "appleUrl": "https://music.apple.com/hk/album/look-at-you/1838422839?i=1838422842&uo=4",
    "neteaseUrl": "https://music.163.com/song?id=2743486606",
    "note": "最近红心第一位。鼓点干脆、人声松弛，下午脑子开始发散时放一遍很管用。"
  },
  {
    "issue": "WEEK #07",
    "weekLabel": "2026.11 W3",
    "mood": "夜间多巴胺 · 丝滑",
    "genre": "Japanese Urban R&B",
    "title": "Candy",
    "artist": "具島直子",
    "album": "URBAN BLUES Presents BEST OF NAOKO GUSHIMA",
    "coverImageUrl": "/covers/6290000f0222.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/f522c208408fc65a7590ed1b532c113b8ab7a91f?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/5OUnJyo4Cb9bFPzDWb5GAK",
    "appleUrl": "https://music.apple.com/us/song/candy/720344999",
    "neteaseUrl": "https://music.163.com/song?id=604866",
    "note": "历年最爱常驻选手。90 年代日系 Urban R&B 的质感，深夜写代码循环完全不腻。"
  },
  {
    "issue": "WEEK #06",
    "weekLabel": "2026.11 W2",
    "mood": "脑雾清空 · Groove",
    "genre": "Broken Beat / Neo-Soul",
    "title": "Affection",
    "artist": "grooveman Spot, Ahu",
    "album": "Change Situations",
    "coverImageUrl": "/covers/b96f3ed0320f.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/49b128df7160df9bd01b41dc02b5c647e12a78b8?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/3h5Iu8nfcfU34yAMBd6GeQ",
    "appleUrl": "https://music.apple.com/us/album/affection-feat-ahu/363665230?i=363665289&uo=4",
    "neteaseUrl": "https://music.163.com/song?id=1417376",
    "note": "节奏层次很细但不吵，适合在思路打结时把注意力重新拉回手头的事。"
  },
  {
    "issue": "WEEK #05",
    "weekLabel": "2026.11 W1",
    "mood": "热带松弛 · 提神",
    "genre": "Brazilian Boogie / MPB",
    "title": "Frisson",
    "artist": "Tunai",
    "album": "Em Cartaz...",
    "coverImageUrl": "/covers/49a46d54db12.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/40056f38513e7dce21ed6f63b9c38f7f3ae3784b?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/3L3R5s3kaz3heUdPQijWtA",
    "appleUrl": "https://music.apple.com/us/album/frisson/1492295926?i=1492295935&uo=4",
    "neteaseUrl": "https://music.163.com/song?id=554169081",
    "note": "80 年代巴西合成器与律动的黄金质感，一听就想开车去吹风。"
  },
  {
    "issue": "WEEK #04",
    "weekLabel": "2026.10 W4",
    "mood": "深夜专注 · 稳拍",
    "genre": "Jazz Hip-Hop",
    "title": "偷偷",
    "artist": "蛋堡, 閻韋伶",
    "album": "Winter Sweet",
    "coverImageUrl": "/covers/c830aadced53.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/a97415a2c4b0c056f8649de35aeb6d6bdc62b1ed?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/2PkWIxSiFjTiCUZrtDWqoz",
    "appleUrl": "https://music.apple.com/us/album/%E5%81%B7%E5%81%B7-feat-%E9%96%BB%E9%9F%8B%E4%BC%B6/1172719989?i=1172720507",
    "neteaseUrl": "https://music.163.com/song?id=76852",
    "note": "冬夜写代码的最佳背景底噪，节拍稳得像呼吸一样。"
  },
  {
    "issue": "WEEK #03",
    "weekLabel": "2026.10 W3",
    "mood": "丝滑即兴 · 律动",
    "genre": "Nu-Jazz / Electronic",
    "title": "Tadow",
    "artist": "Masego, FKJ",
    "album": "Lady Lady",
    "coverImageUrl": "/covers/e918892a4441.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/9c2147b9a5b0e104ea36d43db7a73bae97a6c8ec?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/51rPRW8NjxZoWPPjnRGzHw",
    "appleUrl": "https://music.apple.com/us/song/tadow/1794863655",
    "neteaseUrl": "https://music.163.com/song?id=1470603549",
    "note": "萨克斯一出来整个人就松下来了，多巴胺和专注感刚好平衡。"
  },
  {
    "issue": "WEEK #02",
    "weekLabel": "2026.10 W2",
    "mood": "老派摇摆 · 开心",
    "genre": "70s Soul / Boogie",
    "title": "Circles",
    "artist": "Atlantic Starr",
    "album": "Brilliance",
    "coverImageUrl": "/covers/071a5df32950.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/72acd7067ed220d3ffbfd7201f96422f3990ca6b?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/1kn2cNXUNVTS7dI1CVeEtR",
    "appleUrl": "https://music.apple.com/us/album/circles/1440642313?i=1440642314&uo=4",
    "neteaseUrl": "https://music.163.com/song?id=1977821258",
    "note": "情绪低电量时的强心剂，副歌一起直接进入好心情。"
  },
  {
    "issue": "WEEK #01",
    "weekLabel": "2026.10 W1",
    "mood": "慢半拍 · 放空",
    "genre": "Roots Reggae",
    "title": "Could You Be Loved",
    "artist": "Bob Marley & The Wailers",
    "album": "Legend (Deluxe Edition)",
    "coverImageUrl": "/covers/348672f2d1e2.webp",
    "previewUrl": "https://p.scdn.co/mp3-preview/d2253556f10fdcba3c7237e582f300cea2116972?cid=9950ac751e34487dbbe027c4fd7f8e99",
    "spotifyUrl": "https://open.spotify.com/track/0jlpgMdHL9Ar7CXlePtaql",
    "appleUrl": "https://music.apple.com/us/song/could-you-be-loved/1469575893",
    "neteaseUrl": "https://music.163.com/song?id=22113364",
    "note": "把世界调成 0.8 倍速，周末傍晚听着最舒服。"
  }
]

export const musicCrates: MusicCrate[] = [
  {
    "id": "chinese-soul-rnb",
    "number": "CRATE 01",
    "title": "华语 Soul & R&B 私藏",
    "subtitle": "方大同、薛詒丹、9m88、艾怡良与丝滑华语律动",
    "description": "从方大同的灵魂乐根基到新生代华语 R&B，节奏克制、人声松弛，是最常单曲循环的一盒。",
    "tags": [
      "华语 R&B",
      "Soul",
      "最常听"
    ],
    "tracks": [
      {
        "title": "陪妳過假日",
        "artist": "Leo王, 9m88",
        "album": "藝術家脾氣",
        "coverImageUrl": "/covers/9cfa9f683dea.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/3d9e9b160236f868717cca75b8c7cba17c474173?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4w99eXGKJ64oxJSNF9tPNs",
        "neteaseUrl": "https://music.163.com/song?id=443876698"
      },
      {
        "title": "你朝我的方向走來",
        "artist": "馬念先, 9m88",
        "album": "你朝我的方向走來",
        "coverImageUrl": "/covers/04dc7ba65654.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/ec02be5d9fd54a5a429e44a8c9d2ab8d59b16273?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/36pMi23nNlOiHMKVdF9I4t",
        "appleUrl": "https://music.apple.com/hk/album/%E4%BD%A0%E6%9C%9D%E6%88%91%E7%9A%84%E6%96%B9%E5%90%91%E8%B5%B0%E4%BE%86/1451248728?i=1451249207&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1345336667"
      },
      {
        "title": "紅豆",
        "artist": "方大同",
        "album": "Timeless",
        "coverImageUrl": "/covers/87942b32e546.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/55581163d206404e18c0cc433d47841e91d293a1?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5TkQbhQm9BXONk2agDo4w9",
        "appleUrl": "https://music.apple.com/hk/album/%E7%B4%85%E8%B1%86/537029543?i=537029548&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=82139"
      },
      {
        "title": "怪天氣",
        "artist": "YELLOW黃宣, 9m88",
        "album": "怪天氣",
        "coverImageUrl": "/covers/2e451afc62ed.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/91bf87da3ff9b15f1c988660089d52594ee3219d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5jzg774Qb6yM7Khqe5euvc",
        "appleUrl": "https://music.apple.com/hk/album/%E6%80%AA%E5%A4%A9%E6%B0%A3/1531442340?i=1531442341&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1478130362"
      },
      {
        "title": "水星记",
        "artist": "郭顶",
        "album": "飞行器的执行周期",
        "coverImageUrl": "/covers/9d6322be08ea.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/8fc0f3601af20dae714178323d7d83b44529144c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3CDcr9ogSecLIwourcz760",
        "neteaseUrl": "https://music.163.com/song?id=441491828",
        "appleUrl": "https://music.apple.com/hk/album/%E6%B0%B4%E6%98%9F%E8%A8%98/1443637757?i=1443638095&uo=4"
      },
      {
        "title": "黑白",
        "artist": "方大同",
        "album": "橙月",
        "coverImageUrl": "/covers/1d6db93a7e2c.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/53afb07c5d71112726f576d92ceca2ec07a92876?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2WvUDNEW4LvDDNq3DY0gY8",
        "appleUrl": "https://music.apple.com/hk/album/%E9%BB%91%E7%99%BD/313404785?i=313404810&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=82181"
      },
      {
        "title": "Hello Bye Bye",
        "artist": "9m88",
        "album": "Hello Bye Bye",
        "coverImageUrl": "/covers/0ddc59268a09.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/0873b33aaebcb1beb690aa627fe02adeec37254c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7BMuQODgaMbLVxQKlFnpV2",
        "appleUrl": "https://music.apple.com/hk/album/hello-bye-bye/1521810958?i=1521811541&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1459726718"
      },
      {
        "title": "台北夜空下",
        "artist": "吳卓源",
        "album": "1:28",
        "coverImageUrl": "/covers/521941440b57.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/97e745a1f59a809ab56b3addcccb1ab775c4830a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5zRiLOUFi3FOTw1O7mp6cV",
        "appleUrl": "https://music.apple.com/hk/album/%E5%8F%B0%E5%8C%97%E5%A4%9C%E7%A9%BA%E4%B8%8B-re-live/1814694740?i=1814694742&uo=4"
      },
      {
        "title": "愛我還是他",
        "artist": "陶喆",
        "album": "太平盛世",
        "coverImageUrl": "/covers/97450df090f2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/50530e918a89cdd3b3288ff81e96845c3872fe38?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/13bw75oRjvxMv9VGIeM32i",
        "appleUrl": "https://music.apple.com/hk/album/%E6%84%9B%E6%88%91%E9%82%84%E6%98%AF%E4%BB%96/905206649?i=905206660&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=150432"
      },
      {
        "title": "Black Out (feat. 9m88)",
        "artist": "ØZI, 9m88",
        "album": "ØZI: The Album",
        "coverImageUrl": "/covers/bbf31a97cbae.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/fac3ac6f761652873c7f5a851bb857b376111e13?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2LoGv4HSbilp1SVoQ10Qw6",
        "appleUrl": "https://music.apple.com/us/album/black-out-feat-9m88/1407720075?i=1407720887&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=864489961"
      },
      {
        "title": "Sent",
        "artist": "9m88",
        "album": "Sent",
        "coverImageUrl": "/covers/d91855231af9.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/40d71eebe93a10a2d7df85186f04ee8bd8acedfb?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5AoKmB6j3YcYqo33AdNUaM",
        "appleUrl": "https://music.apple.com/jp/album/%E6%B1%BA%E5%AE%9A%E4%B8%8D%E6%83%B3%E4%BD%A0-sent/1708358125?i=1708358129&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=2712494465"
      },
      {
        "title": "你是不是有點動心",
        "artist": "吳卓源",
        "album": "1:28",
        "coverImageUrl": "/covers/521941440b57.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/cf909e81a4979a1442d983551b51a2ee901d20d6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6zH8Y1jVv8HCPMTjLZQO94",
        "appleUrl": "https://music.apple.com/hk/album/%E4%BD%A0%E6%98%AF%E4%B8%8D%E6%98%AF%E6%9C%89%E9%BB%9E%E5%8B%95%E5%BF%83/1800791056?i=1800791057&uo=4"
      }
    ]
  },
  {
    "id": "cool-jazz-trumpet",
    "number": "CRATE 02",
    "title": "Cool Jazz & 深夜小号",
    "subtitle": "Chet Baker、Gerry Mulligan 与电影爵士原声",
    "description": "没有攻击性的西海岸爵士、温柔小号与 Justin Hurwitz 式浪漫配乐，适合深夜读长文或安静发呆。",
    "tags": [
      "Cool Jazz",
      "小号",
      "深夜"
    ],
    "tracks": [
      {
        "title": "I Fall In Love Too Easily",
        "artist": "Chet Baker",
        "album": "Chet Baker Sings",
        "coverImageUrl": "/covers/5ee7ad388e44.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/c91c095210fc630663c4ad2f63a357519fc1c397?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0F845nujLVqCb0XMZCh5Pc",
        "appleUrl": "https://music.apple.com/us/album/i-fall-in-love-too-easily/1440864756?i=1440866092&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1421646912"
      },
      {
        "title": "Day Dreaming",
        "artist": "Aretha Franklin",
        "album": "Young, Gifted and Black",
        "coverImageUrl": "/covers/5373f7fcaa3b.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/5df0997a1b1395b89c7ccd98f55203cbfcb63702?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7L4G39PVgMfaeHRyi1ML7y",
        "appleUrl": "https://music.apple.com/cn/album/young-gifted-and-black/1440836077",
        "neteaseUrl": "https://music.163.com/album/1517791"
      },
      {
        "title": "I Get Along Without You Very Well (Except Sometimes) - Vocal Version",
        "artist": "Chet Baker",
        "album": "Chet Baker Sings",
        "coverImageUrl": "/covers/5ee7ad388e44.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/cf2a9dd616efb2e6d484244348ce866d54e1b094?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4gFlHAye7To29Fs4UszQUH",
        "appleUrl": "https://music.apple.com/us/album/i-get-along-without-you-very-well-except-sometimes/1440864756?i=1440865794&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=22531863"
      },
      {
        "title": "E Luxo So",
        "artist": "Stan Getz, Charlie Byrd",
        "album": "Jazz Samba",
        "coverImageUrl": "/covers/c5c6d0f7c4d8.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/51f93e4f945627d12f058300dd23e81bc3992bd4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0J27dNCeCg9yEG9qJpEMFq",
        "appleUrl": "https://music.apple.com/us/album/e-luxo-so/1469580375?i=1469581171&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1331808572"
      },
      {
        "title": "My Foolish Heart",
        "artist": "Bill Evans Trio",
        "album": "Waltz For Debby (Original Jazz Classics Remaster 2010)",
        "coverImageUrl": "/covers/39a1afe62976.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/b79a0fc6f02ae1ea84cd2a36f75357b2f070d217?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6yKkA8HzwWTZ5taIMaG4Nm",
        "appleUrl": "https://music.apple.com/us/album/my-foolish-heart/1440747830?i=1440747836&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1301738263"
      },
      {
        "title": "I Put A Spell On You",
        "artist": "Nina Simone",
        "album": "I Put A Spell On You",
        "coverImageUrl": "/covers/716de4afc4f2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/7993e01eef7cc70938d42cc8bd7608016e887428?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0C5ex13H3zRMsqSROZu78W",
        "appleUrl": "https://music.apple.com/us/album/i-put-a-spell-on-you/1445667726?i=1445667962&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=21355925"
      },
      {
        "title": "Unforgettable",
        "artist": "Natalie Cole, Nat King Cole",
        "album": "The Unforgettable Nat King Cole (Remastered)",
        "coverImageUrl": "/covers/7bb9d57baf00.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/116272b281e88e8dce8df6d65e468d9be89e1a6d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5h1mm1R9Jy531CbvptILX7",
        "appleUrl": "https://music.apple.com/us/album/unforgettable/1576789125?i=1576789323&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1897266755"
      },
      {
        "title": "Lullaby Of The Leaves - 1998 Digital Remaster",
        "artist": "Gerry Mulligan",
        "album": "The Original Quartet With Chet Baker",
        "coverImageUrl": "/covers/6f6ac545c650.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/f0e337981a62d49d83957fe0813656c958a96aed?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/08rTZ8jNknn8VBS3v2o8pT",
        "neteaseUrl": "https://music.163.com/song?id=22531880",
        "appleUrl": "https://music.apple.com/hk/album/lullaby-of-the-leaves/349166237?i=349166428&uo=4"
      },
      {
        "title": "Oh, Pretty Woman",
        "artist": "Roy Orbison",
        "album": "The Essential Roy Orbison",
        "coverImageUrl": "/covers/364e32378a3e.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/32b12fd3fb70ee5f8d1f4d8bab1131700a7efb29?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/52HAHV1j93s5B8GoTNI7DJ",
        "appleUrl": "https://music.apple.com/us/album/oh-pretty-woman/872478304?i=872478306&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=21552400"
      },
      {
        "title": "Sing Sing Sing (From \"Allied\" Soundtrack)",
        "artist": "Alan Silvestri",
        "album": "Allied (Music from the Motion Picture)",
        "coverImageUrl": "/covers/4015e4da8116.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d71060b95f97c0d39e3e0fa888b1ac6f45d334ba?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5mafZQ6qbYrzvU90vFUpNg",
        "appleUrl": "https://music.apple.com/us/album/sing-sing-sing/1176578434?i=1176579100&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=441491948"
      },
      {
        "title": "Leave",
        "artist": "Sophye Soliveau",
        "album": "INITIATION",
        "coverImageUrl": "/covers/f165ee0a9892.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/975263d7da784364feffdb5d07088b959227e8b7?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7D36U2q0MNWv7O8vZPj8xy",
        "appleUrl": "https://music.apple.com/us/album/leave/1732333162?i=1732333166&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=3445185780"
      },
      {
        "title": "I Wish You Love",
        "artist": "Sam Cooke",
        "album": "Mr. Soul",
        "coverImageUrl": "/covers/59b6781e71e9.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/e12b54168a4282cc85c8b5ed15d217740cfd3a1e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7uIaBPSTlBaAQr1asfZ3B4",
        "appleUrl": "https://music.apple.com/us/album/i-wish-you-love/497769621?i=497769622&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=35382926"
      }
    ]
  },
  {
    "id": "fkj-masego-groove",
    "number": "CRATE 03",
    "title": "FKJ、Masego 与电子爵士律动",
    "subtitle": "French Kiwi Juice、TrapHouseJazz 与 Neo-Soul",
    "description": "现场感十足的器乐即兴加上丝滑电子节拍，写代码卡壳时放一首立刻找回节奏感。",
    "tags": [
      "Neo-Soul",
      "Nu-Jazz",
      "Groove"
    ],
    "tracks": [
      {
        "title": "Navajo",
        "artist": "Masego",
        "album": "Navajo",
        "coverImageUrl": "/covers/ed81561ca484.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/48a496df1ffceedb530b8744587b2369eb9a963d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6zWU7YALeEDMcPGhKKZJhV",
        "appleUrl": "https://music.apple.com/us/album/navajo/1250791465?i=1250791477&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=518863543"
      },
      {
        "title": "Vibin' Out",
        "artist": "FKJ, ((( O )))",
        "album": "French Kiwi Juice",
        "coverImageUrl": "/covers/4e9aea91c2ac.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/444eb3b2a23095f63d30e6dafef6ead8364c631a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6SEolIp22t0DzeBfCBo3hr",
        "appleUrl": "https://music.apple.com/us/album/vibin-out/1666672725?i=1666672835&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=462895720"
      },
      {
        "title": "Why Are There Boundaries",
        "artist": "FKJ",
        "album": "French Kiwi Juice",
        "coverImageUrl": "/covers/4e9aea91c2ac.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/b8d78658dfc242feea89c3417afca51ff68cdae2?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0qGQXQdUNwPYQadGuELgEI",
        "appleUrl": "https://music.apple.com/us/album/why-are-there-boundaries/1666672725?i=1666673142&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=462895727"
      },
      {
        "title": "DYSFUNCTIONAL",
        "artist": "KAYTRANADA, VanJess",
        "album": "DYSFUNCTIONAL",
        "coverImageUrl": "/covers/d616af547227.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/353dc1c99d5c1f463c97dfa4ff4813cbd04950ef?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/60y3oBiHHIlOzUFZRWP6Ak",
        "appleUrl": "https://music.apple.com/hk/album/dysfunctional/1458659139?i=1458659153&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1357793484"
      },
      {
        "title": "I Had A Vision",
        "artist": "Masego",
        "album": "Lady Lady",
        "coverImageUrl": "/covers/e918892a4441.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/1c9f3f3f53c320700a3a4488ce3dd847f175df97?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1wBK3EFlicezTIUjkakKU2",
        "appleUrl": "https://music.apple.com/us/album/i-had-a-vision/1794865076?i=1794865350&uo=4"
      },
      {
        "title": "Late Night (feat. Masego)",
        "artist": "GoldLink, Masego",
        "album": "And After That, We Didn't Talk",
        "coverImageUrl": "/covers/026ec20a400a.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/6fd803bf5e26a3b0a2dcdc4c16914ec1d041137f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/60ZZNXIdwgUGkVGRt7foLT",
        "appleUrl": "https://music.apple.com/us/album/late-night-feat-masego-rom-remix/1122087906?i=1122088294&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1873336408"
      },
      {
        "title": "Yes, No, Maybe feat. Tom Misch",
        "artist": "Dam Swindle, Tom Misch",
        "album": "High Life",
        "coverImageUrl": "/covers/1d4a22356981.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/052fb629c984154c71bfe88e65650286ddc3b65c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2jx9VNmPInE1d2m2T9eotT",
        "appleUrl": "https://music.apple.com/hk/album/yes-no-maybe-feat-tom-misch-lorenz-rhode/1669060907?i=1669061376&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1313575222"
      },
      {
        "title": "Vex Oh - Instrumental",
        "artist": "KAYTRANADA",
        "album": "BUBBA (Instrumental Version)",
        "coverImageUrl": "/covers/e0315993fed6.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/cd6e7c73dc3efd852753590de5925418f2647238?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5kRtgmFJe5MD2e83HmaiEY",
        "appleUrl": "https://music.apple.com/us/album/vex-oh-instrumental/1529341435?i=1529341840&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1475555150"
      },
      {
        "title": "Me & You ◑",
        "artist": "HONNE, Tom Misch",
        "album": "Love Me / Love Me Not",
        "coverImageUrl": "/covers/5b4f974b436e.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/e9d00364f8dbb7e8dfa0bea39cfe38d749183bb4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1ITJTMrS4cx8zdlI7DdSoo",
        "appleUrl": "https://music.apple.com/us/album/me-you/1393148458?i=1393148468&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1304405633"
      },
      {
        "title": "Fux with the Tux",
        "artist": "Tuxedo",
        "album": "Fux with the Tux",
        "coverImageUrl": "/covers/918ae7a903ac.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/5a3ce8515798804991c0327ee2dfe3e90c292f03?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4obHrHdqI59cuq7nQ3KD45",
        "neteaseUrl": "https://music.163.com/song?id=467011901"
      },
      {
        "title": "Do It",
        "artist": "Tuxedo",
        "album": "Tuxedo",
        "coverImageUrl": "/covers/f45c7691bb61.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d279ad83f0d5255dcf5d892982a1e6bc67f14727?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1NFjjAIK4IWjDLzpMry0Kp",
        "appleUrl": "https://music.apple.com/hk/album/do-it/946559925?i=946559937&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=30496870"
      },
      {
        "title": "Days Of Us",
        "artist": "Tom Misch, Kaidi Akinnibi",
        "album": "Full Circle",
        "coverImageUrl": "/covers/0f268c6a41ad.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/5454bd00687ee60b85634f6c9552eb5cf9e1c6e2?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2eU0ZprX3kfI9ZWqTCoAI1",
        "appleUrl": "https://music.apple.com/cn/album/fellowship-5tatic-remix-feat-kaidi-akinnibi-single/1354185689?uo=4",
        "neteaseUrl": "https://music.163.com/album/358328153"
      }
    ]
  },
  {
    "id": "chinese-jazz-hiphop",
    "number": "CRATE 04",
    "title": "深夜写代码 · 华语爵士说唱",
    "subtitle": "蛋堡、Lu1、Layton Wu 与晚风里的稳定节拍",
    "description": "需要长时间专注又不想太安静的时候，这一盒爵士说唱和 Chill 律动是最稳的背景底噪。",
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
        "coverImageUrl": "/covers/c830aadced53.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/a97415a2c4b0c056f8649de35aeb6d6bdc62b1ed?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2PkWIxSiFjTiCUZrtDWqoz",
        "neteaseUrl": "https://music.163.com/song?id=76852",
        "appleUrl": "https://music.apple.com/us/album/%E5%81%B7%E5%81%B7-feat-%E9%96%BB%E9%9F%8B%E4%BC%B6/1172719989?i=1172720507"
      },
      {
        "title": "偷走",
        "artist": "國蛋",
        "album": "Earlier This Morning",
        "coverImageUrl": "/covers/8031bed4d427.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/bcc3b8f96fe5151ef851f834eca58c679a69661a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/07PRLLU7s6EK6hUIAKstv5",
        "appleUrl": "https://music.apple.com/cn/album/gdn-express-ep/929947246?uo=4",
        "neteaseUrl": "https://music.163.com/album/152425591"
      },
      {
        "title": "Better Days",
        "artist": "國蛋",
        "album": "Earlier This Morning",
        "coverImageUrl": "/covers/8031bed4d427.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/3e3da4305157a6316100a444b4a539a795865105?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3898kahKDZasy24M5oWhbY",
        "neteaseUrl": "https://music.163.com/song?id=1992118499"
      },
      {
        "title": "關於小熊",
        "artist": "蛋堡",
        "album": "收斂水",
        "coverImageUrl": "/covers/0fde51c95743.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/77ce0222c53af326bb296352f76b5575eddff3b6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/13tJ9Mkj7cjXxrTjOh0LAN",
        "appleUrl": "https://music.apple.com/hk/album/%E8%8B%A5%E4%B8%8D%E9%97%9C%E6%96%BC%E5%B0%8F%E7%86%8A/1746288296?i=1746288298&uo=4"
      },
      {
        "title": "收斂水",
        "artist": "蛋堡",
        "album": "收斂水",
        "coverImageUrl": "/covers/0fde51c95743.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/770c426862f69e6ad3f628a04b02904526661412?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/10EbcvamEVm3t32nUj8lX1",
        "appleUrl": "https://music.apple.com/hk/album/%E6%94%B6%E6%96%82%E6%B0%B4/1178538439?i=1178538990&uo=4"
      },
      {
        "title": "別問很可怕",
        "artist": "J.Sheon",
        "album": "J.Sheon 同名專輯 街巷",
        "coverImageUrl": "/covers/d2d1de169ae4.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/0251e357f46647c82caf6be3c377ce1a6592f6ec?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3t7GX7UAoxFcvkWCDqEvLW",
        "appleUrl": "https://music.apple.com/hk/album/%E5%88%A5%E5%95%8F%E5%BE%88%E5%8F%AF%E6%80%95/1218301868?i=1218302973&uo=4"
      },
      {
        "title": "Until Spring",
        "artist": "Layton Wu",
        "album": "Until Spring",
        "coverImageUrl": "/covers/49cf1d981247.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/6df72e9fba87b9a0d7e14b23d781aba0cf1b6cdd?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/13j8HzMAoExAIiHhtqSAQw",
        "neteaseUrl": "https://music.163.com/song?id=1482882082",
        "appleUrl": "https://music.apple.com/tw/album/until-spring/1656842778?i=1656842780&uo=4"
      },
      {
        "title": "Bard",
        "artist": "白天不亮, 阿克江Akin, 小老虎J-Fever",
        "album": "The Sparkle of Love We Saw in You and Me",
        "coverImageUrl": "/covers/1f7eb0a763cc.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/4abfd55da1522f47059963668d5ee6e6a4a24c22?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3Y11PoH6IeHk4SGX7dbtlZ",
        "neteaseUrl": "https://music.163.com/song?id=1454714238",
        "appleUrl": "https://music.apple.com/us/album/bard-feat-j-fever/1523961971?i=1523961987&uo=4"
      },
      {
        "title": "Tailless Lizard",
        "artist": "白天不亮, 阿克江Akin, Lu1",
        "album": "The Sparkle of Love We Saw in You and Me",
        "coverImageUrl": "/covers/1f7eb0a763cc.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/54f1112d67ad9f0f713f3afa38a01b145859234e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0SJt40uEFP7XOgVcBNTkAZ",
        "neteaseUrl": "https://music.163.com/song?id=1464463382"
      },
      {
        "title": "夏夜晚風",
        "artist": "Layton Wu",
        "album": "夏夜晚風",
        "coverImageUrl": "/covers/69d41ab7fe21.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/67e37eb22f69a553443ea648a2123b744aa44706?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4PYzRKJF5qJUD2JAstC5p4",
        "appleUrl": "https://music.apple.com/tw/album/%E5%A4%8F%E5%A4%9C%E6%99%9A%E9%A2%A8/1814693326?i=1814693328&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1480095069"
      },
      {
        "title": "明亮航线",
        "artist": "Dizkar, 李丁丁, 陶乐然DOLLARZOO, 夏之禹, Lu1, 曾轩, MAJOR YAO, 白天不亮",
        "album": "明亮航线",
        "coverImageUrl": "/covers/1ace1a06a2df.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/3c023139d030b0242b4eac232d2e31c049a6e892?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2M49qBOR1bLkhO4xwebrG3",
        "neteaseUrl": "https://music.163.com/song?id=1817740400"
      },
      {
        "title": "壞蛋特調",
        "artist": "J.Sheon",
        "album": "壞蛋特調",
        "coverImageUrl": "/covers/27ded30e908c.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/ccc3d240dce5f8bf5181838935d95588d7d778c4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6dJQzvVaBEsUqlfT1a8QYc",
        "appleUrl": "https://music.apple.com/tw/album/%E5%A3%9E%E8%9B%8B%E7%89%B9%E8%AA%BF/1321911654?i=1321911655&uo=4"
      }
    ]
  },
  {
    "id": "hk-tw-classics",
    "number": "CRATE 05",
    "title": "港乐黄金女声与台湾独立",
    "subtitle": "林憶蓮、王菲、關淑怡、At17、潘迪華与椅子樂團",
    "description": "横跨几十年的港台好品味：既有老香港的摩登戏谑与都市夜色，也有独立乐队的清爽吉他。",
    "tags": [
      "港乐",
      "台湾独立",
      "Retro"
    ],
    "tracks": [
      {
        "title": "大雨 - 滾石40 滾石撞樂隊 40團拚經典 (原唱:娃娃)",
        "artist": "deca joins",
        "album": "滾石40 滾石撞樂隊 40團拚經典 - 大雨",
        "coverImageUrl": "/covers/3fd5266487c2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/973eade63cbda22b5e25208a72e426d343b28775?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3k1IJYrxcQvm9m7UbITf3d",
        "appleUrl": "https://music.apple.com/us/album/%E5%A4%A7%E9%9B%A8-%E6%BB%BE%E7%9F%B340-%E6%BB%BE%E7%9F%B3%E6%92%9E%E6%A8%82%E9%9A%8A-40%E5%9C%98%E6%8B%9A%E7%B6%93%E5%85%B8-%E5%8E%9F%E5%94%B1-%E5%A8%83%E5%A8%83/1600414846?i=1600414847&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1907710034"
      },
      {
        "title": "我是一隻魚",
        "artist": "落日飛車 Sunset Rollercoaster",
        "album": "我是一隻魚",
        "coverImageUrl": "/covers/5c85ae585b24.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/24f99f570b52ae5dec986a1b0170d6bd1d1850d4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3gDEaOxdcyD7DysvdKBv5W",
        "neteaseUrl": "https://music.163.com/song?id=1411718813"
      },
      {
        "title": "月光",
        "artist": "浅堤, deca joins 鄭敬儒",
        "album": "不完整的村莊",
        "coverImageUrl": "/covers/dc57eac64925.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/5dccaf6a25cbda1096b5ac425882e73ad38c749f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0T3vS4Y6SYisamVuUM3NBu",
        "neteaseUrl": "https://music.163.com/song?id=1452668705"
      },
      {
        "title": "多得他",
        "artist": "王菲",
        "album": "You're The Only One (Remastered 2019)",
        "coverImageUrl": "/covers/53b0ec668daf.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/b1ac9229fdc00f9ac7f58eff2755943a183bb56d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/61nR65UaLgG1pBokEGhNn5",
        "neteaseUrl": "https://music.163.com/song?id=26129182"
      },
      {
        "title": "浴室",
        "artist": "deca joins",
        "album": "浴室",
        "coverImageUrl": "/covers/d9d130fdbb8f.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/e655c801d8fe93c8213327a6cb1aae5a270bf24d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2Xu6fN0gE2S04L0zywmcif",
        "neteaseUrl": "https://music.163.com/song?id=483378334"
      },
      {
        "title": "Αφροδίτη",
        "artist": "椅子樂團, 林奕碩 Lin I-Shuo(百合花Lilium)",
        "album": "Αφροδίτη",
        "coverImageUrl": "/covers/c0f9e9c78959.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/8a2c343a25a69a65f416a3f6741fd71c4d290b5b?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/58s2FsMYLHbm2gnIqDqsH8",
        "neteaseUrl": "https://music.163.com/song?id=1996632979",
        "appleUrl": "https://music.apple.com/jp/album/%CE%B1%CF%86%CF%81%CE%BF%CE%B4%CE%AF%CF%84%CE%B7-feat-%E6%9E%97%E5%A5%95%E7%A2%A9/1653711127?i=1653711407&uo=4"
      },
      {
        "title": "悶人咖啡",
        "artist": "王菲",
        "album": "You're The Only One (Remastered 2019)",
        "coverImageUrl": "/covers/53b0ec668daf.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/15c572343371178233f631809da1c75cd8694764?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6IB0cHt1wHkR6k5SLPoLK8",
        "neteaseUrl": "https://music.163.com/song?id=26129180",
        "appleUrl": "https://music.apple.com/hk/album/%E6%82%B6%E4%BA%BA%E5%92%96%E5%95%A1/1488063853?i=1488063870&uo=4"
      },
      {
        "title": "都是你害的",
        "artist": "HUSH",
        "album": "Everyone's Gonna Miss You",
        "coverImageUrl": "/covers/82f6c12cf074.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/8f0d4025a5c90ee8003d47c18ae13fd57913c1ac?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4uFRztJNrFBIdjyoE6heNZ",
        "neteaseUrl": "https://music.163.com/song?id=30394954",
        "appleUrl": "https://music.apple.com/hk/album/%E9%83%BD%E6%98%AF%E4%BD%A0%E5%AE%B3%E7%9A%84/957362587?i=957362590&uo=4"
      },
      {
        "title": "我要等的正是妳",
        "artist": "林憶蓮, 陳百強",
        "album": "我愛經典系列",
        "coverImageUrl": "/covers/1bd46eab25ee.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/ffaeda4e472150ee2e918ffbb5d33a8ab508233c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6d8QXRgs5qCNPraylxJ12T",
        "neteaseUrl": "https://music.163.com/song?id=453189437",
        "appleUrl": "https://music.apple.com/hk/album/%E6%88%91%E8%A6%81%E7%AD%89%E7%9A%84%E6%AD%A3%E6%98%AF%E5%A6%B3/201533818?i=201534113&uo=4"
      },
      {
        "title": "羨慕",
        "artist": "關淑怡",
        "album": "eZone",
        "coverImageUrl": "/covers/cef32f60d80f.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/1c0aeb211633dd21270171e9c64334ee9b4f9fdb?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5sJHBgViGr00HDPq2nVLwa",
        "appleUrl": "https://music.apple.com/hk/album/%E7%BE%A8%E6%85%95/1738390130?i=1738390142&uo=4"
      },
      {
        "title": "遠走高飛",
        "artist": "林憶蓮",
        "album": "2001 蓮",
        "coverImageUrl": "/covers/0d2c1d2359e5.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/931ac7c1114579dd54e86ec0f6f9412e12da0541?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2JMNA26jO8Yp6hN54xvhAv",
        "neteaseUrl": "https://music.163.com/song?id=256546",
        "appleUrl": "https://music.apple.com/hk/album/%E9%81%A0%E8%B5%B0%E9%AB%98%E9%A3%9B/1511962733?i=1511962739&uo=4"
      },
      {
        "title": "難得有情人",
        "artist": "關淑怡",
        "album": "難得有情人",
        "coverImageUrl": "/covers/002107d15ec2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/16fcb461a90bf05c41d876333b6d1b49063817a6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/606wvF2jK9MrZrwoWVSVnx",
        "neteaseUrl": "https://music.163.com/song?id=235690",
        "appleUrl": "https://music.apple.com/hk/album/%E9%9B%A3%E5%BE%97%E6%9C%89%E6%83%85%E4%BA%BA/1443356417?i=1443356780&uo=4"
      }
    ]
  },
  {
    "id": "brazil-boogie-mpb",
    "number": "CRATE 06",
    "title": "80s 巴西 Boogie & MPB",
    "subtitle": "Tunai、Guilherme Arantes、Brylho 与热带合成器",
    "description": "挖到停不下来的一批巴西老歌与 Bossa 律动，编曲丰满又带着阳光松弛感，周末开车绝配。",
    "tags": [
      "Brazilian Boogie",
      "MPB",
      "1980s"
    ],
    "tracks": [
      {
        "title": "Paixão",
        "artist": "Kleiton & Kledir",
        "album": "Kleiton & Kledir (Audio)",
        "coverImageUrl": "/covers/2d1b54de22db.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/4cd4e63c12cb20ecc0e706105c667dc21e844486?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6NiugGGuHE4dyt2hB0YPLH",
        "appleUrl": "https://music.apple.com/us/album/paix%C3%A3o/1364646158?i=1364647210&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=452613479"
      },
      {
        "title": "A Transa",
        "artist": "Taiguara",
        "album": "Viagem",
        "coverImageUrl": "/covers/09e989987834.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/93657f37f80c1a40aeba16c43c211501668b75d1?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5GFwxqmK25SzqnNR1KwyJZ",
        "appleUrl": "https://music.apple.com/us/album/a-transa/713741039?i=713741271&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=531684034"
      },
      {
        "title": "Lamento (No Morro)",
        "artist": "Sérgio Mendes, Maogani Quartet",
        "album": "Timeless",
        "coverImageUrl": "/covers/33fd814975ae.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/3b8897c84421525eb1224952a850bb17d612536d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1ycqdNMuBsw0dW5P7F27nn",
        "appleUrl": "https://music.apple.com/us/album/lamento-no-morro-feat-maogani-quartet/1440800263?i=1440800691&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=18800403"
      },
      {
        "title": "Timeless",
        "artist": "Sérgio Mendes, India.Arie",
        "album": "Timeless",
        "coverImageUrl": "/covers/33fd814975ae.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/c941e273a9fa838f63fed29eb0b2d8af3ab86d1d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6WNLtXp6sBFEzKG6qCXa8N",
        "appleUrl": "https://music.apple.com/us/album/timeless-feat-india-arie/1440800263?i=1440800465&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=18800398"
      },
      {
        "title": "Frisson",
        "artist": "Tunai",
        "album": "Em Cartaz...",
        "coverImageUrl": "/covers/49a46d54db12.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/40056f38513e7dce21ed6f63b9c38f7f3ae3784b?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3L3R5s3kaz3heUdPQijWtA",
        "appleUrl": "https://music.apple.com/us/album/frisson/1492295926?i=1492295935&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=554169081"
      },
      {
        "title": "O melhor vai começar",
        "artist": "Guilherme Arantes",
        "album": "Guilherme Arantes (1982)",
        "coverImageUrl": "/covers/683d70e3e884.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/c570314daefc87b5343b635a137f6df8afa0d314?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4KTuIjLsRmZMUjvJuSk6ko",
        "appleUrl": "https://music.apple.com/us/album/o-melhor-vai-come%C3%A7ar/485777446?i=485777551&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1482066891"
      },
      {
        "title": "Noite do prazer",
        "artist": "Brylho",
        "album": "Brylho",
        "coverImageUrl": "/covers/be93f1eccde4.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/b9ed30f5b2942216ec9334649758c6db3c135643?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6Cw10XBz3GOwJzxnObDKIX",
        "appleUrl": "https://music.apple.com/us/album/noite-do-prazer/1455610496?i=1455610573&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=418284421"
      },
      {
        "title": "Suspeita",
        "artist": "The Ipanemas",
        "album": "Afro Bossa",
        "coverImageUrl": "/covers/c2ca4b0df8e7.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/667b5386d52614288230b66fd652be8c44eda141?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/66HRVzDo94yuoe1RJguP8P",
        "neteaseUrl": "https://music.163.com/song?id=1300263121",
        "appleUrl": "https://music.apple.com/hk/album/suspeita/1044391774?i=1044392113&uo=4"
      },
      {
        "title": "Dondi",
        "artist": "Ed Motta",
        "album": "AOR",
        "coverImageUrl": "/covers/d12d95afcf46.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d007961e79296525a66c930d50e496b0b3ad3462?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5LPvBco03pgZeRJppSjNUn",
        "neteaseUrl": "https://music.163.com/song?id=1411319200",
        "appleUrl": "https://music.apple.com/hk/album/dondi-24-bit-remaster-2021/1549927214?i=1549927474&uo=4"
      },
      {
        "title": "Samba D",
        "artist": "The Ipanemas",
        "album": "Samba Is Our Gift",
        "coverImageUrl": "/covers/e03513971256.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/16e25242edcdd17f6df5f05df69d3deb2e6bb745?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0MtiasQtiItmwXJqRRMqAE",
        "neteaseUrl": "https://music.163.com/song?id=1300259587",
        "appleUrl": "https://music.apple.com/hk/album/samba-d/1045500364?i=1045500524&uo=4"
      }
    ]
  },
  {
    "id": "jp-citypop-urban",
    "number": "CRATE 07",
    "title": "日系 City Pop & 都会夜色",
    "subtitle": "吉田美奈子、具島直子、mei ehara 与东京霓虹",
    "description": "从 80 年代都会灵魂乐到当代日本独立律动，每一首都自带霓虹夜色与高级编曲细节。",
    "tags": [
      "City Pop",
      "J-R&B",
      "日本独立"
    ],
    "tracks": [
      {
        "title": "Stardust Night",
        "artist": "JADOES",
        "album": "Free Drink",
        "coverImageUrl": "/covers/10ff93d3b40c.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/dd9e43f234805c512de82a47d0ccc9fabc394e7c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5JbFzhsNpOQLqDS5y8pWu9",
        "neteaseUrl": "https://music.163.com/song?id=1470156583",
        "appleUrl": "https://music.apple.com/hk/album/stardust-night/1527208045?i=1527208047&uo=4"
      },
      {
        "title": "WINDY SUMMER",
        "artist": "杏里",
        "album": "Timely!!",
        "coverImageUrl": "/covers/185b1263f092.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/90f01030c872ced189e4f1b0e147f251abcb174a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7fgmo2cHGzWLexkRhBeECj",
        "neteaseUrl": "https://music.163.com/song?id=22817991",
        "appleUrl": "https://music.apple.com/hk/album/windy-summer-surf-city-version/666280376?i=666280510&uo=4"
      },
      {
        "title": "Candy",
        "artist": "具島直子",
        "album": "URBAN BLUES Presents BEST OF NAOKO GUSHIMA",
        "coverImageUrl": "/covers/6290000f0222.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/f522c208408fc65a7590ed1b532c113b8ab7a91f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5OUnJyo4Cb9bFPzDWb5GAK",
        "neteaseUrl": "https://music.163.com/song?id=1377058573",
        "appleUrl": "https://music.apple.com/us/song/candy/720344999"
      },
      {
        "title": "killer tune kills me",
        "artist": "KIRINJI, YonYon",
        "album": "cherish",
        "coverImageUrl": "/covers/0a7337ef17d4.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/0ead7cc06661df3bd2ca14d781bd373b6d31359e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2JCdUwmGDO3SBkhwkfRaLr",
        "neteaseUrl": "https://music.163.com/song?id=1404828015",
        "appleUrl": "https://music.apple.com/hk/album/killer-tune-kills-me-feat-yonyon/1484305041?i=1484305417&uo=4"
      },
      {
        "title": "DOWN TOWN",
        "artist": "EPO",
        "album": "DOWN TOWN",
        "coverImageUrl": "/covers/23c253620051.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/9205bf646320b80a4d17c469271d61c54e8734e2?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1ieDsFmQ8UOXyB0ewolkXH",
        "neteaseUrl": "https://music.163.com/song?id=28144340",
        "appleUrl": "https://music.apple.com/hk/album/down-town/1529003675?i=1529003862&uo=4"
      },
      {
        "title": "まわれ　まわれ",
        "artist": "比屋定篤子",
        "album": "ささやかれた夢の話",
        "coverImageUrl": "/covers/5289eae79a79.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/c5d5968979ec554833e69aecd888637888356ab5?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1lZbxQcKkq7LPyWdzZUhkS",
        "neteaseUrl": "https://music.163.com/song?id=1454420105",
        "appleUrl": "https://music.apple.com/hk/album/%E3%81%BE%E3%82%8F%E3%82%8C-%E3%81%BE%E3%82%8F%E3%82%8C/1539275295?i=1539275296&uo=4"
      },
      {
        "title": "モノクローム",
        "artist": "具島直子",
        "album": "URBAN BLUES Presents BEST OF NAOKO GUSHIMA",
        "coverImageUrl": "/covers/6290000f0222.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/19db50228e58d26ec054f27cc62098420725d56c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1suyMXDdPZE6BZlKgTPB8b",
        "neteaseUrl": "https://music.163.com/song?id=1377058578",
        "appleUrl": "https://music.apple.com/jp/album/%E3%83%A2%E3%83%8E%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%A0/1470173013?i=1470173464&uo=4"
      },
      {
        "title": "Cathy - 2021 Remaster",
        "artist": "Hitomi Tohyama",
        "album": "Sexy Robot (2021 Remaster)",
        "coverImageUrl": "/covers/77530741d4bb.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/e181c424524e55c7ff19e1b7fa588f775629db05?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3VvetHVsq5ZNUigscFcOK0",
        "neteaseUrl": "https://music.163.com/song?id=22685914",
        "appleUrl": "https://music.apple.com/hk/album/cathy-2021-remaster/1584079450?i=1584079460&uo=4"
      },
      {
        "title": "Sweet Love",
        "artist": "大橋純子",
        "album": "THE BEST SONGS OF JUNKO OHASHI",
        "coverImageUrl": "/covers/33a76333f4f1.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/4f567df8f96b20a5a5085b89d0857988e1b897bf?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5WTCHYg9G27e9e5HFKGdd1",
        "neteaseUrl": "https://music.163.com/song?id=2139920473",
        "appleUrl": "https://music.apple.com/hk/album/sweet-love/1692169513?i=1692169729&uo=4"
      },
      {
        "title": "SUMMER BLUE",
        "artist": "Bread And Butter",
        "album": "Late Late Summer",
        "coverImageUrl": "/covers/5af13e549b07.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/0f3f499d5ab92eacdfaffb00fde6bce655334508?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4Ad4HmvkDvFZ5eYaxQcTKh",
        "neteaseUrl": "https://music.163.com/song?id=1438696732",
        "appleUrl": "https://music.apple.com/hk/album/summer-blue/1506826774?i=1506827399&uo=4"
      },
      {
        "title": "ジユーダム",
        "artist": "椎名林檎",
        "album": "ジユーダム",
        "coverImageUrl": "/covers/a8a18a452257.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/b3d22ac6efaa7faffcf73e521cce116449c11251?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/43ICPXhlyXTu5xGL5AeapV",
        "neteaseUrl": "https://music.163.com/song?id=426850170",
        "appleUrl": "https://music.apple.com/jp/album/%E3%82%B8%E3%83%A6%E3%83%BC%E3%83%80%E3%83%A0/1385311864?i=1385312831&uo=4"
      },
      {
        "title": "kanashiikurai diamond",
        "artist": "RYUSENKEI, HITOMITOI",
        "album": "Talio",
        "coverImageUrl": "/covers/90c142e8dd42.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/919f2d975e4dcb60c16adb2dbef0889fd10ae1ac?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3UjlRMbk2LX5vYXGScJm3u",
        "appleUrl": "https://music.apple.com/hk/album/kanashiikurai-diamond/1533618346?i=1533618347&uo=4"
      }
    ]
  },
  {
    "id": "soul-funk-disco",
    "number": "CRATE 08",
    "title": "70s–90s Soul, Funk & Disco",
    "subtitle": "Atlantic Starr、Odyssey、Motown 与放克贝斯线",
    "description": "多巴胺低谷时的急救盒：饱满铜管、律动感拉满的贝斯线与纯正老派 Soul 人声。",
    "tags": [
      "Soul",
      "Funk",
      "Disco"
    ],
    "tracks": [
      {
        "title": "Rock with You - Single Version",
        "artist": "Michael Jackson",
        "album": "Off the Wall",
        "coverImageUrl": "/covers/0abade91adce.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/6dc61589137133c8764604dad7808c7beddd1f14?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7oOOI85fVQvVnK5ynNMdW7",
        "neteaseUrl": "https://music.163.com/song?id=21178479",
        "appleUrl": "https://music.apple.com/hk/album/rock-with-you-single-version/186166282?i=186166358&uo=4"
      },
      {
        "title": "My Cherie Amour",
        "artist": "Stevie Wonder",
        "album": "My Cherie Amour",
        "coverImageUrl": "/covers/03ce030d1fb6.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/453cfd07e0367eb028e37e382c4f3dc38848d746?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5ZoDwIP1ntHwciLjydJ8X2",
        "neteaseUrl": "https://music.163.com/song?id=21611934",
        "appleUrl": "https://music.apple.com/hk/album/my-cherie-amour/1442985614?i=1442985617&uo=4"
      },
      {
        "title": "Love, Love, Love",
        "artist": "Donny Hathaway",
        "album": "Extension of a Man",
        "coverImageUrl": "/covers/afca0d48406d.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/891237256b73801e55fe63db4249a7853e227394?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3mc4nFeBX4hvuYbPsoS4GK",
        "neteaseUrl": "https://music.163.com/song?id=17275372",
        "appleUrl": "https://music.apple.com/hk/album/love-love-love/486399800?i=486399807&uo=4"
      },
      {
        "title": "Let's Stay Together",
        "artist": "Al Green",
        "album": "Let's Stay Together",
        "coverImageUrl": "/covers/8589800ed2a4.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/027817c11eaff28a45d96046a1c5da43d8a1e155?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/63xdwScd1Ai1GigAwQxE8y",
        "neteaseUrl": "https://music.163.com/song?id=16333729",
        "appleUrl": "https://music.apple.com/hk/album/lets-stay-together/976362815?i=976362823&uo=4"
      },
      {
        "title": "For Once In My Life",
        "artist": "Stevie Wonder",
        "album": "For Once In My Life",
        "coverImageUrl": "/covers/d4c40f8c0286.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/fdd50098d238c4063a61c1057cc8587728fc5510?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4kP69y3GKHi9tXckfgp4bK",
        "appleUrl": "https://music.apple.com/tw/album/for-once-in-my-life/1442836193?i=1442836195&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=21611969"
      },
      {
        "title": "Killing Me Softly With His Song",
        "artist": "Roberta Flack",
        "album": "Killing Me Softly",
        "coverImageUrl": "/covers/ca9c15876fe3.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/86f729251aeaa50bbbb8c022de6861091c0cb180?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3gsCAGsWr6pUm1Vy7CPPob",
        "appleUrl": "https://music.apple.com/hk/album/killing-me-softly-with-his-song/355038498?i=355038523&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=3317105"
      },
      {
        "title": "Never Too Much",
        "artist": "Luther Vandross",
        "album": "Never Too Much",
        "coverImageUrl": "/covers/2c4eb71ca809.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/e4d517205ff047947b4ff1e31be9f40d40eb617d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3nFJbZCHP4d9vduKjJLdBL",
        "appleUrl": "https://music.apple.com/us/album/never-too-much/190652453?i=190652482&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=20958703"
      },
      {
        "title": "Forget Me Nots - Remastered",
        "artist": "Patrice Rushen",
        "album": "Straight from the Heart (Remastered)",
        "coverImageUrl": "/covers/4b433ca3d8b0.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/333ca7a0e4bb6a67775184d190ab04bcfb7c58f7?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5ERZGchTi6sysVmA913Ryx",
        "appleUrl": "https://music.apple.com/us/album/forget-me-nots-single-version/1319585617?i=1319586690&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=3243293"
      },
      {
        "title": "Just Like You Used To",
        "artist": "Jalen Ngonda",
        "album": "Come Around and Love Me",
        "coverImageUrl": "/covers/dfa4f832faa4.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/190de20f132a8a98e6aea4f7b99e4941c8c3cf1d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0KNKtfE0jOcGBeu7Y5pL7h",
        "appleUrl": "https://music.apple.com/us/album/just-like-you-used-to/1639452279?i=1639452281&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=2026724365"
      },
      {
        "title": "Back Stabbers",
        "artist": "The O'Jays",
        "album": "Back Stabbers",
        "coverImageUrl": "/covers/96c0fae3672b.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/3719ee781c107359937e236d5ee368bbe40009e0?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0KpMY3D2G8253VTZbDBUmA",
        "appleUrl": "https://music.apple.com/us/album/back-stabbers/169937819?i=169937868&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=21906061"
      },
      {
        "title": "Lady Marmalade",
        "artist": "Patti LaBelle, LaBelle",
        "album": "Best Of Patti Labelle",
        "coverImageUrl": "/covers/7bcfe69229fc.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/fa4ec25b2cd8208859bdf7ab481601188507af2a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3GGcwG519BTMdvMeFy7meT",
        "appleUrl": "https://music.apple.com/us/album/lady-marmalade/185862685?i=185862719&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=18263251"
      },
      {
        "title": "If This World Were Mine (with Luther Vandross)",
        "artist": "Cheryl Lynn, Luther Vandross",
        "album": "Instant Love (Expanded Edition)",
        "coverImageUrl": "/covers/5cf58d2639fe.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d5fdc741f563494760bd18477c7b82006fb88dc0?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3DnJmpSvBNxngDOBeI5U0B",
        "appleUrl": "https://music.apple.com/us/album/if-this-world-were-mine-with-luther-vandross/1894021494?i=1894021778&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=17078836"
      }
    ]
  },
  {
    "id": "reggae-sunshine",
    "number": "CRATE 09",
    "title": "Reggae 阳光与海风放空",
    "subtitle": "Bob Marley & The Wailers 与慢半拍的雷鬼摇摆",
    "description": "把焦虑调成 0.8 倍速：下班路上、周末晒太阳或不想动脑子时最舒服的一盒雷鬼。",
    "tags": [
      "Reggae",
      "Roots",
      "放空"
    ],
    "tracks": [
      {
        "title": "Is This Love",
        "artist": "Bob Marley & The Wailers",
        "album": "Legend (Deluxe Edition)",
        "coverImageUrl": "/covers/348672f2d1e2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/8bbaf3fbb1801c0b9a94fdec7d4eaa69f5b36a9f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3y540Z9QFePg2CyZYWZMyI",
        "appleUrl": "https://music.apple.com/us/album/is-this-love/1440818212?i=1440818226&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1078497"
      },
      {
        "title": "No Woman, No Cry - Live At The Lyceum, London/1975",
        "artist": "Bob Marley & The Wailers",
        "album": "Legend (Deluxe Edition)",
        "coverImageUrl": "/covers/348672f2d1e2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/2ee4d9f5e5a3e13bf7e0fb1a3c9a263e4fd204de?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2KBQH1GGhLzS4N0vNS1HJF",
        "appleUrl": "https://music.apple.com/us/album/no-woman-no-cry-live-at-the-lyceum-london-1975/1469575763?i=1469575886&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=16521113"
      },
      {
        "title": "Could You Be Loved",
        "artist": "Bob Marley & The Wailers",
        "album": "Legend (Deluxe Edition)",
        "coverImageUrl": "/covers/348672f2d1e2.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d2253556f10fdcba3c7237e582f300cea2116972?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0jlpgMdHL9Ar7CXlePtaql",
        "appleUrl": "https://music.apple.com/us/album/could-you-be-loved/1740845714?i=1740845888&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=22113364"
      },
      {
        "title": "Baby (Is it a Crime)",
        "artist": "Rema",
        "album": "Baby (Is it a Crime)",
        "coverImageUrl": "/covers/6367cd129c53.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/5b025be6eb759ade704b40ff97327a81b10d9ecc?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6NOrpcicPUh2eaj8bAD44u",
        "appleUrl": "https://music.apple.com/us/album/baby-is-it-a-crime/1790699152?i=1790699154&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=2672703227"
      },
      {
        "title": "Monalisa",
        "artist": "Lojay, Sarz, Chris Brown",
        "album": "Monalisa",
        "coverImageUrl": "/covers/32d7f914eb84.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d406891c4b9bc737b4865b234ddb05bffe56ead5?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3baPniPXS0iEII8rDUJdYP",
        "appleUrl": "https://music.apple.com/us/album/monalisa/1622923972?i=1622923975&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1945292344"
      },
      {
        "title": "ONE CALL",
        "artist": "SPINALL, OMAH LAY, Tyla",
        "album": "ONE CALL",
        "coverImageUrl": "/covers/ad04bdb69140.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/ebe2aeb07324cfc1968b61341f1b209cdff1ae9e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3qSk5TP4A8gQIsb8iNVwnx",
        "appleUrl": "https://music.apple.com/us/album/one-call/1755455161?i=1755455166&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=2606112268"
      },
      {
        "title": "Jopay - Reggae",
        "artist": "Vibes Tropa",
        "album": "Jopay (Reggae)",
        "coverImageUrl": "/covers/8fbe958180b7.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/dbeee69ef62ef5a73ff3bcc9504c812cddd8c1ce?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5B0wMyC7BlLUpzonyJfKn1",
        "neteaseUrl": "https://music.163.com/song?id=2053933453",
        "appleUrl": "https://music.apple.com/hk/album/jopay/1640038451?i=1640038645&uo=4"
      },
      {
        "title": "In Lab",
        "artist": "Blakdyak",
        "album": "Noon at Ngayon",
        "coverImageUrl": "/covers/57d1d6b27c9b.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/537cfa36b0dd08d1f40c49b2b25139241039a3bd?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7eRieAYqAG7rBEOMlvR0xy",
        "appleUrl": "https://music.apple.com/us/album/in-lab/1458332804?i=1458332917&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=1360535064"
      },
      {
        "title": "Tatay",
        "artist": "Otab Inalab",
        "album": "Tatay",
        "coverImageUrl": "/covers/8f3ea4e50839.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/d0f66389f4a3c2590dd92bef2e3b406cf5fcce47?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3NDFlRNBJaNeww3Ejb0wHW",
        "appleUrl": "https://music.apple.com/us/album/tatay/1737414868?i=1737414869&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=2138162511"
      },
      {
        "title": "Iniibig Kita",
        "artist": "Tropavibes",
        "album": "Iniibig Kita",
        "coverImageUrl": "/covers/bd327b14e03d.webp",
        "previewUrl": "https://p.scdn.co/mp3-preview/8b32fcb90792a925f584882b4a40cce5f849a624?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6kJBBfULIpoy3jEqR5VHyf",
        "appleUrl": "https://music.apple.com/us/album/iniibig-kita/1772274163?i=1772274164&uo=4",
        "neteaseUrl": "https://music.163.com/song?id=2608644192"
      }
    ]
  }
]
