// Projects shown on /projects and the home page.
//
// This file is plain data with no imports, so `scripts/build-posts.ts` can read it to validate the
// `project:` frontmatter field on posts.

export const projectStatuses = ['live', 'beta', 'retired'] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

/** The onrepeatstats share backgrounds, reused as each project card's colour. */
export type ProjectGradient = 'ember' | 'lagoon' | 'ocean' | 'sunset';

export type Project = {
	/** Stable id. Used as the `project:` value in post frontmatter and as the card's anchor. */
	id: string;
	name: string;
	/** One line. Shown on the card. */
	pitch: string;
	status: ProjectStatus;
	gradient: ProjectGradient;
	/** Outside URL for the project itself. */
	url: string;
	/**
	 * Extra post ids to list on the card. Posts with `project: <id>` in their frontmatter are
	 * listed automatically, so this is only for posts that mention the project in passing. Ids
	 * that don't match a published post are skipped.
	 */
	relatedPostIds?: readonly string[];
};

const projectData = [
	{
		id: 'onrepeatstats',
		name: 'onrepeatstats.com',
		// TODO(Will): replace with the real one-line pitch.
		pitch: 'TODO: one-line pitch for onrepeatstats.com',
		// TODO(Will): confirm status (live, beta or retired).
		status: 'beta',
		gradient: 'sunset',
		url: 'https://onrepeatstats.com',
		relatedPostIds: ['why-im-building-onrepeatstats'],
	},
] as const satisfies readonly Project[];

export type ProjectId = (typeof projectData)[number]['id'];

export const projects: readonly Project[] = projectData;

export function isProjectId(value: string): value is ProjectId {
	return projects.some((project) => project.id === value);
}

export function getProject(id: string): Project | undefined {
	return projects.find((project) => project.id === id);
}
