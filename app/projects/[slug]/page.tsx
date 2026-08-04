import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <PageTransition>
      <article>
        <section className="container-shell py-12 md:py-20">
          <Link href="/#work" className="mb-14 inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em]">
            <ArrowLeft size={16} /> Back to work
          </Link>

          <div className="grid gap-10 md:grid-cols-[1.6fr_.7fr] md:items-end">
            <div>
              <p className="mb-5 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
                {project.category} · {project.year}
              </p>
              <h1 className="display-title text-[clamp(3.5rem,8vw,8rem)]">{project.title}</h1>
            </div>
            <div>
              <p className="text-lg leading-8" style={{ color: "var(--muted)" }}>{project.intro}</p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 underline underline-offset-4"
              >
                View GitHub <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="container-shell">
          <div
            className="project-visual noise aspect-[16/8] rounded-[1.75rem] p-5 sm:p-10"
            style={{ background: project.visual.background }}
          >
            <div className="flex h-full items-end rounded-[1.25rem] border border-white/25 bg-black/10 p-6 text-white backdrop-blur-[2px] sm:p-10">
              <div>
                <p className="mb-4 text-sm uppercase tracking-[0.14em] opacity-75">{project.role}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-white/35 px-3 py-1 text-xs">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container-shell mt-20 grid gap-14 section-rule pt-14 md:grid-cols-[.55fr_1.45fr]">
          <aside className="md:sticky md:top-28 md:self-start">
            <p className="mb-5 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
              Case study
            </p>
            <nav className="space-y-3">
              {project.sections.map((section) => (
                <a key={section.title} href={`#${section.title.toLowerCase().replaceAll(" ", "-")}`} className="block text-sm">
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="prose-case max-w-3xl">
            {project.sections.map((section) => (
              <section key={section.title} id={section.title.toLowerCase().replaceAll(" ", "-")} className="scroll-mt-28">
                <h2>{section.title}</h2>
                <p>{section.content}</p>
              </section>
            ))}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
