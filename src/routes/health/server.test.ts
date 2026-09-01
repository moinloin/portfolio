import { describe, expect, test } from 'vitest';
import { GET } from './+server';
import type { RequestEvent } from './$types';

describe('GET /health', () => {
	test('returns 200 with OK body', async () => {
		const response = await GET({} as RequestEvent);
		expect(response.status).toBe(200);
		await expect(response.text()).resolves.toBe('OK');
	});
});
