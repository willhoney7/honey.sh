import type { Handle, RemixNode } from 'remix/ui';

import { routes } from '../routes.ts';

type SiteSection = 'blog' | 'home' | 'projects';

export function SiteLayout(
	handle: Handle<{ children?: RemixNode; home?: boolean; section?: SiteSection }>
) {
	return () => {
		let { children, home = false, section } = handle.props;

		return (
			<>
				<PrimaryNavigation section={section} />
				<div className="mx-auto mt-10 mb-20 max-w-[38rem] px-4 text-[17px] leading-7">
					<header className="flex flex-col items-center">
						{home ? (
							<>
								<Avatar size="large" />
								<h1 className="mt-5 mb-4 font-display text-5xl leading-none font-semibold tracking-tight sm:text-6xl">
									Will Honey
								</h1>
							</>
						) : (
							<>
								<a aria-label="Home" href="/">
									<Avatar size="small" />
								</a>
								<p className="mt-3 mb-6 font-display text-2xl font-semibold tracking-tight">
									<a className="text-ink hover:no-underline" href="/">
										Will Honey
									</a>
								</p>
							</>
						)}
					</header>
					<main className="min-h-[500px]">{children}</main>
					<SiteFooter />
				</div>
			</>
		);
	};
}

function Avatar(handle: Handle<{ size: 'large' | 'small' }>) {
	return () => {
		let large = handle.props.size === 'large';

		return (
			<span
				className={`block rounded-full ring-sunset shadow-lg shadow-[rgb(150_52_120/0.2)] ${large ? 'p-1' : 'p-[3px]'}`}
			>
				<img
					alt="Will Honey with wife in 2024"
					className={`block rounded-full border-2 border-page object-cover ${large ? 'size-32' : 'size-20'}`}
					src="/images/me_2024_alt.jpg"
				/>
			</span>
		);
	};
}

function PrimaryNavigation(handle: Handle<{ section?: SiteSection }>) {
	return () => {
		let { section } = handle.props;

		return (
			<nav
				aria-label="Primary navigation"
				className="sticky top-0 z-50 border-b border-line bg-nav text-sm backdrop-blur-md"
			>
				<div className="mx-auto flex max-w-[38rem] gap-7 px-4 py-3.5">
					<NavigationLink
						active={section === 'home'}
						href={routes.home.href()}
						label="Home"
					/>
					<NavigationLink
						active={section === 'blog'}
						href={routes.blog.href()}
						label="Blog"
					/>
					<NavigationLink
						active={section === 'projects'}
						href={routes.projects.href()}
						label="Projects"
					/>
				</div>
			</nav>
		);
	};
}

function NavigationLink(handle: Handle<{ active: boolean; href: string; label: string }>) {
	return () => {
		let { active, href, label } = handle.props;

		return (
			<a
				aria-current={active ? 'page' : undefined}
				className={`font-medium underline-offset-[6px] ${
					active
						? 'text-ink underline decoration-accent decoration-2'
						: 'text-muted hover:text-ink hover:no-underline'
				}`}
				href={href}
			>
				{label}
			</a>
		);
	};
}

function SiteFooter() {
	return () => (
		<footer className="mt-16 border-t border-line pt-6">
			<nav
				aria-label="Site"
				className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium"
			>
				<a
					className="text-muted hover:text-ink hover:no-underline"
					href={routes.blog.href()}
				>
					Blog
				</a>
				<a
					className="text-muted hover:text-ink hover:no-underline"
					href={routes.projects.href()}
				>
					Projects
				</a>
				<a
					className="text-muted hover:text-ink hover:no-underline"
					href={routes.aboutWebsite.href()}
				>
					About this site
				</a>
			</nav>
			<SocialLinks />
		</footer>
	);
}

function SocialLinks() {
	return () => (
		<div className="flex justify-center gap-x-4 [&_a]:opacity-60 [&_a]:transition-opacity [&_a:hover]:opacity-100 [&_img]:size-8 dark:[&_img]:invert">
			<a href="https://twitter.com/tibfib" target="_blank" rel="noreferrer noopener">
				<img alt="@Tibfib on Twitter" src="/images/social/iconmonstr-twitter.png" />
			</a>
			<a href="mailto:hi@honey.sh" target="_blank" rel="noreferrer noopener">
				<img alt="Email hi@honey.sh" src="/images/social/iconmonstr-email.png" />
			</a>
			<a
				href="https://www.linkedin.com/in/will-honey/"
				target="_blank"
				rel="noreferrer noopener"
			>
				<img alt="Will Honey on LinkedIn" src="/images/social/iconmonstr-linkedin.png" />
			</a>
			<a href="https://github.com/willhoney7" target="_blank" rel="noreferrer noopener">
				<img alt="@willhoney7 on Github" src="/images/social/iconmonstr-github.png" />
			</a>
			<a href="https://onrepeatstats.com/u/will" target="_blank" rel="noreferrer noopener">
				<img alt="Will's listening on OnRepeat" src="/images/social/onrepeatstats.svg" />
			</a>
		</div>
	);
}
