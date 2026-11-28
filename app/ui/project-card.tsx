import type { Handle } from 'remix/ui';

import type { PostSummary } from '../data/posts.ts';
import type { Project, ProjectStatus } from '../data/projects.ts';
import { routes } from '../routes.ts';

export function ProjectCard(
	handle: Handle<{ compact?: boolean; posts: PostSummary[]; project: Project }>
) {
	return () => {
		let { compact = false, posts, project } = handle.props;

		return (
			<article
				className="rounded-xl border border-neutral-200 p-5 dark:border-sky-800 dark:bg-sky-900/40"
				id={compact ? undefined : project.id}
			>
				<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
					<h3 className="m-0 text-lg leading-snug font-bold">
						<a href={project.url} rel="noreferrer noopener" target="_blank">
							{project.name}
							<span aria-hidden="true" className="ml-1 text-sm">
								↗
							</span>
						</a>
					</h3>
					<ProjectStatusBadge status={project.status} />
				</div>
				<p className="mt-2 mb-0 text-neutral-600 dark:text-sky-100/80">{project.pitch}</p>
				{!compact && posts.length > 0 ? (
					<div className="mt-4 border-t border-neutral-200 pt-3 text-sm dark:border-sky-800">
						<h4 className="m-0 font-semibold text-neutral-500 dark:text-sky-200/70">
							Related posts
						</h4>
						<ul className="mt-1 mb-0 list-none p-0">
							{posts.map((post) => (
								<li className="mt-1" key={post.id}>
									<a href={routes.posts.show.href({ id: post.id })}>
										{post.title}
									</a>
								</li>
							))}
						</ul>
					</div>
				) : null}
			</article>
		);
	};
}

function ProjectStatusBadge(handle: Handle<{ status: ProjectStatus }>) {
	return () => {
		let { status } = handle.props;

		return (
			<span
				className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusClassNames[status]}`}
			>
				{status}
			</span>
		);
	};
}

const statusClassNames = {
	live: 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-100 dark:ring-emerald-700',
	beta: 'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-900/60 dark:text-amber-100 dark:ring-amber-700',
	retired:
		'bg-neutral-100 text-neutral-600 ring-neutral-300 dark:bg-sky-900 dark:text-sky-200/70 dark:ring-sky-700',
} satisfies Record<ProjectStatus, string>;
