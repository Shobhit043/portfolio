import { motion } from "motion/react";
import {
  CodechefIcon,
  CodeforcesIcon,
  GeeksforGeeksIcon,
  GithubIcon,
  KaggleIcon,
  LeetcodeIcon,
  LinkedinIcon,
} from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

const SPRING = { type: "spring", stiffness: 260, damping: 24 } as const;

function ProfileChipLogo({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes("github")) return <GithubIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
  if (lower.includes("linkedin")) return <LinkedinIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
  if (lower.includes("leetcode")) return <LeetcodeIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
  if (lower.includes("codeforces")) return <CodeforcesIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
  if (lower.includes("codechef")) return <CodechefIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
  if (lower.includes("geeksforgeeks")) return <GeeksforGeeksIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
  return <KaggleIcon className="h-3.5 w-3.5 shrink-0 text-primary" />;
}

export function Hero() {
  return (
    <section id="home" className="pt-16 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="border-l-2 border-primary pl-5 sm:pl-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className="text-sm font-medium text-primary"
          >
            AI Engineer · Backend Systems &amp; Applied LLMs
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.05 }}
            className="mt-2.5 text-4xl font-semibold tracking-[-0.025em] text-foreground sm:text-5xl sm:leading-[1.1]"
          >
            Shobhit Choudhry
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.1 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[17px]"
          >
            I build production AI systems, agentic RAG pipelines, and reliable backend services
            using Python, FastAPI, LangGraph, PostgreSQL (pgvector), and TypeScript. Currently an
            Associate Software Engineer at Antino Labs, shipping self-hosted LLM copilots,
            multimodal analytics pipelines, and evaluated AI backends.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.15 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {PROFILE.competitiveProfiles.map((profile) => {
              const shortName = profile.label.replace(/\s*\(.*?\)\s*/g, "");
              return (
                <a
                  key={profile.label}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={profile.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 hover:border-primary/50 hover:text-primary"
                >
                  <ProfileChipLogo label={profile.label} />
                  <span>{shortName}</span>
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
