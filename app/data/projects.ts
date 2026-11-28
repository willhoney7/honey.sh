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
	/** One line, shown on the card. */
	pitch: string;
	status: ProjectStatus;
	gradient: ProjectGradient;
	/** Square app icon under public/, drawn with rounded corners. */
	icon?: string;
	/** Outside URL for the project itself. */
	url: string;
};

// Posts link to a project with `project: <id>` in their frontmatter. The card lists them, and the
// post links back to the card.

const projectData = [
	{
		id: 'onrepeatstats',
		name: 'OnRepeatStats.com',
		pitch: 'Your entire listening history from Spotify, Apple Music and Last.fm, in one beautiful app.',
		status: 'live',
		gradient: 'sunset',
		icon: '/images/projects/onrepeatstats.svg',
		url: 'https://onrepeatstats.com',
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
