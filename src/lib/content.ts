import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

export async function getProjects(): Promise<Project[]> {
	const all: Project[] = await getCollection('projects');
	return all.sort((a, b) => b.data.year - a.data.year || a.data.order - b.data.order);
}

export async function getFeaturedProjects(): Promise<Project[]> {
	const all: Project[] = await getCollection('projects', (p) => p.data.featured);
	return all.sort((a, b) => a.data.order - b.data.order);
}

export function projectYears(project: Project, presentLabel: string): string {
	const { year, endYear, ongoing } = project.data;
	if (ongoing) {
		return `${year} – ${presentLabel}`;
	}
	return endYear && endYear !== year ? `${year} – ${endYear}` : `${year}`;
}

/** Blog entry ids look like `en/my-post`; the folder is the language. */
export function postLang(post: Post): Lang {
	return post.id.startsWith('zh/') ? 'zh' : 'en';
}

export function postSlug(post: Post): string {
	return post.id.replace(/^(en|zh)\//, '');
}

export async function getPosts(lang?: Lang): Promise<Post[]> {
	const all: Post[] = await getCollection('blog', (p) => !p.data.draft && (lang === undefined || postLang(p) === lang));
	return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
