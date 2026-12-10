import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'work'>;

export const workPageSize = 12;

export const projectHref = (project: Project) => `/work/${project.id}/`;

export const deploymentStatusLabel: Record<Project['data']['deploymentStatus'], string> = {
  deployed: 'Deployed to production',
  staging: 'Verified on staging',
  investigation: 'Investigation & fixes',
};

/** Published case studies, in `order`. */
export async function getProjects() {
  const projects = await getCollection('work', ({ data }) => !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getHomeFeaturedProjects() {
  const projects = await getProjects();
  return projects.filter((p) => p.data.homeTier !== 'archive');
}

export async function getWorkFeaturedProjects() {
  const projects = await getProjects();
  return projects.filter((p) => p.data.featured || p.data.homepageFeatured);
}

export const workPageHref = (page: number) => (page <= 1 ? '/work/' : `/work/page/${page}/`);