import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { FEATURED_PROJECTS } from "@/data/portfolio";

export function ProjectCaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = FEATURED_PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? FEATURED_PROJECTS[currentIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (project) {
      document.title = `${project.title} — Shobhit Choudhry`;
    }
    return () => {
      document.title = "Shobhit Choudhry — Software Engineer";
    };
  }, [project]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-6 pt-24 pb-24">
        <h1 className="text-2xl font-semibold text-foreground">Project not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The requested case study does not exist.
        </p>
        <Button asChild className="mt-6" variant="outline">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to portfolio
          </Link>
        </Button>
      </main>
    );
  }

  const nextProject = FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length];

  return (
    <main className="mx-auto max-w-4xl px-6 pt-16 pb-24">
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <header className="mt-8 border-b border-border pb-8">
          <p className="text-xs font-medium text-muted-foreground">{project.role}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="tabular-nums text-sm font-medium text-foreground">
              {project.impactMetric}
            </p>
            <Button asChild size="sm" variant="outline">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                View on GitHub
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
          </div>
        </header>

        <section className="grid border-b border-border md:grid-cols-2">
          <div className="py-8 md:border-r md:border-border md:pr-8">
            <h2 className="text-sm font-semibold text-foreground">Problem</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.problem}
            </p>
          </div>
          <div className="border-t border-border py-8 md:border-t-0 md:pl-8">
            <h2 className="text-sm font-semibold text-foreground">Solution</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.solution}
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            System Architecture
          </h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">
            Request and data flow across components.
          </p>
          <ArchitectureDiagram steps={project.architectureFlow} />
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Screenshot &amp; Architecture
          </h2>
          <figure className="mt-4 overflow-hidden rounded-md border border-border bg-card p-3">
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              loading="lazy"
              className="max-h-[520px] w-full object-contain"
            />
            <figcaption className="border-t border-border pt-3 text-xs text-muted-foreground">
              {project.imageCaption}
            </figcaption>
          </figure>
        </section>

        <section className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Technical Decisions
            </h2>
            <div className="mt-4 divide-y divide-border border-t border-b border-border">
              {project.technicalDecisions.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Engineering Challenges
            </h2>
            <div className="mt-4 divide-y divide-border border-t border-b border-border">
              {project.challenges.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 border-t border-border pt-6">
          <h2 className="text-sm font-semibold text-foreground">Technologies</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {project.stack.join(", ")}
          </p>
        </section>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Link
            to="/#projects"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← All projects
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-muted-foreground"
          >
            Next: {nextProject.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </footer>
      </motion.article>
    </main>
  );
}
