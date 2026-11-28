import type { Handle, RemixNode } from 'remix/ui';

import type { PostSummary } from '../data/posts.ts';
import type { Project } from '../data/projects.ts';
import { routes } from '../routes.ts';
import { Document, siteTitle } from './document.tsx';
import { PostList } from './post-list.tsx';
import { ProjectCard } from './project-card.tsx';
import { SiteLayout } from './site-layout.tsx';

export function HomePage(
	handle: Handle<{ featuredProjects: readonly Project[]; recentPosts: PostSummary[] }>
) {
	return () => {
		let { featuredProjects, recentPosts } = handle.props;

		return (
			<Document path={routes.home.href()} title={siteTitle}>
				<SiteLayout home section="home">
					<section className="prose prose-lg prose-neutral max-w-none text-center prose-a:text-red-800 dark:prose-invert dark:prose-a:text-sky-300">
						<p className="mt-0">
							Hi! 👋 I sit at the intersection of engineering, product, and design,
							with a focus on excellent user experiences and pragmatism.
						</p>
						<p>
							I'm the CTO at{' '}
							<a href="https://ori.io" target="_blank">
								Operational Results
							</a>{' '}
							and live in Kansas City with my wife, three little girls, and a dog
							named <a href={routes.winston.href()}>Winston</a>. I got my start{' '}
							<a href={routes.posts.show.href({ id: 'my-webos-journey' })}>
								making webOS apps
							</a>{' '}
							15+ years ago.
						</p>
					</section>

					{featuredProjects.length > 0 ? (
						<HomeSection
							href={routes.projects.href()}
							linkLabel="All projects"
							title="Projects"
						>
							<div
								className={`grid gap-4 ${featuredProjects.length > 1 ? 'sm:grid-cols-2' : ''}`}
							>
								{featuredProjects.map((project) => (
									<ProjectCard
										compact
										key={project.id}
										posts={[]}
										project={project}
									/>
								))}
							</div>
						</HomeSection>
					) : null}

					<HomeSection
						href={routes.blog.href()}
						linkLabel="All posts"
						title="Recent posts"
					>
						<PostList posts={recentPosts} />
					</HomeSection>

					<HomeSection title="Lately">
						<div className="grid gap-x-8 gap-y-4 text-[16px] sm:grid-cols-2">
							<div>
								<h3 className="m-0 mb-1 font-semibold">Favorite tools</h3>
								<p className="m-0 text-neutral-600 dark:text-sky-100/80">
									TanStack Start, TypeScript, Rust, Tailwind, and Drizzle.
								</p>
							</div>
							<div>
								<h3 className="m-0 mb-1 font-semibold">Off the clock</h3>
								<p className="m-0 text-neutral-600 dark:text-sky-100/80">
									Music (and{' '}
									<a href="https://stats.fm/user/will7?range=lifetime">
										obsessively tracking it
									</a>
									), pickleball since I got too old for Ultimate, and introducing
									my kids to Pokémon Fire Red.
								</p>
							</div>
						</div>
					</HomeSection>

					<p className="mt-12 mb-0 text-center text-sm text-neutral-500 dark:text-sky-200/70">
						Welcome to the fifth iteration of my{' '}
						<a href={routes.aboutWebsite.href()}>website</a>.
					</p>
				</SiteLayout>
			</Document>
		);
	};
}

function HomeSection(
	handle: Handle<{ children?: RemixNode; href?: string; linkLabel?: string; title: string }>
) {
	return () => {
		let { children, href, linkLabel, title } = handle.props;

		return (
			<section className="mt-12">
				<div className="mb-4 flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-2 dark:border-sky-800">
					<h2 className="m-0 text-sm font-semibold tracking-wider text-neutral-500 uppercase dark:text-sky-200/70">
						{title}
					</h2>
					{href && linkLabel ? (
						<a className="text-sm font-medium" href={href}>
							{linkLabel} →
						</a>
					) : null}
				</div>
				{children}
			</section>
		);
	};
}
