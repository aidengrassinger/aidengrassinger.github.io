import { getCollection, type CollectionEntry } from 'astro:content';
import categories from '../data/categories.json';
import profile from '../data/profile.json';
import github from '../data/github.json';

export { categories, profile };

export type Project = CollectionEntry<'projects'>;
export type Writeup = CollectionEntry<'writeups'>;
export type Category = (typeof categories)[number];

/** Prefix an internal path with the configured base path. */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Same as url() but for files in /public (cover images, diagrams). */
export const asset = (path?: string) => (path ? url(path) : undefined);

export const STATUS: Record<string, { label: string; blurb: string }> = {
  completed: { label: 'Completed', blurb: 'Finished and working.' },
  'in-progress': { label: 'In progress', blurb: 'Actively being built or tested.' },
  experimental: { label: 'Experimental', blurb: 'Working pieces, still a learning project or paused.' },
  planned: { label: 'Planned', blurb: 'Designed or scoped, not built yet.' },
};
export const STATUS_ORDER = ['completed', 'in-progress', 'experimental', 'planned'] as const;

export function category(id: string): Category {
  const c = categories.find((c) => c.id === id);
  if (!c) throw new Error(`Unknown category: ${id}`);
  return c;
}

const showDrafts = import.meta.env.DEV;

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => showDrafts || !data.draft);
  return all.sort(
    (a, b) =>
      STATUS_ORDER.indexOf(a.data.status) - STATUS_ORDER.indexOf(b.data.status) ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title),
  );
}

export async function getWriteups(): Promise<Writeup[]> {
  const all = await getCollection('writeups', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function inCategory(p: Project, id: string) {
  return p.data.category === id || p.data.alsoIn.includes(id as never);
}

export function groupByStatus(list: Project[]) {
  return STATUS_ORDER.map((s) => ({ status: s, ...STATUS[s], items: list.filter((p) => p.data.status === s) })).filter(
    (g) => g.items.length,
  );
}

type RepoInfo = {
  fullName: string;
  description: string | null;
  language: string | null;
  languages: Record<string, number>;
  stars: number;
  pushedAt: string;
  latestRelease: { tag: string; date: string; url: string } | null;
  topics: string[];
  url: string;
};

/** Public GitHub data, refreshed by `npm run github` (and in CI before each build). */
export function repoInfo(repoUrl?: string): RepoInfo | undefined {
  if (!repoUrl) return undefined;
  const m = repoUrl.match(/github\.com\/([^/]+\/[^/#?]+)/i);
  if (!m) return undefined;
  const repos = (github as { repos: Record<string, RepoInfo> }).repos;
  return repos[m[1].toLowerCase()];
}
export const githubFetchedAt = (github as { fetchedAt: string | null }).fetchedAt;

export function fmtMonth(s: string) {
  const [y, m] = s.split('-');
  if (!m) return y;
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}
export function fmtDate(d: Date | string) {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
