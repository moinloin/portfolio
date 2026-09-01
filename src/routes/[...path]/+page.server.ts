import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Parity with the old Express fallback: unknown asset-like paths (with a file
// extension) get a 404, navigational requests are redirected to the home page.
export const load: PageServerLoad = ({ params }) => {
	if (/\.[^/]+$/.test(params.path)) {
		error(404, 'Not Found');
	}
	redirect(302, '/');
};
