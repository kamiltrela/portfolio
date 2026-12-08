import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { StatusBadge } from "@/components/StatusBadge";
import { Tags } from "@/components/Tags";

export default function Home() {
  return (
    <>
      <section className="pt-8">
        <h1 className="text-3xl font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-1 text-muted">{site.role}</p>
        <p className="mt-8 leading-relaxed">{site.intro}</p>
        <p className="mt-4 text-sm text-muted">
          Open to {site.lookingFor.join(", ")} roles · {site.location}
        </p>
        <div className="mt-8 flex gap-4 text-sm">
          <a
            href={site.links.cv}
            className="rounded border border-foreground px-3 py-1.5 font-medium hover:bg-foreground hover:text-background"
          >
            Download CV
          </a>
          <a
            href={`mailto:${site.links.email}`}
            className="px-3 py-1.5 text-muted hover:text-foreground"
          >
            Get in touch →
          </a>
        </div>
      </section>

      <section id="projects" className="mt-24 scroll-mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Projects</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block py-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium group-hover:text-accent">
                    {project.title}
                  </h3>
                  <StatusBadge status={project.status} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.tagline}
                </p>
                <div className="mt-3">
                  <Tags items={project.stack} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
