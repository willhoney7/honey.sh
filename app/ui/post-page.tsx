import type { Handle } from 'remix/ui';

import type { PostData } from '../data/posts.ts';
import { getProject } from '../data/projects.ts';
import { routes } from '../routes.ts';
import { Date } from './date.tsx';
import { Document } from './document.tsx';
import { PostTags } from './post-tags.tsx';
import { SiteLayout } from './site-layout.tsx';

export function PostPage(handle: Handle<{ postData: PostData }>) {
	return () => {
		let { postData } = handle.props;
		let project = postData.project ? getProject(postData.project) : undefined;

		return (
			<Document
				description="A blog post by Will Honey"
				path={routes.posts.show.href({ id: postData.id })}
				socialType="article"
				title={postData.title}
			>
				<SiteLayout section="blog">
					<article>
						<div className="mb-6">
							<a className="text-sm font-medium" href={routes.blog.href()}>
								← Back to blog
							</a>
						</div>
						<h1 className="my-4 font-display text-4xl leading-[1.15] font-semibold tracking-tight sm:text-[2.6rem]">
							{postData.title}
						</h1>
						<div className="flex flex-wrap items-center gap-2 text-sm text-muted">
							<Date dateString={postData.date} />
							<span aria-hidden="true" className="opacity-50">
								·
							</span>
							<PostTags tags={postData.tags} />
						</div>
						{project ? (
							<p className="mt-3 mb-0 text-sm text-muted">
								Part of{' '}
								<a href={`${routes.projects.href()}#${project.id}`}>
									{project.name}
								</a>
							</p>
						) : null}
						<div className="prose mt-8 max-w-none" innerHTML={postData.html} />
					</article>
				</SiteLayout>
			</Document>
		);
	};
}
