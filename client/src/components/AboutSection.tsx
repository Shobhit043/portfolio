import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

const SNAPSHOT_ITEMS = [
  { label: "Current Role", value: "Associate Software Engineer, Antino Labs" },
  { label: "Degree", value: "B.Tech + M.Tech CS, JNU (2021–2026)" },
  { label: "Core Focus", value: "AI Engineering, LLM Systems & Backend APIs" },
  { label: "Problem Solving", value: "ICPC Regionals 2023 · 700+ DSA Problems" },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            About
          </h2>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-7">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="rounded-lg border border-border bg-card p-5 lg:col-span-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                At a glance
              </h3>
              <dl className="mt-4 divide-y divide-border border-t border-border">
                {SNAPSHOT_ITEMS.map((item) => (
                  <div key={item.label} className="py-3 first:pt-3 last:pb-0">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-foreground">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
