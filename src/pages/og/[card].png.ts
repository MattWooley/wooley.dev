import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { profile } from '../../data/profile';
import { formatDay } from '../../lib/dates';
import { ogCards, renderOgCard, type CardText } from '../../lib/og';

export const getStaticPaths = (async () => {
  const posts = await getCollection('blog');
  return [
    ...Object.entries(ogCards).map(([card, text]) => ({ params: { card }, props: text })),
    ...posts.map(({ id, data }) => ({
      params: { card: `blog-${id}` },
      props: { heading: data.title, subheading: profile.name, label: data.started ? `Started ${formatDay(data.started)}` : formatDay(data.published) },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<CardText> = async ({ props }) => {
  const png = await renderOgCard(props);
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
