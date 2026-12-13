import { Reveal } from "@/components/Reveal";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Technical Skills
          </h2>

          <div className="mt-8 divide-y divide-border border-t border-b border-border">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="grid gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <h3 className="text-sm font-medium text-foreground sm:col-span-4">
                  {group.category}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-8">
                  {group.items.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
