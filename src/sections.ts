import { getCollection } from 'astro:content';

const names = { projects: 'Projects', writing: 'Writing', creative: 'Creative' };

export async function sections() {
  const published = await getCollection('entries', ({ data }) => !data.draft);
  return Object.entries(names).map(([slug, title]) => ({
    slug, title,
    entries: published.filter(entry => entry.id.startsWith(slug + '/'))
      .sort(({ data: a }, { data: b }) =>
        (a.order ?? Infinity) - (b.order ?? Infinity) ||
        (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0)),
  })).filter(section => section.entries.length);
}
