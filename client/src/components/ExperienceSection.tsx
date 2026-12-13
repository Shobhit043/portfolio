import { Reveal } from "@/components/Reveal";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Experience
          </h2>

          <div className="group/exp mt-8 divide-y divide-border border-t border-b border-border">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="grid gap-4 py-7 transition-[opacity,background-color] duration-200 hover:!opacity-100 hover:bg-card/60 group-hover/exp:opacity-65 lg:grid-cols-12 lg:gap-8 lg:px-3"
              >
                <div className="lg:col-span-4">
                  <h3 className="text-base font-semibold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    {exp.company} · {exp.location}
                  </p>
                  <p className="tabular-nums mt-1 text-sm text-muted-foreground">
                    {exp.period}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
