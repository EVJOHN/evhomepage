export type MusicPlatform = 'apple' | 'spotify' | 'netease'
export type MusicLinkStatus = 'active' | 'missing' | 'needs_review' | 'unavailable'

export type MusicShareItem = {
  sourceRecordNo: number
  discoveredAt: string
  title: string
  artist: string
  album: string
  coverImageUrl: string
  note: string
  links: Record<MusicPlatform, string | null>
  linkStatus: Record<MusicPlatform, MusicLinkStatus>
  needsReview: boolean
}

export const musicShareItems: MusicShareItem[] = [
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": false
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
      "netease": null
    },
    "linkStatus": {
      "apple": "active",
      "spotify": "needs_review",
      "netease": "missing"
    },
    "needsReview": true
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": true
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
    "needsReview": false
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
      "netease": null
    },
    "linkStatus": {
      "apple": "missing",
      "spotify": "needs_review",
      "netease": "missing"
    },
    "needsReview": true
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": true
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": true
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
    "needsReview": true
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
    "needsReview": true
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": false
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
    "needsReview": true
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
    "needsReview": true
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
    "needsReview": true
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
    "needsReview": false
  }
]
