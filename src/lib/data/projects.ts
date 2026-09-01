export type ProjectCategory = 'poster' | 'video' | 'code';
export type ProjectType = 'image' | 'video' | 'github';

export interface Project {
	id: number;
	name: string;
	category: ProjectCategory;
	type: ProjectType;
	image?: string;
	preview?: string;
	alt?: string;
	video?: string;
	github?: string;
	website?: string;
	title?: string;
	description?: string;
	stars?: string;
	forks?: string;
	language?: string;
}

export const projects: Project[] = [
	{
		id: 1,
		name: 'lookbook',
		category: 'poster',
		type: 'image',
		image: '/images/lookbook.png',
		preview: '/images/previews/lookbook.jpg',
		alt: 'Lookbook poster design featuring modern typography and layout'
	},
	{
		id: 2,
		name: 'rock',
		category: 'poster',
		type: 'image',
		image: '/images/rock.jpg',
		preview: '/images/previews/rock.jpg',
		alt: 'Rock climbing poster with dynamic composition and bold colors'
	},
	{
		id: 3,
		name: 'fontainebleau',
		category: 'poster',
		type: 'image',
		image: '/images/fontainebleau.jpg',
		preview: '/images/previews/fontainebleau.jpg',
		alt: 'Fontainebleau bouldering area poster showcasing natural beauty'
	},
	{
		id: 4,
		name: 'bloom',
		category: 'poster',
		type: 'image',
		image: '/images/bloom.jpg',
		preview: '/images/previews/bloom.jpg',
		alt: 'Bloom poster design with organic patterns and color gradients'
	},
	{
		id: 6,
		name: 'portfolio',
		category: 'code',
		type: 'github',
		github: 'moinloin/portfolio',
		title: 'portfolio',
		description:
			'A collection of projects, experiences, and learnings that reflect my professional and personal growth.',
		stars: '1',
		forks: '0',
		language: 'TypeScript'
	},
	{
		id: 7,
		name: 'deployment',
		category: 'code',
		type: 'github',
		github: 'moinloin/VM-deployment',
		title: 'vm deployment',
		description:
			'Fully automated API for provisioning and configuring Proxmox VMs using Flask, Terraform & Ansible. Runs in Docker and handles both creation and post-configuration of virtual machines.',
		stars: '1',
		forks: '0',
		language: 'Python'
	},
	{
		id: 8,
		name: 'a island Road Trip',
		category: 'video',
		type: 'video',
		video: '/videos/island-road-trip.mp4',
		image: '/images/island-road-trip.jpg',
		alt: 'A cinematic island road trip video'
	},
	{
		id: 10,
		name: 'sigma',
		category: 'code',
		type: 'github',
		website: 'https://sigma.ac/',
		title: 'sigma',
		description: 'Real-time crypto accounting and treasury management software for enterprises.',
		stars: '—',
		forks: '—',
		language: 'Rust / TypeScript'
	},
	{
		id: 9,
		name: 'davlo.io',
		category: 'code',
		type: 'github',
		github: 'davloio',
		website: 'https://davlo.io/',
		title: 'davlo.io',
		description:
			"Two colleagues building solutions that solve real problems and expand what's possible. Every project pushes boundaries, every line of code serves a purpose.",
		stars: '—',
		forks: '—',
		language: 'Rust'
	}
];

export const posterProjects = projects.filter((p) => p.category === 'poster');
export const videoProjects = projects.filter((p) => p.category === 'video');
export const codeProjects = projects.filter((p) => p.category === 'code');
