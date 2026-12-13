export interface GithubRepo {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string;
  language: string;
  stars: number;
  forks: number;
  isFork: boolean;
  topics: string[];
  updatedAt: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactResponse {
  ok?: boolean;
  status?: number;
  id?: string;
  message?: string;
  error?: string;
  fieldErrors?: Partial<Record<keyof ContactPayload, string>>;
}

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export function getResumeUrl(): string {
  return `${API_BASE}/api/resume`;
}

export async function fetchGithubRepos(): Promise<{ username: string; repos: GithubRepo[] }> {
  const response = await fetch(`${API_BASE}/api/github/repos`);
  if (!response.ok) {
    throw new Error(`Failed to fetch repositories (${response.status})`);
  }
  return response.json();
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactResponse> {
  const response = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data: ContactResponse = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    return {
      ok: false,
      status: response.status,
      error: data.error || "Failed to send message.",
      fieldErrors: data.fieldErrors,
    };
  }
  return data;
}
