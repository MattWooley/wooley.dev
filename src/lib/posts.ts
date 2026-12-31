import { getCollection, type CollectionEntry } from 'astro:content';

/** Every post, newest first by when the work began, or by posting date for a post without `started`. */
export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  return (await getCollection('blog')).sort(
    (a, b) =>
      (b.data.started ?? b.data.published).getTime() - (a.data.started ?? a.data.published).getTime() ||
      b.data.published.getTime() - a.data.published.getTime(),
  );
}
