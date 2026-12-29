import { getCollection } from 'astro:content';

export async function getPosts(category) {
  const posts = await getCollection(
    'projects',
    ({ data }) => !data.draft && (!category || data.category === category || data.also.includes(category)),
  );
  return posts.sort((a, b) => b.data.date - a.data.date);
}

export const formatDate = (d) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
