import type { BlogPost } from '@/types/blog'
import matter from 'gray-matter'
import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: true,
})

const rawModules = import.meta.glob<{ default: string }>('/content/*.md', {
  eager: true,
})

const parsedPosts: BlogPost[] = Object.entries(rawModules).map(([filePath, mod]) => {
  const { data, content: mdBody } = matter(mod.default)
  const slug = filePath.replace('/content/', '').replace('.md', '')
  return {
    slug,
    title: data.title || slug,
    date: data.date ? new Date(data.date) : new Date(),
    tags: data.tags || [],
    excerpt: data.excerpt || '',
    draft: data.draft === true,
    contentRaw: mdBody,
    contentHtml: marked.parse(mdBody) as string,
  }
})

export const allPosts: BlogPost[] = parsedPosts
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.getTime() - a.date.getTime())

export const postsBySlug: Record<string, BlogPost> = Object.fromEntries(
  allPosts.map((p) => [p.slug, p])
)

export const allTags: { tag: string; count: number }[] = (() => {
  const tagMap = new Map<string, number>()
  for (const post of allPosts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
    }
  }
  return [...tagMap.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
})()
