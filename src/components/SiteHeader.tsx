import Link from "next/link";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="flex items-baseline justify-between py-10">
      <Link href="/" className="font-mono text-sm font-medium hover:underline">
        {site.name.toLowerCase().replace(" ", "")}
      </Link>
      <nav className="flex gap-5 text-sm text-muted">
        <Link href="/#projects" className="hover:text-foreground">
          Projects
        </Link>
        <a href={site.links.cv} className="hover:text-foreground">
          CV
        </a>
        <a href={site.links.github} className="hover:text-foreground">
          GitHub
        </a>
      </nav>
    </header>
  );
}
