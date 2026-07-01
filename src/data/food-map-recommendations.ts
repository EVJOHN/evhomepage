export type FoodMapHighlight = {
  name: string
  appleMapsUrl?: string
}

export type FoodMapRecommendation = {
  mapId: string
  city: string
  province: string
  title: string
  description: string
  tags: string[]
  placeCount: number
  highlights: FoodMapHighlight[]
}

export const foodMapPlaceCounts: Record<string, number> = {
  guangzhou: 41,
  'huizhou-huicheng': 30,
  shenzhen: 68,
  dongguan: 8,
  zhanjiang: 36,
  heyuan: 7,
  jiangmen: 15,
  foshan: 9,
  zhongshan: 14,
  'hong-kong': 27,
  hangzhou: 18,
  'tiaohai-hangzhou': 94,
  jiaxing: 13,
  shaoxing: 10,
  suzhou: 11,
  anqing: 15,
  quanzhou: 34,
  zhangzhou: 7,
  nanchang: 20,
  haikou: 16,
}

export const foodMapRecommendations: FoodMapRecommendation[] = [
  {
    mapId: 'guangzhou',
    city: '广州',
    province: '广东',
    title: '从老城区吃到滨江东',
    description: '老城区找广式小店，滨江东喝咖啡，东山口和东湖适合换个气质慢慢走。',
    tags: ['粤菜', '咖啡', '老城区'],
    placeCount: 6,
    highlights: [
      {
        name: '吴财记',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E5%B9%BF%E5%B7%9E%E5%B8%82%E8%8D%94%E6%B9%BE%E5%8C%BA%E5%A4%A7%E5%90%8C%E8%B7%AF%E5%92%8C%E9%9A%86%E9%87%8C20%E5%8F%B7%28%E8%A7%81%E5%A4%A7%E5%90%8C%E8%B7%AF84%E5%8F%B7%E6%97%81%E8%BE%B9%E5%B0%8F%E5%B7%B7%E8%BF%9B%E5%85%A550%E7%B1%B3%29&coordinate=23.110821%2C113.242042&name=%E5%90%B4%E8%B4%A2%E8%AE%B0&_provider=57879',
      },
      {
        name: '友联菜馆',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E5%B9%BF%E5%B7%9E%E5%B8%82%E8%8D%94%E6%B9%BE%E5%8C%BA%E6%9D%89%E6%9C%A8%E6%A0%8F%E8%B7%AF163%E5%8F%B7%28%E5%8D%81%E5%85%AB%E7%94%AB%E5%8D%97%E8%B7%AF%E4%B8%8E%E6%A2%AF%E4%BA%91%E4%B8%9C%E8%B7%AF%E4%BA%A4%E5%8F%89%E5%8F%A3%29&coordinate=23.11031%2C113.246453&name=%E5%8F%8B%E8%81%94%E8%8F%9C%E9%A6%86%28%E6%9D%89%E6%9C%A8%E6%A0%8F%E8%B7%AF%E5%BA%97%29&_provider=57879',
      },
      {
        name: 'silly dog coffee',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E5%B9%BF%E5%B7%9E%E5%B8%82%E6%B5%B7%E7%8F%A0%E5%8C%BA%E6%BB%A8%E6%B1%9F%E4%B8%9C%E8%B7%AF454%E5%8F%B7%E8%BF%9C%E5%AE%89%E5%9B%B4%E9%97%AD%E5%B0%8F%E5%8C%BA&coordinate=23.107975%2C113.285925&name=silly+dog+coffee%28%E8%BF%9C%E5%AE%89%E5%9B%B4%E9%97%AD%E5%B0%8F%E5%8C%BA%E5%BA%97%29&_provider=57879',
      },
    ],
  },
  {
    mapId: 'shenzhen',
    city: '深圳',
    province: '广东',
    title: '三家我会认真推荐的必吃店',
    description: '第一次问深圳吃什么，先看一碗面、一份滑蛋牛肉饭和一家老牌云南菜。',
    tags: ['面馆', '茶餐厅', '云南菜'],
    placeCount: 3,
    highlights: [
      {
        name: 'HULU 面屋',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E6%B7%B1%E5%9C%B3%E5%B8%82%E5%8D%97%E5%B1%B1%E5%8C%BA%E5%88%9B%E4%B8%9A%E8%B7%AF98%E5%8F%B7%E5%8D%97%E5%85%89%E5%9F%8E%E5%B8%82%E8%8A%B1%E5%9B%AD2%E6%A0%8B%E5%8D%97%E5%85%89%E5%95%86%E5%8A%A1%E5%A4%A7%E5%8E%A61%E5%B1%823116%E5%8F%B7%E9%99%848%E5%8F%B7&coordinate=22.518081%2C113.924093&name=HULU%E9%9D%A2%E5%B1%8B%28%E5%8D%97%E5%85%89%E5%95%86%E5%8A%A1%E5%A4%A7%E5%8E%A6%E5%BA%97%29&_provider=57879',
      },
      {
        name: '好好滋味',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%A6%8F%E7%94%B0%E5%8C%BA%E4%B8%8B%E6%B2%99%E6%9D%91%E4%B8%80%E5%9D%8A13.14%E5%8F%B7%E4%B8%80%E6%A5%BC&coordinate=22.527355%2C114.026107&name=%E5%A5%BD%E5%A5%BD%E6%BB%8B%E5%91%B3%E8%8C%B6%E9%A4%90%E5%8E%85%28%E4%B8%9C%E6%B6%8C%E8%B7%AF%29&_provider=57879',
      },
      {
        name: '大树脚',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%A6%8F%E7%94%B0%E5%8C%BA%E4%B8%9C%E5%9B%AD%E8%B7%AF105%E5%8F%B7%E5%9C%B0%E9%93%BA%28%E8%BF%91%E4%B8%8A%E6%AD%A5%E5%B0%8F%E5%AD%A6%29&coordinate=22.537329%2C114.096694&name=%E5%A4%A7%E6%A0%91%E8%84%9A%E4%BA%91%E5%8D%97%E8%8F%9C&_provider=57879',
      },
    ],
  },
  {
    mapId: 'jiangmen',
    city: '江门',
    province: '广东',
    title: '蓬江区几家吃喝',
    description: '不用写成大攻略，飞鸟屋、羊桥饭店和单车房炖汤这几家就够撑起一趟。',
    tags: ['咖啡', '粤菜', '炖汤'],
    placeCount: 3,
    highlights: [
      {
        name: '飞鸟屋',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E6%B1%9F%E9%97%A8%E5%B8%82%E8%93%AC%E6%B1%9F%E5%8C%BA%E5%B2%AD%E6%A2%85%E6%96%B0%E6%9D%9114%E3%80%8115%E5%8F%B7&coordinate=22.577278%2C113.081325&name=%E9%A3%9E%E9%B8%9F%E5%B1%8B&_provider=57879',
      },
      {
        name: '羊桥饭店',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E6%B1%9F%E9%97%A8%E5%B8%82%E8%93%AC%E6%B1%9F%E5%8C%BA%E7%BE%8A%E6%A1%A5%E5%B0%8F%E8%8B%91%E8%A5%BF%E5%8C%97%E9%97%A8%E5%8D%97%E4%BE%A7&coordinate=22.574513%2C113.084278&name=%E7%BE%8A%E6%A1%A5%E9%A5%AD%E5%BA%97%28%E6%B1%9F%E9%97%A8%E7%B4%AB%E6%B2%99%E8%B7%AF%E5%BA%97%29&_provider=57879',
      },
      {
        name: '单车房炖汤',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E6%B1%9F%E9%97%A8%E5%B8%82%E8%93%AC%E6%B1%9F%E5%8C%BA%E5%BB%BA%E8%AE%BE%E8%B7%AF192%E5%8F%B7%E6%B1%9F%E5%B3%B0%E6%96%87%E5%85%B7%E5%BA%97%E4%BA%8C%E6%A5%BC&coordinate=22.591154%2C113.079514&name=%E5%8D%95%E8%BD%A6%E6%88%BF%E7%82%96%E6%B1%A4&_provider=57879',
      },
    ],
  },
  {
    mapId: 'dongguan',
    city: '东莞',
    province: '广东',
    title: '烧鹅、咖啡和雪饼',
    description: '东莞先抓烧鹅这个重点，再补几家咖啡和小吃，路线不用铺太开。',
    tags: ['烧鹅', '咖啡', '小吃'],
    placeCount: 5,
    highlights: [
      {
        name: '肥诚烧鹅',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%B8%9C%E8%8E%9E%E5%B8%82%E8%A5%BF%E5%B9%B3%E4%B8%89%E8%B7%AF%E6%80%9D%E6%9C%97%E5%B9%BF%E5%9C%BA3%E6%A0%8B101%E5%AE%A4&coordinate=22.989843%2C113.74931&name=%E7%9F%B3%E9%BE%99%E8%82%A5%E8%AF%9A%E7%83%A7%E9%B9%85%E9%A4%90%E5%8E%85%28%E8%A5%BF%E5%B9%B3%E5%BA%97%29&_provider=57879',
      },
      {
        name: 'Maison Moment',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%B8%9C%E8%8E%9E%E5%B8%82%E9%9A%90%E5%B1%B1%E8%B7%AF15%E5%8F%B7&coordinate=22.990484%2C113.721707&name=Maison+Moment%E5%92%96%E5%95%A1%26%E9%85%92%E9%A6%86&_provider=57879',
      },
      { name: '嘉嘉手工雪饼' },
    ],
  },
  {
    mapId: 'zhongshan',
    city: '中山',
    province: '广东',
    title: '地方很散，但小馆子不错',
    description: '中山不太适合硬凑一条路线，更适合按当天所在区域，从地图里挑附近的点。',
    tags: ['粤菜', '小馆子', '咖啡'],
    placeCount: 6,
    highlights: [
      {
        name: '孖宝庄园',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%B8%AD%E5%B1%B1%E5%B8%82%E5%8D%97%E5%92%8C%E4%B8%9C%E8%B7%AF696%E5%8F%B7&coordinate=22.693626%2C113.321493&name=%E5%AD%96%E5%AE%9D%E5%BA%84%E5%9B%AD&_provider=57879',
      },
      {
        name: '红日饭店',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%B8%AD%E5%B1%B1%E5%B8%82%E8%A3%95%E9%9A%86%E4%B8%89%E8%B7%AF37%E5%8F%B7&coordinate=22.616023%2C113.304938&name=%E7%BA%A2%E6%97%A5%E9%A5%AD%E5%BA%97&_provider=57879',
      },
      {
        name: '55 Coffee & Bakery',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%B8%AD%E5%B1%B1%E5%B8%82%E8%8A%B1%E5%9B%AD%E6%96%B0%E6%9D%91109%E5%8F%B7%E5%9C%B0%E4%B8%8B&coordinate=22.5159%2C113.384282&name=55+Coffee+%26+Bakery&_provider=57879',
      },
    ],
  },
  {
    mapId: 'anqing',
    city: '安庆',
    province: '安徽',
    title: '路上的歇脚城市',
    description: '更适合路过停一晚，吃肉圆、煎饺、水饺，再找一家咖啡坐一下。',
    tags: ['歇脚', '咖啡', '煎饺'],
    placeCount: 5,
    highlights: [
      {
        name: '十七咖啡',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%AE%89%E5%BE%BD%E7%9C%81%E5%AE%89%E5%BA%86%E5%B8%82%E8%BF%8E%E6%B1%9F%E5%8C%BA%E5%AE%9C%E5%9F%8E%E8%B7%AF%E4%B8%8E%E8%8F%B1%E6%B9%96%E5%8D%97%E8%B7%AF%E4%BA%A4%E5%8F%89%E5%8F%A3%E8%A5%BF%E5%8D%9780%E7%B1%B3&coordinate=30.512966%2C117.051688&name=%E5%8D%81%E4%B8%83%E5%92%96%E5%95%A1&_provider=57879',
      },
      {
        name: '北正街肉圆',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%AE%89%E5%BE%BD%E7%9C%81%E5%AE%89%E5%BA%86%E5%B8%82%E5%A4%A7%E8%A7%82%E5%8C%BA%E5%8C%97%E6%AD%A3%E8%A1%9736%E5%8F%B7&coordinate=30.512635%2C117.039027&name=%281988%E5%B9%B4%E8%80%81%E5%BA%97%29%E5%8C%97%E6%AD%A3%E8%A1%97%E7%AC%AC%E4%B8%80%E5%AE%B6%E8%82%89%E5%9C%86&_provider=57879',
      },
      {
        name: '胡二煎饺烧烤',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E5%AE%89%E5%BE%BD%E7%9C%81%E5%AE%89%E5%BA%86%E5%B8%82%E5%A4%A7%E8%A7%82%E5%8C%BA%E7%9F%B3%E5%8C%96%E5%A4%A7%E6%B9%96%E5%A4%96%E5%A4%A9%E6%A1%A59%E5%8F%B7%E9%97%A8%E9%9D%A2&coordinate=30.529099%2C117.045205&name=%E8%83%A1%E4%BA%8C%E7%85%8E%E9%A5%BA%E7%83%A7%E7%83%A4&_provider=57879',
      },
    ],
  },
  {
    mapId: 'haikou',
    city: '海口',
    province: '海南',
    title: '老海口风味里有很多好吃的',
    description: '咖啡、面包、虾焖虾面、盐焗鸡都值得认真吃，不要只按新不新来判断。',
    tags: ['咖啡', '盐焗鸡', '老海口'],
    placeCount: 6,
    highlights: [
      {
        name: 'Lei² Café',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E6%B5%B7%E5%8D%97%E7%9C%81%E6%B5%B7%E5%8F%A3%E5%B8%82%E9%BE%99%E5%8D%8E%E5%8C%BA%E5%A4%A7%E5%90%8C%E8%B7%AF8%E5%8F%B7107%28%E5%90%89%E7%A5%A5%E9%9D%A2%E5%8C%85%E8%BF%99%E4%B8%80%E6%8E%92%E7%9A%84%E9%93%BA%E9%9D%A2%29&coordinate=20.035558%2C110.339995&name=Lei%C2%B2+Caf%C3%A9&_provider=57879',
      },
      {
        name: '忆膳好虾焖虾面',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E6%B5%B7%E5%8D%97%E7%9C%81%E6%B5%B7%E5%8F%A3%E5%B8%82%E9%BE%99%E5%8D%8E%E5%8C%BA%E4%B9%89%E9%BE%99%E8%B7%AF%E9%BE%99%E6%98%86%E4%B8%8B%E6%9D%91336%E5%8F%B7&coordinate=20.026757%2C110.333166&name=%E5%BF%86%E8%86%B3%E5%A5%BD%E8%99%BE%E7%84%96%E8%99%BE%E9%9D%A2%28%E4%B9%89%E9%BE%99%E5%90%8E%E8%B7%AF%E5%BA%97%29&_provider=57879',
      },
      {
        name: '佳基盐焗鸡',
        appleMapsUrl:
          'https://maps.apple.com/place?address=%E4%B8%AD%E5%9B%BD%E6%B5%B7%E5%8D%97%E7%9C%81%E6%B5%B7%E5%8F%A3%E5%B8%82%E9%BE%99%E5%8D%8E%E5%8C%BA%E4%B9%89%E9%BE%99%E8%A5%BF%E8%B7%AF10%E5%8F%B7%E5%B0%8F%E5%8C%BA%E6%B2%BF%E8%A1%9710%E5%8F%B7%E9%93%BA%E9%9D%A2&coordinate=20.027337%2C110.335906&name=%E4%BD%B3%E5%9F%BA%E7%9B%90%E7%84%97%E9%B8%A1&_provider=57879',
      },
    ],
  },
]

export function getFoodMapPlaceCount(mapId: string): number | undefined {
  return foodMapPlaceCounts[mapId]
}
