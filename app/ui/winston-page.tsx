import { routes } from '../routes.ts';
import { Document } from './document.tsx';
import { SiteLayout } from './site-layout.tsx';

export function WinstonPage() {
	return () => (
		<Document
			description="Photos of Winston"
			path={routes.winston.href()}
			socialImage={{
				alt: 'Winston',
				height: 3003,
				path: '/images/winston_square.jpg',
				width: 2990,
			}}
			title="Winston"
		>
			<SiteLayout>
				<section>
					<h1 className="mt-2 mb-5 font-display text-4xl font-semibold tracking-tight">
						Winston
					</h1>
					<div className="grid grid-cols-2 gap-4">
						<img
							alt="Winston"
							className="col-span-2 w-full rounded-2xl shadow-lg shadow-[rgb(60_30_60/0.15)]"
							height="3003"
							src="/images/winston_square.jpg"
							width="2990"
						/>
						<img
							alt="Winston looking goofy"
							className="h-full w-full rounded-2xl object-cover shadow-lg shadow-[rgb(60_30_60/0.15)]"
							height="339"
							src="/images/winston_goofy_small.jpg"
							width="300"
						/>
					</div>
				</section>
			</SiteLayout>
		</Document>
	);
}
