import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;
export type Section = CollectionEntry<'sections'>;
export type Series = CollectionEntry<'series'>;

export const postUrl = (post: Post) => `/words/${post.id}/`;
export const sectionUrl = (id: string) => `/words/${id}/`;
export const seriesUrl = (series: Series) => `/words/${series.data.section.id}/${series.id}/`;

/** Changes sorted oldest to newest, whatever order they are written in. */
export const changeLog = (post: Post) =>
  [...post.data.changes].sort((a, b) => a.date.valueOf() - b.date.valueOf());

export const latestChange = (post: Post) => changeLog(post).at(-1);
export const version = (post: Post) => latestChange(post)?.version ?? '1.0';
export const updatedDate = (post: Post) => latestChange(post)?.date ?? post.data.published;
export const isUpdated = (post: Post) => post.data.changes.length > 0;

/** "Introduction" for a series opener, "Part 3" for a numbered part. */
export const partLabel = (post: Post) =>
  post.data.intro ? 'Introduction' : post.data.part ? `Part ${post.data.part}` : undefined;

/** The category entry for a post, looked up in its series. */
export const categoryOf = (post: Post, series?: Series) =>
  series?.data.categories.find((c) => c.id === post.data.category);

/** A series' published posts in reading order: the intro first, then parts by number. */
export async function seriesPosts(seriesId: string) {
  const posts = await getPosts((p) => p.data.series?.id === seriesId);
  const rank = (p: Post) => (p.data.intro ? 0 : p.data.part ?? Number.MAX_SAFE_INTEGER);
  return posts.sort((a, b) => rank(a) - rank(b));
}

/** Published posts, most recently updated first. Drafts show only in `astro dev`. */
export async function getPosts(filter: (post: Post) => boolean = () => true) {
  const posts = await getCollection(
    'writing',
    (post) => (import.meta.env.DEV || !post.data.draft) && filter(post),
  );
  await checkPosts(posts);
  return posts.sort((a, b) => updatedDate(b).valueOf() - updatedDate(a).valueOf());
}

/**
 * Astro only warns about a broken reference, so fail the build here instead:
 * a mistyped section or series should never ship.
 */
async function checkPosts(posts: Post[]) {
  const [sections, series] = await Promise.all([getCollection('sections'), getCollection('series')]);
  const problems: string[] = [];
  for (const post of posts) {
    const { section, series: seriesRef, part } = post.data;
    if (!sections.some((s) => s.id === section.id)) {
      problems.push(`${post.id}: section "${section.id}" is not in src/data/sections.yaml`);
    }
    if (seriesRef) {
      const s = series.find((x) => x.id === seriesRef.id);
      if (!s) problems.push(`${post.id}: series "${seriesRef.id}" is not in src/data/series.yaml`);
      else if (s.data.section.id !== section.id) {
        problems.push(`${post.id}: series "${s.id}" belongs to section "${s.data.section.id}", not "${section.id}"`);
      }
    }
    if (part && !seriesRef) problems.push(`${post.id}: has a part number but no series`);
    if (post.data.intro && !seriesRef) problems.push(`${post.id}: is marked intro but has no series`);
    if (post.data.intro && part) problems.push(`${post.id}: an intro shouldn't also have a part number`);
    const s = seriesRef && series.find((x) => x.id === seriesRef.id);
    if (s && s.data.categories.length && !post.data.intro) {
      const ids = s.data.categories.map((c) => c.id);
      if (!post.data.category) problems.push(`${post.id}: needs a category, one of: ${ids.join(', ')}`);
      else if (!ids.includes(post.data.category)) {
        problems.push(`${post.id}: category "${post.data.category}" isn't one of: ${ids.join(', ')}`);
      }
    }
    if (post.data.category && !s) problems.push(`${post.id}: has a category but no series`);
  }
  for (const s of series) {
    const intros = posts.filter((p) => p.data.intro && p.data.series?.id === s.id);
    if (intros.length > 1) problems.push(`series ${s.id}: more than one intro (${intros.map((p) => p.id).join(', ')})`);
  }
  if (problems.length) throw new Error('Problems in Words In Order posts:\n' + problems.join('\n'));
}

export async function getSections() {
  return (await getCollection('sections')).sort((a, b) => a.data.order - b.data.order);
}

export async function getSeries(sectionId?: string) {
  const all = await getCollection('series', (s) => !sectionId || s.data.section.id === sectionId);
  return all.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** "ELI5 · Mental Models · Part 2", "Notes", etc. */
export async function postLabel(post: Post) {
  const [sections, series] = await Promise.all([getCollection('sections'), getCollection('series')]);
  const parts = [sections.find((s) => s.id === post.data.section.id)?.data.title];
  const s = post.data.series && series.find((x) => x.id === post.data.series!.id);
  if (s) parts.push(s.data.title);
  parts.push(partLabel(post));
  parts.push(categoryOf(post, s || undefined)?.title);
  if (post.data.draft) parts.push('Draft');
  return parts.filter(Boolean).join(' · ');
}

/** Label plus date, for list rows. */
export async function listLabel(post: Post) {
  const when = isUpdated(post)
    ? `Updated ${formatDate(updatedDate(post))}`
    : formatDate(post.data.published);
  return `${await postLabel(post)} · ${when}`;
}
