import { allPosts, postsBySlug, allTags } from '@/utils/markdown'

export function usePosts() {
  return {
    allPosts,
    postsBySlug,
    allTags,
  }
}
