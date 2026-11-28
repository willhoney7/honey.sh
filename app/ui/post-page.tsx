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
							<a href={routes.blog.href()}>← Back to blog</a>
						</div>
						<h1 className="my-4 text-[2rem] leading-[1.3] font-extrabold">
							{postData.title}
						</h1>
						<div className="flex flex-wrap items-center gap-2 text-sm text-neutral-500 dark:text-sky-200/70">
							<Date dateString={postData.date} />
							<span aria-hidden="true" className="text-neutral-300 dark:text-sky-700">
								·
							</span>
							<PostTags tags={postData.tags} />
						</div>
						{project ? (
							<p className="mt-3 mb-0 text-sm text-neutral-600 dark:text-sky-100/80">
								Part of{' '}
								<a href={`${routes.projects.href()}#${project.id}`}>
									{project.name}
								</a>
							</p>
						) : null}
						<div
							className="prose prose-neutral mt-8 max-w-none prose-a:text-red-800 dark:prose-invert dark:prose-a:text-sky-300"
							innerHTML={postData.html}
						/>
					</article>
				</SiteLayout>
			</Document>
		);
	};
}
