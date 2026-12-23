import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;
export type Category = Post["data"]["categories"][number];

/** All posts, newest first; only those in `category` if given. */
export async function getPosts(category?: Category): Promise<Post[]> {
  const posts = await getCollection(
    "blog",
    (post) => category === undefined || post.data.categories.includes(category),
  );
  return posts.toSorted((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Keep publication dates in UTC, matching the post masthead. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
