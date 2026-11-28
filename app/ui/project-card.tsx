import type { Handle } from 'remix/ui';

import type { PostSummary } from '../data/posts.ts';
import type { Project, ProjectGradient, ProjectStatus } from '../data/projects.ts';
import { routes } from '../routes.ts';

const cardClassNames =
	'overflow-hidden rounded-2xl bg-surface shadow-sm shadow-[rgb(60_30_60/0.06)] ring-1 ring-line backdrop-blur-sm';

/** The full card on /projects: a gradient banner with the icon and name, then the pitch and posts. */
export function ProjectCard(handle: Handle<{ posts: PostSummary[]; project: Project }>) {
	return () => {
		let { posts, project } = handle.props;

		return (
			<article className={cardClassNames} id={project.id}>
				<a
					className={`flex h-32 items-end p-5 text-white gradient-canvas hover:no-underline ${gradientClassNames[project.gradient]}`}
					href={project.url}
					rel="noreferrer noopener"
					target="_blank"
				>
					<div className="flex items-center gap-4">
						{project.icon ? (
							<ProjectIcon className="size-14" src={project.icon} />
						) : null}
						<h2 className="m-0 font-display text-2xl leading-tight font-semibold tracking-tight">
							{project.name}
							<span aria-hidden="true" className="ml-1.5 text-lg opacity-80">
								↗
							</span>
						</h2>
					</div>
				</a>
				<div className="p-5">
					<div className="flex items-start justify-between gap-4">
						<p className="m-0 leading-6">{project.pitch}</p>
						<ProjectStatusBadge status={project.status} />
					</div>
					{posts.length > 0 ? (
						<div className="mt-4 border-t border-line pt-3 text-sm">
							<h3 className="m-0 text-xs font-semibold tracking-wider text-muted uppercase">
								Related posts
							</h3>
							<ul className="mt-1 mb-0 list-none p-0">
								{posts.map((post) => (
									<li className="mt-1.5" key={post.id}>
										<a
											className="font-medium"
											href={routes.posts.show.href({ id: post.id })}
										>
											{post.title}
										</a>
									</li>
								))}
							</ul>
						</div>
					) : null}
				</div>
			</article>
		);
	};
}

/**
 * The home page's card: the project's icon (or a strip of its gradient) beside the name and pitch.
 */
export function CompactProjectCard(handle: Handle<{ project: Project }>) {
	return () => {
		let { project } = handle.props;

		return (
			<article className={`flex items-center ${cardClassNames}`}>
				{project.icon ? (
					<ProjectIcon className="ml-4 size-12" src={project.icon} />
				) : (
					<div
						aria-hidden="true"
						className={`w-16 flex-none self-stretch gradient-canvas ${gradientClassNames[project.gradient]}`}
					/>
				)}
				<div className="min-w-0 flex-1 px-4 py-3">
					<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
						<h3 className="m-0 text-base leading-snug font-semibold">
							<a href={project.url} rel="noreferrer noopener" target="_blank">
								{project.name}
								<span aria-hidden="true" className="ml-1 text-sm">
									↗
								</span>
							</a>
						</h3>
						<ProjectStatusBadge status={project.status} />
					</div>
					<p className="mt-1 mb-0 text-[15px] leading-snug text-muted">{project.pitch}</p>
				</div>
			</article>
		);
	};
}

function ProjectIcon(handle: Handle<{ className: string; src: string }>) {
	return () => {
		let { className, src } = handle.props;

		// Decorative: the project's name sits right beside it.
		return (
			<img
				alt=""
				className={`block flex-none rounded-[22%] shadow-md shadow-[rgb(40_20_40/0.25)] ${className}`}
				src={src}
			/>
		);
	};
}

function ProjectStatusBadge(handle: Handle<{ status: ProjectStatus }>) {
	return () => {
		let { status } = handle.props;

		return (
			<span
				className={`inline-flex flex-none items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusClassNames[status]}`}
			>
				{status}
			</span>
		);
	};
}

const gradientClassNames = {
	ember: 'gradient-ember',
	lagoon: 'gradient-lagoon',
	ocean: 'gradient-ocean',
	sunset: 'gradient-sunset',
} satisfies Record<ProjectGradient, string>;

const statusClassNames = {
	live: 'bg-emerald-500/10 text-emerald-800 ring-emerald-600/25 dark:bg-emerald-400/15 dark:text-emerald-100 dark:ring-emerald-300/30',
	beta: 'bg-amber-500/10 text-amber-800 ring-amber-600/25 dark:bg-amber-400/15 dark:text-amber-100 dark:ring-amber-300/30',
	retired: 'bg-ink/5 text-muted ring-line',
} satisfies Record<ProjectStatus, string>;
