import { afterEach, describe, expect, test } from 'vitest';
import { GET } from './+server';
import type { RequestEvent } from './$types';
import pkg from '../../../package.json';

afterEach(() => {
	delete process.env.VERSION;
});

describe('GET /version', () => {
	test('returns the package version by default', async () => {
		const response = await GET({} as RequestEvent);
		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toEqual({ version: pkg.version });
	});

	test('prefers the VERSION environment variable', async () => {
		process.env.VERSION = 'test-version';
		const response = await GET({} as RequestEvent);
		await expect(response.json()).resolves.toEqual({ version: 'test-version' });
	});
});
