import { defineCollection, z } from 'astro:content'
import type { CollectionConfig } from 'astro:content'
import type { ZodType, ZodTypeDef } from 'astro/zod'

type PostsFrontmatter = {
  title: string
  published: Date
  draft: boolean
  description: string
  image: string
  tags: string[]
  category: string
  lang: string
  prevTitle: string
  prevSlug: string
  nextTitle: string
  nextSlug: string
}

type PostsFrontmatterInput = {
  title: string
  published: Date
  draft?: boolean
  description?: string
  image?: string
  tags?: string[]
  category?: string
  lang?: string
  prevTitle?: string
  prevSlug?: string
  nextTitle?: string
  nextSlug?: string
}

const postsSchema: ZodType<
  PostsFrontmatter,
  ZodTypeDef,
  PostsFrontmatterInput
> = z.object({
  title: z.string(),
  published: z.date(),
  draft: z.boolean().optional().default(false),
  description: z.string().optional().default(''),
  image: z.string().optional().default(''),
  tags: z.array(z.string()).optional().default([]),
  category: z.string().optional().default(''),
  lang: z.string().optional().default(''),

  /* For internal use */
  prevTitle: z.string().default(''),
  prevSlug: z.string().default(''),
  nextTitle: z.string().default(''),
  nextSlug: z.string().default(''),
})

const postsCollection: CollectionConfig<typeof postsSchema> = defineCollection({
  schema: postsSchema,
})
export const collections: { posts: typeof postsCollection } = {
  posts: postsCollection,
}
