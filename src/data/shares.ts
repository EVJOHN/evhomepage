export type ShareKind = 'music' | 'film' | 'painting' | 'thing'

export type ShareItem = {
  title: string
  subtitle: string
  kind: ShareKind
  note: string
  tags: string[]
  href?: string
}

export const shareItems: ShareItem[] = [
  {
    title: '会一直放着的歌',
    subtitle: '音乐',
    kind: 'music',
    note: '有些歌不是拿来分析的，就是洗澡、走路、发呆的时候会自己回来。',
    tags: ['循环', '走路听', '不写乐评'],
    href: '/shares/music/',
  },
]
