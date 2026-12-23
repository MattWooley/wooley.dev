import { getCollection, type CollectionEntry } from 'astro:content';

/** Every post, newest first. */
export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}
