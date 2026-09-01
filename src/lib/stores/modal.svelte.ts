import type { Project } from '$lib/data/projects';

export const modal = $state<{ open: boolean; project: Project | null }>({
	open: false,
	project: null
});

export function openModal(project: Project) {
	modal.project = project;
	modal.open = true;
}

export function closeModal() {
	modal.open = false;
	modal.project = null;
}
