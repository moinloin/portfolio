import { describe, expect, test } from 'vitest';
import { projects } from './projects';

describe('project data', () => {
	test('ids are unique', () => {
		const ids = projects.map((p) => p.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	test('image projects have an image path', () => {
		for (const project of projects.filter((p) => p.type === 'image')) {
			expect(project.image, `project ${project.name}`).toMatch(/^\/images\//);
		}
	});

	test('video projects have a video path', () => {
		for (const project of projects.filter((p) => p.type === 'video')) {
			expect(project.video, `project ${project.name}`).toMatch(/^\/videos\//);
		}
	});

	test('github projects have a repo or website link', () => {
		for (const project of projects.filter((p) => p.type === 'github')) {
			expect(Boolean(project.github || project.website), `project ${project.name}`).toBe(true);
		}
	});
});
