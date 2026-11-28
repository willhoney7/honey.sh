import assert from 'node:assert/strict';
import test from 'node:test';

import { getPostsForProject, getSortedPostsData } from '../app/data/posts.ts';
import { projects, projectStatuses, type Project } from '../app/data/projects.ts';

test('project ids are unique and statuses are valid', () => {
	let ids = projects.map((project) => project.id);
	assert.equal(new Set(ids).size, ids.length);
	for (let project of projects) {
		assert.ok(projectStatuses.includes(project.status), `${project.id} has a bad status`);
		assert.ok(new URL(project.url).protocol === 'https:', `${project.id} url must be https`);
	}
});

test('getPostsForProject skips related post ids that are not published yet', () => {
	let [publishedPost] = getSortedPostsData();
	let project: Project = {
		id: 'test-project',
		name: 'Test',
		pitch: 'Test',
		status: 'live',
		gradient: 'sunset',
		url: 'https://example.com',
		relatedPostIds: ['not-a-real-post', publishedPost.id],
	};

	assert.deepEqual(
		getPostsForProject(project).map((post) => post.id),
		[publishedPost.id]
	);
});
