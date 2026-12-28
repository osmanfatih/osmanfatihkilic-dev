import type { Metadata } from "next";
import { Literata } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";

// latin-ext carries the Turkish letters ğ, ş, ı and İ.
const literata = Literata({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-literata",
  display: "swap",
});

const description = `Diary and essays by ${site.name}, ${site.role}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { title: site.name, description, siteName: site.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={literata.variable}>
      <body>
        <div className="page">
          <Nav />
          <main>{children}</main>
          <footer className="colophon">
            <p>Each entry carries the moon as it stood over Istanbul that evening.</p>
            <ul>
              <li><a href="/feed.xml">RSS feed</a></li>
              <li><a href={`mailto:${site.email}`}>Email</a></li>
              <li><a href={site.github}>GitHub</a></li>
              <li><a href={site.linkedin}>LinkedIn</a></li>
            </ul>
          </footer>
        </div>
      </body>
    </html>
  );
}
