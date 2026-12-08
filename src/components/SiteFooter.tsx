import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line py-8 text-sm text-muted">
      <p>
        Self-hosted on a single Ubuntu VPS.{" "}
        <Link href="/projects/infrastructure" className="underline hover:text-foreground">
          See how it runs
        </Link>
        .
      </p>
      <p className="mt-2">
        <a href={`mailto:${site.links.email}`} className="hover:text-foreground">
          {site.links.email}
        </a>
        {" · "}
        <a href={site.links.linkedin} className="hover:text-foreground">
          LinkedIn
        </a>
        {" · "}
        <a href={site.links.github} className="hover:text-foreground">
          GitHub
        </a>
      </p>
    </footer>
  );
}
