import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { profile } from '../../data/profile';
import { getPosts } from '../../lib/posts';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: `${profile.name}'s blog`,
    description: 'Things I build, and how they work.',
    site: site ?? 'https://wooley.dev',
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.started ?? data.published,
      link: `/blog/${id}/`,
    })),
  });
