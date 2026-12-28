import { toString } from "mdast-util-to-string";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

/**
 * Markdown to HTML. Raw HTML in the source is dropped.
 * `inlineMath` turns on $x$; it is off for diary entries so that prices
 * like "$5 or $10" stay as written. $$x$$ always works.
 */
export function renderMarkdown(source: string, { inlineMath = false } = {}): string {
  return String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkMath, { singleDollarTextMath: inlineMath })
      .use(remarkRehype)
      .use(rehypeKatex, { output: "mathml" })
      .use(rehypeHighlight)
      .use(rehypeStringify)
      .processSync(source),
  );
}

/** The first paragraph as plain text, shortened at a word boundary. */
export function excerpt(source: string, max = 140): string {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(source);
  const first = tree.children.find((node) => node.type === "paragraph" && toString(node, { includeImageAlt: false }).trim());
  const text = first ? toString(first, { includeImageAlt: false }).replace(/\s+/g, " ").trim() : "";
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}
