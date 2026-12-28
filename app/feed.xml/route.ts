import { renderMarkdown } from "@/lib/markdown";
import { getAllPosts, postLabel } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getAllPosts().map((post) => {
    const url = `${site.url}/blog/${post.slug}`;
    // Feed readers need absolute addresses for images and links.
    const html = renderMarkdown(post.content, { inlineMath: post.kind === "essay" }).replace(
      /(src|href)="\/(?!\/)/g,
      `$1="${site.url}/`,
    );
    return `<item>
<title>${escape(postLabel(post))}</title>
<link>${url}</link>
<guid>${url}</guid>
<pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
<description>${escape(html)}</description>
</item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escape(site.name)}</title>
<link>${site.url}</link>
<description>${escape(`Diary and essays by ${site.name}, ${site.role}.`)}</description>
<language>en</language>
<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
