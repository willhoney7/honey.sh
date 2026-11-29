import { postTags, type PostTag } from './post-tags.ts';
import { posts } from './posts.generated.ts';
import type { Project, ProjectId } from './projects.ts';

export { isPostTag, postTags, type PostTag } from './post-tags.ts';

export type PostSummary = {
	id: string;
	date: string;
	tags: readonly PostTag[];
	title: string;
	project?: ProjectId;
};

export type PostData = PostSummary & {
	/** Summary for search results and link previews. */
	description?: string;
	html: string;
	/** Link-preview image, with its size read at build time. */
	socialImage?: { alt: string; height: number; path: string; width: number };
};

export type PostsPage = {
	currentPage: number;
	posts: PostSummary[];
	selectedTag?: PostTag;
	/** Tags at least one post has, for the filters. */
	tags: PostTag[];
	totalPages: number;
};

export const postsPerPage = 5;

export function getSortedPostsData(): PostSummary[] {
	return posts
		.map(({ id, date, project, tags, title }) => ({
			id,
			date,
			tags: [...tags],
			title,
			project: project ?? undefined,
		}))
		.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostData(id: string): PostData | undefined {
	let post = posts.find((post) => post.id === id);
	if (!post) return undefined;

	let { description, project, socialImage, ...rest } = post;
	return {
		...rest,
		description: description ?? undefined,
		project: project ?? undefined,
		socialImage: socialImage ?? undefined,
	};
}

/** Posts for a project card, newest first: posts whose frontmatter has `project: <id>`. */
export function getPostsForProject(
	project: Project,
	allPosts: PostSummary[] = getSortedPostsData()
): PostSummary[] {
	return allPosts.filter((post) => post.project === project.id);
}

/** The tags at least one post has, in postTags order. */
export function getUsedTags(allPosts: PostSummary[] = getSortedPostsData()): PostTag[] {
	return postTags.filter((tag) => allPosts.some((post) => post.tags.includes(tag)));
}

/** A page of the blog, or undefined for a page out of range or a tag no post has. */
export function getPostsPage(page: number, selectedTag?: PostTag): PostsPage | undefined {
	let tags = getUsedTags();
	if (selectedTag && !tags.includes(selectedTag)) return undefined;

	let allPosts = getSortedPostsData().filter(
		(post) => !selectedTag || post.tags.includes(selectedTag)
	);
	let totalPages = Math.max(1, Math.ceil(allPosts.length / postsPerPage));
	if (!Number.isSafeInteger(page) || page < 1 || page > totalPages) return undefined;

	let start = (page - 1) * postsPerPage;
	return {
		currentPage: page,
		posts: allPosts.slice(start, start + postsPerPage),
		selectedTag,
		tags,
		totalPages,
	};
}
