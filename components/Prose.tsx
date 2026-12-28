import { renderMarkdown } from "@/lib/markdown";
import type { Post } from "@/lib/posts";

export default function Prose({ post }: { post: Post }) {
  const html = renderMarkdown(post.content, { inlineMath: post.kind === "essay" });
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
