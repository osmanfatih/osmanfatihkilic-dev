import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Moon from "@/components/Moon";
import Prose from "@/components/Prose";
import { formatDate, getAllPosts, getPost, postLabel } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = postLabel(post);
  return {
    title,
    description: post.description,
    openGraph: { type: "article", title, description: post.description, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const posts = getAllPosts();
  const { slug } = await params;
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const date = <time dateTime={post.date}>{formatDate(post.date)}</time>;

  return (
    <>
      <article className="entry">
        <div className="entry-margin">
          <Moon day={post.date} />
          {post.title && date}
        </div>
        <div className="entry-body">
          <h1 className="entry-title">{post.title ?? date}</h1>
          <Prose post={post} />
        </div>
      </article>
      {(older || newer) && (
        <nav className="neighbours" aria-label="More writing">
          {older && (
            <Link href={`/blog/${older.slug}`}>
              <span>Before this</span>
              {postLabel(older)}
            </Link>
          )}
          {newer && (
            <Link href={`/blog/${newer.slug}`}>
              <span>After this</span>
              {postLabel(newer)}
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
