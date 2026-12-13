import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/Reveal";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PROFILE } from "@/data/portfolio";
import { getResumeUrl, submitContactForm, type ContactPayload } from "@/lib/api";

const INITIAL_FORM: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [formKey, setFormKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
    mailtoHref?: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactPayload, string>>
  >({});

  const updateField = (key: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setStatus(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const result = await submitContactForm(form);
      if (!result.ok) {
        setFieldErrors(result.fieldErrors || {});
        const mailtoBody = `Hi Shobhit,\n\n${form.message}\n\n—\n${form.name}\n${form.email}`;
        const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(mailtoBody)}`;
        setStatus({
          type: "error",
          text:
            result.status === 503
              ? "Direct server delivery is not configured yet—you can send this exact message via your email app below."
              : result.error || "Please check your inputs and try again.",
          mailtoHref: result.status === 503 || !result.fieldErrors ? mailtoHref : undefined,
        });
        return;
      }

      setForm(INITIAL_FORM);
      setFormKey((k) => k + 1);
      setStatus({
        type: "success",
        text: result.message || "Thanks for reaching out. Your message has been received.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your message. Please email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Contact
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Available for software engineering and full-stack developer roles.
              </p>
            </div>

            <div className="space-y-3 border-t border-border pt-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-sm text-foreground transition-colors duration-150 hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="tabular-nums flex items-center gap-3 text-sm text-foreground transition-colors duration-150 hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={getResumeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-foreground transition-colors duration-150 hover:text-primary"
              >
                <FileText className="h-4 w-4 text-primary" />
                <span>Resume (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </div>

              <div className="flex flex-wrap gap-2.5 border-t border-border pt-5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors duration-150 hover:border-primary/50 hover:text-primary"
                >
                  <GithubIcon className="h-3.5 w-3.5 text-primary" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors duration-150 hover:border-primary/50 hover:text-primary"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-primary" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                </a>
              </div>
          </div>

          <form
            key={formKey}
            onSubmit={handleSubmit}
            noValidate={false}
            className="space-y-4 rounded-lg border border-border bg-card p-6 shadow-xs lg:col-span-7"
          >
            <div className="sr-only" aria-hidden="true">
              <Label htmlFor="contact-website">Website</Label>
              <Input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website || ""}
                onChange={(e) => updateField("website", e.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="field-control bg-background"
                  placeholder="Your name"
                />
                <p className="field-error hidden text-xs text-destructive">
                  {fieldErrors.name || "Please enter your name (at least 2 characters)."}
                </p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="field-control bg-background"
                  placeholder="you@example.com"
                />
                <p className="field-error hidden text-xs text-destructive">
                  {fieldErrors.email || "Please enter a valid email address."}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-subject">Subject</Label>
              <Input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={2}
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                aria-invalid={Boolean(fieldErrors.subject)}
                className="field-control bg-background"
                placeholder="Role, project, or inquiry"
              />
              <p className="field-error hidden text-xs text-destructive">
                {fieldErrors.subject || "Please enter a subject."}
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={4}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                aria-invalid={Boolean(fieldErrors.message)}
                className="field-control bg-background"
                placeholder="Write your message..."
              />
              <p className="field-error hidden text-xs text-destructive">
                {fieldErrors.message || "Please write at least 10 characters."}
              </p>
            </div>

            {status && (
              <div
                role="status"
                className={`space-y-2 rounded-sm border px-3.5 py-2.5 text-sm ${
                  status.type === "success"
                    ? "border-primary/30 bg-accent text-foreground"
                    : "border-destructive/40 bg-destructive/10 text-destructive"
                }`}
              >
                <div className="flex items-center gap-2">
                  {status.type === "success" && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  )}
                  <span>{status.text}</span>
                </div>
                {status.mailtoHref && (
                  <div>
                    <a
                      href={status.mailtoHref}
                      className="inline-flex items-center gap-1.5 font-medium text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open pre-filled email to {PROFILE.email}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            )}

            <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
              <Send className="mr-2 h-3.5 w-3.5" />
              {submitting ? "Sending..." : "Send message"}
            </Button>
          </form>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
