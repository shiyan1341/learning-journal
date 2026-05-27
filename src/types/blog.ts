export interface BlogPost {
  slug: string
  title: string
  date: Date
  tags: string[]
  excerpt: string
  draft: boolean
  contentRaw: string
  contentHtml: string
}
