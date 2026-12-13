import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/data/portfolio";

function SpotlightProjectCard({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, color-mix(in oklch, var(--primary) 7%, transparent), transparent 75%)`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 26,
        delay: index * 0.05,
      }}
      onMouseMove={handleMouseMove}
      className="group/card relative grid gap-8 overflow-hidden rounded-lg border border-border bg-card p-5 shadow-xs transition-[border-color,opacity] duration-200 hover:!opacity-100 hover:border-primary/45 group-hover/list:opacity-75 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-10"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />

      <div className="relative z-10 lg:col-span-5">
        <Link
          to={`/projects/${project.slug}`}
          className="block overflow-hidden rounded-md border border-border bg-background transition-colors duration-150 hover:border-primary/40"
        >
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full object-contain p-2 transition-transform duration-300 group-hover/card:scale-[1.02]"
          />
        </Link>
      </div>

      <div className="relative z-10 lg:col-span-7">
        <p className="text-xs font-medium text-primary">{project.role}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors duration-150 hover:text-primary"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {project.summary}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-border pt-3.5 text-sm">
          <p className="tabular-nums text-foreground">
            <span className="font-medium">Outcome: </span>
            <span className="text-muted-foreground">{project.impactMetric}</span>
          </p>
          <p className="text-foreground">
            <span className="font-medium">Stack: </span>
            <span className="text-muted-foreground">{project.stack.join(", ")}</span>
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-primary-foreground transition-opacity duration-150 hover:opacity-90"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Read case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-foreground transition-colors duration-150 hover:border-primary/50 hover:text-primary"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Projects
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Selected backend, full-stack, and applied AI systems with architecture notes and source code.
            </p>
          </div>
        </Reveal>

        <div className="group/list mt-10 space-y-8">
          {FEATURED_PROJECTS.map((project, index) => (
            <SpotlightProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
