import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { excerpt } from "./markdown";

const postsDir = path.join(process.cwd(), "posts");

const kinds = { diary: "diary", essay: "essays" } as const;
export type Kind = keyof typeof kinds;

export interface Post {
  slug: string;
  kind: Kind;
  /** Diary entries may have no title. */
  title?: string;
  /** Calendar day, YYYY-MM-DD. */
  date: string;
  description: string;
  content: string;
}

/** Newest first. Drafts appear only in local development. */
export function getAllPosts(): Post[] {
  const posts = (Object.keys(kinds) as Kind[]).flatMap(readKind);

  const seen = new Set<string>();
  for (const { slug } of posts) {
    if (seen.has(slug)) throw new Error(`Two posts share the address /blog/${slug}. Rename one of the files.`);
    seen.add(slug);
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

/** What to call a post in lists, tabs and feeds. */
export function postLabel(post: Post): string {
  return post.title || excerpt(post.content, 80) || formatDate(post.date);
}

export function formatDate(day: string, withYear = true): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: withYear ? "numeric" : undefined,
    timeZone: "UTC",
  });
}

function readKind(kind: Kind): Post[] {
  const dir = path.join(postsDir, kinds[kind]);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .flatMap((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
      if (data.draft && process.env.NODE_ENV === "production") return [];
      return {
        slug: file.replace(/\.md$/, ""),
        kind,
        title: data.title || undefined,
        date: toDay(data.date, file),
        description: data.description || excerpt(content),
        content,
      };
    });
}

// YAML reads an unquoted date as a Date object and a quoted one as a string.
function toDay(value: unknown, file: string): string {
  const day = value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "").slice(0, 10);
  if (Number.isNaN(Date.parse(`${day}T00:00:00Z`))) {
    throw new Error(`${file} needs a date written as YYYY-MM-DD.`);
  }
  return day;
}
