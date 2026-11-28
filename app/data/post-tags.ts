// The tags a post can have. Plain data with no imports, so `scripts/build-posts.ts` can validate
// frontmatter against it.

export const postTags = ['dev', 'life', 'project'] as const;

export type PostTag = (typeof postTags)[number];

export function isPostTag(value: unknown): value is PostTag {
	return postTags.some((tag) => tag === value);
}
