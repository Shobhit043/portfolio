import type { ArchitectureStep } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  steps: ArchitectureStep[];
}

export function ArchitectureDiagram({ steps }: ArchitectureDiagramProps) {
  return (
    <div className="rounded-md border border-border bg-card">
      <div className="grid divide-y divide-border md:grid-cols-5 md:divide-x md:divide-y-0">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col justify-between p-4">
            <div>
              <p className="tabular-nums text-xs font-medium text-muted-foreground">
                0{index + 1}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-foreground">
                {step.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
