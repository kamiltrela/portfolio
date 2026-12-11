import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { StatusBadge } from "@/components/StatusBadge";
import { Tags } from "@/components/Tags";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-mono text-xs uppercase tracking-widest text-muted">{title}</h2>
      <div className="mt-4 leading-relaxed">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { caseStudy } = project;

  return (
    <article className="pt-8">
      <Link href="/#projects" className="text-sm text-muted hover:text-foreground">
        ← All projects
      </Link>

      <header className="mt-8">
        <StatusBadge status={project.status} />
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{project.title}</h1>
        <p className="mt-3 leading-relaxed text-muted">{project.tagline}</p>
        <div className="mt-4">
          <Tags items={project.stack} />
        </div>
        <div className="mt-6 flex gap-5 text-sm">
          {project.liveUrl && project.status === "live" && (
            <a href={project.liveUrl} className="font-medium text-accent hover:underline">
              Live demo →
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} className="text-muted hover:text-foreground">
              Source on GitHub →
            </a>
          )}
        </div>
      </header>

      {project.image && (
        // Pre-sized WebP in public/, so the image optimizer isn't needed.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          className="mt-10 h-auto w-full rounded border border-line"
        />
      )}

      <Section title="The problem">
        <p>{caseStudy.problem}</p>
      </Section>

      <Section title="Approach">
        <List items={caseStudy.approach} />
      </Section>

      <Section title="Architecture">
        <pre className="overflow-x-auto rounded border border-line p-4 font-mono text-xs leading-relaxed">
          {caseStudy.architecture}
        </pre>
      </Section>

      {caseStudy.lessons.length > 0 && (
        <Section title="What I learned">
          <List items={caseStudy.lessons} />
        </Section>
      )}

      {caseStudy.next.length > 0 && (
        <Section title="What I'd do next">
          <List items={caseStudy.next} />
        </Section>
      )}

      <p className="mt-12 font-mono text-xs text-muted">
        Relevant to: {project.roles.join(" · ")}
      </p>
    </article>
  );
}
