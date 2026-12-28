import Link from "next/link";
import Moon from "@/components/Moon";
import Prose from "@/components/Prose";
import { formatDate, getAllPosts, postLabel, type Post } from "@/lib/posts";

export default function Home() {
  const [latest, ...earlier] = getAllPosts();

  if (!latest) return <p>Nothing written yet. The first entry will appear here.</p>;

  return (
    <>
      <h1 className="sr-only">Writing</h1>
      <Latest post={latest} />
      {groupByYear(earlier).map(([year, posts]) => (
        <section key={year} className="year">
          <h2>{year}</h2>
          <ul>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="row">
                  <span className="row-date">
                    <Moon day={post.date} />
                    <time dateTime={post.date}>{formatDate(post.date, false)}</time>
                  </span>
                  <span className={post.title ? "row-title" : "row-line"}>{postLabel(post)}</span>
                  {post.kind === "essay" && <span className="row-description">{post.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/** Diary entries read in full on the homepage; essays open on their own page. */
function Latest({ post }: { post: Post }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="entry">
      <div className="entry-margin">
        <Moon day={post.date} />
        <Link href={href}>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </Link>
      </div>
      <div className="entry-body">
        {post.title && (
          <h2 className="entry-title">
            <Link href={href}>{post.title}</Link>
          </h2>
        )}
        {post.kind === "diary" ? (
          <Prose post={post} />
        ) : (
          <div className="prose">
            <p>{post.description}</p>
            <p>
              <Link href={href}>Read the essay</Link>
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

function groupByYear(posts: Post[]): [string, Post[]][] {
  const years = new Map<string, Post[]>();
  for (const post of posts) {
    const year = post.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years];
}
