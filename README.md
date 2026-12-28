# osmanfatihkilic.dev

A diary, occasional essays, and a CV. Built with Next.js and deployed on Vercel.

## Writing

Open the repository in [Pages CMS](https://app.pagescms.org), choose Diary or Essays, write, and save. Each save is a commit; the site updates once Vercel has built it. The editor is configured in `.pages.yml`.

You can also add a Markdown file by hand:

- `posts/diary/` for entries. Only `date` is required.
- `posts/essays/` for essays. Give them a `title`, `date` and `description`.

The filename becomes the address: `posts/diary/hello-world.md` is at `/blog/hello-world`.

`draft: true` keeps a post off the site, but anyone can still read it on GitHub while the repository is public.

Essays support maths (`$x$`, or `$$x$$` for a displayed equation), code blocks, tables and footnotes.

## Editing the CV

Update both of these:

- The web page: `app/cv/page.tsx`.
- The download, `public/cv.pdf`: edit `cv/cv.html`, open it in Chrome after `npm install`, then Print, Save as PDF with headers and footers off.

## Running locally

```bash
npm install
npm run dev
```
