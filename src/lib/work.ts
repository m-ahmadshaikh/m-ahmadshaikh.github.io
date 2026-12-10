import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'work'>;

export const workPageSize = 12;

export const projectHref = (project: Project) => `/work/${project.id}/`;

export const deploymentStatusLabel: Record<Project['data']['deploymentStatus'], string> = {
  deployed: 'Deployed to production',
  staging: 'Verified on staging',
  investigation: 'Investigation & fixes',
};

export const involvementTypeLabel: Record<Project['data']['involvementType'], string> = {
  'storefront-development': 'Storefront development',
  'substantial-feature': 'Substantial feature delivery',
  'custom-app': 'Custom Shopify apps',
  'product-experience': 'Product experience',
  'ad-hoc': 'Commerce engineering',
  investigation: 'Investigation & fixes',
};

export const involvementTypeOrder: Project['data']['involvementType'][] = [
  'storefront-development',
  'substantial-feature',
  'product-experience',
  'custom-app',
  'ad-hoc',
  'investigation',
];

export function groupProjectsByInvolvement(projects: Project[]) {
  const groups = new Map<Project['data']['involvementType'], Project[]>();
  for (const type of involvementTypeOrder) groups.set(type, []);
  for (const p of projects) {
    const list = groups.get(p.data.involvementType) ?? [];
    list.push(p);
    groups.set(p.data.involvementType, list);
  }
  return involvementTypeOrder
    .map((type) => ({ type, label: involvementTypeLabel[type], projects: groups.get(type) ?? [] }))
    .filter((g) => g.projects.length > 0);
}

export function nextCaseStudy(projects: Project[], current: Project): Project | undefined {
  if (projects.length <= 1) return undefined;
  const idx = projects.findIndex((p) => p.id === current.id);
  return projects[(idx + 1) % projects.length];
}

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