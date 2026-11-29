import { isPostTag, postTags, type PostTag } from '../app/data/post-tags.ts';
import { isProjectId, projects, type ProjectId } from '../app/data/projects.ts';

export type PostMetadata = {
	date: string;
	/** Summary for search results and link previews. */
	description: string | null;
	/** Link-preview image: a path under public/, ideally 1200 × 630. */
	image: { alt: string; path: string } | null;
	project: ProjectId | null;
	tags: PostTag[];
	title: string;
};

/**
 * Validates a post's frontmatter. Optional `description`, `image` and `imageAlt` set the
 * post's link preview. `project: <id>` links the post to a card in
 * app/data/projects.ts and adds the `project` tag, so it also shows under that blog filter.
 */
export function readPostMetadata(data: Record<string, unknown>, filePath: string): PostMetadata {
	let {
		date,
		description = null,
		image = null,
		imageAlt = null,
		project = null,
		tags,
		title,
	} = data;
	if (!date || typeof date !== 'string') throw new Error(`Missing date in ${filePath}`);
	if (!title || typeof title !== 'string') throw new Error(`Missing title in ${filePath}`);
	if (!Array.isArray(tags) || !tags.every(isPostTag)) {
		let names = postTags.map((tag) => `"${tag}"`).join(', ');
		throw new Error(`Tags in ${filePath} must be an array containing only ${names}`);
	}
	if (project !== null && (typeof project !== 'string' || !isProjectId(project))) {
		let ids = projects.map((project) => `"${project.id}"`).join(', ');
		throw new Error(`Project in ${filePath} must be one of ${ids} (from app/data/projects.ts)`);
	}
	if (description !== null && (typeof description !== 'string' || !description.trim())) {
		throw new Error(`Description in ${filePath} must be a non-empty string`);
	}
	if (image !== null) {
		if (typeof image !== 'string' || !/^\/.+\.(png|jpe?g)$/i.test(image)) {
			throw new Error(`Image in ${filePath} must be a /path to a .png or .jpg under public/`);
		}
		if (typeof imageAlt !== 'string' || !imageAlt.trim()) {
			throw new Error(`Image in ${filePath} needs an imageAlt`);
		}
	}
	let postTagList: PostTag[] = [...tags];
	if (project !== null && !postTagList.includes('project')) postTagList.push('project');

	return {
		date,
		description,
		image: image === null ? null : { alt: imageAlt as string, path: image },
		project,
		tags: postTagList,
		title,
	};
}
