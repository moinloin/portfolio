import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import pkg from '../../../package.json';

export const GET: RequestHandler = () => json({ version: process.env.VERSION || pkg.version });
