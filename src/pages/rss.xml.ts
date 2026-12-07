import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { profile, ui } from '../data/site';

export async function GET(context: APIContext) {
  const notes = (
    await getCollection('notes', (entry) => entry.data.lang === 'en' && !entry.data.draft)
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${profile.name.en} · Research Notes`,
    description: ui.en.siteDescription,
    site: context.site ?? 'https://hhaotai.github.io',
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.pubDate,
      description: note.data.description,
      categories: [note.data.category, ...note.data.tags],
      link: `/notes/${note.data.slugKey}/`,
    })),
    customData: '<language>en-us</language>',
  });
}
