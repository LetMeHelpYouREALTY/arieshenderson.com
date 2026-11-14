export type RSSBlogItem = {
  id: number
  title: string
  paragraph: string
  image: string
  author: {
    name: string
    image: string
    designation: string
  }
  tags: string[]
  publishDate: string
  link: string
}

// The Keeping Current Matters articles were removed on 2026-11-14: their terms
// allow them on a website only during a paid membership, which has ended.
// Dr. Jan's own local market posts will replace them once she approves them.
export async function fetchRSSFeed(): Promise<RSSBlogItem[]> {
  return []
}
