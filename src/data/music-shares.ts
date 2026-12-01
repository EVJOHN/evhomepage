export type MusicPlatform = 'apple' | 'spotify' | 'netease'
export type MusicLinkStatus = 'active' | 'missing' | 'needs_review' | 'unavailable'

export type MusicShareItem = {
  sourceRecordNo: number
  discoveredAt: string
  title: string
  artist: string
  album: string
  coverImageUrl: string
  previewUrl?: string | null
  note: string
  links: Record<MusicPlatform, string | null>
  linkStatus: Record<MusicPlatform, MusicLinkStatus>
  needsReview: boolean
}

export const musicShareItems: MusicShareItem[] = [
  {
    "sourceRecordNo": 1108,
    "discoveredAt": "2026-11-24T02:54:30",
    "title": "Look at You!",
    "artist": "薛詒丹",
    "album": "孤獨金魚圖鑑",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733235890dae93fca13906620a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/look-at-you/1838422839?i=1838422842&uo=4",
      "spotify": "https://open.spotify.com/track/5pqi0yM40JWp5KtWMKR64Y",
      "netease": "https://music.163.com/song?id=2743486606"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/12f68eef3c0f7d42fd303806c7d01899ec7d3e12?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1107,
    "discoveredAt": "2026-11-22T11:18:10",
    "title": "Pepito Cha Cha",
    "artist": "潘迪華",
    "album": "我的心",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27342d9d7a1c60752622eb42507",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/pepito-cha-cha/1510277115?i=1510277206&uo=4",
      "spotify": "https://open.spotify.com/track/3PJSkvfN6IrGTz46WqjyNY",
      "netease": "https://music.163.com/song?id=1443853443"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4d02cb074c02eb27f3c070aadaad754f12c928bf?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1106,
    "discoveredAt": "2026-11-21T03:12:57",
    "title": "三分鐘後",
    "artist": "At17",
    "album": "Threesome",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273b14fef74c0afe9287b768ccc",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E4%B8%89%E5%88%86%E9%90%98%E5%BE%8C/1712069808?i=1712070002&uo=4",
      "spotify": "https://open.spotify.com/track/61XA34VzAv6p8GIwXuS8Gn",
      "netease": "https://music.163.com/song?id=1994859756"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/f708ae8c8d371df55e5bebf1adaf19b1d79cf2c4?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1105,
    "discoveredAt": "2026-11-20T22:36:33",
    "title": "Frisson",
    "artist": "Tunai",
    "album": "Em Cartaz...",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733ec61b22e2e9d68ff28ecd41",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/frisson/1492295926?i=1492295935&uo=4",
      "spotify": "https://open.spotify.com/track/3L3R5s3kaz3heUdPQijWtA",
      "netease": "https://music.163.com/song?id=554169081"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/40056f38513e7dce21ed6f63b9c38f7f3ae3784b?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1104,
    "discoveredAt": "2026-11-20T22:30:54",
    "title": "O melhor vai começar",
    "artist": "Guilherme Arantes",
    "album": "Guilherme Arantes (1982)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732f7b83b49766d008361c35fd",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/o-melhor-vai-come%C3%A7ar/485777446?i=485777551&uo=4",
      "spotify": "https://open.spotify.com/track/4KTuIjLsRmZMUjvJuSk6ko",
      "netease": "https://music.163.com/song?id=1482066891"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/c570314daefc87b5343b635a137f6df8afa0d314?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1103,
    "discoveredAt": "2026-11-20T22:19:01",
    "title": "Noite do prazer",
    "artist": "Brylho",
    "album": "Brylho",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c40966679cbd96fa47e0e59c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/noite-do-prazer/1455610496?i=1455610573&uo=4",
      "spotify": "https://open.spotify.com/track/6Cw10XBz3GOwJzxnObDKIX",
      "netease": "https://music.163.com/song?id=418284421"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/b9ed30f5b2942216ec9334649758c6db3c135643?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1102,
    "discoveredAt": "2026-11-19T09:59:33",
    "title": "She's Moving Out Of Town",
    "artist": "椅子樂團",
    "album": "The Great Escape Of Our Time",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735b56b6945fd35fe58dc6426f",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/shes-moving-out-of-town/1712622994?i=1712623416&uo=4",
      "spotify": "https://open.spotify.com/track/5tPKSnaLpXuh2BwNwM4pm7",
      "netease": "https://music.163.com/song?id=2092311485"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/e2594876d87cc00b59447378d13bbf199a007930?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1101,
    "discoveredAt": "2026-11-19T07:52:48",
    "title": "Affection",
    "artist": "grooveman Spot, Ahu",
    "album": "Change Situations",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27348dbf8db89a39e9019e4866c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/affection-feat-ahu/363665230?i=363665289&uo=4",
      "spotify": "https://open.spotify.com/track/3h5Iu8nfcfU34yAMBd6GeQ",
      "netease": "https://music.163.com/song?id=1417376"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/49b128df7160df9bd01b41dc02b5c647e12a78b8?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1100,
    "discoveredAt": "2026-11-15T00:05:19",
    "title": "How Could It Be",
    "artist": "The Esquires",
    "album": "Get On Up And Get Away",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cae01357bbd5d53d0dd505a9",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/how-could-it-be/1576279930?i=1576279942&uo=4",
      "spotify": "https://open.spotify.com/track/3G4mFI41TGGTg3mod8XN38",
      "netease": "https://music.163.com/song?id=1861079399"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/93128e24b1458be90d5d401ff7afceb280f49993?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1099,
    "discoveredAt": "2026-11-14T13:08:29",
    "title": "Circles",
    "artist": "Atlantic Starr",
    "album": "Brilliance",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273e36ee92208cb20044a12fa86",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/circles/1440642313?i=1440642314&uo=4",
      "spotify": "https://open.spotify.com/track/1kn2cNXUNVTS7dI1CVeEtR",
      "netease": "https://music.163.com/song?id=1977821258"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/72acd7067ed220d3ffbfd7201f96422f3990ca6b?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1098,
    "discoveredAt": "2026-11-14T07:02:55",
    "title": "All Night Long",
    "artist": "Mary Jane Girls",
    "album": "In My House",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c384b7ff7d7f78868f67fd27",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/all-night-long/1451762783?i=1451762852&uo=4",
      "spotify": "https://open.spotify.com/track/7iyjZ4paFWpTrJJenM0yZb",
      "netease": "https://music.163.com/song?id=2146974859"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/d4b94336eac506d41d5b8a362ae49103629bb3eb?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1097,
    "discoveredAt": "2026-11-14T07:02:52",
    "title": "Native New Yorker - 12\" Disco Mix",
    "artist": "Odyssey",
    "album": "Odyssey (Expanded Edition)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733c8cb1c41b25d18e728d01dc",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/native-new-yorker-12-disco-mix/411443144?i=411443154&uo=4",
      "spotify": "https://open.spotify.com/track/1jR4bgFyL3ut5ExAKDDNEZ",
      "netease": "https://music.163.com/song?id=21350569"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/de6233522d4202845ed2248d0521bb0b210e105c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1096,
    "discoveredAt": "2026-11-13T12:17:14",
    "title": "The Show Is Over",
    "artist": "Evelyn \"Champagne\" King",
    "album": "Smooth Talk (Expanded Edition)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731f0d0d55c740956c60ccd861",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/the-show-is-over/1552096211?i=1552096755&uo=4",
      "spotify": "https://open.spotify.com/track/3XP3yLlVLC5gxh2oUnWhVl",
      "netease": "https://music.163.com/song?id=17502381"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/bd2b563fb6ecd1cb516b2be2ea2de08fdad315ba?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1095,
    "discoveredAt": "2026-11-08T20:00:54",
    "title": "探偵物語",
    "artist": "藥師丸博子",
    "album": "歌物語",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27389109f1faedb38763553a060",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/4lSk6mUnY7rFLR0spxhPXx",
      "netease": "https://music.163.com/song?id=27615423"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/49ac46e6bf991a48faf3fa29a15ea23ab1671e2e?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1094,
    "discoveredAt": "2026-11-08T19:55:13",
    "title": "Catch The Wind",
    "artist": "Herb Alpert",
    "album": "Catch The Wind",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27352cd83f60d74885b18822378",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/catch-the-wind/1577297182?i=1577297195&uo=4",
      "spotify": "https://open.spotify.com/track/7JyA5tVXQnd8M7kSVXBpid",
      "netease": "https://music.163.com/song?id=1862507878"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/056a42f781055da0fc1810e6ba27724bb407b4f5?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1093,
    "discoveredAt": "2026-11-06T05:54:49",
    "title": "aftertears",
    "artist": "mindfreakk!",
    "album": "aftertears",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737b546091bddcf64bdc4e125c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/aftertears/6820417792?i=6820418510&uo=4",
      "spotify": "https://open.spotify.com/track/7lyewi26KwzRM9XNB7Sl6y",
      "netease": "https://music.163.com/song?id=3445490184"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4743c2af3c9f5b8e4f694663da535f3bd9f9e660?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1092,
    "discoveredAt": "2026-11-05T09:18:42",
    "title": "Alegre 2003",
    "artist": "Trüby Trio, Marcia Montez",
    "album": "Elevator Music",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a2649be1ad0aa18df82ad90a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/alegre-2003/17440972?i=17440946&uo=4",
      "spotify": "https://open.spotify.com/track/0aBy8JHUoY20U9MSjs5E23",
      "netease": "https://music.163.com/song?id=3724510"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/be7f3657f0da493ce9dcbd9132e0a85aece93d1f?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1091,
    "discoveredAt": "2026-11-01T14:24:51",
    "title": "女扮男生",
    "artist": "At17",
    "album": "Threesome",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273b14fef74c0afe9287b768ccc",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E5%A5%B3%E6%89%AE%E7%94%B7%E7%94%9F/1712069808?i=1712069819&uo=4",
      "spotify": "https://open.spotify.com/track/0pujceqmx9uhErQDU7Zo50",
      "netease": "https://music.163.com/song?id=343286"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/155ea25d2694c7b5a41902293e21604b7e423d4d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1090,
    "discoveredAt": "2026-11-01T14:10:34",
    "title": "花之色",
    "artist": "林憶蓮",
    "album": "野花",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732639a58e534f337dc541054e",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E8%8A%B1%E4%B9%8B%E8%89%B2/1773069173?i=1773069569&uo=4",
      "spotify": "https://open.spotify.com/track/2h7KqfxIjLZa1oPHWHKMYN",
      "netease": "https://music.163.com/song?id=257317"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/c505015166b1f0719cab652a4fea338856454317?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1089,
    "discoveredAt": "2026-10-30T18:49:41",
    "title": "小涼伴",
    "artist": "RubberBand",
    "album": "Apollo 18",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273287317debd0a3111fd16be86",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E5%B0%8F%E6%B6%BC%E4%BC%B4-summer-blues-live-with-rubberband/6839048280?i=6839050079&uo=4",
      "spotify": "https://open.spotify.com/track/5vrGtLxMSJJ9jiFIezmGI8",
      "netease": null
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "missing"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/c018d670f2127b304f8218a6edfacacc8b7a586d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1088,
    "discoveredAt": "2026-10-30T14:19:39",
    "title": "Paixão",
    "artist": "Kleiton & Kledir",
    "album": "Kleiton & Kledir (Audio)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731304062bf20a1bf3912ed30a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/paix%C3%A3o/1364646158?i=1364647210&uo=4",
      "spotify": "https://open.spotify.com/track/6NiugGGuHE4dyt2hB0YPLH",
      "netease": "https://music.163.com/song?id=452613479"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4cd4e63c12cb20ecc0e706105c667dc21e844486?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1087,
    "discoveredAt": "2026-10-30T13:31:09",
    "title": "A Transa",
    "artist": "Taiguara",
    "album": "Viagem",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ff5174ae1bb17e1c26129e7c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/a-transa/713741039?i=713741271&uo=4",
      "spotify": "https://open.spotify.com/track/5GFwxqmK25SzqnNR1KwyJZ",
      "netease": "https://music.163.com/song?id=531684034"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/93657f37f80c1a40aeba16c43c211501668b75d1?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1086,
    "discoveredAt": "2026-10-28T11:03:41",
    "title": "季候風",
    "artist": "王菲",
    "album": "情・菲・得意",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273149d65a0333b846754e5eb50",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/%E5%AD%A3%E5%80%99%E9%A2%A8/1463501453?i=1463501764&uo=4",
      "spotify": "https://open.spotify.com/track/0aVFMdVrpiecJkijUQsoYg",
      "netease": "https://music.163.com/song?id=300591"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/86ea6f97fad237b2e24590f07f4acb8b0c8fcd18?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1085,
    "discoveredAt": "2026-10-17T08:43:33",
    "title": "16 Waltzes, Op. 39: No. 15 in A-Flat Major",
    "artist": "Johannes Brahms, Fabian Müller",
    "album": "\"The Quiet Night: Bach, Mozart & more\"",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739015b9fe90456a22494259e7",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/1ijnwkJPdLpQhOzMv6SbCa",
      "netease": "https://music.163.com/song?id=3464251619"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/c2d76c9a3f19434fcfa583caa54ade0e5907dc7f?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1084,
    "discoveredAt": "2026-10-14T02:48:21",
    "title": "Lamento (No Morro)",
    "artist": "Sérgio Mendes, Maogani Quartet",
    "album": "Timeless",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cb620a2c234c0ac2ff39d0cf",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/lamento-no-morro-feat-maogani-quartet/1440800263?i=1440800691&uo=4",
      "spotify": "https://open.spotify.com/track/1ycqdNMuBsw0dW5P7F27nn",
      "netease": "https://music.163.com/song?id=18800403"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/3b8897c84421525eb1224952a850bb17d612536d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1083,
    "discoveredAt": "2026-10-11T14:58:54",
    "title": "AMAI SEIKATSU",
    "artist": "TOWA TEI",
    "album": "FUTURE LISTENING!",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737463215d629030491462c75a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/amai-seikatsu/1743190664?i=1743191152&uo=4",
      "spotify": "https://open.spotify.com/track/6lUYMbGF9epsKaKBhECWqN",
      "netease": "https://music.163.com/song?id=1924487052"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/91a5276ab556bb7d5e39ab604085202960bde5eb?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1082,
    "discoveredAt": "2026-10-11T12:54:10",
    "title": "Can we do it again?",
    "artist": "Julia Takada",
    "album": "Reverie",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739a9ffaa5e9368d5f05e0b8b8",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/can-we-do-it-again/1816207794?i=1816208064&uo=4",
      "spotify": "https://open.spotify.com/track/4S2Eo2j4harbs9GCK3mv8t",
      "netease": "https://music.163.com/song?id=3381900009"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/6ddbc85a53d9f9b7ddb806d8dddc4963f5033af0?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1081,
    "discoveredAt": "2026-10-11T05:03:04",
    "title": "泥土",
    "artist": "deca joins",
    "album": "在這裡停一下",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c74d4c9f8ad963c0beb6266f",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/%E6%B3%A5%E5%9C%9F/1882286626?i=1882286628&uo=4",
      "spotify": "https://open.spotify.com/track/31GlzyJjmpBkCRS6JVmT2N",
      "netease": "https://music.163.com/song?id=3355118208"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/cb2cf45bd4e029bef8252433e6949ad9b4025459?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1080,
    "discoveredAt": "2026-10-10T14:15:39",
    "title": "暖 Sweet Grey",
    "artist": "DEN",
    "album": "blu-night 藍夜",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2730519d8ea5aea2b6178f24b36",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E6%9A%96-sweet-grey/1850609284?i=1850609395&uo=4",
      "spotify": "https://open.spotify.com/track/2uummt8mLkYMsOOJMO7rXW",
      "netease": "https://music.163.com/song?id=3312605079"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/44f909dfac2aba60ccdf90a043067ca8609807a3?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1079,
    "discoveredAt": "2026-10-09T20:17:34",
    "title": "+82",
    "artist": "SUMIN",
    "album": "dinnermode",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737563b1131404b98cb39b5026",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/82/6794219143?i=6794219149&uo=4",
      "spotify": "https://open.spotify.com/track/41dQW7vAjBGZvOZI4u7LKO",
      "netease": "https://music.163.com/song?id=3420703784"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/bf02f6a512434b53737faaca3399ae6bc1d24a67?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1078,
    "discoveredAt": "2026-10-07T15:45:57",
    "title": "Flavour Of The Old School",
    "artist": "Beverley Knight",
    "album": "The B-Funk",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735999894a627ce46f8f33822c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/flavour-of-the-old-school/1551085982?i=1551086154&uo=4",
      "spotify": "https://open.spotify.com/track/2ZyPDJMF9338tAnK6JgxIa",
      "netease": "https://music.163.com/song?id=16769089"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/1fa56df114bd224addaf7f21c4f7e47b6499e5c6?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1077,
    "discoveredAt": "2026-10-07T14:44:05",
    "title": "All My Love",
    "artist": "Queen Pen, Eric \"E\" Williams",
    "album": "My Melody",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273fdd260a7223183c0af0db5cd",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/1rlnJyBKqBSuSj3CQGngRg",
      "netease": "https://music.163.com/song?id=1385531567"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/45c6e3ab0011ac616c6dfc6f2d825f56006980b4?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1076,
    "discoveredAt": "2026-10-06T11:53:03",
    "title": "Vibrations (feat. Parisalexa)",
    "artist": "Tuxedo, Parisalexa",
    "album": "Tuxedo III",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2738c8f267bcf304aa9ee665f88",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/vibrations-feat-parisalexa/1782914463?i=1782914473&uo=4",
      "spotify": "https://open.spotify.com/track/5piBgl9QCGH1maGroKBduH",
      "netease": "https://music.163.com/song?id=1367386879"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4c6e68f3f176edcd3432d0d2f73de4f69cf98556?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1075,
    "discoveredAt": "2026-10-06T11:49:17",
    "title": "On the Beach",
    "artist": "Jafunk",
    "album": "On the Beach",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27375de0b2615953e84c9f970d7",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/on-the-beach/6797355809?i=6797355816&uo=4",
      "spotify": "https://open.spotify.com/track/2g7miCfDcSGtlbhX3xSucA",
      "netease": "https://music.163.com/song?id=3418332656"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/1e0473a882f902f25411404cfcadf5cdc34e4772?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1074,
    "discoveredAt": "2026-10-05T15:28:14",
    "title": "我們怎麼 love",
    "artist": "伍家辉",
    "album": "妳愛我嗎?",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735971aae31613fc56815641ea",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/love-%E5%AF%82%E5%AF%9E%E7%89%88/1866973915?i=1866974132&uo=4",
      "spotify": "https://open.spotify.com/track/4PBHRn1kdoTau815rWtliJ",
      "netease": "https://music.163.com/song?id=3335239975"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/53a003676ab5713b99bd4156d4aa28dc31939209?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1073,
    "discoveredAt": "2026-10-05T09:58:43",
    "title": "ENDLESS NIGHT",
    "artist": "SUMIN, Slom",
    "album": "MINISERIES 2",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736665fb2cd32c896e24fdde0c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/endless-night/1757545844?i=1757546240&uo=4",
      "spotify": "https://open.spotify.com/track/227rS88T93VHNYRvb2tghQ",
      "netease": "https://music.163.com/song?id=2609152018"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4bef44624efb2acb8eb78cd60f76a75eb7a41758?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1072,
    "discoveredAt": "2026-10-04T13:01:21",
    "title": "LOUD MINORITY - radio mix",
    "artist": "United Future Organization",
    "album": "Jazzin’",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736aa1896c2984ad13006e526f",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/loud-minority-radio-mix/1443341897?i=1443342675&uo=4",
      "spotify": "https://open.spotify.com/track/24JDydqGwNFLgm37vOedjn",
      "netease": "https://music.163.com/song?id=481873616"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/eed940daf5ea4dd27bec174025f5c24143b21ced?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1071,
    "discoveredAt": "2026-10-04T06:19:05",
    "title": "昼間から夜",
    "artist": "mei ehara",
    "album": "Ampersands",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27360575f184492238c413c5f13",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/jp/album/%E6%98%BC%E9%96%93%E3%81%8B%E3%82%89%E5%A4%9C/1509186266?i=1509186273&uo=4",
      "spotify": "https://open.spotify.com/track/1x5HafUXAfDRxBEWkI1Fhh",
      "netease": "https://music.163.com/song?id=2605165738"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/fb6b54c320077b974a85ac6fddec45e7ba13187d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1070,
    "discoveredAt": "2026-10-04T06:18:56",
    "title": "Fabulous",
    "artist": "Blu-Swing",
    "album": "BLU-SWING 10th ANNIVERSARY BEST",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273438c2e8921907ec978e5354e",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/fabulous/1459605700?i=1459606089&uo=4",
      "spotify": "https://open.spotify.com/track/3R4lesSABIa1luvqu4hnR0",
      "netease": "https://music.163.com/song?id=2066710146"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/72862384b4069345bc9a51223b58c0505021b4a6?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1069,
    "discoveredAt": "2026-10-02T05:22:34",
    "title": "Every Little Thing I Do - Trackmasters Bounce Mix",
    "artist": "Soul For Real",
    "album": "Every Little Thing I Do Remixes",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273672f2350c03b6fe959e0907c",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/4jkN6PwVAxlK2xejnakBEK",
      "netease": "https://music.163.com/song?id=1427601732"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2e8fb5d3dabff5742d13124e2185c64c724c8b2e?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1068,
    "discoveredAt": "2026-10-02T05:02:46",
    "title": "Do You Wanna Get Funky?",
    "artist": "C & C Music Factory",
    "album": "Anything Goes!",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2737337c22fa55aa8fed623e660",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/do-you-wanna-get-funky/193297934?i=193298028&uo=4",
      "spotify": "https://open.spotify.com/track/2YpJpDPchklr9BIs2QBWYe",
      "netease": "https://music.163.com/song?id=1168245"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/d7002f797ebcb89ad12b37d4dfe81eb07d7f60a0?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1067,
    "discoveredAt": "2026-09-30T07:12:56",
    "title": "I'm Ready",
    "artist": "Tevin Campbell",
    "album": "I'm Ready",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ee62076d81e2ca785ce028ca",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/im-ready/301001045?i=301001053&uo=4",
      "spotify": "https://open.spotify.com/track/4YbTN5rhQ62tsWgfcQvm2U",
      "netease": "https://music.163.com/song?id=2038265"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/164e3581d2f9982b376e01c8291c2f080117393d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1066,
    "discoveredAt": "2026-09-30T07:07:59",
    "title": "Hey Mr. D.J. - Remix",
    "artist": "Zhané, QDIII",
    "album": "Pronounced Jah-Nay",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733eebd4dec0ec43bfcdb03259",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/hey-mr-d-j/1443120621?i=1443120626&uo=4",
      "spotify": "https://open.spotify.com/track/6nYcj8ogtVN5tft2h8HWFg",
      "netease": "https://music.163.com/song?id=403644469"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/747a9e591a71c81ed06b0d4b83666b73cf573117?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1065,
    "discoveredAt": "2026-09-26T03:00:05",
    "title": "Celebrate",
    "artist": "宇多田光",
    "album": "HEART STATION",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273189e41798cd255d340b21be9",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/celebrate-remastered-2018/1444575348?i=1444575366&uo=4",
      "spotify": "https://open.spotify.com/track/49kddpdZO9UZeRlDO7xQPP",
      "netease": "https://music.163.com/song?id=1332238917"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/ef5f85147031a4b272c3de3c0964f7c29686f620?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1064,
    "discoveredAt": "2026-09-26T02:59:15",
    "title": "サングラス",
    "artist": "宇多田光",
    "album": "Distance",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731e15f2777923e7cc546dcee7",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/jp/album/%E3%82%B5%E3%83%B3%E3%82%B0%E3%83%A9%E3%82%B9-remastered-2018/1448141546?i=1448141554&uo=4",
      "spotify": "https://open.spotify.com/track/0xubFPu2ZnPDfIbB1yhMbG",
      "netease": "https://music.163.com/song?id=1341512252"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/7ed009bae21e894a450b1890d0ef3ea5a823f25f?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1063,
    "discoveredAt": "2026-09-25T15:37:17",
    "title": "Timeless",
    "artist": "Sérgio Mendes, India.Arie",
    "album": "Timeless",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cb620a2c234c0ac2ff39d0cf",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/timeless-feat-india-arie/1440800263?i=1440800465&uo=4",
      "spotify": "https://open.spotify.com/track/6WNLtXp6sBFEzKG6qCXa8N",
      "netease": "https://music.163.com/song?id=18800398"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/c941e273a9fa838f63fed29eb0b2d8af3ab86d1d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1062,
    "discoveredAt": "2026-09-23T11:08:43",
    "title": "多遠",
    "artist": "張玉華",
    "album": "張玉華同名專輯",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27336a240d1da90c01c5d0cd070",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/%E5%A4%9A%E9%81%A0/1442489842?i=1442490630&uo=4",
      "spotify": "https://open.spotify.com/track/5gMfx7HxX6JQ5ExvKD9xUM",
      "netease": "https://music.163.com/song?id=329396"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/c4745d97b585747ccde13d38e1dde077d29b9a5b?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1061,
    "discoveredAt": "2026-09-23T10:28:46",
    "title": "Feels So Good",
    "artist": "Chuck Mangione",
    "album": "Feels So Good",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273e2c1f7c1ee0ee027f41178fd",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/hk/album/feels-so-good-single-version/1434887025?i=1434887050&uo=4",
      "spotify": "https://open.spotify.com/track/2M7EflZCPCqqRLB9hy5MDy",
      "netease": "https://music.163.com/song?id=1173392"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2e05cb9cb5509911c18c313f25754aafdfd806a9?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1060,
    "discoveredAt": "2026-09-21T15:23:55",
    "title": "Amor para Sonhar",
    "artist": "Barrio Jazz Gang",
    "album": "Barrio Jazz Gang, Vol. 2",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273875859bef106ce9a2349adfb",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/amor-para-sonhar/349794030?i=349794640&uo=4",
      "spotify": "https://open.spotify.com/track/3JZg1vj1XlweTsbALwJH2s",
      "netease": "https://music.163.com/song?id=16851918"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/96d1204ee43315d0b9cbcba425952ed7095bddf9?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1059,
    "discoveredAt": "2026-09-21T15:23:48",
    "title": "Suspeita",
    "artist": "The Ipanemas",
    "album": "Afro Bossa",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736e8583480e535d52c24c284d",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/66HRVzDo94yuoe1RJguP8P",
      "netease": "https://music.163.com/song?id=1300263121"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/667b5386d52614288230b66fd652be8c44eda141?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1058,
    "discoveredAt": "2026-09-21T15:23:42",
    "title": "Sambadouro",
    "artist": "Sérgio Mendes",
    "album": "Brasileiro",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273b415fc6505fe00219d017df4",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/sambadouro/1576786810?i=1576787454&uo=4",
      "spotify": "https://open.spotify.com/track/0VJbHk17TWqh6HT3TbsWGF",
      "netease": "https://music.163.com/song?id=18798796"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/46ff9d7e3ae06c4f91eb676d3da40585e9ab0fe3?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1057,
    "discoveredAt": "2026-09-21T15:23:39",
    "title": "Breakfast in Bed",
    "artist": "Mayer Hawthorne",
    "album": "Man About Town",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273fb8ea05deeb8233e73ed5148",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/48aAmHfCQXi9H5pIkZf3xj",
      "netease": "https://music.163.com/song?id=409430472"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/b7a4e60060a469faf645cdfc0c54e35fa29f8faf?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1056,
    "discoveredAt": "2026-09-21T15:23:35",
    "title": "Carnival",
    "artist": "Bossasonic",
    "album": "Club Life",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a57fe855a6754d5752bf8015",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/carnival/281089248?i=281089418&uo=4",
      "spotify": "https://open.spotify.com/track/4vYpDpM85CXpVGn2lDuByI",
      "netease": "https://music.163.com/song?id=3969227"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2316a436d7c62308aa46d95ebe57037a12ff313b?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1055,
    "discoveredAt": "2026-09-21T14:55:16",
    "title": "Waters Of March",
    "artist": "Sérgio Mendes, Ledisi",
    "album": "Encanto",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27378f28a76e2a87e5ad9263c5c",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/track/7evAVOyuQJtwTA8jHXvVq9",
      "netease": "https://music.163.com/song?id=18800415"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/221eee0112f19f11660536ef37a22da7cd4d295c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1054,
    "discoveredAt": "2026-09-21T04:06:48",
    "title": "Funky Bahia",
    "artist": "Sérgio Mendes, will.i.am, Siedah Garrett",
    "album": "Encanto",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27378f28a76e2a87e5ad9263c5c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/funky-bahia-feat-will-i-am-siedah-garrett/1443196397?i=1443196409&uo=4",
      "spotify": "https://open.spotify.com/track/5nCteQT8lp1SyTes2S2Ime",
      "netease": "https://music.163.com/song?id=18800413"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/237d8f40570ced1528a0a3d628810d6c77c5c569?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1001,
    "discoveredAt": "2026-09-05T23:59:00",
    "title": "러시안 룰렛 Russian Roulette",
    "artist": "Red Velvet",
    "album": "Russian Roulette - The 3rd Mini Album",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733f30a062dafcdbc1a8fad842",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/russian-roulette-the-3rd-mini-album/1151001050",
      "spotify": "https://open.spotify.com/album/6MNlcai3skKLKv5syzFwC3",
      "netease": "https://music.163.com/album/34860774"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/3df3d083f4eb00e008ef1051a8893b406b262cd9?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1002,
    "discoveredAt": "2026-08-29T23:58:00",
    "title": "Ougenkyou",
    "artist": "HUGEN",
    "album": "MATSURI",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27387e85efff71927d13722d697",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/matsuri-ep/1809052835",
      "spotify": "https://open.spotify.com/album/3HzanWStqKM9wKOYBIHVMx",
      "netease": "https://music.163.com/album/269313260"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/4a15737272f14b88cfc9b610d3728f8c27a90579?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1003,
    "discoveredAt": "2026-08-29T23:57:30",
    "title": "Dancing Children",
    "artist": "HUGEN",
    "album": "MATSURI",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4e/d4/40/4ed44025-06b1-f937-c00c-8892cf5b2af7/4550707825278_cover.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/dancing-children/1809052835?i=1809052837",
      "spotify": null,
      "netease": "https://music.163.com/album/269313260"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "missing",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/3f60b729db11b6d4e7edcc08a7dac5a647e6bf95?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1004,
    "discoveredAt": "2026-08-22T23:57:00",
    "title": "你那邊幾點",
    "artist": "孫盛希",
    "album": "希遊記",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273339aea68a9ecc83b6793b029",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E5%B8%8C%E9%81%8A%E8%A8%98/1440113113",
      "spotify": "https://open.spotify.com/album/4HCKTZYZXlramR7RRQBueu",
      "netease": "https://music.163.com/album/74265934"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/673ed9871b8767a74bc62ae71505d18c8ec4415f?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1005,
    "discoveredAt": "2026-08-22T23:56:00",
    "title": "uruwashiihibi",
    "artist": "E.scene",
    "album": "uruwashiihibi / iijyann",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273fdff17c7c07ae501391aa8c5",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E9%BA%97%E3%81%97%E3%81%84%E6%97%A5%E3%80%85-%E3%81%84%E3%81%84%E3%81%98%E3%82%83%E3%82%93-single/1464568200",
      "spotify": "https://open.spotify.com/album/7LFIEoypemeHQDyW1dshsn",
      "netease": "https://music.163.com/album/264501971"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/5d1271c680343c300f5023e4de8a2e16fa4da1b7?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1006,
    "discoveredAt": "2026-08-18T23:55:00",
    "title": "Hum!",
    "artist": "maco marets",
    "album": "KINŌ",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27358e587de084128aa3b8a4d44",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/kin%C5%8D/1435294775",
      "spotify": "https://open.spotify.com/album/6KSOm6k0f6xKWz2DDjOPhk",
      "netease": "https://music.163.com/song?id=3369075581"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/e45fc6ebbff91bece87fa59a18b2a3f6a7d42f97?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1007,
    "discoveredAt": "2026-08-16T23:54:00",
    "title": "噹噹噹 Feat. SoftLipa 蛋堡",
    "artist": "陳星翰 Starr Chen",
    "album": "Welcome To The Next Level",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273eec8dccea8addac21f606c8d",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/welcome-to-the-next-level/1716152955",
      "spotify": "https://open.spotify.com/album/1tQsD59E53w9OCRWWdxvoF",
      "netease": "https://music.163.com/album/35113913"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/f0bd350ccd5b73d0cd1edbb27a6d74fd880e5097?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1008,
    "discoveredAt": "2026-08-15T23:53:00",
    "title": "愛不來 (feat. MISS KO)",
    "artist": "方大同",
    "album": "危險世界",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273e71979c121400469d76350cf",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E5%8D%B1%E9%9A%AA%E4%B8%96%E7%95%8C/1579903639",
      "spotify": "https://open.spotify.com/album/3QR6UyUXB4KclN8HwSIhx9",
      "netease": "https://music.163.com/album/2759704"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/326a4c3d0ba91ad811bc09158e71029c4e77e266?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1009,
    "discoveredAt": "2026-08-10T23:52:00",
    "title": "Everybody Everybody",
    "artist": "Black Box",
    "album": "Dreamland",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ae03a889dd876866982b309a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/dreamland/690357437",
      "spotify": "https://open.spotify.com/album/6r4vIr4aUsK00mGHDiQkrl",
      "netease": "https://music.163.com/album/1553091"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/1525262c7d887846497ab38083622dbf4b6dfb49?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1010,
    "discoveredAt": "2026-08-10T23:51:00",
    "title": "Feel It Boy",
    "artist": "Beenie Man",
    "album": "Tropical Storm",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273336f8d76d8fa27f2a8dac2f0",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/tropical-storm/724932684",
      "spotify": "https://open.spotify.com/album/03i0DCI2eCItJIeuibuE0I",
      "netease": "https://music.163.com/album/2071132"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/3131203b104a54cb9cd8dba79002f386358d6d38?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1011,
    "discoveredAt": "2026-08-10T23:50:00",
    "title": "Never",
    "artist": "Keyshia Cole",
    "album": "The Way It Is",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732cc2323c681b3f84cdc8379a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/the-way-it-is/1440734472",
      "spotify": "https://open.spotify.com/album/4zEAsP0RIfbGARdtsgAaUV",
      "netease": "https://music.163.com/album/123409134"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/5c1d742298e506fc6e35d4ceb8316adfe06c68a0?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1012,
    "discoveredAt": "2026-08-10T23:49:00",
    "title": "Set Adrift On Memory Bliss",
    "artist": "P.M. Dawn",
    "album": "Of the Heart, of the Soul and of the Cross: The Utopian Experience",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735423456a99eaf4218893d20a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/of-the-heart-of-the/1737857883",
      "spotify": "https://open.spotify.com/album/6xqvHfmnH7iM10Zb12v2hL",
      "netease": "https://music.163.com/album/327159"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2fb1f89f13b3ec9f7b6f5854f9f1a804a75c0f29?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1013,
    "discoveredAt": "2026-08-08T23:48:00",
    "title": "牛仔褲日記",
    "artist": "宇珩",
    "album": "從這裡到那裡",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273cc5698a01b4a5b880fe2e815",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E4%BB%8E%E8%BF%99%E9%87%8C%E5%88%B0%E9%82%A3%E9%87%8C/6766811801",
      "spotify": "https://open.spotify.com/album/5UAvkp1VxKMMP7dAi1ZYIW",
      "netease": "https://music.163.com/album/31483"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/47d92f3e9911445fc29b3c358265d6a99eef6a00?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1014,
    "discoveredAt": "2026-08-05T23:47:00",
    "title": "散個步",
    "artist": "庸俗救星Vulgar Savior",
    "album": "末日倒數的庸俗週記",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273848e175610ba050e1c934adb",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E6%9C%AB%E6%97%A5%E5%80%92%E6%95%B8%E7%9A%84%E5%BA%B8%E4%BF%97%E9%80%B1%E8%A8%98/1597085931",
      "spotify": "https://open.spotify.com/album/2vSUzu6OsjTskSg1kWGuTm",
      "netease": "https://music.163.com/album/136270789"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/b8643b80447862c6617667bb5e90865d08ae572e?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1015,
    "discoveredAt": "2026-08-04T23:46:00",
    "title": "甘い煙",
    "artist": "CHIAKI SATO",
    "album": "KOE",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735284bc0ad45dc64b0a6a68a9",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/jp/album/koe/1579811453",
      "spotify": "https://open.spotify.com/album/0GaqQrJcL8TAPuOckmcPqs",
      "netease": "https://music.163.com/album/133185288"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/85e8e074613cb35bde85ed468ecfa8ca6b2aeab5?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1016,
    "discoveredAt": "2026-08-04T23:45:00",
    "title": "NEVERMIND",
    "artist": "Gummy B",
    "album": "更好",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273c64419e8f55c1ce9677b5129",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E6%9B%B4%E5%A5%BD/1842090710",
      "spotify": "https://open.spotify.com/album/0FKC566l6cp7gHF0QXe9G3",
      "netease": "https://music.163.com/album/286344704"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/157f0619d31fd6e6feb73cadcd9ac3926c7e4b62?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1017,
    "discoveredAt": "2026-07-29T23:44:00",
    "title": "mosi mosi?",
    "artist": "楽音",
    "album": "mosi mosi?",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736252a4d5ae17497ecbcd2c04",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/mosi-mosi-single/6789960530",
      "spotify": "https://open.spotify.com/album/7f1NEFlfunI7TMwrE886W5",
      "netease": "https://music.163.com/album/369757674"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/1ea6f02213c2b4ce880bf8ad0cfd43f44f9b9ec8?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1018,
    "discoveredAt": "2026-07-25T23:43:00",
    "title": "I Like It - Soul Synopsis Mix",
    "artist": "DeBarge",
    "album": "Lord Finesse Presents - Motown State Of Mind",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273935f96093c85c29f4d756e4c",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/lord-finesse-presents-motown-state-of-mind/1513483593",
      "spotify": "https://open.spotify.com/album/1nI78PbWqI73QEpm457yFz",
      "netease": "https://music.163.com/album/91529148"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/e47e5a04d9dc5f77c5f8cdab40b764f8a6480643?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1019,
    "discoveredAt": "2026-07-22T23:42:00",
    "title": "Hey Mr. D.J.",
    "artist": "Zhané",
    "album": "Pronounced Jah-Nay",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733eebd4dec0ec43bfcdb03259",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/pronounced-jah-nay/1443120621",
      "spotify": "https://open.spotify.com/album/4Rj3sxQFk2chQQqfad4siz",
      "netease": "https://music.163.com/album/34495585"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/2fd9137208be704d06eee4a20954a3dded41d219?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1020,
    "discoveredAt": "2026-07-22T23:41:00",
    "title": "Together Again",
    "artist": "Janet Jackson",
    "album": "Together Again",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273de10d0730d238a5ca36d657a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/together-again-ep/724587358",
      "spotify": "https://open.spotify.com/album/6MFr3o4hxxhWrc2DAitc0G",
      "netease": "https://music.163.com/album/1706224"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/99fda21e0cfb22ebd37c0354af9ce274a9ae0144?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1021,
    "discoveredAt": "2026-07-20T23:40:00",
    "title": "Moons",
    "artist": "野巢 Nosu",
    "album": "Turntable in the Lift",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734b616ef8871e1ca56c4f0839",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/turntable-in-the-lift/1843780393",
      "spotify": "https://open.spotify.com/album/7c4niJGLB25XRgVNlDH1Lk",
      "netease": "https://music.163.com/album/287222731"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4a88ecc72756630d367962aef236b0aedda5431d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1022,
    "discoveredAt": "2026-07-20T23:39:00",
    "title": "Destroy",
    "artist": "Yokkorio",
    "album": "Moirai Kiss",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273d4a96063963c58e5ce3c4c7a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/moirai-kiss/1749534375",
      "spotify": "https://open.spotify.com/album/2APjf6tV0fuSRKRM6DHmqH",
      "netease": "https://music.163.com/album/170968932"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/d402c37d29eeac0cfb72515fe6c6d9d371005456?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1023,
    "discoveredAt": "2026-07-19T23:38:00",
    "title": "Rotation",
    "artist": "Herb Alpert",
    "album": "Rise",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2732f067bca6f2199a408398674",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/rise/1529660252",
      "spotify": "https://open.spotify.com/album/0wFlJtpnXDVidBX1GtV2Ig",
      "netease": "https://music.163.com/album/1669379"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/b95ca9a8b36b71ae87bea1af4291e5cbc102dbfc?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1024,
    "discoveredAt": "2026-07-16T23:37:00",
    "title": "頬に夜の灯",
    "artist": "吉田美奈子",
    "album": "LIGHT'N UP",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2734dad65819b72ff8d71fb3633",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/lightn-up/1506827424",
      "spotify": "https://open.spotify.com/album/1HkD7anWh1N7oUqQvbHQa7",
      "netease": "https://music.163.com/album/2095063"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/49afeb5b32802e110cae8bba97246a93f0ed474d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1025,
    "discoveredAt": "2026-07-15T23:36:00",
    "title": "Baby Lemme Touch Your Mind - Cinemaphonic Live Version",
    "artist": "Yufu",
    "album": "Yufu on CINEMAPHONIC (Live)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736ee62f4a56d5d40e603b4198",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/yufu-on-cinemaphonic-live-single/1715428269",
      "spotify": "https://open.spotify.com/album/7Cd0Vi9aLsSB2byEtrxCEI",
      "netease": "https://music.163.com/album/178519787"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/90fdc911f6db70210d13105a775ab6a1b99d7665?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1026,
    "discoveredAt": "2026-07-08T23:35:00",
    "title": "Minute by Minute",
    "artist": "The Doobie Brothers",
    "album": "Minute by Minute",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ba6340ac3b1653b6ea0e5da5",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/minute-by-minute-remastered/1110557228",
      "spotify": "https://open.spotify.com/album/7je2uv9QBH65HhADDZitbB",
      "netease": "https://music.163.com/album/365651"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/eff4b7dd258833e3daf74f0e358fda5ba042dc99?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1027,
    "discoveredAt": "2026-07-08T23:34:00",
    "title": "Boogie Oogie Oogie - Remastered 2004",
    "artist": "A Taste Of Honey",
    "album": "A Taste Of Honey",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731da1b4064fc8eb0d2a65dc97",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/a-taste-of-honey-expanded-edition/716383845",
      "spotify": "https://open.spotify.com/album/4QJA3YXQdpLhuIztkSgrpo",
      "netease": "https://music.163.com/song?id=22237041"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/182a69aba0c4454fa71f8bbd9a57e6dc43a1b126?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1028,
    "discoveredAt": "2026-07-07T23:33:00",
    "title": "我要等的正是妳",
    "artist": "林憶蓮",
    "album": "我愛經典系列",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27361ac6b9e39fc6c41719ddbdc",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/jp/album/%E6%88%91%E6%84%9B%E7%B6%93%E5%85%B8%E7%B3%BB%E5%88%97-%E6%9E%97%E6%86%B6%E8%93%AE/539840918",
      "spotify": "https://open.spotify.com/album/7Meyylg2M2dC5FpAbi8jmJ",
      "netease": "https://music.163.com/album/35120387"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/ffaeda4e472150ee2e918ffbb5d33a8ab508233c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1029,
    "discoveredAt": "2026-07-07T23:32:00",
    "title": "愛與痛的邊緣",
    "artist": "王菲",
    "album": "討好自己",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273ee80c07e522cb7c4722876ad",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E8%A8%8E%E5%A5%BD%E8%87%AA%E5%B7%B1/1443347545",
      "spotify": "https://open.spotify.com/album/0SEJJFuMh82HutRx1F0xQb",
      "netease": "https://music.163.com/album/29768"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/22aeb331ddc4e8e2049c149fd7cc41d7449e1978?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1030,
    "discoveredAt": "2026-07-07T23:31:00",
    "title": "夜機",
    "artist": "陳慧嫻",
    "album": "永遠是你的朋友",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27326b31e4cf272575273cbcf11",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E6%B0%B8%E9%81%A0%E6%98%AF%E4%BD%A0%E7%9A%84%E6%9C%8B%E5%8F%8B/1443008630",
      "spotify": "https://open.spotify.com/album/5nlHzn91AzD35tIroeTt01",
      "netease": "https://music.163.com/album/21544"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/bb534ecc76b9bd3937d5f83ed22cbeaa4bd6b175?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1031,
    "discoveredAt": "2026-07-07T23:30:00",
    "title": "唱一首好歌",
    "artist": "關淑怡",
    "album": "All Time Favourites",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27376ac84cd88b75bc9a5281d77",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/ex-all-time-favourites-%E5%9C%8B/1442572817",
      "spotify": "https://open.spotify.com/album/0WpcnKMjK0ovshd1NLiJvp",
      "netease": "https://music.163.com/album/23577"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/d8f942aa50ff26612209922e607a23060f909406?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1032,
    "discoveredAt": "2026-07-07T23:29:00",
    "title": "無盡的愛",
    "artist": "關淑怡",
    "album": "真假情話",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739de0a6a9f24a8abb181682bd",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/legend-zhen-jia-qing-hua/1443385495",
      "spotify": "https://open.spotify.com/album/69kumCRIS99m4v6R3f9wrC",
      "netease": "https://music.163.com/album/23599"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/6336ee932d55061ab69d999ea1d9c3a5c9501d79?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1033,
    "discoveredAt": "2026-07-05T23:28:00",
    "title": "Don't Leave",
    "artist": "BRADD",
    "album": "Harvey Dent",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273a9c2399eebc57e022ad0e55d",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/harvey-dent/1783455619",
      "spotify": "https://open.spotify.com/album/0Q854EYdJhKI2R1YCLEV7b",
      "netease": "https://music.163.com/album/255918802"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/e3910ecd348a6a6fb6030b038260232d538c50b5?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1034,
    "discoveredAt": "2026-07-05T23:27:30",
    "title": "虛假浪漫",
    "artist": "陳慧嫻",
    "album": "永遠是你的朋友",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/62/4d/51/624d51d3-3336-c246-3d50-22bf9e86bb25/00602488888844.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E8%99%9A%E5%81%87%E6%B5%AA%E6%BC%AB/1443008630?i=1443008804",
      "spotify": null,
      "netease": "https://music.163.com/album/21544"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "missing",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/7420aa60716d720c40dbac71f3924361c100ce92?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1035,
    "discoveredAt": "2026-07-05T23:27:00",
    "title": "親愛的",
    "artist": "關淑怡",
    "album": "金色夏季",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27357f27020b3d25eabb1b528f0",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E5%BE%A9%E9%BB%91%E7%8E%8B-%E9%87%91%E8%89%B2%E5%A4%8F%E5%AD%A3/1442501612",
      "spotify": "https://open.spotify.com/album/36um2BxAFzkCSMpnoHbh0D",
      "netease": "https://music.163.com/album/140381825"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/76b369e90096d8493f262ee1596bfb12519d2c3a?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1036,
    "discoveredAt": "2026-07-05T23:26:00",
    "title": "あなたを・もっと・知りたくて",
    "artist": "藥師丸博子",
    "album": "歌物語",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27389109f1faedb38763553a060",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/jp/album/utamonogatari/1653048120",
      "spotify": "https://open.spotify.com/album/3jzqhDFbWzs3vhwclLiEyC",
      "netease": "https://music.163.com/album/64918"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/98f868ed52babb4ac12e4a9d4408bb22ad40df7e?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1037,
    "discoveredAt": "2026-07-04T23:25:00",
    "title": "約束",
    "artist": "中森明菜",
    "album": "CRIMSON",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273bab8c2fc22d67bb96326396b",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/tw/album/crimson-2012-remaster/1389137716",
      "spotify": "https://open.spotify.com/album/6QOn35uhhnotiad01xwGaN",
      "netease": "https://music.163.com/album/2078406"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/36e49b70fe1561a72b24303d097337f9ebe4f69c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1038,
    "discoveredAt": "2026-06-28T23:24:00",
    "title": "Sailing",
    "artist": "Christopher Cross",
    "album": "Christopher Cross",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27330b2be1b59f27ee3527fe643",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/christopher-cross/1862733668",
      "spotify": "https://open.spotify.com/album/2m2nl8cBT7bEgIA6LLmgah",
      "netease": "https://music.163.com/album/1913839"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/49fa7ccf0d9107f42262c2a5260804759e18237c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1039,
    "discoveredAt": "2026-06-28T23:23:00",
    "title": "I Wanna Be Your Lover",
    "artist": "Prince",
    "album": "Prince",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273039b95b846d039d78a2ca6a1",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/prince/1544298981",
      "spotify": "https://open.spotify.com/album/6k7RVZ7bSL9ryReb8RLYRI",
      "netease": "https://music.163.com/album/34539817"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/b30b1d3d4c6b6856d2b2f473b008990b90f47944?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1040,
    "discoveredAt": "2026-06-28T23:22:30",
    "title": "Ride Like the Wind",
    "artist": "Christopher Cross",
    "album": "Christopher Cross",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/09/4b/00/094b00f7-3eae-2f30-48e3-5f474868218a/mzm.clatqnle.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/ride-like-the-wind/1057308470?i=1057308774",
      "spotify": null,
      "netease": "https://music.163.com/album/1913839"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "missing",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2f221d635ecce512117def31e4bc53a44480f3f4?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1041,
    "discoveredAt": "2026-06-27T23:22:00",
    "title": "A Girl's Thoughts",
    "artist": "Shigeru Nagata",
    "album": "The Ocean Waves (Original Soundtrack)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b273f06ee8a01796bf1994df80dd",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/the-ocean-waves-original-soundtrack/886464280",
      "spotify": "https://open.spotify.com/album/6nuyCZwPP0gdYpdoNCfhVU",
      "netease": "https://music.163.com/album/50739"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/943e412c06f085d37da0e3af8c3cc44e74648956?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1042,
    "discoveredAt": "2026-06-26T23:21:00",
    "title": "애정결핍",
    "artist": "Herz Analog",
    "album": "어서오세요 여름밤",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2738f01269884c3cdb1e8f4875a",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%EC%96%B4%EC%84%9C%EC%98%A4%EC%84%B8%EC%9A%94-%EC%97%AC%EB%A6%84%EB%B0%A4/1452641711",
      "spotify": "https://open.spotify.com/album/0GB6OFRgrSKlAXu8GcUbQx",
      "netease": "https://music.163.com/album/2884210"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/519ed8d8e4d0674838b0120026fee182011d9574?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1043,
    "discoveredAt": "2026-06-24T23:20:30",
    "title": "First Impression",
    "artist": "Shigeru Nagata",
    "album": "The Ocean Waves (Original Soundtrack)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/c6/2f/80/c62f80f8-24e8-a42a-593f-fa54cb78463b/TKCA-71142.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/first-impression/886464280?i=886464487",
      "spotify": null,
      "netease": "https://music.163.com/album/50739"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "missing",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/58cfc6517bf49f214461828cb3d4cee210aa4a5a?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1044,
    "discoveredAt": "2026-06-24T23:20:00",
    "title": "February Song",
    "artist": "Melissa Polinar",
    "album": "POLINATE, Vol. 1 (The Collab Collection)",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2739c986b8dc84d2e20e2fb30d4",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/polinate-vol-1-the-collab-collection/1872819640",
      "spotify": "https://open.spotify.com/album/2xxm8pdEY2UbBIPddOnDT9",
      "netease": "https://music.163.com/album/360105482"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/0884ea9a2d62aad36749161934ddf5e0486d30ca?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1045,
    "discoveredAt": "2026-06-24T23:19:00",
    "title": "夜晚的牠知道",
    "artist": "浅堤",
    "album": "婚禮之途",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733e517003af5a1b0e49feda97",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/album/3VZ0skV5pT9HT2fwPazf5l",
      "netease": "https://music.163.com/album/135991685"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/a676e096bf9a31979f11103b0949b7fdfc4e005a?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1046,
    "discoveredAt": "2026-06-22T23:18:00",
    "title": "皮 Skins",
    "artist": "DEN",
    "album": "blu-night 藍夜",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2730519d8ea5aea2b6178f24b36",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/blu-night-%E8%93%9D%E5%A4%9C/1850609284",
      "spotify": "https://open.spotify.com/album/2ukSFsdwvORAfNngtitYfP",
      "netease": "https://music.163.com/album/348612884"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/8b1f78a87886a243ae725ed9ce70e6445ed3c505?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1047,
    "discoveredAt": "2026-06-22T23:17:00",
    "title": "天公落水",
    "artist": "陳以諾Sarah",
    "album": "慢花誌",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2733e7f6d55e67844e99003a1db",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/%E6%85%A2%E8%8A%B1%E5%BF%97/1860475614",
      "spotify": "https://open.spotify.com/album/0FFy1KMSH0NGk4eygHzlUZ",
      "netease": "https://music.163.com/album/355443963"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/5dd61ff1757327b9e0be8ec71f8ca3f44a8a8003?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1048,
    "discoveredAt": "2026-06-22T23:16:30",
    "title": "車站八點鐘",
    "artist": "陳以諾Sarah",
    "album": "慢花誌",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8f/9b/77/8f9b771b-5058-1a9e-c0f4-ecb4213529d0/25UM2IM03183.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E8%BD%A6%E7%AB%99%E5%85%AB%E7%82%B9%E9%92%9F/1860618501?i=1860618512",
      "spotify": null,
      "netease": "https://music.163.com/album/355443963"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "missing",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/c28eaad645f8a172a7216b3f6d51557951b920e4?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1049,
    "discoveredAt": "2026-06-19T23:16:00",
    "title": "We're All Alone",
    "artist": "Simone Kopmajer",
    "album": "Nothing's Gonna Change",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27357bdc120e06a8e0643b4b1d2",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/nothings-gonna-change/556739155",
      "spotify": "https://open.spotify.com/album/7hwztmfAYI9SG7tTZXWyyx",
      "netease": "https://music.163.com/album/1751475"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/d56249c098c2233b0bb59366185329897d44f60b?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1050,
    "discoveredAt": "2026-06-18T23:15:00",
    "title": "Hangover",
    "artist": "REJAY",
    "album": "Hangover",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2735b72bbbd3e22cf640b02e901",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/hangover-single/1889813889",
      "spotify": "https://open.spotify.com/album/4X3WPCSJweNP6heXa7YRZ2",
      "netease": "https://music.163.com/album/368889536"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/fa94fddf61f0a94c1c241390314df5f20349ebd8?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1051,
    "discoveredAt": "2026-06-16T23:14:00",
    "title": "Vanessa",
    "artist": "CADEJO",
    "album": "Freesummer",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b27331071b99ef3f0acaf580c6f7",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/freesummer/1472470374",
      "spotify": "https://open.spotify.com/album/6R7MRVzn3JbdKKOyhEe0cp",
      "netease": "https://music.163.com/album/80399292"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4c456caf5493e690cf38dee90a7761d94743ec1c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1052,
    "discoveredAt": "2026-06-16T23:13:00",
    "title": "Irgat",
    "artist": "Lavlandık",
    "album": "Irgat",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2736cfd01e181e3affb8894aa06",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/irgat-single/6770598422",
      "spotify": "https://open.spotify.com/album/6A6kLmfWrZ6wDp2iWuiQml",
      "netease": "https://music.163.com/album/377020028"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/420f781932b48d1ed6e945ae7654854f17fe5c33?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 1053,
    "discoveredAt": "2026-06-14T23:12:00",
    "title": "World Without Sadness",
    "artist": "坂本慎太郎",
    "album": "Don't Know What's Normal",
    "coverImageUrl": "https://i.scdn.co/image/ab67616d0000b2731f08bd4a7055c65f2d816db7",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/dont-know-whats-normal-single/1694573360",
      "spotify": "https://open.spotify.com/album/7bJwcCp26OhNiDLkNQ8vRR",
      "netease": "https://music.163.com/album/2454295"
    },
    "linkStatus": {
      "apple": "needs_review",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/9400a529b9c3a5e03f5d5bb05f0a007f6ce3923b?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 154,
    "discoveredAt": "2026-06-13T21:57:30",
    "title": "Theme for Weatherman",
    "artist": "your best friend jippy",
    "album": "The Official Forecast",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a6/f9/f2/a6f9f2fa-8483-d906-e2a5-42345b11b7c2/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/the-official-forecast/1801971047",
      "spotify": "https://open.spotify.com/album/0GXGJJeTUlIZmYvaTRtpul",
      "netease": "https://music.163.com/album/265902266"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/b824c647454cbee7b3be7f5a8d9565cce46586e1?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 152,
    "discoveredAt": "2026-06-12T22:01:34",
    "title": "So We Won't Forget",
    "artist": "Khruangbin",
    "album": "Mordechai",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/94/a7/44/94a74465-1fe9-b897-a1ed-99b2e5b3b497/656605149363.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/mordechai/1467879284",
      "spotify": "https://open.spotify.com/album/2IzUZlhtBvPQYs74KeG6fb",
      "netease": "https://music.163.com/album/86486071"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/c4fb94cae82ce8a25c106b2fc07300d7783c9915?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 150,
    "discoveredAt": "2026-06-06T23:15:04",
    "title": "Goodbye Henry. (feat. Al Green)",
    "artist": "RAYE",
    "album": "THIS MUSIC MAY CONTAIN HOPE.",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/50/05/10/5005106d-bb8a-32db-1172-f18405cf4a46/820200038890.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/this-music-may-contain-hope/1871085677?uo=4",
      "spotify": "https://open.spotify.com/album/3ZN01xzenGMhWHdC5kfAe9",
      "netease": "https://music.163.com/album/367897299"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/0c9309e63a97c5370c7cffd9e5c4bd01b335ea7f?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 151,
    "discoveredAt": "2026-06-05T23:24:32",
    "title": "Sincerely Yours, the D.A.C.",
    "artist": "Dirty Art Club",
    "album": "Heavy Starch",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ed/23/d3/ed23d32c-1d71-2afb-cfae-ebd87a8b7535/1467.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/heavy-starch/418681048?uo=4",
      "spotify": "https://open.spotify.com/album/6CUm96j4cY7AFvquKN7XOq",
      "netease": "https://music.163.com/album/72313724"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 148,
    "discoveredAt": "2026-06-05T12:05:50",
    "title": "Angels Point",
    "artist": "LA LOM",
    "album": "The Los Angeles League Of Musicians",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/59/22/b05922cd-2380-4f7a-ab24-2a89836475a8/24UMGIM51817.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-los-angeles-league-of-musicians/1590943784",
      "spotify": "https://open.spotify.com/album/5U9t87KHtkBcBb55Hds7e5",
      "netease": "https://music.163.com/album/244567144"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 149,
    "discoveredAt": "2026-06-04T12:12:28",
    "title": "Starry Nights (feat. Neal Francis)",
    "artist": "Adrian Quesada",
    "album": "Jaguar Sound",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/d2/2f/7a/d22f7aca-fe35-91a5-4cb0-0dcc4614c6b5/1099.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/jaguar-sound/1530149210",
      "spotify": "https://open.spotify.com/album/0v9wLVZmenxzVCQTyjSCTm",
      "netease": "https://music.163.com/album/151686104"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 146,
    "discoveredAt": "2026-06-02T18:38:09",
    "title": "一般的生活",
    "artist": "Schoolgirl Byebye",
    "album": "一般的生活 - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/a8/9b/89/a89b8923-6c9e-bf54-da0f-df78ebcd8bf3/ybdshh.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E4%B8%80%E8%88%AC%E7%9A%84%E7%94%9F%E6%B4%BB-single/1495155465?uo=4",
      "spotify": "https://open.spotify.com/album/4GKEnE0DOVwTW7IRpB4MEy",
      "netease": "https://music.163.com/album/85006948"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 145,
    "discoveredAt": "2026-05-26T22:20:09",
    "title": "i can see",
    "artist": "桃子假象 & 饭卡",
    "album": "time'll tell - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b7/7c/15/b77c15b8-e911-3ff2-08ae-66f7ae6702f8/6926105855175.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/timell-tell-single/6768545400?uo=4",
      "spotify": "https://open.spotify.com/album/0HVFewoUVQHjJjn7dUaJur",
      "netease": "https://music.163.com/album/375865351"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 142,
    "discoveredAt": "2026-05-25T22:30:11",
    "title": "Memory of Smile",
    "artist": "YUJI OHNO TRIO",
    "album": "LUPIN THE THIRD JAZZ - the 3rd Funky & Pop",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/44/ee/0c/44ee0c1c-1181-0198-d258-115154d01d07/VPCG-84728_990000.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/lupin-the-third-jazz-the-3rd-funky-pop/495623160?uo=4",
      "spotify": "https://open.spotify.com/album/3MyqP17RmrGhn4SrpeNUPm",
      "netease": "https://music.163.com/album/46798"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 140,
    "discoveredAt": "2026-05-24T23:21:11",
    "title": "Golden Throat",
    "artist": "Science Noodles",
    "album": "Pacific",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/fb/8e/f7fb8e1d-8902-76ac-b78d-68faba72f0d0/3617391843863_cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/pacific/1814854437?uo=4",
      "spotify": "https://open.spotify.com/album/0aXxE3f2pCjvN1A6vEXMqT",
      "netease": "https://music.163.com/album/265809091"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4f5e8bd5cd425f7b0242b32f98e991b4e0c39a55?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 139,
    "discoveredAt": "2026-05-21T08:58:08",
    "title": "Crystalised",
    "artist": "The xx",
    "album": "xx",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/28/44/8e/28448e14-19be-438b-bc9b-8c1d3f68f578/609008295069.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/xx/1850810462?uo=4",
      "spotify": "https://open.spotify.com/album/2av2ZSHlvD7rvLSsMvtYCG",
      "netease": "https://music.163.com/album/350112646"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/a37b326b875c24abd12bd8ea5c7aad0ad14ce1d4?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 138,
    "discoveredAt": "2026-05-17T23:55:48",
    "title": "Congratulations",
    "artist": "MGMT",
    "album": "Congratulations (Bonus Track Version)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/43/9b/fa/mzi.jnpvdmfc.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/congratulations-bonus-track-version/417664973?uo=4",
      "spotify": "https://open.spotify.com/album/3HA1Ru1gEAgaxTywkJmBOL",
      "netease": "https://music.163.com/album/172332"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 137,
    "discoveredAt": "2026-05-16T13:48:10",
    "title": "The Great Gig In the Sky",
    "artist": "Pink Floyd",
    "album": "The Dark Side of the Moon",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/76/b0/3e76b0e3-762b-2286-a019-8afb19cee541/886445635829.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-dark-side-of-the-moon-50th-anniversary-remastered/1665303755",
      "spotify": "https://open.spotify.com/album/4LH4d3cOWNNsVw41Gqt2kv",
      "netease": "https://music.163.com/album/428503"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 135,
    "discoveredAt": "2026-05-15T00:02:09",
    "title": "Soft Spoken",
    "artist": "moat & Vanilla Moon",
    "album": "Soft Spoken - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4d/bf/15/4dbf15cb-b4f5-e2ef-4391-73ef7d63b991/1963624187092_cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/soft-spoken-single/1867933423?uo=4",
      "spotify": "https://open.spotify.com/album/2EXD7swFueaGprB9A2X1GT",
      "netease": "https://music.163.com/album/357880368"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 134,
    "discoveredAt": "2026-05-14T20:24:55",
    "title": "To the End",
    "artist": "Blur",
    "album": "Parklife",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/71/66/8a71664b-3baa-537b-e008-b32d86da27bc/5099997227755.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/parklife/1440860542",
      "spotify": "https://open.spotify.com/album/0YS25Dr3hMtMFlVTfuvzl4",
      "netease": "https://music.163.com/album/1555605"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 136,
    "discoveredAt": "2026-05-14T00:24:01",
    "title": "Untitled #3 (Samskeyti)",
    "artist": "Sigur Rós",
    "album": "( )",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/64/be/7a/64be7a82-8d5a-d9a2-91b9-fc8ca608be5c/190296913341.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/1440856132",
      "spotify": "https://open.spotify.com/album/3FR8CV7OSyZDnxneavnh8t",
      "netease": "https://music.163.com/album/75079318"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 131,
    "discoveredAt": "2026-05-13T01:01:54",
    "title": "Bonjour & Goodnight (feat. 李丁丁) [Album Verison]",
    "artist": "Lu1",
    "album": "Bonjour & Goodnight (feat. 李丁丁) [Album Verison] - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f3/09/c7/f309c723-3c3b-890f-d583-6832011bf457/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/bonjour-goodnight-feat-mia-aim-album-verison-single/1670051712?uo=4",
      "spotify": "https://open.spotify.com/album/5jM1WOiccNeXSLBWwQ4DP8",
      "netease": "https://music.163.com/album/78310632"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 132,
    "discoveredAt": "2026-05-12T01:01:56",
    "title": "伸手摘下了 (男孩 Pt.2)",
    "artist": "Lu1",
    "album": "男孩 a portrait in time",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/d6/f2/52/d6f2521b-e784-0a13-f09b-2bce40bf2787/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E7%94%B7%E5%AD%A9-a-portrait-in-time/1615962870?uo=4",
      "spotify": "https://open.spotify.com/album/23JxHRlicY8kX1Ou3qAVII",
      "netease": "https://music.163.com/album/78310632"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 133,
    "discoveredAt": "2026-05-11T22:39:04",
    "title": "Come Back To Me",
    "artist": "m-flo",
    "album": "Planet Shining",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/b2/80/ad/b280adb9-3adc-0397-cc38-b936c99c1bad/ANTCD-19570.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/planet-shining/1156378198?uo=4",
      "spotify": "https://open.spotify.com/album/2cPylo5CrePCII64XeTZnT",
      "netease": "https://music.163.com/album/35196276"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 130,
    "discoveredAt": "2026-05-09T23:01:31",
    "title": "Kaerou",
    "artist": "藤井风",
    "album": "HELP EVER HURT NEVER",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/96/4e/5b/964e5b6e-4766-63ba-7e50-9f8a5bd0569e/20UMGIM17280.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/help-ever-hurt-never/1505498769?uo=4",
      "spotify": "https://open.spotify.com/album/03QiFOKDh6xMiSTkOnsmMG",
      "netease": "https://music.163.com/album/89709532"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 128,
    "discoveredAt": "2026-05-09T01:03:50",
    "title": "Uta I - Making of Cyborg",
    "artist": "川井宪次",
    "album": "Ghost In the Shell - Koukaku Kidoutai (Original Soundtrack)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a9/b9/9b/a9b99b14-998d-8ed4-31a8-816e2c9d6cdb/4988017059159.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/ghost-in-the-shell-koukaku-kidoutai-original-soundtrack/910532068?uo=4",
      "spotify": "https://open.spotify.com/album/1DD7cFjLHkudPNu9WrNeI6",
      "netease": "https://music.163.com/album/490141"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 129,
    "discoveredAt": "2026-05-08T23:12:05",
    "title": "爱我的人 (feat. MOE.)",
    "artist": "丁世光",
    "album": "背面是我",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a5/74/1d/a5741d2d-0f6f-0b96-7333-236b8576c669/6926105886667.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E8%83%8C%E9%9D%A2%E6%98%AF%E6%88%91/1786314362?uo=4",
      "spotify": "https://open.spotify.com/album/4zRk1YQOWrMamLp5O7dcbF",
      "netease": "https://music.163.com/album/257811752"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 125,
    "discoveredAt": "2026-05-08T13:51:35",
    "title": "La-La Means I Love You",
    "artist": "The Delfonics",
    "album": "La La Means I Love You (Deluxe Edition)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b6/43/fc/b643fc28-e67b-1451-a7ef-7733570c3625/886445734270.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/la-la-means-i-love-you-deluxe-edition/1097595431?uo=4",
      "spotify": "https://open.spotify.com/album/2PaOO36fcDsy0jAgdfhbHM",
      "netease": "https://music.163.com/album/364628"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/f894d25901e9ff4aecf68e453dabe5df69d35fcb?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 122,
    "discoveredAt": "2026-05-08T00:28:23",
    "title": "Kono Yo No Kagiri - Memory",
    "artist": "椎名林檎×斎藤ネコ+椎名純平",
    "album": "Heisei Fuuzoku - Japanese Manners",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ff/f8/6a/fff86a10-1d96-3ba2-bb76-91c5fe3829dc/00602567661344.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/us/album/kono-yo-no-kagiri-memory/1384343321",
      "spotify": "https://open.spotify.com/album/7jl8ThqlDTqSff9Dam29wM",
      "netease": null
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "missing"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 126,
    "discoveredAt": "2026-05-07T23:47:34",
    "title": "Just Begun",
    "artist": "Way Dynamic",
    "album": "So Familiar",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e1/a0/1e/e1a01e90-b314-c644-ebe3-c2bc3438b017/634457121546.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/so-familiar/1649840752?uo=4",
      "spotify": "https://open.spotify.com/album/42Cr5qBCu88MNl130wamNp",
      "netease": "https://music.163.com/album/150637449"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 119,
    "discoveredAt": "2026-05-07T18:12:36",
    "title": "Ma Vie, Mes Rêves",
    "artist": "椎名林檎",
    "album": "Reimport, Vol. 2 - Civil Aviation Bureau",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/23/1d/b0231dd1-5ff2-80f0-1114-1f20eb559b1a/00602567711742.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/reimport-vol-2-civil-aviation-bureau/1385324836?uo=4",
      "spotify": "https://open.spotify.com/album/4IyZbkR6R4oIcuckwSrJQj",
      "netease": "https://music.163.com/album/36902096"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 115,
    "discoveredAt": "2026-05-07T01:54:35",
    "title": "You're All I Need to Get By",
    "artist": "Marvin Gaye & Tammi Terrell",
    "album": "You're All I Need",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a4/ed/27/a4ed27cc-c3f9-d8fa-682b-3f0d40266279/21UMGIM78583.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/youre-all-i-need/1440836137",
      "spotify": "https://open.spotify.com/album/1i1HqvvJk7zGpNDygYlXQd",
      "netease": "https://music.163.com/album/131722291"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 123,
    "discoveredAt": "2026-05-07T00:28:30",
    "title": "Honnou - Instinct",
    "artist": "椎名林檎",
    "album": "Shouso Strip - Winning Strip",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/17/d2/81/17d281fc-298d-f5c3-b69c-f557a423850d/00602567661245.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/shouso-strip-winning-strip/1385305936?uo=4",
      "spotify": "https://open.spotify.com/album/0QWI6wd3QBiQscVpBu6kUE",
      "netease": "https://music.163.com/album/2085453"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 120,
    "discoveredAt": "2026-05-07T00:02:55",
    "title": "我爱我的生活",
    "artist": "雷擎",
    "album": "春子",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7e/06/83/7e0683a2-d6a4-8180-1ad6-9253594a0016/4711548150329.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E6%98%A5%E5%AD%90/1895404747?uo=4",
      "spotify": "https://open.spotify.com/album/6ppmNhY2rNj6b9ZsHUNJkV",
      "netease": "https://music.163.com/album/372036177"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 127,
    "discoveredAt": "2026-05-06T23:51:00",
    "title": "Tremendous Fantastic",
    "artist": "Karate Boogaloo",
    "album": "Tremendous Fantastic - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7b/94/99/7b949992-f134-5d4f-249f-367b3210dc63/60940.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/tremendous-fantastic-single/1829716612?uo=4",
      "spotify": "https://open.spotify.com/album/6TeQE4rvy5SQxMhePl7WZt",
      "netease": "https://music.163.com/album/279829859"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 117,
    "discoveredAt": "2026-05-06T14:47:06",
    "title": "以光之明 (书籍艾美梦游《以光之明》主题曲)",
    "artist": "方大同",
    "album": "以光之明 (书籍艾美梦游《以光之明》主题曲) - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/70/2d/1a/702d1a5c-2b88-8f15-9ee7-2487d47eb3d1/190296502644.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E4%BB%A5%E5%85%89%E4%B9%8B%E6%98%8E-%E6%9B%B8%E7%B1%8D%E8%89%BE%E7%BE%8E%E5%A4%A2%E9%81%8A-%E4%BB%A5%E5%85%89%E4%B9%8B%E6%98%8E-%E4%B8%BB%E9%A1%8C%E6%9B%B2-single/1580951390?uo=4",
      "spotify": "https://open.spotify.com/album/4RcZmA3fFzUqDcjIW6GBRw",
      "netease": "https://music.163.com/album/131941790"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 124,
    "discoveredAt": "2026-05-06T00:28:43",
    "title": "Jiyu-Dom",
    "artist": "椎名林檎",
    "album": "Jiyu-Dom - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d3/27/e8/d327e8db-199c-1a1b-779d-fc9ef43a1bdc/00602567711711.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/jiyu-dom-single/1385311864?uo=4",
      "spotify": "https://open.spotify.com/album/69TBo1h3g3U200NJLkYqMG",
      "netease": "https://music.163.com/album/34840065"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 121,
    "discoveredAt": "2026-05-06T00:28:18",
    "title": "The Narrow Way",
    "artist": "椎名林檎と宮本浩次",
    "album": "The Narrow Way - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f7/11/aa/f711aac2-e742-37ff-9ecd-0aceaf221429/00602577055089.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-narrow-way-single/1437341337?uo=4",
      "spotify": "https://open.spotify.com/album/6vxuCuP23zQ5PoTxVt1ymq",
      "netease": "https://music.163.com/album/73681727"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 118,
    "discoveredAt": "2026-05-05T16:11:15",
    "title": "La La La Love Song (with NAOMI CAMPBELL)",
    "artist": "久保田利伸",
    "album": "LA·LA·LA LOVE THANG",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d5/c2/dd/d5c2ddfe-07f9-3436-c376-bd925ffa4a75/4547557012309.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/la-la-la-love-thang/1534588168?uo=4",
      "spotify": "https://open.spotify.com/album/3sqTfrcrrVXqmquAQ5LqGc",
      "netease": "https://music.163.com/album/43237"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 113,
    "discoveredAt": "2026-05-05T13:17:03",
    "title": "Breeze",
    "artist": "Jiro Inagaki and His Soul Media",
    "album": "Funky Stuff",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1c/74/01/1c74013f-2229-d610-c283-62465471e1ca/COKM-42678.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/funky-stuff/1440864897",
      "spotify": "https://open.spotify.com/album/0z9mWWjBATIfzSMXvjcvHa",
      "netease": "https://music.163.com/album/88141674"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 114,
    "discoveredAt": "2026-05-05T01:51:08",
    "title": "(We've Got) Honey Love",
    "artist": "Martha Reeves & The Vandellas",
    "album": "Ridin' High",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/4b/5d/2d/4b5d2de2-a934-a3eb-21c0-b5e924b4763f/00602537424870.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/ridin-high/1443571643?uo=4",
      "spotify": "https://open.spotify.com/album/2DtdCzodpbJS0Q1ABMwJWv",
      "netease": "https://music.163.com/album/35399575"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 112,
    "discoveredAt": "2026-05-05T00:35:46",
    "title": "Sincerely Yours, the D.A.C.",
    "artist": "Dirty Art Club",
    "album": "Heavy Starch",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ed/23/d3/ed23d32c-1d71-2afb-cfae-ebd87a8b7535/1467.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/heavy-starch/418681048?uo=4",
      "spotify": "https://open.spotify.com/album/6CUm96j4cY7AFvquKN7XOq",
      "netease": "https://music.163.com/album/72313724"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 109,
    "discoveredAt": "2026-05-05T00:09:47",
    "title": "Gonna Make Time",
    "artist": "The Frightnrs",
    "album": "Nothing More to Say",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/66/70/166670d9-5f9e-15b3-6708-0862d26c8fca/190374818476.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/nothing-more-to-say/1485041960?uo=4",
      "spotify": "https://open.spotify.com/album/5oGtxusqxowETVnVokdqME",
      "netease": "https://music.163.com/album/34869042"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 110,
    "discoveredAt": "2026-05-04T00:18:59",
    "title": "In The Rain",
    "artist": "Ernest Ranglin",
    "album": "Be What You Want Be - EP",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/72/b8/19/72b819ca-98d9-ca4d-7351-e1e09716b510/5060786560360.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/be-what-you-want-be-ep/1677860926?uo=4",
      "spotify": "https://open.spotify.com/album/7h1ebSjVxzu6qCHN0i8Uj3",
      "netease": "https://music.163.com/album/89819281"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 105,
    "discoveredAt": "2026-05-03T22:16:04",
    "title": "Cry for Me",
    "artist": "The Altons",
    "album": "Float - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/50/60/ed/5060ed78-1107-4812-49ec-db8ca4c746a0/dj.fdgxrqhe.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/float-single/1661050415?uo=4",
      "spotify": "https://open.spotify.com/album/2vO9jJeWEJ4NN65qzE5EHn",
      "netease": "https://music.163.com/album/157017310"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 101,
    "discoveredAt": "2026-05-03T01:37:02",
    "title": "The Gadfly Suite Op. 97a: VIII. Romance",
    "artist": "BBC交响乐团, 丹尼尔・霍普 & 马克辛姆 · 肖斯塔科维奇",
    "album": "Shostakovich: Violin Concertos No. 1 & 2 - Romance from \"The Gadfly\"",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/a4/d8/b2/mzi.wxqfzxbp.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/shostakovich-violin-concertos-no-1-2-romance-from-the/150387910?uo=4",
      "spotify": "https://open.spotify.com/album/3P7EmuKxmISeO3PZH4s5oH",
      "netease": "https://music.163.com/album/1585600"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 111,
    "discoveredAt": "2026-05-03T00:25:04",
    "title": "Muziqa heywèté",
    "artist": "Getatchew Mekurya",
    "album": "Éthiopiques, Vol. 14: Getachèw Mèkurya",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/86/54/ae/8654ae7e-eba1-09f3-cb93-2e5ad198c76a/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%C3%A9thiopiques-vol-14-getach%C3%A8w-m%C3%A8kurya/78952714?uo=4",
      "spotify": "https://open.spotify.com/album/2cqmpOhJfwWvTAJzpbdgnl",
      "netease": "https://music.163.com/album/154568731"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 107,
    "discoveredAt": "2026-05-03T00:22:46",
    "title": "They Said",
    "artist": "Way Dynamic",
    "album": "Massive Shoe",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c3/6f/31/c36f3176-da9a-81ca-b441-6e4f117dc50d/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/massive-shoe/1817553875?uo=4",
      "spotify": "https://open.spotify.com/album/7iOuhPNM8lxGVLBO9Jz9lL",
      "netease": "https://music.163.com/album/273586575"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 103,
    "discoveredAt": "2026-05-02T19:02:51",
    "title": "BB88",
    "artist": "方大同",
    "album": "回到未来",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/91/41/8c/91418cce-4b5b-a7a7-cf54-858af87966e3/dj.munrszcb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E5%9B%9E%E5%88%B0%E6%9C%AA%E4%BE%86/577983280?uo=4",
      "spotify": "https://open.spotify.com/album/0hvQktrWrmT4V51FIQyMpA",
      "netease": "https://music.163.com/album/2265001"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/9e40a8265a197f753395345b2f00a2d777fb589a?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 96,
    "discoveredAt": "2026-05-02T18:49:50",
    "title": "偷走",
    "artist": "国蛋",
    "album": "Earlier This Morning - EP",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f0/8d/39/f08d39d9-9d6d-7787-c2d0-751fcca6403c/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/gdn-express-ep/929947246?uo=4",
      "spotify": "https://open.spotify.com/album/1xMiquJsjV8l7kWq3dq1Fc",
      "netease": "https://music.163.com/album/152425591"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 108,
    "discoveredAt": "2026-05-02T00:27:00",
    "title": "Grandeza",
    "artist": "Sessa",
    "album": "Grandeza",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/53/dd/da/53dddab9-1667-41b6-dae6-c8174ad95358/184923136562_cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/grandeza/1775761849?uo=4",
      "spotify": "https://open.spotify.com/album/1wSpRh5lkxD1mDhU3QugMI",
      "netease": "https://music.163.com/album/180263009"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 97,
    "discoveredAt": "2026-05-01T21:24:29",
    "title": "经典!",
    "artist": "蛋堡",
    "album": "月光",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7e/a6/eb/7ea6ebb7-f738-1172-a1d6-36c7e5c9d73d/4710255644312.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/album/2NO06MGaXswyZYuG3kIZ57",
      "netease": "https://music.163.com/album/7542"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 104,
    "discoveredAt": "2026-05-01T20:51:01",
    "title": "Cruisin' to the Parque (feat. Y La Bamba)",
    "artist": "Durand Jones & The Indications",
    "album": "Cruisin' To the Parque (feat. Y La Bamba) - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/50/e7/24/50e72487-c6cb-030c-5dc7-a6887de3ff46/dj.sitbgudc.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/cruisin-to-the-parque-feat-y-la-bamba-single/1550676815?uo=4",
      "spotify": "https://open.spotify.com/album/1m38XyH8I9KSgnkhv4Axd1",
      "netease": "https://music.163.com/album/122142234"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 93,
    "discoveredAt": "2026-05-01T13:14:04",
    "title": "Magic Is the Moonlight",
    "artist": "Dean Martin",
    "album": "Dino Latino",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/b5/fe/99/b5fe99cd-a7ee-a634-c98b-d3da659861c6/886444435604.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/dino-latino/821514126?uo=4",
      "spotify": "https://open.spotify.com/album/2ws8PE4HE9e4IqWNBKGv5j",
      "netease": "https://music.163.com/album/1612684"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 100,
    "discoveredAt": "2026-04-30T23:35:13",
    "title": "Billie Jean",
    "artist": "Michael Jackson",
    "album": "Michael: Songs From The Motion Picture",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/54/f2/ef/54f2ef79-c668-8d6f-28cd-ae48c45009b7/196874193211.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/michael-songs-from-the-motion-picture/1883769984?uo=4",
      "spotify": "https://open.spotify.com/album/0kb4kXcdvie8iLvwCECifU",
      "netease": "https://music.163.com/album/372193574"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 94,
    "discoveredAt": "2026-04-30T13:52:51",
    "title": "I'm Still Standing",
    "artist": "Elton John",
    "album": "Too Low For Zero (Bonus Track Version)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/45/e5/b4/45e5b409-0564-a7a3-186c-1dc116c3ffb7/06UMGIM49712.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/too-low-for-zero-bonus-track-version/1440912988?uo=4",
      "spotify": "https://open.spotify.com/album/0OmYuz9hwn1XoqmDaU0yJ7",
      "netease": "https://music.163.com/album/1615901"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 95,
    "discoveredAt": "2026-04-29T17:39:46",
    "title": "写一首歌 (feat. 方大同)",
    "artist": "蛋堡",
    "album": "你所不知道的杜振熙之内部整修",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7e/a6/eb/7ea6ebb7-f738-1172-a1d6-36c7e5c9d73d/4710255644312.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E5%86%99%E4%B8%80%E9%A6%96%E6%AD%8C-feat-%E6%96%B9%E5%A4%A7%E5%90%8C/1448339502",
      "spotify": "https://open.spotify.com/album/5bQhqKf8GVKyOj7Py0SoIS",
      "netease": "https://music.163.com/album/2628001"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 92,
    "discoveredAt": "2026-04-29T02:46:45",
    "title": "Love Song",
    "artist": "方大同",
    "album": "未来",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/c3/35/6c/mzi.slgaieio.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/love-song/272875165",
      "spotify": "https://open.spotify.com/album/4y11FrvacuhutkuV9T1mlq",
      "netease": "https://music.163.com/album/8128"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/16a1d2fb1a2a98cb9ecc26c47a780f5427ba3236?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 88,
    "discoveredAt": "2026-04-28T17:35:45",
    "title": "Days Of Us",
    "artist": "Tom Misch & Kaidi Akinnibi",
    "album": "Full Circle",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/5d/f9/b1/5df9b1b6-5b4a-bb21-cb71-59f307a2c1a8/5054960561083_cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/fellowship-5tatic-remix-feat-kaidi-akinnibi-single/1354185689?uo=4",
      "spotify": "https://open.spotify.com/album/3y9ho86K2n12FPdMV4pU7U",
      "netease": "https://music.163.com/album/358328153"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 90,
    "discoveredAt": "2026-04-27T23:41:20",
    "title": "Here's Where the Story Ends",
    "artist": "The Sundays",
    "album": "Reading Writing and Arithmetic",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7b/50/5e/7b505e94-4243-85f3-e1be-3dee2f724c36/724383478354.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/reading-writing-and-arithmetic/697249384?uo=4",
      "spotify": "https://open.spotify.com/album/6CmJJCI3lOn5XVZ68hP9kY",
      "netease": "https://music.163.com/album/1782264"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 86,
    "discoveredAt": "2026-04-25T23:59:35",
    "title": "I Don't Wanna Be Without You",
    "artist": "The James Hunter Six",
    "album": "Whatever It Takes",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9e/6d/58/9e6d58aa-a8e1-e2a2-c36d-36c0818eb954/191773859800.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/whatever-it-takes/1440860556",
      "spotify": "https://open.spotify.com/album/5xS12JJKDNn0UNflrA9nUW",
      "netease": "https://music.163.com/album/83013325"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 87,
    "discoveredAt": "2026-04-25T00:29:15",
    "title": "Love Feeling",
    "artist": "Alessandro Alessandroni",
    "album": "Panoramic Feelings (Mellow Carefree Lounge Music)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/d8/c8/b9/d8c8b914-83b9-62ad-f408-3948facdb3c0/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/panoramic-feelings-mellow-carefree-lounge-music/593120243?uo=4",
      "spotify": "https://open.spotify.com/album/4CW8oM19vtGd4TJi1qmmZu",
      "netease": "https://music.163.com/song?id=1432345473"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2f389d7501504b2d24872160248cf98f56781023?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 85,
    "discoveredAt": "2026-04-24T13:36:05",
    "title": "Lovely City",
    "artist": "Noriko Miyamoto",
    "album": "Noriko",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a6/de/67/a6de67f2-00fc-e2a3-def6-19bd968e380f/4582239501122_cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/noriko/1654463829?uo=4",
      "spotify": "https://open.spotify.com/album/3pKJ4RcIawRqaYLEQlpSzM",
      "netease": "https://music.163.com/album/150799037"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 81,
    "discoveredAt": "2026-04-19T01:07:12",
    "title": "If I Give My Heart to You",
    "artist": "Acker Bilk",
    "album": "Stranger on the Shore",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/84/59/bc/mzi.plkgzaek.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/stranger-on-the-shore/351068875?uo=4",
      "spotify": "https://open.spotify.com/album/72k47tYSd1BJe5kQoY9qLG",
      "netease": "https://music.163.com/album/72439870"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 82,
    "discoveredAt": "2026-04-18T22:02:56",
    "title": "Lovers Rock",
    "artist": "TV Girl",
    "album": "French Exit",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3d/09/0c/3d090c87-f02b-3c3c-cedf-603cc900082f/888174780955_cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/french-exit/1440876094",
      "spotify": "https://open.spotify.com/album/4Hai0uVzRbyTSaTPzxTY4e",
      "netease": "https://music.163.com/album/2868484"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/922a42db5aa8f8d335725697b7d7a12af6808f3a?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 78,
    "discoveredAt": "2026-04-18T01:11:41",
    "title": "Mr. Blue Sky",
    "artist": "Electric Light Orchestra",
    "album": "Out of the Blue",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2c/0f/f9/2c0ff9b3-693b-5690-a17d-641076ae3140/886445593945.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/out-of-the-blue/1440860766",
      "spotify": "https://open.spotify.com/album/3usnShwygMXVZB4IV5dwnU",
      "netease": "https://music.163.com/album/3363759"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 74,
    "discoveredAt": "2026-04-18T00:51:32",
    "title": "Midnight Train to Georgia",
    "artist": "Gladys Knight & The Pips",
    "album": "Imagination (Expanded Edition)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/06/aa/1b06aa06-fc06-6f7e-35d9-c529b381b5d6/828768758021.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/imagination-expanded-edition/1440836476",
      "spotify": "https://open.spotify.com/album/6NtTOzaw1O302JajGS4BiT",
      "netease": "https://music.163.com/album/88929729"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/ac1e31ef5caae2968924031ff866554d7b9d694e?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 83,
    "discoveredAt": "2026-04-17T22:08:59",
    "title": "Linger",
    "artist": "The Cranberries",
    "album": "Stars: The Best of the Cranberries 1992-2002",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b6/c8/85/b6c885de-fde6-d40d-c95a-d89ede4270ae/06UMGIM09433.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/stars-the-best-of-the-cranberries-1992-2002/1440847285",
      "spotify": "https://open.spotify.com/album/1JXjYl5WVr3wFgV3DMIHMl",
      "netease": "https://music.163.com/album/2018108"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/7a03f4ab9a8d0135c887668545f8ef7daca67d09?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 79,
    "discoveredAt": "2026-04-17T22:00:05",
    "title": "Don't Delete the Kisses",
    "artist": "Wolf Alice",
    "album": "Visions of a Life",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/1b/7a/9c/1b7a9c5c-6372-4f64-3079-a56cb8cd4e70/191515532800_Cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/visions-of-a-life/1252047326",
      "spotify": "https://open.spotify.com/album/7Mn6FjNopuROYZLIN91hhe",
      "netease": "https://music.163.com/album/36128389"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 75,
    "discoveredAt": "2026-04-17T00:52:43",
    "title": "You're All I Need To Get By",
    "artist": "Marvin Gaye & Tammi Terrell",
    "album": "Marvin Gaye & A Distant Lover",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/52/ac/26/52ac2618-eb8f-13f7-30dc-35e95eed770d/26UMGIM15878.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/marvin-gaye-a-distant-lover/1875108097?uo=4",
      "spotify": "https://open.spotify.com/album/56hpn4sLHITCwL7euX1DXn",
      "netease": "https://music.163.com/album/131722291"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 71,
    "discoveredAt": "2026-04-16T23:22:05",
    "title": "Copacabana (At the Copa) [Radio]",
    "artist": "Barry Manilow",
    "album": "Dance Vault Mixes: Copacabana (At the Copa) - EP",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/a1/5e/07/mzi.krskykle.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/dance-vault-mixes-copacabana-at-the-copa-ep/206434925?uo=4",
      "spotify": "https://open.spotify.com/album/52Ho5XgGwrNrPARqqXhJ5P",
      "netease": "https://music.163.com/album/255055653"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 68,
    "discoveredAt": "2026-04-16T22:32:26",
    "title": "You'll See",
    "artist": "Tizzy Bac",
    "album": "我想你会变成这样都是我害的",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/d4/86/a9/d486a945-255d-f43a-d412-3366fcabc7bb/4711479222492.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E6%88%91%E6%83%B3%E4%BD%A0%E6%9C%83%E8%AE%8A%E6%88%90%E9%80%99%E6%A8%A3%E9%83%BD%E6%98%AF%E6%88%91%E5%AE%B3%E7%9A%84/1373203699?uo=4",
      "spotify": "https://open.spotify.com/album/2EKOgefDXTnBqUh5rv3AUD",
      "netease": "https://music.163.com/album/37818"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/b83a7a8d045750859b3dc2bd50df73c27436a093?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 80,
    "discoveredAt": "2026-04-16T22:12:49",
    "title": "Weird Fishes / Arpeggi",
    "artist": "Radiohead",
    "album": "In Rainbows",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/dd/50/c7/dd50c790-99ac-d3d0-5ab8-e3891fb8fd52/634904032463.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/in-rainbows/1440848201",
      "spotify": "https://open.spotify.com/album/5vkqYmiPBYLaalcmjujWxK",
      "netease": "https://music.163.com/album/1720842"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/84d22bb712ca5a5cc6d7f82ef097977e6b6d63e0?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 77,
    "discoveredAt": "2026-04-16T01:05:45",
    "title": "Don't Look Back in Anger",
    "artist": "Oasis",
    "album": "Time Flies...1994-2009",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a1/2a/6c/a12a6c65-fc8d-a61e-762c-42860d181bd2/884977638448.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/time-flies-1994-2009/1440857766",
      "spotify": "https://open.spotify.com/album/7odHkNOrZmR0YqNWQ3acEm",
      "netease": "https://music.163.com/album/427303"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 72,
    "discoveredAt": "2026-04-15T23:41:42",
    "title": "Didn't I (Blow Your Mind This Time)",
    "artist": "The Delfonics",
    "album": "The Delfonics (Remastered)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/a8/d7/48/a8d748bb-68f0-314e-681d-3047fd429d33/mzi.dvuzibjn.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-delfonics-remastered/250106891?uo=4",
      "spotify": "https://open.spotify.com/album/6Ie6D0KslXxrbkOAr5sbyX",
      "netease": "https://music.163.com/album/2548587"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/76a7c827922c5d49c4558662f41b264be9537ef8?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 69,
    "discoveredAt": "2026-04-15T23:04:38",
    "title": "Duvet",
    "artist": "bôa",
    "album": "Twilight",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/45/44/15/45441528-0288-eedc-f6fc-93137b8cfe96/067003248969.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/twilight/1596227761?uo=4",
      "spotify": "https://open.spotify.com/album/7sGYAV0xv7ZfAMzIpMl8m1",
      "netease": "https://music.163.com/album/400192"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 64,
    "discoveredAt": "2026-04-15T11:20:42",
    "title": "Early Summer",
    "artist": "Ryo Fukui",
    "album": "Scenery",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/13/07/89/1307897d-b463-5a49-0af9-d8d895259c84/D000000002855.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/scenery/1440866708",
      "spotify": "https://open.spotify.com/album/5k6Z2rQJq7GvX8c5E1VnZB",
      "netease": "https://music.163.com/album/2097041"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 61,
    "discoveredAt": "2026-04-15T00:05:55",
    "title": "Under the Silver Moon",
    "artist": "Thee Marloes",
    "album": "Di Hotel Malibu",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/04/50/9a/04509a0e-0ee7-d92c-9848-d2d3ec8fcc0d/63172.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/di-hotel-malibu/1878399768?uo=4",
      "spotify": "https://open.spotify.com/album/0GJ4aLm9B0DB9mjQQN2GBf",
      "netease": "https://music.163.com/album/362878867"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 73,
    "discoveredAt": "2026-04-14T23:47:31",
    "title": "Didn't I (Blow Your Mind This Time)",
    "artist": "Aretha Franklin",
    "album": "Young, Gifted and Black",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/6c/f0/0e/6cf00ef2-2eaa-5f77-20b6-57c21016e987/603497896363.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/young-gifted-and-black/1440836077",
      "spotify": "https://open.spotify.com/album/0k5C3Z7w7uQpyGFQEzl7yB",
      "netease": "https://music.163.com/album/1517791"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 70,
    "discoveredAt": "2026-04-14T23:17:48",
    "title": "This Masquerade",
    "artist": "Carpenters",
    "album": "Now & Then (Reissue)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2c/0f/b2/2c0fb2d3-4bb9-a627-e7ad-ac8f403ee155/00602567822301.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/now-then-reissue/1440859071",
      "spotify": "https://open.spotify.com/album/2yhzRrIyT4X3rGZKE0MrCv",
      "netease": "https://music.163.com/album/1578695"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 67,
    "discoveredAt": "2026-04-14T22:26:31",
    "title": "Agora Bar",
    "artist": "Sleeping Dogs",
    "album": "Blunt Razor",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/99/71/53/99715330-a71c-cd3f-9680-898ff94b30b8/artwork.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/blunt-razor/1643355756?uo=4",
      "spotify": "https://open.spotify.com/album/6XyZ0s5QzQJ9mW6F32vxM1",
      "netease": "https://music.163.com/album/152515042"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/f37f7b3242c7d97a260c9e338c709d024bc71597?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 65,
    "discoveredAt": "2026-04-14T20:34:35",
    "title": "Rock Steady",
    "artist": "Aretha Franklin",
    "album": "Young, Gifted and Black",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/6c/f0/0e/6cf00ef2-2eaa-5f77-20b6-57c21016e987/603497896363.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/young-gifted-and-black/1440836077",
      "spotify": "https://open.spotify.com/album/0DkEIf6jrjPId29x4k7BmR",
      "netease": "https://music.163.com/album/1517791"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 62,
    "discoveredAt": "2026-04-14T01:22:52",
    "title": "Wouldn't It Be Nice (Stereo / Remastered 1996)",
    "artist": "The Beach Boys",
    "album": "The Pet Sounds Sessions (Deluxe Edition)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ef/b1/01/efb101e2-4781-ade9-4c21-731de0e4a787/26UMGIM24796.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-pet-sounds-sessions-deluxe-edition/1886916918?uo=4",
      "spotify": "https://open.spotify.com/album/1GjVWG39IOj4viyWplJV4H",
      "netease": "https://music.163.com/album/376363765"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 58,
    "discoveredAt": "2026-04-14T00:27:20",
    "title": "Nagai Aida [Remastered]",
    "artist": "KIRORO",
    "album": "Nagai Aida -Kiroro No Mori-",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/3f/12/b4/mzi.qvcheqlv.tif/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/album/4YC2hvH9XlQYHY7rAxsweN",
      "netease": "https://music.163.com/song?id=22746059"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 59,
    "discoveredAt": "2026-04-13T20:41:32",
    "title": "Oh Honey",
    "artist": "Delegation",
    "album": "Oh Honey - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/11/1f/61/111f6174-8cc1-92bc-9f5a-066e7a49acde/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/oh-honey-single/535568793?uo=4",
      "spotify": "https://open.spotify.com/album/3K7LwQFf4VaTXbgxR8MKpU",
      "netease": "https://music.163.com/album/83007528"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/aad1eb264cfa06dbc5083817990fa67d52a00ab2?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 63,
    "discoveredAt": "2026-04-13T01:40:59",
    "title": "Just the Way You Are",
    "artist": "Billy Joel",
    "album": "The Stranger (30th Anniversary Legacy Edition)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f0/7a/54/f07a54ab-3ebc-6813-e515-86200b8138fc/dj.uthntyfe.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": null,
      "spotify": "https://open.spotify.com/album/7r36rel1M4gyBavfcJP6Yz",
      "netease": "https://music.163.com/album/112670"
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "needs_review",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/3dba540dafbc6039399332c8b8389b4bd0b99070?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 55,
    "discoveredAt": "2026-04-13T00:38:33",
    "title": "Stay",
    "artist": "The Hails",
    "album": "Stay - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/88/0e/97/880e9723-a31c-35bb-1165-64b33d7f342c/0.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/stay-single/1665249551?uo=4",
      "spotify": "https://open.spotify.com/album/0SeW5QdcTyQoJhGFrtQCGI",
      "netease": "https://music.163.com/album/78703840"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/d9ab255391c9a0d7b2006c68876ea435193d4984?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 60,
    "discoveredAt": "2026-04-12T20:52:14",
    "title": "Tell Her",
    "artist": "Delegation",
    "album": "Deuces High (Plus Bonus Tracks)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/7b/74/2d/7b742db7-d258-548e-12bd-fa8f889c5c68/886443868168.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/deuces-high-plus-bonus-tracks/604093228?uo=4",
      "spotify": "https://open.spotify.com/album/6Ybfxd89v05hpmcMmiC9VX",
      "netease": "https://music.163.com/album/35538991"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/1fbc824b962616e50803e808f5cdea78fb670bd6?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 56,
    "discoveredAt": "2026-04-12T18:28:31",
    "title": "彼日的下晡",
    "artist": "缓缓",
    "album": "浏海被风吹得整个飞起来",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/db/15/3c/db153c2b-05de-8a05-e5a8-c7fea4275685/4711232860305.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E7%80%8F%E6%B5%B7%E8%A2%AB%E9%A2%A8%E5%90%B9%E5%BE%97%E6%95%B4%E5%80%8B%E9%A3%9B%E8%B5%B7%E4%BE%86/1802718808?uo=4",
      "spotify": "https://open.spotify.com/album/5mA7Zo8zWbcQ2n1keYd5Jf",
      "netease": "https://music.163.com/album/175984163"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 57,
    "discoveredAt": "2026-04-11T21:20:46",
    "title": "换季过敏",
    "artist": "DSPS",
    "album": "yolk on rice",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/38/8d/88388deb-5134-e05b-99d3-6623345f01da/4711508142395.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/yolk-on-rice/1849610704?uo=4",
      "spotify": "https://open.spotify.com/album/0CnM83eFYr4gfnHD33f5N4",
      "netease": "https://music.163.com/album/348489118"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 54,
    "discoveredAt": "2026-04-10T22:16:43",
    "title": "Upside Down",
    "artist": "54 Ultra",
    "album": "Upside Down - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fe/7e/54/fe7e54a4-97c0-2230-6cc0-8d1ea3928c65/198704405587_Cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/upside-down-single/1801482964?uo=4",
      "spotify": "https://open.spotify.com/album/43ImewR2uRzxbxG5gt6ccM",
      "netease": "https://music.163.com/album/265347997"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2f9c8ef1df2fd995f91465932e97c11f51576d1f?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 52,
    "discoveredAt": "2026-04-10T19:51:11",
    "title": "在春天消失之前",
    "artist": "王OK & 李天责",
    "album": "Before Spring Ends",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/be/e7/c5/bee7c52e-dee3-820f-e207-96a2d2cfe667/193017144734.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/before-spring-ends/1738885097?uo=4",
      "spotify": "https://open.spotify.com/album/1b6sYr4Zd7OlHCCeMsO4Pb",
      "netease": "https://music.163.com/album/280471576"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 53,
    "discoveredAt": "2026-04-10T00:47:12",
    "title": "野百合也有春天",
    "artist": "罗大佑",
    "album": "告别的年代",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/37/bc/59/37bc591d-d741-f5e1-4875-be8f0738b768/cover.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E5%91%8A%E5%88%A5%E7%9A%84%E5%B9%B4%E4%BB%A3/1720919368?uo=4",
      "spotify": "https://open.spotify.com/album/6nlti1V11lPY93xoFvBS3G",
      "netease": "https://music.163.com/album/10828"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 48,
    "discoveredAt": "2026-04-09T22:57:15",
    "title": "Spartacus Love Theme",
    "artist": "Bill Evans",
    "album": "Conversations with Myself (Expanded Edition)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ba/05/28/ba052883-ef68-b5e6-26d3-4ae971063ade/06UMGIM09121.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/conversations-with-myself-expanded-edition/1440866690",
      "spotify": "https://open.spotify.com/album/0ywH1xIEZYFlvO3cSQbNbv",
      "netease": "https://music.163.com/album/112819"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 49,
    "discoveredAt": "2026-04-08T22:59:52",
    "title": "Lujon",
    "artist": "亨利・曼西尼",
    "album": "Mr. Lucky Goes Latin",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a0/ae/54/a0ae545c-0064-db41-fb4e-f2cc9fb5bd39/886446409146.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/mr-lucky-goes-latin/1245788957?uo=4",
      "spotify": "https://open.spotify.com/album/6KjTb3pW0tr3GbGdVnQqpJ",
      "netease": "https://music.163.com/album/1673347"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 44,
    "discoveredAt": "2026-04-08T02:54:45",
    "title": "Day Dreaming",
    "artist": "Aretha Franklin",
    "album": "Young, Gifted and Black",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/6c/f0/0e/6cf00ef2-2eaa-5f77-20b6-57c21016e987/603497896363.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/young-gifted-and-black/1440836077",
      "spotify": "https://open.spotify.com/album/0DkEIf6jrjPId29x4k7BmR",
      "netease": "https://music.163.com/album/1517791"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/5df0997a1b1395b89c7ccd98f55203cbfcb63702?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 45,
    "discoveredAt": "2026-04-08T02:25:30",
    "title": "Lucky Love",
    "artist": "Michael Seyer",
    "album": "Lucky Love - Single",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/85/78/ea/8578eae4-f9b2-f6e2-4008-068ba09cd0e6/artwork.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/lucky-love-single/1345169827?uo=4",
      "spotify": "https://open.spotify.com/album/0jKvgQZYLLKH6yqHaVCxJG",
      "netease": "https://music.163.com/album/71614345"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/2dfe49ac9866d62f25ad7d99eaa81699095f85cf?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 50,
    "discoveredAt": "2026-04-07T23:24:33",
    "title": "Theme from \"A Summer Place\"",
    "artist": "Percy Faith",
    "album": "Tara's Theme from \"Gone With the Wind\" (And Other Movie Themes)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/00/17/4d/00174d56-ad5c-852b-8b02-ef816da609c7/886445798814.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/taras-theme-from-gone-with-the-wind-and-other-movie-themes/1198836241?uo=4",
      "spotify": "https://open.spotify.com/album/4uvp0qvX3Q4cnQ7pNzfkUE",
      "netease": "https://music.163.com/album/36371687"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 41,
    "discoveredAt": "2026-04-07T19:07:10",
    "title": "Ob-La-Di, Ob-La-Da",
    "artist": "The Beatles",
    "album": "The Beatles (The White Album)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fa/5b/89/fa5b898d-bad6-e053-4195-260e5c74f2bb/00602567725466.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-beatles-the-white-album/1440845126",
      "spotify": "https://open.spotify.com/album/1klALx0u4AavZNEvC4LrTL",
      "netease": "https://music.163.com/album/437990"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 46,
    "discoveredAt": "2026-04-07T18:42:15",
    "title": "Valsa de Euridice",
    "artist": "Goro Ito & Jaques Morelenbaum",
    "album": "Rendez-vous In Tokyo",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/97/d5/08/97d508e7-ef19-f912-8e7b-f952fc40790e/00600406539625.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/rendez-vous-in-tokyo/1443269374?uo=4",
      "spotify": "https://open.spotify.com/album/0AxDEcmxcvpJYcESkG5OcV",
      "netease": "https://music.163.com/song?id=35445014"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 42,
    "discoveredAt": "2026-04-06T21:47:49",
    "title": "Please Let Me Wonder",
    "artist": "The Beach Boys",
    "album": "The Beach Boys Today!",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9b/16/8e/9b168e8f-3b9b-a748-2801-4687d7ea1a1c/13UABIM49390.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-beach-boys-today/1440865955",
      "spotify": "https://open.spotify.com/album/6GphKx2QAPRoVGWE9D7ou8",
      "netease": "https://music.163.com/album/360728"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 36,
    "discoveredAt": "2026-04-06T18:31:41",
    "title": "In My Life",
    "artist": "The Beatles",
    "album": "Rubber Soul",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/af/20/aa/af20aa89-4002-11fb-25d8-ff544af67eb4/00602567725404.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/rubber-soul/1440845131",
      "spotify": "https://open.spotify.com/album/50o7kf2wLwVmOTVYJOTplm",
      "netease": "https://music.163.com/album/92593453"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 43,
    "discoveredAt": "2026-04-05T23:16:33",
    "title": "Girls On the Beach",
    "artist": "The Beach Boys",
    "album": "All Summer Long (Mono & Stereo)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a4/62/51/a4625185-14e2-77e7-5288-769c12888d33/13UABIM03823.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/all-summer-long-mono-stereo/1440865958",
      "spotify": "https://open.spotify.com/album/6GphKx2QAPRoVGWE9D7ou8",
      "netease": "https://music.163.com/album/360743"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 32,
    "discoveredAt": "2026-04-05T22:31:05",
    "title": "Space Song",
    "artist": "Pilar Victoria",
    "album": "Hi, My Name Is Pily! - EP",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/52/52/9e/52529ee2-dc8d-d177-fa6a-bed329b58f83/3ce63e49-2062-4430-92a0-82975c47817e.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/hi-my-name-is-pily-ep/1771866749?uo=4",
      "spotify": "https://open.spotify.com/album/7LP9e0LHwLystTYPrRyhrl",
      "netease": "https://music.163.com/album/123112322"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 38,
    "discoveredAt": "2026-04-05T21:24:33",
    "title": "Let's Get It On",
    "artist": "Marvin Gaye",
    "album": "Gold: Marvin Gaye",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/9b/c1/cf/9bc1cf3a-84c7-474e-2d0f-2e4bd0327377/06UMGIM11763.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/gold-marvin-gaye/1440836116",
      "spotify": "https://open.spotify.com/album/5GMKwvQ8GL9d92tQzzRDM9",
      "netease": "https://music.163.com/album/2604370"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/d9197739458a6369d8fe64ed4c4ccd3912a9100c?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 34,
    "discoveredAt": "2026-04-04T23:41:02",
    "title": "Tears In Heaven (Acoustic Live)",
    "artist": "Eric Clapton",
    "album": "Unplugged (Deluxe Edition) [Live]",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/52/8b/d8/528bd887-f2c7-3e59-a100-b517e064d908/603497909032.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/unplugged-deluxe-edition-live/1647261809?uo=4",
      "spotify": "https://open.spotify.com/album/2lORE9lVX7YUCZfiFVnKWa",
      "netease": "https://music.163.com/album/34548431"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 40,
    "discoveredAt": "2026-04-04T21:40:14",
    "title": "How Sweet It Is (To Be Loved By You)",
    "artist": "Marvin Gaye",
    "album": "Gold: Marvin Gaye",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/9b/c1/cf/9bc1cf3a-84c7-474e-2d0f-2e4bd0327377/06UMGIM11763.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/gold-marvin-gaye/1440836116",
      "spotify": "https://open.spotify.com/album/5GMKwvQ8GL9d92tQzzRDM9",
      "netease": "https://music.163.com/album/2604370"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/8d6423f0d43640afd7d3d674287e427b08caa0b4?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 35,
    "discoveredAt": "2026-04-04T18:31:39",
    "title": "God Only Knows",
    "artist": "The Beach Boys",
    "album": "Pet Sounds (50th Anniversary Deluxe Edition) [2016 Remaster]",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d4/22/97/d422973f-c3ff-0600-2b6b-a22f7c0cf0f9/16UMGIM17479.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/pet-sounds-50th-anniversary-deluxe-edition-2016-remaster/1440850596?uo=4",
      "spotify": "https://open.spotify.com/album/42oBdomfxF0DbKKMEqrnQW",
      "netease": "https://music.163.com/album/360715"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 31,
    "discoveredAt": "2026-04-03T20:59:41",
    "title": "August 10",
    "artist": "Khruangbin",
    "album": "Con Todo El Mundo",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/31/43/fb/3143fb40-ef2f-559a-6c13-720b4cd63dde/5060391091372.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/con-todo-el-mundo/1440860802",
      "spotify": "https://open.spotify.com/album/7hTmy5ipq0ieK4DZZqaxml",
      "netease": "https://music.163.com/album/37391637"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/689bd63f95b33a94f760c535f6edecd6ee0461e5?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 27,
    "discoveredAt": "2026-04-03T16:01:59",
    "title": "(They Long To Be) Close To You",
    "artist": "Carpenters",
    "album": "Close To You",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/3f/f7/2b/3ff72bdf-782f-02fa-3b7f-af8751228e4c/00602517837409.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/close-to-you/1440859065",
      "spotify": "https://open.spotify.com/album/1CsuCA05y9r7ftG9bGGtWV",
      "netease": "https://music.163.com/album/1578696"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/4d4e5b3219e81e16f5e9e624ae1037f69711ab65?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 29,
    "discoveredAt": "2026-04-02T23:53:58",
    "title": "man i is",
    "artist": "Logic",
    "album": "No Pressure",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/93/4c/ae/934cae30-61cc-bea7-4ed2-39e93bbf5903/20UMGIM60768.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/no-pressure/1530148893",
      "spotify": "https://open.spotify.com/album/5pF05wJrbrIvqunE41vWP8",
      "netease": "https://music.163.com/album/92932480"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/3fb23a882147a72fc91a2957e3aab6526313ddc6?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 22,
    "discoveredAt": "2026-04-02T01:16:58",
    "title": "Luna, amore e no",
    "artist": "Piero Piccioni",
    "album": "Amore mio aiutami (Original Motion Picture Soundtrack)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/76/82/ba/7682ba04-9b7f-3702-d36c-ed6d9d6531ab/mzi.euodqngr.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/amore-mio-aiutami-original-motion-picture-soundtrack/404406934?uo=4",
      "spotify": "https://open.spotify.com/album/5ekkoKz391PScKKZRCmgDF",
      "netease": "https://music.163.com/album/71747799"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/6b5329bb380ad846ccd0b3e30317cfdc1e4d4758?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 19,
    "discoveredAt": "2026-04-01T20:24:23",
    "title": "The Enchanted Sea",
    "artist": "Martin Denny",
    "album": "The Enchanted Sea",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/5f/97/ae/5f97ae6b-0ec2-d556-ec83-e9931391231a/13UABIM08564.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/the-enchanted-sea/721214533?uo=4",
      "spotify": "https://open.spotify.com/album/5GkmwrmDAeNW83ZCmcLKom",
      "netease": "https://music.163.com/album/160865923"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/9b15469847b5334ae21db6014f44d25dba67aedd?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 26,
    "discoveredAt": "2026-04-01T15:58:12",
    "title": "Yesterday Once More",
    "artist": "Carpenters",
    "album": "Gold: Greatest Hits",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2c/0f/b2/2c0fb2d3-4bb9-a627-e7ad-ac8f403ee155/00602567822301.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/gold-greatest-hits/1440859074",
      "spotify": "https://open.spotify.com/album/02fXxBBnewKb71ZQ3Bu39I",
      "netease": "https://music.163.com/album/182917897"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/5c985cc170a3fd9fa91484f3b88e3de0e1ab3a13?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 23,
    "discoveredAt": "2026-04-01T01:56:57",
    "title": "C. J.",
    "artist": "顺子",
    "album": "顺子",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/3d/20/78/3d2078a2-c02c-2e49-b91c-4ee7f6a95a0e/dj.vhalmeqf.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E9%A0%86%E5%AD%90/156209178?uo=4",
      "spotify": "https://open.spotify.com/album/2avwtnjVbcB5p1tOApS4my",
      "netease": "https://music.163.com/album/28554"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 20,
    "discoveredAt": "2026-04-01T00:43:48",
    "title": "ウィスパリング・アイズ",
    "artist": "中村 由利子",
    "album": "風の鏡",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c0/fc/bb/c0fcbb82-1b62-b6fe-828d-e1d0d4e0a600/jacket_MHXX02767B00Z_550.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/%E9%A2%A8%E3%81%AE%E9%8F%A1/1537166924?uo=4",
      "spotify": "https://open.spotify.com/album/0LobQJ0Ks8zIWtlCCZ31ZO",
      "netease": "https://music.163.com/album/2996212"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/e91405b4ff1598a8994cd1331dc39e73e7bafcdc?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 13,
    "discoveredAt": "2026-04-01T00:19:02",
    "title": "Yesterday",
    "artist": "The Beatles",
    "album": "Help!",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/1a/19/db/1a19db26-17ad-b986-11a9-f72ac7a6194b/18UMGIM31214.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/help/1440845113",
      "spotify": "https://open.spotify.com/album/0PT5m6hwPRrpBwIHVnvbFX",
      "netease": "https://music.163.com/album/438031"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 8,
    "discoveredAt": "2026-03-31T12:03:06",
    "title": "Fake Monologue",
    "artist": "YUNSEOKCHEOL TRIO",
    "album": "Db in April",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/35/15/7e/35157e1a-934e-abe1-b44b-9ceee7408715/190560012916.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/db-in-april/1522656516?uo=4",
      "spotify": "https://open.spotify.com/album/2SUUafWH8ZchpD7eNBzXJy",
      "netease": "https://music.163.com/album/38507244"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 21,
    "discoveredAt": "2026-03-31T01:11:52",
    "title": "Django",
    "artist": "Vince Guaraldi Trio",
    "album": "Vince Guaraldi Trio (2005 Remaster)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/32/c7/bd/32c7bd2b-48b6-a9e0-8480-c234ca5e0e92/00025218614924.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/vince-guaraldi-trio-2005-remaster/1444038029?uo=4",
      "spotify": "https://open.spotify.com/album/7eDfRpU7vGzN20F3FM6uj3",
      "netease": "https://music.163.com/album/35378886"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/63d1ccc34b4e5233a1aefa5171795fd98cf8f3c3?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 15,
    "discoveredAt": "2026-03-31T01:02:49",
    "title": "Every Single Thing",
    "artist": "HOMESHAKE",
    "album": "Fresh Air",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c0/2e/db/c02edb14-40ac-5a09-e8d9-0ddcfef1d7b3/858458005593.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/fresh-air/1440876351",
      "spotify": "https://open.spotify.com/album/6Jd5SAg6TVeYlXIu5F7Ia8",
      "netease": "https://music.163.com/album/35150171"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/bb3019d500985288e542c58721a3c57311c5bc40?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 4,
    "discoveredAt": "2026-03-30T22:25:58",
    "title": "Make It With You",
    "artist": "Bread",
    "album": "Bread On the Waters",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0a/9e/a7/0a9ea7ec-c629-8ed4-51a4-177563beebe0/s06.njjmehib.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/bread-on-the-waters/73244953?uo=4",
      "spotify": "https://open.spotify.com/album/27PnJozrSZByyLlqFtiVtx",
      "netease": "https://music.163.com/album/74043391"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/c9349417fadb57a6b2f5f2f14f2acf18f817c672?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 9,
    "discoveredAt": "2026-03-30T14:30:51",
    "title": "One Summer Day (feat. mei ehara)",
    "artist": "CHS",
    "album": "SWELTERING NIGHT - EP",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1d/6d/91/1d6d9144-3a12-f833-a326-a5eb7114b3c5/8800242667458.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/sweltering-night-ep/1761342591?uo=4",
      "spotify": "https://open.spotify.com/album/1qGbg0sy8jpO9FndhNZiGK",
      "netease": "https://music.163.com/album/244238505"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/8b67501c1f2e0ec72619d4e2c8d2243423695f92?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 17,
    "discoveredAt": "2026-03-30T01:12:49",
    "title": "Chamber of Reflection",
    "artist": "Mac DeMarco",
    "album": "Salad Days",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4b/5c/83/4b5c833d-2160-bc68-0905-5b91d2b6732a/817949019495.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/salad-days/1440870027",
      "spotify": "https://open.spotify.com/album/2sij95QgjmgrhNv33achzn",
      "netease": "https://music.163.com/album/2762253"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false
  },
  {
    "sourceRecordNo": 10,
    "discoveredAt": "2026-03-29T23:40:06",
    "title": "Summer Breeze",
    "artist": "Piper",
    "album": "PIPER Cool Selection",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ee/f0/c3/eef0c33a-b52f-a49e-6778-4f8339fbcdd3/4580789543593.png/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/piper-cool-selection/1682200362?uo=4",
      "spotify": "https://open.spotify.com/album/0wup5GmJrs54bjTg0XFiiN",
      "netease": "https://music.163.com/album/379343762"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "needs_review"
    },
    "needsReview": true
  },
  {
    "sourceRecordNo": 5,
    "discoveredAt": "2026-03-29T23:25:56",
    "title": "Come Live With Me",
    "artist": "Dorothy Ashby",
    "album": "Afro-Harping (Deluxe)",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/ad/10/14ad1042-cb5f-3524-ea17-72edd0a0ac84/24UMGIM38595.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/afro-harping-deluxe/1571760597",
      "spotify": "https://open.spotify.com/album/1XEPKavl3nlI2qVt8HuA5n",
      "netease": "https://music.163.com/album/249135162"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "needs_review"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/082c45e5eaffc8df234cd45a6dc95a71bcc3f0cc?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 2,
    "discoveredAt": "2026-03-29T22:08:40",
    "title": "You'll Never Never Know",
    "artist": "The Platters",
    "album": "Golden Hits",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/de/bb/ea/debbeac9-be1b-873d-ea52-cb9465f0945c/24UM1IM31485.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/golden-hits/1440901489",
      "spotify": "https://open.spotify.com/album/7gFvZa8n1iYAaQF7a8xMY2",
      "netease": "https://music.163.com/album/39447468"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/f1bfb1443e1d9e0a924453ae8216e66297c5bff2?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 6,
    "discoveredAt": "2026-03-28T23:41:59",
    "title": "By the Time I Get to Phoenix",
    "artist": "Dorothy Ashby",
    "album": "Dorothy's Harp",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/49/54/55/4954550f-33c5-f4a3-eb82-5e4573347d39/20UMGIM05613.rgb.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/dorothys-harp/1571760412",
      "spotify": "https://open.spotify.com/album/1F8aG7lYBwojl70xWU8UYy",
      "netease": "https://music.163.com/album/85537623"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "active",
      "netease": "active"
    },
    "needsReview": false,
    "previewUrl": "https://p.scdn.co/mp3-preview/37ec9efa3b4e323f770bfc95445e098fadeb2460?cid=9950ac751e34487dbbe027c4fd7f8e99"
  },
  {
    "sourceRecordNo": 3,
    "discoveredAt": "2026-03-28T22:14:30",
    "title": "Can't Smile Without You",
    "artist": "Barry Manilow",
    "album": "Even Now",
    "coverImageUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features/0b/c4/a1/dj.szlkfcdl.jpg/600x600bb.jpg",
    "note": "",
    "links": {
      "apple": "https://music.apple.com/cn/album/even-now/177408365?uo=4",
      "spotify": "https://open.spotify.com/album/2RIG6dV498CqdszzYfZYgA",
      "netease": "https://music.163.com/album/2029678"
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "active"
    },
    "needsReview": true,
    "previewUrl": "https://p.scdn.co/mp3-preview/3683d7b0c1bb847a0816dfcc5e17a76cfa287d9d?cid=9950ac751e34487dbbe027c4fd7f8e99"
  }
]
