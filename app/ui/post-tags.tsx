import type { Handle } from 'remix/ui';

import type { PostTag } from '../data/posts.ts';
import { routes } from '../routes.ts';

export function PostTags(handle: Handle<{ tags: readonly PostTag[] }>) {
	return () => {
		let { tags } = handle.props;

		return (
			<span className="inline-flex gap-1.5">
				{tags.map((tag) => (
					<a className={tagClassNames[tag]} href={routes.blogTag.href({ tag })} key={tag}>
						{tag}
					</a>
				))}
			</span>
		);
	};
}

// Indigo, coral and violet from the Sunset gradient.
const baseClassNames =
	'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset transition-colors hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2';

const tagClassNames = {
	dev: `${baseClassNames} bg-[#4a46c4]/10 text-[#3b37a8] ring-[#4a46c4]/25 hover:bg-[#4a46c4]/20 focus-visible:outline-[#4a46c4] dark:bg-[#4a46c4]/25 dark:text-[#d4d2ff] dark:ring-[#8f8cf0]/35`,
	life: `${baseClassNames} bg-[#d65c3a]/10 text-[#a2401f] ring-[#d65c3a]/25 hover:bg-[#d65c3a]/20 focus-visible:outline-[#d65c3a] dark:bg-[#d65c3a]/25 dark:text-[#ffcbb3] dark:ring-[#f08a5f]/35`,
	project: `${baseClassNames} bg-[#7a3496]/10 text-[#6a2a85] ring-[#7a3496]/25 hover:bg-[#7a3496]/20 focus-visible:outline-[#7a3496] dark:bg-[#7a3496]/30 dark:text-[#ecc9fa] dark:ring-[#b77ad0]/35`,
} as const satisfies Record<PostTag, string>;
