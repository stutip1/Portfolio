import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="container-shell py-16 md:py-28">
        <Reveal>
          <p className="mb-8 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
            About
          </p>
          <h1 className="display-title max-w-5xl text-[clamp(4rem,10vw,9rem)]">
            Engineering discipline, analytical clarity, and business context.
          </h1>
        </Reveal>

        <div className="mt-20 grid gap-14 section-rule pt-14 md:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
              Profile
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-7 text-lg leading-8" style={{ color: "var(--muted)" }}>
              <p>
                I work across data engineering, analytics, and business intelligence. My focus is not only building
                pipelines or dashboards, but defining the grain, controls, and business logic that make them trustworthy.
              </p>
              <p>
                My recent work includes modernizing legacy insurance data processing in Databricks, building operational
                analytics for IT and access management, analyzing customer churn, and automating financial reporting.
              </p>
              <p>
                I value clear assumptions, reproducible transformations, documented metrics, and direct communication
                with stakeholders.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-14 section-rule pt-14 md:grid-cols-[1fr_1.5fr]">
          <p className="text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
            Capabilities
          </p>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {[
              "Data pipeline design",
              "PySpark and SQL development",
              "Medallion architecture",
              "Dimensional modeling",
              "Data quality validation",
              "Power BI and Tableau",
              "Business requirements",
              "Operational analytics"
            ].map((item) => (
              <div key={item} className="border-b py-4" style={{ borderColor: "var(--border)" }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
