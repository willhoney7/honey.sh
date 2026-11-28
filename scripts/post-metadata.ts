import { isPostTag, postTags, type PostTag } from '../app/data/post-tags.ts';
import { isProjectId, projects, type ProjectId } from '../app/data/projects.ts';

export type PostMetadata = {
	date: string;
	project: ProjectId | null;
	tags: PostTag[];
	title: string;
};

/**
 * Validates a post's frontmatter. `project: <id>` links the post to a card in
 * app/data/projects.ts and adds the `project` tag, so it also shows under that blog filter.
 */
export function readPostMetadata(data: Record<string, unknown>, filePath: string): PostMetadata {
	let { date, project = null, tags, title } = data;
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
	let postTagList: PostTag[] = [...tags];
	if (project !== null && !postTagList.includes('project')) postTagList.push('project');

	return { date, project, tags: postTagList, title };
}
