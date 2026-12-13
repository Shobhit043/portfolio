import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredScheme(): Scheme | null {
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyScheme(stored: Scheme | null) {
  const effective = stored ?? getSystemScheme();
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? "light dark";
  }
  document.documentElement.classList.toggle("dark", effective === "dark");
}

export function ThemeToggle() {
  const [rendered, setRendered] = useState<Scheme>(() => {
    if (typeof window === "undefined") return "light";
    return getStoredScheme() ?? getSystemScheme();
  });

  useEffect(() => {
    const sync = () => {
      const stored = getStoredScheme();
      applyScheme(stored);
      setRendered(stored ?? getSystemScheme());
    };

    sync();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const handleToggle = () => {
    const target: Scheme = rendered === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        applyScheme(null);
      } else {
        localStorage.setItem("color-scheme", target);
        applyScheme(target);
      }
    } catch {
      applyScheme(target);
    }
    setRendered(target);
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      aria-label={rendered === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="h-9 w-9 shrink-0 rounded-full"
    >
      {rendered === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
