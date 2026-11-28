import type { Handle, RemixNode } from 'remix/ui';

import type { PostSummary } from '../data/posts.ts';
import type { Project } from '../data/projects.ts';
import { routes } from '../routes.ts';
import { Document, siteTitle } from './document.tsx';
import { PostList } from './post-list.tsx';
import { CompactProjectCard } from './project-card.tsx';
import { SiteLayout } from './site-layout.tsx';

export function HomePage(
	handle: Handle<{ featuredProjects: readonly Project[]; recentPosts: PostSummary[] }>
) {
	return () => {
		let { featuredProjects, recentPosts } = handle.props;

		return (
			<Document path={routes.home.href()} title={siteTitle}>
				<SiteLayout home section="home">
					<section className="prose prose-lg mx-auto max-w-[34rem] text-center text-balance">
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
									<CompactProjectCard key={project.id} project={project} />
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
						<div className="grid gap-4 text-[16px] sm:grid-cols-2">
							<div className="rounded-2xl bg-surface p-4 ring-1 ring-line backdrop-blur-sm">
								<h3 className="m-0 mb-1 font-display text-lg font-semibold">
									Favorite tools
								</h3>
								<p className="m-0 text-muted">
									TanStack Start, TypeScript, Rust, Tailwind, and Drizzle.
								</p>
							</div>
							<div className="rounded-2xl bg-surface p-4 ring-1 ring-line backdrop-blur-sm">
								<h3 className="m-0 mb-1 font-display text-lg font-semibold">
									Off the clock
								</h3>
								<p className="m-0 text-muted">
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

					<p className="mt-14 mb-0 text-center text-sm text-muted">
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
			<section className="mt-14">
				<div className="mb-5 flex items-baseline justify-between gap-4 border-b border-line pb-2">
					<h2 className="m-0 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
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
