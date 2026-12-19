import type { Lang } from '../i18n/ui';
import { getFeaturedProjects, getPosts, postSlug, type Post, type Project } from './content';

export async function projectPaths(): Promise<{ params: { slug: string }; props: { project: Project } }[]> {
	const featured: Project[] = await getFeaturedProjects();
	return featured.map((project) => ({ params: { slug: project.id }, props: { project } }));
}

export async function postPaths(lang: Lang): Promise<{ params: { slug: string }; props: { post: Post } }[]> {
	const posts: Post[] = await getPosts(lang);
	return posts.map((post) => ({ params: { slug: postSlug(post) }, props: { post } }));
}
