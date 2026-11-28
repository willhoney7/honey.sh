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
					<section className="prose prose-lg mx-auto max-w-[34rem] text-center text-pretty">
						<p className="mt-0">
							Hi! 👋 I work where engineering, product, and design meet, and I'm
							happiest shipping things people love to use.
						</p>
						<p>
							I've been building software since{' '}
							<a href={routes.posts.show.href({ id: 'my-webos-journey' })}>
								the webOS days
							</a>
							, and now I'm the CTO at{' '}
							<a href="https://ori.io" target="_blank">
								Operational Results
							</a>
							.
						</p>
						<p>
							I live in Kansas City with my wife, three little girls, and a dog named{' '}
							<a href={routes.winston.href()}>Winston</a>.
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
