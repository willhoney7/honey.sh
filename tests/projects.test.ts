import assert from 'node:assert/strict';
import test from 'node:test';

import { getPostsForProject, getUsedTags, type PostSummary } from '../app/data/posts.ts';
import { projects, projectStatuses } from '../app/data/projects.ts';

test('project ids are unique and statuses are valid', () => {
	let ids = projects.map((project) => project.id);
	assert.equal(new Set(ids).size, ids.length);
	for (let project of projects) {
		assert.ok(projectStatuses.includes(project.status), `${project.id} has a bad status`);
		assert.ok(new URL(project.url).protocol === 'https:', `${project.id} url must be https`);
		assert.ok(!/todo/i.test(project.pitch), `${project.id} still has a placeholder pitch`);
	}
});

test('getPostsForProject lists only posts linked to that project, newest first', () => {
	let [project] = projects;
	let posts = [
		{
			id: 'newer',
			date: '2026-11-02',
			tags: ['dev', 'project'],
			title: 'Newer',
			project: 'onrepeatstats',
		},
		{ id: 'unrelated', date: '2026-11-01', tags: ['dev'], title: 'Unrelated' },
		{
			id: 'older',
			date: '2026-10-01',
			tags: ['project'],
			title: 'Older',
			project: 'onrepeatstats',
		},
	] satisfies PostSummary[];

	assert.deepEqual(
		getPostsForProject(project, posts).map((post) => post.id),
		['newer', 'older']
	);
});

test('blog tag filters only offer tags that a post has', () => {
	let posts = [
		{ id: 'a', date: '2026-11-02', tags: ['dev'], title: 'A' },
		{ id: 'b', date: '2026-11-01', tags: ['life', 'dev'], title: 'B' },
	] satisfies PostSummary[];

	assert.deepEqual(getUsedTags(posts), ['dev', 'life']);
});
