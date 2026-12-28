"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export default function Nav() {
  const path = usePathname();
  const onCv = path === "/cv";

  return (
    <header className="masthead">
      <p>
        <Link href="/" className="masthead-name">
          {site.name}
        </Link>
        <span className="masthead-role">{site.role}</span>
      </p>
      <nav>
        <Link href="/" aria-current={path === "/" ? "page" : undefined} data-active={!onCv}>
          Writing
        </Link>
        <Link href="/cv" aria-current={onCv ? "page" : undefined} data-active={onCv}>
          CV
        </Link>
      </nav>
    </header>
  );
}
