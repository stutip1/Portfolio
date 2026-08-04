import { ArrowDownRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { PageTransition } from "@/components/page-transition";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <PageTransition>
      <section className="container-shell flex min-h-[78vh] flex-col justify-between py-16 md:py-24">
        <Reveal>
          <p className="mb-8 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
            Data Engineering · Analytics · Business Intelligence
          </p>
          <h1 className="display-title max-w-6xl text-[clamp(4rem,11vw,10rem)]">
            I turn complex data systems into clear, reliable decisions.
          </h1>
        </Reveal>

        <Reveal delay={0.15} className="mt-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-xl text-lg leading-8" style={{ color: "var(--muted)" }}>
            I&apos;m Stuti Paudel, a data engineer and analytics professional focused on scalable pipelines,
            trustworthy data models, and decision-ready reporting.
          </p>
          <a href="#work" className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.14em]">
            Selected work <ArrowDownRight size={18} />
          </a>
        </Reveal>
      </section>

      <section id="work" className="container-shell section-rule py-16 md:py-24">
        <div className="mb-14 flex items-end justify-between gap-8">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
              Selected projects
            </p>
            <h2 className="display-title text-5xl sm:text-6xl md:text-8xl">Work</h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 md:block" style={{ color: "var(--muted)" }}>
            Each case study explains the problem, architecture, implementation, evidence, limitations, and business value.
          </p>
        </div>

        <div className="space-y-14 md:space-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="section-rule overflow-hidden py-6">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((group) => (
            <div key={group} className="flex">
              {["Reliable pipelines", "Clear data models", "Useful dashboards", "Honest analysis"].map((item) => (
                <span key={`${group}-${item}`} className="mx-8 font-serif text-3xl italic sm:text-5xl">
                  {item} ·
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
