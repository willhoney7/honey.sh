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
						<h1 className="my-4 text-[2rem] leading-[1.3] font-extrabold">Projects</h1>
						<p className="mb-8 text-neutral-600 dark:text-sky-100/80">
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
