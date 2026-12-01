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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733235890dae93fca13906620a",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ba9d3d1bf1711c22915b68b8",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27348dbf8db89a39e9019e4866c",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733ec61b22e2e9d68ff28ecd41",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734d08d81e867a0ea169a5dbe1",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f1814f1b76df2fa196e4f45e",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273e36ee92208cb20044a12fa86",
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
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27379348f95e66a3bac402f11e9",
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27398cf08eb7be3f3faaed30909",
        "previewUrl": "https://p.scdn.co/mp3-preview/3d9e9b160236f868717cca75b8c7cba17c474173?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4w99eXGKJ64oxJSNF9tPNs"
      },
      {
        "title": "你朝我的方向走來",
        "artist": "馬念先, 9m88",
        "album": "你朝我的方向走來",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27396d4ba87776b0a9239543f68",
        "previewUrl": "https://p.scdn.co/mp3-preview/ec02be5d9fd54a5a429e44a8c9d2ab8d59b16273?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/36pMi23nNlOiHMKVdF9I4t"
      },
      {
        "title": "紅豆",
        "artist": "方大同",
        "album": "Timeless",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27350a62f5eaceb8087bc7b2322",
        "previewUrl": "https://p.scdn.co/mp3-preview/55581163d206404e18c0cc433d47841e91d293a1?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5TkQbhQm9BXONk2agDo4w9"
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
        "title": "水星记",
        "artist": "郭顶",
        "album": "飞行器的执行周期",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a0afd108c5474ad64f23faae",
        "previewUrl": "https://p.scdn.co/mp3-preview/8fc0f3601af20dae714178323d7d83b44529144c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3CDcr9ogSecLIwourcz760"
      },
      {
        "title": "黑白",
        "artist": "方大同",
        "album": "橙月",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273d3bdacbec1e8a16cd4b3f235",
        "previewUrl": "https://p.scdn.co/mp3-preview/53afb07c5d71112726f576d92ceca2ec07a92876?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2WvUDNEW4LvDDNq3DY0gY8"
      },
      {
        "title": "Hello Bye Bye",
        "artist": "9m88",
        "album": "Hello Bye Bye",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ca1a85c873209758935dee3d",
        "previewUrl": "https://p.scdn.co/mp3-preview/0873b33aaebcb1beb690aa627fe02adeec37254c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7BMuQODgaMbLVxQKlFnpV2"
      },
      {
        "title": "台北夜空下",
        "artist": "吳卓源",
        "album": "1:28",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734a0b5f9bf34cadcae6d3dfff",
        "previewUrl": "https://p.scdn.co/mp3-preview/97e745a1f59a809ab56b3addcccb1ab775c4830a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5zRiLOUFi3FOTw1O7mp6cV"
      },
      {
        "title": "愛我還是他",
        "artist": "陶喆",
        "album": "太平盛世",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732054298868203649ec810100",
        "previewUrl": "https://p.scdn.co/mp3-preview/50530e918a89cdd3b3288ff81e96845c3872fe38?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/13bw75oRjvxMv9VGIeM32i"
      },
      {
        "title": "Black Out (feat. 9m88)",
        "artist": "ØZI, 9m88",
        "album": "ØZI: The Album",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273560c2d8b7fb5524a0ad7455e",
        "previewUrl": "https://p.scdn.co/mp3-preview/fac3ac6f761652873c7f5a851bb857b376111e13?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2LoGv4HSbilp1SVoQ10Qw6"
      },
      {
        "title": "Sent",
        "artist": "9m88",
        "album": "Sent",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273180400307937c9252753f876",
        "previewUrl": "https://p.scdn.co/mp3-preview/40d71eebe93a10a2d7df85186f04ee8bd8acedfb?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5AoKmB6j3YcYqo33AdNUaM"
      },
      {
        "title": "你是不是有點動心",
        "artist": "吳卓源",
        "album": "1:28",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734a0b5f9bf34cadcae6d3dfff",
        "previewUrl": "https://p.scdn.co/mp3-preview/cf909e81a4979a1442d983551b51a2ee901d20d6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6zH8Y1jVv8HCPMTjLZQO94"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f12f8e33e377ba119ecbd26b",
        "previewUrl": "https://p.scdn.co/mp3-preview/c91c095210fc630663c4ad2f63a357519fc1c397?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0F845nujLVqCb0XMZCh5Pc"
      },
      {
        "title": "Day Dreaming",
        "artist": "Aretha Franklin",
        "album": "Young, Gifted and Black",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ee5fcff519d1098aa5de990d",
        "previewUrl": "https://p.scdn.co/mp3-preview/5df0997a1b1395b89c7ccd98f55203cbfcb63702?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7L4G39PVgMfaeHRyi1ML7y"
      },
      {
        "title": "I Get Along Without You Very Well (Except Sometimes) - Vocal Version",
        "artist": "Chet Baker",
        "album": "Chet Baker Sings",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f12f8e33e377ba119ecbd26b",
        "previewUrl": "https://p.scdn.co/mp3-preview/cf2a9dd616efb2e6d484244348ce866d54e1b094?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4gFlHAye7To29Fs4UszQUH"
      },
      {
        "title": "E Luxo So",
        "artist": "Stan Getz, Charlie Byrd",
        "album": "Jazz Samba",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273edcbd173b4b497f405e1c49b",
        "previewUrl": "https://p.scdn.co/mp3-preview/51f93e4f945627d12f058300dd23e81bc3992bd4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0J27dNCeCg9yEG9qJpEMFq"
      },
      {
        "title": "My Foolish Heart",
        "artist": "Bill Evans Trio",
        "album": "Waltz For Debby (Original Jazz Classics Remaster 2010)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273b97f82fd92c92369eafd9a47",
        "previewUrl": "https://p.scdn.co/mp3-preview/b79a0fc6f02ae1ea84cd2a36f75357b2f070d217?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6yKkA8HzwWTZ5taIMaG4Nm"
      },
      {
        "title": "I Put A Spell On You",
        "artist": "Nina Simone",
        "album": "I Put A Spell On You",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f7b8b3f78525d5724b5f36a0",
        "previewUrl": "https://p.scdn.co/mp3-preview/7993e01eef7cc70938d42cc8bd7608016e887428?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0C5ex13H3zRMsqSROZu78W"
      },
      {
        "title": "Unforgettable",
        "artist": "Natalie Cole, Nat King Cole",
        "album": "The Unforgettable Nat King Cole (Remastered)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732703103a30430e61f4891fa5",
        "previewUrl": "https://p.scdn.co/mp3-preview/116272b281e88e8dce8df6d65e468d9be89e1a6d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5h1mm1R9Jy531CbvptILX7"
      },
      {
        "title": "Lullaby Of The Leaves - 1998 Digital Remaster",
        "artist": "Gerry Mulligan",
        "album": "The Original Quartet With Chet Baker",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ec8a5b5aec6c729acc96405b",
        "previewUrl": "https://p.scdn.co/mp3-preview/f0e337981a62d49d83957fe0813656c958a96aed?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/08rTZ8jNknn8VBS3v2o8pT"
      },
      {
        "title": "Oh, Pretty Woman",
        "artist": "Roy Orbison",
        "album": "The Essential Roy Orbison",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734516a5d74bac51f3afcba85a",
        "previewUrl": "https://p.scdn.co/mp3-preview/32b12fd3fb70ee5f8d1f4d8bab1131700a7efb29?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/52HAHV1j93s5B8GoTNI7DJ"
      },
      {
        "title": "Sing Sing Sing (From \"Allied\" Soundtrack)",
        "artist": "Alan Silvestri",
        "album": "Allied (Music from the Motion Picture)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a7aeb83b4e3f17c9299138df",
        "previewUrl": "https://p.scdn.co/mp3-preview/d71060b95f97c0d39e3e0fa888b1ac6f45d334ba?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5mafZQ6qbYrzvU90vFUpNg"
      },
      {
        "title": "Leave",
        "artist": "Sophye Soliveau",
        "album": "INITIATION",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732420fc3899583399df239312",
        "previewUrl": "https://p.scdn.co/mp3-preview/975263d7da784364feffdb5d07088b959227e8b7?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7D36U2q0MNWv7O8vZPj8xy"
      },
      {
        "title": "I Wish You Love",
        "artist": "Sam Cooke",
        "album": "Mr. Soul",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732f792d063e8bfe5058e19922",
        "previewUrl": "https://p.scdn.co/mp3-preview/e12b54168a4282cc85c8b5ed15d217740cfd3a1e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7uIaBPSTlBaAQr1asfZ3B4"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27328f137f2d8bda3ddd5d045cf",
        "previewUrl": "https://p.scdn.co/mp3-preview/48a496df1ffceedb530b8744587b2369eb9a963d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6zWU7YALeEDMcPGhKKZJhV"
      },
      {
        "title": "Vibin' Out",
        "artist": "FKJ, ((( O )))",
        "album": "French Kiwi Juice",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739f1fff2e3161a5541c7194fa",
        "previewUrl": "https://p.scdn.co/mp3-preview/444eb3b2a23095f63d30e6dafef6ead8364c631a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6SEolIp22t0DzeBfCBo3hr"
      },
      {
        "title": "Why Are There Boundaries",
        "artist": "FKJ",
        "album": "French Kiwi Juice",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739f1fff2e3161a5541c7194fa",
        "previewUrl": "https://p.scdn.co/mp3-preview/b8d78658dfc242feea89c3417afca51ff68cdae2?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0qGQXQdUNwPYQadGuELgEI"
      },
      {
        "title": "DYSFUNCTIONAL",
        "artist": "KAYTRANADA, VanJess",
        "album": "DYSFUNCTIONAL",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2730f5628653fd7115e4e37a258",
        "previewUrl": "https://p.scdn.co/mp3-preview/353dc1c99d5c1f463c97dfa4ff4813cbd04950ef?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/60y3oBiHHIlOzUFZRWP6Ak"
      },
      {
        "title": "I Had A Vision",
        "artist": "Masego",
        "album": "Lady Lady",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f1814f1b76df2fa196e4f45e",
        "previewUrl": "https://p.scdn.co/mp3-preview/1c9f3f3f53c320700a3a4488ce3dd847f175df97?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1wBK3EFlicezTIUjkakKU2"
      },
      {
        "title": "Late Night (feat. Masego)",
        "artist": "GoldLink, Masego",
        "album": "And After That, We Didn't Talk",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c0212d54ae55f868882fdbbc",
        "previewUrl": "https://p.scdn.co/mp3-preview/6fd803bf5e26a3b0a2dcdc4c16914ec1d041137f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/60ZZNXIdwgUGkVGRt7foLT"
      },
      {
        "title": "Yes, No, Maybe feat. Tom Misch",
        "artist": "Dam Swindle, Tom Misch",
        "album": "High Life",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273bd4b15df50c73e4725e956f8",
        "previewUrl": "https://p.scdn.co/mp3-preview/052fb629c984154c71bfe88e65650286ddc3b65c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2jx9VNmPInE1d2m2T9eotT"
      },
      {
        "title": "Vex Oh - Instrumental",
        "artist": "KAYTRANADA",
        "album": "BUBBA (Instrumental Version)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273996fab76b59a5c53d29b06d1",
        "previewUrl": "https://p.scdn.co/mp3-preview/cd6e7c73dc3efd852753590de5925418f2647238?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5kRtgmFJe5MD2e83HmaiEY"
      },
      {
        "title": "Me & You ◑",
        "artist": "HONNE, Tom Misch",
        "album": "Love Me / Love Me Not",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273210933bff4e6e68dc23472b0",
        "previewUrl": "https://p.scdn.co/mp3-preview/e9d00364f8dbb7e8dfa0bea39cfe38d749183bb4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1ITJTMrS4cx8zdlI7DdSoo"
      },
      {
        "title": "Fux with the Tux",
        "artist": "Tuxedo",
        "album": "Fux with the Tux",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273045969a4d3f2e61725bc5d2e",
        "previewUrl": "https://p.scdn.co/mp3-preview/5a3ce8515798804991c0327ee2dfe3e90c292f03?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4obHrHdqI59cuq7nQ3KD45"
      },
      {
        "title": "Do It",
        "artist": "Tuxedo",
        "album": "Tuxedo",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733134656486424475da631319",
        "previewUrl": "https://p.scdn.co/mp3-preview/d279ad83f0d5255dcf5d892982a1e6bc67f14727?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1NFjjAIK4IWjDLzpMry0Kp"
      },
      {
        "title": "Days Of Us",
        "artist": "Tom Misch, Kaidi Akinnibi",
        "album": "Full Circle",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27358573177b0e8c26a80f731a2",
        "previewUrl": "https://p.scdn.co/mp3-preview/5454bd00687ee60b85634f6c9552eb5cf9e1c6e2?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2eU0ZprX3kfI9ZWqTCoAI1"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734d08d81e867a0ea169a5dbe1",
        "previewUrl": "https://p.scdn.co/mp3-preview/a97415a2c4b0c056f8649de35aeb6d6bdc62b1ed?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2PkWIxSiFjTiCUZrtDWqoz"
      },
      {
        "title": "偷走",
        "artist": "國蛋",
        "album": "Earlier This Morning",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273d97e4837525af21057cbd0b6",
        "previewUrl": "https://p.scdn.co/mp3-preview/bcc3b8f96fe5151ef851f834eca58c679a69661a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/07PRLLU7s6EK6hUIAKstv5"
      },
      {
        "title": "Better Days",
        "artist": "國蛋",
        "album": "Earlier This Morning",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273d97e4837525af21057cbd0b6",
        "previewUrl": "https://p.scdn.co/mp3-preview/3e3da4305157a6316100a444b4a539a795865105?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3898kahKDZasy24M5oWhbY"
      },
      {
        "title": "關於小熊",
        "artist": "蛋堡",
        "album": "收斂水",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273002a9043bf1e4c11126e30c9",
        "previewUrl": "https://p.scdn.co/mp3-preview/77ce0222c53af326bb296352f76b5575eddff3b6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/13tJ9Mkj7cjXxrTjOh0LAN"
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
        "title": "別問很可怕",
        "artist": "J.Sheon",
        "album": "J.Sheon 同名專輯 街巷",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739e51afa62334483ef6d91406",
        "previewUrl": "https://p.scdn.co/mp3-preview/0251e357f46647c82caf6be3c377ce1a6592f6ec?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3t7GX7UAoxFcvkWCDqEvLW"
      },
      {
        "title": "Until Spring",
        "artist": "Layton Wu",
        "album": "Until Spring",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f8583838df7a41dfbe0994dc",
        "previewUrl": "https://p.scdn.co/mp3-preview/6df72e9fba87b9a0d7e14b23d781aba0cf1b6cdd?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/13j8HzMAoExAIiHhtqSAQw"
      },
      {
        "title": "Bard",
        "artist": "白天不亮, 阿克江Akin, 小老虎J-Fever",
        "album": "The Sparkle of Love We Saw in You and Me",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273afc2b5814c143c0b59d7fd98",
        "previewUrl": "https://p.scdn.co/mp3-preview/4abfd55da1522f47059963668d5ee6e6a4a24c22?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3Y11PoH6IeHk4SGX7dbtlZ"
      },
      {
        "title": "Tailless Lizard",
        "artist": "白天不亮, 阿克江Akin, Lu1",
        "album": "The Sparkle of Love We Saw in You and Me",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273afc2b5814c143c0b59d7fd98",
        "previewUrl": "https://p.scdn.co/mp3-preview/54f1112d67ad9f0f713f3afa38a01b145859234e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0SJt40uEFP7XOgVcBNTkAZ"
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
        "title": "明亮航线",
        "artist": "Dizkar, 李丁丁, 陶乐然DOLLARZOO, 夏之禹, Lu1, 曾轩, MAJOR YAO, 白天不亮",
        "album": "明亮航线",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ab77f7cee8e635fdde9aadc6",
        "previewUrl": "https://p.scdn.co/mp3-preview/3c023139d030b0242b4eac232d2e31c049a6e892?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2M49qBOR1bLkhO4xwebrG3"
      },
      {
        "title": "壞蛋特調",
        "artist": "J.Sheon",
        "album": "壞蛋特調",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273532bd9146168bc650e8de9d6",
        "previewUrl": "https://p.scdn.co/mp3-preview/ccc3d240dce5f8bf5181838935d95588d7d778c4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6dJQzvVaBEsUqlfT1a8QYc"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a5bf6fc74ca8ceb5e5edb85d",
        "previewUrl": "https://p.scdn.co/mp3-preview/973eade63cbda22b5e25208a72e426d343b28775?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3k1IJYrxcQvm9m7UbITf3d"
      },
      {
        "title": "我是一隻魚",
        "artist": "落日飛車 Sunset Rollercoaster",
        "album": "我是一隻魚",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27312d6dbf619ed3e044f05d904",
        "previewUrl": "https://p.scdn.co/mp3-preview/24f99f570b52ae5dec986a1b0170d6bd1d1850d4?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3gDEaOxdcyD7DysvdKBv5W"
      },
      {
        "title": "月光",
        "artist": "浅堤, deca joins 鄭敬儒",
        "album": "不完整的村莊",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736156096642ba82173ad6c2eb",
        "previewUrl": "https://p.scdn.co/mp3-preview/5dccaf6a25cbda1096b5ac425882e73ad38c749f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0T3vS4Y6SYisamVuUM3NBu"
      },
      {
        "title": "多得他",
        "artist": "王菲",
        "album": "You're The Only One (Remastered 2019)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27341b50d3c7e7828c9c26ed56d",
        "previewUrl": "https://p.scdn.co/mp3-preview/b1ac9229fdc00f9ac7f58eff2755943a183bb56d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/61nR65UaLgG1pBokEGhNn5"
      },
      {
        "title": "浴室",
        "artist": "deca joins",
        "album": "浴室",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27395f8be525bc250469a101435",
        "previewUrl": "https://p.scdn.co/mp3-preview/e655c801d8fe93c8213327a6cb1aae5a270bf24d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2Xu6fN0gE2S04L0zywmcif"
      },
      {
        "title": "Αφροδίτη",
        "artist": "椅子樂團, 林奕碩 Lin I-Shuo(百合花Lilium)",
        "album": "Αφροδίτη",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27349d3c4c7c35a6825f62d6ce4",
        "previewUrl": "https://p.scdn.co/mp3-preview/8a2c343a25a69a65f416a3f6741fd71c4d290b5b?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/58s2FsMYLHbm2gnIqDqsH8"
      },
      {
        "title": "悶人咖啡",
        "artist": "王菲",
        "album": "You're The Only One (Remastered 2019)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27341b50d3c7e7828c9c26ed56d",
        "previewUrl": "https://p.scdn.co/mp3-preview/15c572343371178233f631809da1c75cd8694764?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6IB0cHt1wHkR6k5SLPoLK8"
      },
      {
        "title": "都是你害的",
        "artist": "HUSH",
        "album": "Everyone's Gonna Miss You",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f13e31dd6592ec253e0fb4eb",
        "previewUrl": "https://p.scdn.co/mp3-preview/8f0d4025a5c90ee8003d47c18ae13fd57913c1ac?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4uFRztJNrFBIdjyoE6heNZ"
      },
      {
        "title": "我要等的正是妳",
        "artist": "林憶蓮, 陳百強",
        "album": "我愛經典系列",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27361ac6b9e39fc6c41719ddbdc",
        "previewUrl": "https://p.scdn.co/mp3-preview/ffaeda4e472150ee2e918ffbb5d33a8ab508233c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6d8QXRgs5qCNPraylxJ12T"
      },
      {
        "title": "羨慕",
        "artist": "關淑怡",
        "album": "eZone",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ba05fedaf77965d94a65f5b0",
        "previewUrl": "https://p.scdn.co/mp3-preview/1c0aeb211633dd21270171e9c64334ee9b4f9fdb?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5sJHBgViGr00HDPq2nVLwa"
      },
      {
        "title": "遠走高飛",
        "artist": "林憶蓮",
        "album": "2001 蓮",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737e1f3e6047aba831cd3b4a4f",
        "previewUrl": "https://p.scdn.co/mp3-preview/931ac7c1114579dd54e86ec0f6f9412e12da0541?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2JMNA26jO8Yp6hN54xvhAv"
      },
      {
        "title": "難得有情人",
        "artist": "關淑怡",
        "album": "難得有情人",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a8344d9bb4e52d3d526a4570",
        "previewUrl": "https://p.scdn.co/mp3-preview/16fcb461a90bf05c41d876333b6d1b49063817a6?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/606wvF2jK9MrZrwoWVSVnx"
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
      },
      {
        "title": "Timeless",
        "artist": "Sérgio Mendes, India.Arie",
        "album": "Timeless",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cb620a2c234c0ac2ff39d0cf",
        "previewUrl": "https://p.scdn.co/mp3-preview/c941e273a9fa838f63fed29eb0b2d8af3ab86d1d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6WNLtXp6sBFEzKG6qCXa8N"
      },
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
        "title": "Suspeita",
        "artist": "The Ipanemas",
        "album": "Afro Bossa",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736e8583480e535d52c24c284d",
        "previewUrl": "https://p.scdn.co/mp3-preview/667b5386d52614288230b66fd652be8c44eda141?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/66HRVzDo94yuoe1RJguP8P"
      },
      {
        "title": "Dondi",
        "artist": "Ed Motta",
        "album": "AOR",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737de49aaa12893421bb476cd2",
        "previewUrl": "https://p.scdn.co/mp3-preview/d007961e79296525a66c930d50e496b0b3ad3462?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5LPvBco03pgZeRJppSjNUn"
      },
      {
        "title": "Samba D",
        "artist": "The Ipanemas",
        "album": "Samba Is Our Gift",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27302aa34559a29e8e101fd4419",
        "previewUrl": "https://p.scdn.co/mp3-preview/16e25242edcdd17f6df5f05df69d3deb2e6bb745?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0MtiasQtiItmwXJqRRMqAE"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733cd5ed159f37cbebe7fe5eb5",
        "previewUrl": "https://p.scdn.co/mp3-preview/dd9e43f234805c512de82a47d0ccc9fabc394e7c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5JbFzhsNpOQLqDS5y8pWu9"
      },
      {
        "title": "WINDY SUMMER",
        "artist": "杏里",
        "album": "Timely!!",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cfd93d36fe2365f9436587d1",
        "previewUrl": "https://p.scdn.co/mp3-preview/90f01030c872ced189e4f1b0e147f251abcb174a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7fgmo2cHGzWLexkRhBeECj"
      },
      {
        "title": "Candy",
        "artist": "具島直子",
        "album": "URBAN BLUES Presents BEST OF NAOKO GUSHIMA",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ba9d3d1bf1711c22915b68b8",
        "previewUrl": "https://p.scdn.co/mp3-preview/f522c208408fc65a7590ed1b532c113b8ab7a91f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5OUnJyo4Cb9bFPzDWb5GAK"
      },
      {
        "title": "killer tune kills me",
        "artist": "KIRINJI, YonYon",
        "album": "cherish",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273bb230d6ecf1bcd6296393abc",
        "previewUrl": "https://p.scdn.co/mp3-preview/0ead7cc06661df3bd2ca14d781bd373b6d31359e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2JCdUwmGDO3SBkhwkfRaLr"
      },
      {
        "title": "DOWN TOWN",
        "artist": "EPO",
        "album": "DOWN TOWN",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ca11e986d5799c681096499e",
        "previewUrl": "https://p.scdn.co/mp3-preview/9205bf646320b80a4d17c469271d61c54e8734e2?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1ieDsFmQ8UOXyB0ewolkXH"
      },
      {
        "title": "まわれ　まわれ",
        "artist": "比屋定篤子",
        "album": "ささやかれた夢の話",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27345cab2f7f48ad399f7138447",
        "previewUrl": "https://p.scdn.co/mp3-preview/c5d5968979ec554833e69aecd888637888356ab5?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1lZbxQcKkq7LPyWdzZUhkS"
      },
      {
        "title": "モノクローム",
        "artist": "具島直子",
        "album": "URBAN BLUES Presents BEST OF NAOKO GUSHIMA",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ba9d3d1bf1711c22915b68b8",
        "previewUrl": "https://p.scdn.co/mp3-preview/19db50228e58d26ec054f27cc62098420725d56c?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/1suyMXDdPZE6BZlKgTPB8b"
      },
      {
        "title": "Cathy - 2021 Remaster",
        "artist": "Hitomi Tohyama",
        "album": "Sexy Robot (2021 Remaster)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2738c7909b1ad8a93ba42fd33f0",
        "previewUrl": "https://p.scdn.co/mp3-preview/e181c424524e55c7ff19e1b7fa588f775629db05?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3VvetHVsq5ZNUigscFcOK0"
      },
      {
        "title": "Sweet Love",
        "artist": "大橋純子",
        "album": "THE BEST SONGS OF JUNKO OHASHI",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2738a43441fe6166eb615335814",
        "previewUrl": "https://p.scdn.co/mp3-preview/4f567df8f96b20a5a5085b89d0857988e1b897bf?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5WTCHYg9G27e9e5HFKGdd1"
      },
      {
        "title": "SUMMER BLUE",
        "artist": "Bread And Butter",
        "album": "Late Late Summer",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732808476c56d6a2fbb0d58d56",
        "previewUrl": "https://p.scdn.co/mp3-preview/0f3f499d5ab92eacdfaffb00fde6bce655334508?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4Ad4HmvkDvFZ5eYaxQcTKh"
      },
      {
        "title": "ジユーダム",
        "artist": "椎名林檎",
        "album": "ジユーダム",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c9372b362edca429f7bdd144",
        "previewUrl": "https://p.scdn.co/mp3-preview/b3d22ac6efaa7faffcf73e521cce116449c11251?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/43ICPXhlyXTu5xGL5AeapV"
      },
      {
        "title": "kanashiikurai diamond",
        "artist": "RYUSENKEI, HITOMITOI",
        "album": "Talio",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736a4505166505dc3755fa9c11",
        "previewUrl": "https://p.scdn.co/mp3-preview/919f2d975e4dcb60c16adb2dbef0889fd10ae1ac?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3UjlRMbk2LX5vYXGScJm3u"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732b74bf21c7e4f56758610949",
        "previewUrl": "https://p.scdn.co/mp3-preview/6dc61589137133c8764604dad7808c7beddd1f14?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7oOOI85fVQvVnK5ynNMdW7"
      },
      {
        "title": "My Cherie Amour",
        "artist": "Stevie Wonder",
        "album": "My Cherie Amour",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a2b75ce3f397373fb135c1d4",
        "previewUrl": "https://p.scdn.co/mp3-preview/453cfd07e0367eb028e37e382c4f3dc38848d746?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5ZoDwIP1ntHwciLjydJ8X2"
      },
      {
        "title": "Love, Love, Love",
        "artist": "Donny Hathaway",
        "album": "Extension of a Man",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2730291d92423947dac9186bc8a",
        "previewUrl": "https://p.scdn.co/mp3-preview/891237256b73801e55fe63db4249a7853e227394?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3mc4nFeBX4hvuYbPsoS4GK"
      },
      {
        "title": "Let's Stay Together",
        "artist": "Al Green",
        "album": "Let's Stay Together",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a1fc113a6858d0824d9aaf38",
        "previewUrl": "https://p.scdn.co/mp3-preview/027817c11eaff28a45d96046a1c5da43d8a1e155?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/63xdwScd1Ai1GigAwQxE8y"
      },
      {
        "title": "For Once In My Life",
        "artist": "Stevie Wonder",
        "album": "For Once In My Life",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734629fe1633a7d9460fe1e28b",
        "previewUrl": "https://p.scdn.co/mp3-preview/fdd50098d238c4063a61c1057cc8587728fc5510?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/4kP69y3GKHi9tXckfgp4bK"
      },
      {
        "title": "Killing Me Softly With His Song",
        "artist": "Roberta Flack",
        "album": "Killing Me Softly",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273bc161bb58763f72fc71a3a01",
        "previewUrl": "https://p.scdn.co/mp3-preview/86f729251aeaa50bbbb8c022de6861091c0cb180?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3gsCAGsWr6pUm1Vy7CPPob"
      },
      {
        "title": "Never Too Much",
        "artist": "Luther Vandross",
        "album": "Never Too Much",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273102bebc4807fc0952a754d0f",
        "previewUrl": "https://p.scdn.co/mp3-preview/e4d517205ff047947b4ff1e31be9f40d40eb617d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3nFJbZCHP4d9vduKjJLdBL"
      },
      {
        "title": "Forget Me Nots - Remastered",
        "artist": "Patrice Rushen",
        "album": "Straight from the Heart (Remastered)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ce36d2a7b551ee0fc8dbb341",
        "previewUrl": "https://p.scdn.co/mp3-preview/333ca7a0e4bb6a67775184d190ab04bcfb7c58f7?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5ERZGchTi6sysVmA913Ryx"
      },
      {
        "title": "Just Like You Used To",
        "artist": "Jalen Ngonda",
        "album": "Come Around and Love Me",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273753a720a9845b697d8a120f6",
        "previewUrl": "https://p.scdn.co/mp3-preview/190de20f132a8a98e6aea4f7b99e4941c8c3cf1d?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0KNKtfE0jOcGBeu7Y5pL7h"
      },
      {
        "title": "Back Stabbers",
        "artist": "The O'Jays",
        "album": "Back Stabbers",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737bc09ea8d6c7db1993dfb77d",
        "previewUrl": "https://p.scdn.co/mp3-preview/3719ee781c107359937e236d5ee368bbe40009e0?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0KpMY3D2G8253VTZbDBUmA"
      },
      {
        "title": "Lady Marmalade",
        "artist": "Patti LaBelle, LaBelle",
        "album": "Best Of Patti Labelle",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273d7da590709ca74f76e2e3900",
        "previewUrl": "https://p.scdn.co/mp3-preview/fa4ec25b2cd8208859bdf7ab481601188507af2a?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3GGcwG519BTMdvMeFy7meT"
      },
      {
        "title": "If This World Were Mine (with Luther Vandross)",
        "artist": "Cheryl Lynn, Luther Vandross",
        "album": "Instant Love (Expanded Edition)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27323dbcbc18bfd5bf86df72cb6",
        "previewUrl": "https://p.scdn.co/mp3-preview/d5fdc741f563494760bd18477c7b82006fb88dc0?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3DnJmpSvBNxngDOBeI5U0B"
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
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27379348f95e66a3bac402f11e9",
        "previewUrl": "https://p.scdn.co/mp3-preview/8bbaf3fbb1801c0b9a94fdec7d4eaa69f5b36a9f?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3y540Z9QFePg2CyZYWZMyI"
      },
      {
        "title": "No Woman, No Cry - Live At The Lyceum, London/1975",
        "artist": "Bob Marley & The Wailers",
        "album": "Legend (Deluxe Edition)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27379348f95e66a3bac402f11e9",
        "previewUrl": "https://p.scdn.co/mp3-preview/2ee4d9f5e5a3e13bf7e0fb1a3c9a263e4fd204de?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/2KBQH1GGhLzS4N0vNS1HJF"
      },
      {
        "title": "Could You Be Loved",
        "artist": "Bob Marley & The Wailers",
        "album": "Legend (Deluxe Edition)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27379348f95e66a3bac402f11e9",
        "previewUrl": "https://p.scdn.co/mp3-preview/d2253556f10fdcba3c7237e582f300cea2116972?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/0jlpgMdHL9Ar7CXlePtaql"
      },
      {
        "title": "Baby (Is it a Crime)",
        "artist": "Rema",
        "album": "Baby (Is it a Crime)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273723f2575f85a9a1f6a93f4bf",
        "previewUrl": "https://p.scdn.co/mp3-preview/5b025be6eb759ade704b40ff97327a81b10d9ecc?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6NOrpcicPUh2eaj8bAD44u"
      },
      {
        "title": "Monalisa",
        "artist": "Lojay, Sarz, Chris Brown",
        "album": "Monalisa",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273011260898cd83f1795df8fdb",
        "previewUrl": "https://p.scdn.co/mp3-preview/d406891c4b9bc737b4865b234ddb05bffe56ead5?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3baPniPXS0iEII8rDUJdYP"
      },
      {
        "title": "ONE CALL",
        "artist": "SPINALL, OMAH LAY, Tyla",
        "album": "ONE CALL",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734c62a9899f3f7b5cb134c182",
        "previewUrl": "https://p.scdn.co/mp3-preview/ebe2aeb07324cfc1968b61341f1b209cdff1ae9e?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3qSk5TP4A8gQIsb8iNVwnx"
      },
      {
        "title": "Jopay - Reggae",
        "artist": "Vibes Tropa",
        "album": "Jopay (Reggae)",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27313189a20f4edb102a1f17b78",
        "previewUrl": "https://p.scdn.co/mp3-preview/dbeee69ef62ef5a73ff3bcc9504c812cddd8c1ce?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/5B0wMyC7BlLUpzonyJfKn1"
      },
      {
        "title": "In Lab",
        "artist": "Blakdyak",
        "album": "Noon at Ngayon",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731666640dd6174a24da3f3e97",
        "previewUrl": "https://p.scdn.co/mp3-preview/537cfa36b0dd08d1f40c49b2b25139241039a3bd?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/7eRieAYqAG7rBEOMlvR0xy"
      },
      {
        "title": "Tatay",
        "artist": "Otab Inalab",
        "album": "Tatay",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734ea1397facb60c4b8f7b43a9",
        "previewUrl": "https://p.scdn.co/mp3-preview/d0f66389f4a3c2590dd92bef2e3b406cf5fcce47?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/3NDFlRNBJaNeww3Ejb0wHW"
      },
      {
        "title": "Iniibig Kita",
        "artist": "Tropavibes",
        "album": "Iniibig Kita",
        "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273287dc755aba86cc58b17a3a5",
        "previewUrl": "https://p.scdn.co/mp3-preview/8b32fcb90792a925f584882b4a40cce5f849a624?cid=9950ac751e34487dbbe027c4fd7f8e99",
        "spotifyUrl": "https://open.spotify.com/track/6kJBBfULIpoy3jEqR5VHyf"
      }
    ]
  }
]
