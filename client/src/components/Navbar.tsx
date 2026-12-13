import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { FileText, Menu, X } from "lucide-react";
import { getResumeUrl } from "@/lib/api";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const manualTargetRef = useRef<string | null>(null);
  const manualTimerRef = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (manualTargetRef.current) return;

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollTop < 40) {
        setActiveId("");
        return;
      }

      if (winHeight + scrollTop >= docHeight - 48) {
        setActiveId(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      const threshold = 140;
      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const onScrollEnd = () => {
      if (manualTargetRef.current) {
        manualTargetRef.current = null;
        if (manualTimerRef.current) {
          window.clearTimeout(manualTimerRef.current);
          manualTimerRef.current = null;
        }
        updateActiveSection();
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

  const handleSectionClick = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      manualTargetRef.current = id;
      setActiveId(id);
      if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
      manualTimerRef.current = window.setTimeout(() => {
        manualTargetRef.current = null;
        manualTimerRef.current = null;
      }, 1200);
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-150 ${
        scrolled ? "border-border bg-background" : "border-transparent bg-background"
      }`}
    >
      <div className="flex h-16 w-full items-center justify-end px-6 sm:px-8">
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === "/" && activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSectionClick(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-primary"
                  />
                )}
              </button>
            );
          })}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            href={getResumeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-primary/50 hover:text-primary"
          >
            <FileText className="h-3.5 w-3.5 text-primary" />
            Resume
          </motion.a>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-muted"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(link.id)}
                  className="block w-full py-1 text-left text-sm font-medium text-foreground"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href={getResumeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-primary"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume (PDF)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
