import assert from 'node:assert/strict';
import test from 'node:test';

import { readPostMetadata } from '../scripts/post-metadata.ts';

let base = { date: '2026-11-28', title: 'A post' };

test('a project post gets the project tag automatically', () => {
	let metadata = readPostMetadata({ ...base, tags: ['dev'], project: 'onrepeatstats' }, 'a.md');
	assert.deepEqual(metadata.tags, ['dev', 'project']);
	assert.equal(metadata.project, 'onrepeatstats');
});

test('the project tag is not duplicated when written by hand', () => {
	let metadata = readPostMetadata(
		{ ...base, tags: ['dev', 'project'], project: 'onrepeatstats' },
		'a.md'
	);
	assert.deepEqual(metadata.tags, ['dev', 'project']);
});

test('the project tag alone is allowed', () => {
	let metadata = readPostMetadata({ ...base, tags: ['project'] }, 'a.md');
	assert.deepEqual(metadata.tags, ['project']);
	assert.equal(metadata.project, null);
});

test('unknown projects and tags are rejected', () => {
	assert.throws(
		() => readPostMetadata({ ...base, tags: ['dev'], project: 'nope' }, 'a.md'),
		/Project in a.md must be one of "onrepeatstats"/
	);
	assert.throws(
		() => readPostMetadata({ ...base, tags: ['dev', 'music'] }, 'a.md'),
		/Tags in a.md must be an array containing only "dev", "life", "project"/
	);
});

test('description and image set the link preview', () => {
	let metadata = readPostMetadata(
		{ ...base, tags: ['dev'], description: 'Hi', image: '/a.jpg', imageAlt: 'An image' },
		'a.md'
	);
	assert.equal(metadata.description, 'Hi');
	assert.deepEqual(metadata.image, { alt: 'An image', path: '/a.jpg' });
});

test('an image needs alt text', () => {
	assert.throws(() => readPostMetadata({ ...base, tags: ['dev'], image: '/a.jpg' }, 'a.md'));
});
