import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { profile } from '../../data/profile';
import { getPosts } from '../../lib/posts';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: `${profile.name}'s blog`,
    description: 'Things I build, and how they work.',
    site: site ?? 'https://wooley.dev',
    // Feed readers expect posting order, not the blog page's order.
    items: (await getPosts()).sort((a, b) => b.data.published.getTime() - a.data.published.getTime()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.published,
      link: `/blog/${id}/`,
    })),
  });
