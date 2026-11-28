import type { Handle } from 'remix/ui';

import type { PostSummary } from '../data/posts.ts';
import { routes } from '../routes.ts';
import { Date } from './date.tsx';
import { PostTags } from './post-tags.tsx';

export function PostList(handle: Handle<{ posts: PostSummary[] }>) {
	return () => {
		let { posts } = handle.props;

		return (
			<ul className="m-0 list-none p-0">
				{posts.map(({ id, date, tags, title }) => (
					<li className="mb-7" key={id}>
						<a
							className="font-display text-[1.35rem] leading-snug font-semibold tracking-tight text-ink decoration-accent/50 hover:text-accent"
							href={routes.posts.show.href({ id })}
						>
							{title}
						</a>
						<div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted">
							<Date dateString={date} />
							<span aria-hidden="true" className="opacity-50">
								·
							</span>
							<PostTags tags={tags} />
						</div>
					</li>
				))}
			</ul>
		);
	};
}
