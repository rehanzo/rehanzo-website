import { cv } from "../data/cv";
import { getPosts, type Post } from "./blog";

interface Headings {
  heading: string;
  title: string;
}

export interface Page extends Headings {
  path: string;
  description: string;
  published?: Date;
  illustration?: string;
}

// Error pages have a title and heading, but no public URL to index.
export type LayoutPage = Page | (Headings & { noindex: true });

export const author = "Rehan Rana";
const job = cv.work[0];
export const role = `${job.title} at ${job.company}`;

// The heading stays short on the page. The title also makes sense out of context.
export const pages = {
  home: {
    path: "/",
    heading: "rehanzo",
    title: `${author} (rehanzo) — ${role}`,
    description: `${author} (rehanzo) builds AI agents and retrieval systems for Kagi Assistant. Find his CV, GitHub profile and writing on software, chess and music.`,
  },
  cv: {
    path: "/cv",
    heading: cv.name,
    title: `${cv.name} — ${role} | CV`,
    description: `${cv.name}’s experience building Kagi Assistant, its retrieval agent and Kagi’s official MCP server, plus open-source work in Python, Rust and Linux.`,
  },
  blog: {
    path: "/blog",
    heading: "blog",
    title: `Blog by ${author} — rehanzo`,
    description: `Writing by ${author} on the Linux desktop, online chess and music, plus a collection of paintings.`,
  },
  tech: {
    path: "/blog/tech",
    heading: "tech",
    title: "Tech — rehanzo",
    description: `${author}’s Linux notes, from managing workspaces in a tiling window manager to using a still image as a virtual webcam.`,
  },
  life: {
    path: "/blog/life",
    heading: "life",
    title: "Life — rehanzo",
    description: `Personal essays by ${author} on playing chess online and listening to Gil Scott-Heron.`,
  },
  collections: {
    path: "/blog/collections",
    heading: "collections",
    title: "Collections — rehanzo",
    description: `Art collected by ${author}, including Ivan Kramskoi’s Christ in the Desert and a painting of Surgeon Brydon on horseback.`,
  },
} satisfies Record<string, Page>;

export function postPage(post: Post): Page {
  return {
    path: `/blog/${post.id}`,
    heading: post.data.title,
    title: `${post.data.title} — rehanzo`,
    description: post.data.description,
    published: post.data.date,
    illustration: post.data.illustration,
  };
}

export function previewSlug(page: Page) {
  return page.path.slice(1) || "home";
}

export async function getPages(): Promise<Page[]> {
  return [...Object.values(pages), ...(await getPosts()).map(postPage)];
}
