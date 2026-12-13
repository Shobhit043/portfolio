import { Reveal } from "@/components/Reveal";
import { ACHIEVEMENTS, EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Education &amp; Achievements
          </h2>

          <div className="mt-8 grid gap-10 border-t border-b border-border py-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="text-sm font-semibold text-foreground">Education</h3>
              <div className="mt-4 space-y-2">
                <h4 className="text-base font-semibold text-foreground">
                  {EDUCATION.institution}
                </h4>
                <p className="text-sm font-medium text-primary">
                  {EDUCATION.degree}
                </p>
                <p className="tabular-nums text-sm text-muted-foreground">
                  {EDUCATION.period} · CGPA {EDUCATION.cgpa}
                </p>
                <ul className="list-disc space-y-2 pt-3 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {EDUCATION.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-border pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h3 className="text-sm font-semibold text-foreground">Achievements</h3>
              <ul className="mt-4 divide-y divide-border border-t border-b border-border">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item.title} className="py-3">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
