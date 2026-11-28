import type { Handle } from 'remix/ui';

import type { PostSummary } from '../data/posts.ts';
import type { Project } from '../data/projects.ts';
import { routes } from '../routes.ts';
import { Document } from './document.tsx';
import { ProjectCard } from './project-card.tsx';
import { SiteLayout } from './site-layout.tsx';

export type ProjectWithPosts = { posts: PostSummary[]; project: Project };

export function ProjectsPage(handle: Handle<{ projects: ProjectWithPosts[] }>) {
	return () => {
		let { projects } = handle.props;

		return (
			<Document
				description="Things Will Honey is building, or has built"
				path={routes.projects.href()}
				title="Projects"
			>
				<SiteLayout section="projects">
					<section>
						<h1 className="mt-2 mb-3 font-display text-4xl font-semibold tracking-tight">
							Projects
						</h1>
						<p className="mb-8 text-muted">
							Things I'm building on the side, or have built.
						</p>
						<div className="flex flex-col gap-5">
							{projects.map(({ posts, project }) => (
								<ProjectCard key={project.id} posts={posts} project={project} />
							))}
						</div>
					</section>
				</SiteLayout>
			</Document>
		);
	};
}
