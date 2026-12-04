import projectData from './projects.json';

export interface Project {
	title: string;
	description: string;
	highlights?: string[];
	link?: string;
	repository?: string;
	tech?: string[];
	status?: string;
	image?: string;
	imageAlt?: string;
}

export const projects: Project[] = projectData;
