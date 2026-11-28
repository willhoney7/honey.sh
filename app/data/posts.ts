import type { PostTag } from './post-tags.ts';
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
	html: string;
};

export type PostsPage = {
	currentPage: number;
	posts: PostSummary[];
	selectedTag?: PostTag;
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

	let { project, ...rest } = post;
	return { ...rest, project: project ?? undefined };
}

/** Posts for a project card, newest first: posts whose frontmatter has `project: <id>`. */
export function getPostsForProject(
	project: Project,
	allPosts: PostSummary[] = getSortedPostsData()
): PostSummary[] {
	return allPosts.filter((post) => post.project === project.id);
}

export function getPostsPage(page: number, selectedTag?: PostTag): PostsPage | undefined {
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
		totalPages,
	};
}
