export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface TechnicalDecision {
  title: string;
  rationale: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  architectureFlow: ArchitectureStep[];
  technicalDecisions: TechnicalDecision[];
  challenges: TechnicalDecision[];
  stack: string[];
  githubUrl: string;
  impactMetric: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
}

export const PROFILE = {
  name: "Shobhit Choudhry",
  role: "Software & Full-Stack AI Engineer",
  headline: "Software Engineering, Backend Systems & Applied AI.",
  subheadline:
    "Software Engineer at Antino Labs and Integrated B.Tech + M.Tech CS graduate from JNU building reliable backends, full-stack web apps, and practical AI systems.",
  aboutParagraphs: [
    "I'm an AI Engineer with a strong foundation in backend systems and production software engineering. Currently, I work as an Associate Software Engineer at Antino Labs—where I received the Rising Star Award—building an enterprise AI copilot integrated with Microsoft Teams and Outlook using self-hosted LLMs, engineering Gemini-powered Python video analytics pipelines, and managing PostgreSQL migrations.",
    "Before Antino Labs, I interned as a Machine Learning Intern at Devnex Technologies deploying diffusion inference pipelines behind Python REST APIs on Google Cloud Platform, and as a Research Intern at Xiangshan Lab Wireless Group where I co-authored a paper published at IEEE MAPCON 2023. Across my work and projects, I focus on AI systems that are verifiable and reliable in production—combining hybrid RAG (pgvector + BM25), deterministic citation checks, LLM evaluation harnesses, and 4-bit quantized model serving.",
    "I hold an integrated B.Tech + M.Tech in Computer Science from Jawaharlal Nehru University (2021–2026, CGPA 8.4/10), where my thesis focused on privacy-preserving federated learning (FedRAP). Outside of building AI backends, I enjoy algorithmic problem solving (ICPC Regionals 2023 Qualifier, 700+ DSA problems) and am looking for AI Engineer and backend-focused engineering roles.",
  ],
  email: "shobhitchoudhry9@gmail.com",
  phone: "+91-7428671606",
  github: "https://github.com/Shobhit043",
  linkedin: "https://www.linkedin.com/in/shobhit-choudhry-319433230",
  competitiveProfiles: [
    { label: "GitHub", url: "https://github.com/Shobhit043" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shobhit-choudhry-319433230" },
    { label: "LeetCode", url: "https://leetcode.com/u/Shobhit043/" },
    { label: "Codeforces (Pupil)", url: "https://codeforces.com/profile/Dumb043" },
    { label: "CodeChef (3-star)", url: "https://www.codechef.com/users/dumb043" },
    { label: "GeeksforGeeks (700+ DSA)", url: "https://www.geeksforgeeks.org/profile/043dumb" },
    { label: "Kaggle", url: "https://www.kaggle.com/shobhit043" },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Associate Software Engineer",
    company: "Antino Labs",
    period: "Jun 2026 – Present",
    location: "On site",
    highlights: [
      "Developed an enterprise AI copilot powered by self-hosted LLMs, integrating directly with Microsoft Teams, Outlook, and Microsoft 365 services.",
      "Engineered an automated Python video analytics pipeline using the Gemini API to extract frame- and timestamp-level KPIs (lighting, mood, people count) and export per-video Excel and JSON reports.",
      "Administered PostgreSQL databases and authored schema and data migration scripts in Python with psycopg.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Devnex Technologies",
    period: "Sep 2024 – Feb 2025",
    location: "Remote",
    highlights: [
      "Optimized node-based ComfyUI diffusion workflows for text-to-image generation, background replacement, and face swapping on fashion imagery.",
      "Deployed inference pipelines on Google Cloud Platform (GCP) behind Python REST APIs for on-demand serving.",
      "Automated organization and labeling of a 50k+ image fashion dataset with Python scripts to improve training-data quality.",
    ],
  },
  {
    role: "Research Intern",
    company: "Xiangshan Lab Wireless Group",
    period: "Jun 2023 – Aug 2023",
    location: "Remote",
    highlights: [
      "Built Python visualization tools (Matplotlib, Plotly, Seaborn) to inspect 2D and 3D antenna radiation patterns for electromagnetic simulation analysis.",
      "Co-authored a research paper published at IEEE MAPCON 2023 (IEEE Xplore), contributing data analysis and visualizations.",
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "agentic-research-assistant",
    title: "Agentic Research Assistant",
    tagline: "FastAPI + LangGraph SSE agent with pgvector hybrid RAG & citation verification",
    role: "Full-Stack & AI Systems",
    summary:
      "A production-oriented research assistant that routes queries across 8 parallel tools, streams live execution traces over Server-Sent Events, and verifies every citation against retrieved passages in code.",
    problem:
      "LLM research assistants frequently hallucinate citations, miss exact keyword matches in dense-only vector search, and hide intermediate tool failures behind opaque loading spinners.",
    solution:
      "Built a FastAPI + LangGraph StateGraph backend paired with a single-page web UI that streams every tool call over SSE, combines BM25 and ONNX dense retrieval via Reciprocal Rank Fusion, and strips unsupported citations deterministically before returning answers.",
    architectureFlow: [
      { label: "Web UI (SSE)", detail: "Vanilla JS + DOMPurify streams live steps & traces" },
      { label: "FastAPI Gateway", detail: "API-key auth, rate limits, SSRF & injection guards" },
      { label: "LangGraph Router", detail: "Analyze -> Research <-> 8 parallel tools -> Answer" },
      { label: "Hybrid Retrieval", detail: "BM25 + fastembed ONNX fused via RRF + RapidOCR" },
      { label: "PostgreSQL / pgvector", detail: "HNSW vector index + session persistence (or SQLite)" },
    ],
    technicalDecisions: [
      {
        title: "Hybrid BM25 + pgvector HNSW with Reciprocal Rank Fusion",
        rationale:
          "Keyword-only search scored 88% correctness on a 17-question evaluation set; fusing BM25 with bge-small-en-v1.5 (fastembed ONNX, avoiding PyTorch image bloat) raised correctness to 100%.",
      },
      {
        title: "Deterministic Code-Level Citation Verification",
        rationale:
          "Instead of trusting the LLM to cite honestly, a post-generation verifier checks every citation badge against retrieved passages and removes unsupported claims, achieving 100% citation precision.",
      },
      {
        title: "Dual Storage Backend (PostgreSQL 16 + SQLite Fallback)",
        rationale:
          "Supports zero-config local startup with SQLite while scaling to PostgreSQL 16 + pgvector HNSW via psycopg 3 connection pools in Docker Compose.",
      },
    ],
    challenges: [
      {
        title: "Agent Failure Modes Exposed by LLM-as-Judge",
        rationale:
          "Building a dedicated evaluation harness (94% faithfulness) uncovered two subtle tool-loop failure modes; both were fixed and locked down with 155 offline pytest regression tests and GitHub Actions CI.",
      },
      {
        title: "Scanned PDFs & Security Hardening",
        rationale:
          "Added RapidOCR (PaddleOCR on ONNX) with pypdfium2 for scanned documents and implemented SSRF-safe web fetching, prompt-injection guardrails, and Prometheus metrics.",
      },
    ],
    stack: [
      "FastAPI",
      "LangGraph",
      "PostgreSQL / pgvector",
      "SQLite",
      "Server-Sent Events",
      "fastembed (ONNX)",
      "Docker",
      "pytest (155 tests)",
    ],
    githubUrl: "https://github.com/Shobhit043/research_agent",
    impactMetric: "100% citation precision · 94% faithfulness · 155 CI tests",
    imageSrc: "/projects/research-agent.png",
    imageAlt: "Agentic Research Assistant UI showing verified citations and live research trace",
    imageCaption: "Live research trace, verified citation badges, and source drawer from the repository.",
  },
  {
    slug: "fedrap",
    title: "FedRAP: Federated Recall-Adaptive Pruning",
    tagline: "Privacy-preserving federated learning framework with encrypted updates & adaptive pruning",
    role: "ML Systems & Distributed Research",
    summary:
      "M.Tech thesis and modular PyTorch framework for credit-card fraud detection across Non-IID clients, combining minority-aware weight pruning with AES-GCM encrypted updates and secure aggregation.",
    problem:
      "Standard federated learning (FedAvg) wastes bandwidth transmitting dense neural network updates and degrades sharply on severely imbalanced, Non-IID fraud datasets across institutions.",
    solution:
      "Designed FedRAP to rank hidden-layer weights using a minority-aware importance score and dynamically adapt the pruning factor based on validation recall, wrapped in a reproducible experiment runner.",
    architectureFlow: [
      { label: "Data Partitioner", detail: "IID & Dirichlet Non-IID splits + oversampling" },
      { label: "Local Client Training", detail: "PyTorch MLP/SVM/LogReg + minority-aware scoring" },
      { label: "Recall-Adaptive Pruning", detail: "Dynamic sparsity factor from validation recall" },
      { label: "Secure Transport", detail: "Optional AES-GCM payload encryption + mask agg" },
      { label: "Central Aggregator", detail: "Server/federated eval + JSON artifact logging" },
    ],
    technicalDecisions: [
      {
        title: "Minority-Aware Importance Scoring",
        rationale:
          "Magnitude-only pruning drops weights critical to rare fraud cases; scoring weights with minority-class sensitivity preserved recall under Non-IID Dirichlet partitions, achieving 0.802 F1 vs 0.754 for FedAvg.",
      },
      {
        title: "AES-GCM Encryption & Mask-Based Secure Aggregation",
        rationale:
          "Added optional cryptographic payload protection and mask-based aggregation so individual client gradients cannot be inspected in transit.",
      },
    ],
    challenges: [
      {
        title: "Reproducibility Across Multi-Seed Ablations",
        rationale:
          "Built per-run JSON artifact tracking (resolved config, data summaries, communication cost, git metadata) and automated ablation runners for thesis and IEEE paper figures.",
      },
      {
        title: "Communication vs. Accuracy Tradeoff",
        rationale:
          "Calibrating pruning schedules from validation recall cut theoretical communication cost by 25.4% compared to dense FedAvg without sacrificing fraud detection F1.",
      },
    ],
    stack: ["Python", "PyTorch", "Federated Learning", "AES-GCM", "Scikit-learn", "NumPy"],
    githubUrl: "https://github.com/Shobhit043/FedNet",
    impactMetric: "0.802 F1 (Non-IID) · 25.4% lower communication vs dense FedAvg",
    imageSrc: "/projects/fednet-architecture.png",
    imageAlt: "FedRAP federated learning system architecture diagram",
    imageCaption: "FedRAP system architecture diagram from the FedNet repository.",
  },
  {
    slug: "genfillx",
    title: "GenFillX",
    tagline: "Distributed 4-bit quantized FLUX.1 inference APIs with Gradio & CLIP evaluation",
    role: "Backend Inference & Quantization",
    summary:
      "Full-stack generative image application supporting text-to-image, inpainting, and outpainting on FLUX.1 models by splitting quantized FastAPI inference workers across free-tier 15 GB GPUs.",
    problem:
      "FLUX.1-schnell and FLUX.1-Fill-dev together require ~50 GB of VRAM, making them impossible to run simultaneously on standard 15 GB T4 GPUs (Colab/Kaggle).",
    solution:
      "Applied 4-bit double quantization via bitsandbytes, hosted quantized weights on Hugging Face Hub, exposed each model behind separate FastAPI/Uvicorn REST services, and unified them in a multilingual Gradio client.",
    architectureFlow: [
      { label: "Gradio Web Client", detail: "Text-to-image, mask inpainting & outpainting UI" },
      { label: "Prompt Translator", detail: "Multilingual prompt translation via deep-translator" },
      { label: "FastAPI Worker A", detail: "4-bit quantized FLUX.1-schnell (15 GB GPU)" },
      { label: "FastAPI Worker B", detail: "4-bit quantized FLUX.1-Fill-dev (15 GB GPU)" },
      { label: "CLIP Evaluator", detail: "Automated prompt-image alignment scoring" },
    ],
    technicalDecisions: [
      {
        title: "4-Bit Double Quantization (bitsandbytes)",
        rationale:
          "Compressed ~50 GB of model weights to fit comfortably within 15 GB VRAM budgets while preserving visual fidelity, verified via OpenAI CLIP similarity scores.",
      },
      {
        title: "Decoupled FastAPI Microservices + CPU Gradio Frontend",
        rationale:
          "Separating GPU inference servers from the Gradio frontend allowed independent scaling across two separate GPU notebooks without blocking UI responsiveness.",
      },
    ],
    challenges: [
      {
        title: "Memory Ceiling on Free-Tier GPUs",
        rationale:
          "Pre-quantizing and pushing 4-bit weights to Hugging Face Hub eliminated repeated OOM spikes during cold starts.",
      },
    ],
    stack: ["FastAPI", "Uvicorn", "Gradio", "Diffusers", "FLUX.1", "bitsandbytes", "CLIP"],
    githubUrl: "https://github.com/Shobhit043/Flux_project",
    impactMetric: "~50 GB models compressed to run on 15 GB GPUs",
    imageSrc: "/projects/genfillx-ui.png",
    imageAlt: "GenFillX Gradio interface screenshot",
    imageCaption: "GenFillX Gradio web interface from the Flux_project repository.",
  },
  {
    slug: "ragas-eval",
    title: "RAGAS Evaluation Suite",
    tagline: "Session-isolated Streamlit + ChromaDB RAG benchmarking app & resumable CLI",
    role: "Full-Stack Python & Evaluation",
    summary:
      "An interactive RAG benchmarking tool and CLI allowing users to upload PDFs/text, build isolated ChromaDB vector indexes, query an NVIDIA-hosted LLM, and export RAGAS metric plots and CSVs.",
    problem:
      "Evaluating RAG pipelines across chunking strategies and multiple metrics is slow, mixes user state across sessions, and loses expensive LLM evaluation progress on transient API failures.",
    solution:
      "Built a dual-mode application: a session-isolated in-memory ChromaDB Streamlit web UI for interactive inspection, and a persistent CLI backed by a resumable `eval_cache.json` so interrupted batch evaluations resume cleanly.",
    architectureFlow: [
      { label: "Document Ingestion", detail: "PDF/TXT parsing + RecursiveCharacterTextSplitter" },
      { label: "Embeddings", detail: "all-MiniLM-L6-v2 vectorization" },
      { label: "ChromaDB Store", detail: "Session-isolated in-memory (UI) or disk (CLI)" },
      { label: "LLM & RAGAS", detail: "Top-5 retrieval -> NVIDIA LLM -> RAGAS scoring" },
      { label: "Exports & Cache", detail: "CSV tables, PNG comparison charts, eval_cache.json" },
    ],
    technicalDecisions: [
      {
        title: "Session-Isolated In-Memory ChromaDB vs. Persistent CLI Store",
        rationale:
          "Web users never overwrite each other's uploads or pollute disk state, while CLI batch runs persist indexes under `db/chroma_db/` for repeatable benchmarks.",
      },
      {
        title: "Resumable Evaluation Cache (`eval_cache.json`)",
        rationale:
          "Reusing cached answers and scores within a session or CLI run avoids redundant LLM API calls when adding new RAGAS metrics.",
      },
    ],
    challenges: [
      {
        title: "Preventing Cross-User Data Leakage in Multi-User UI",
        rationale:
          "Scoped ChromaDB clients, uploaded chunks, and generated plots strictly to Streamlit session state with clean reset boundaries.",
      },
    ],
    stack: ["Python 3.13", "Streamlit", "ChromaDB", "RAGAS", "LangChain", "pytest", "uv"],
    githubUrl: "https://github.com/Shobhit043/ragas_eval",
    impactMetric: "Session-isolated vector store · Resumable batch evaluation",
    imageSrc: "/projects/ragas-eval-ui.png",
    imageAlt: "RAGAS Evaluation Streamlit UI screenshot",
    imageCaption: "Ask-a-question and metric scoring interface from the ragas_eval repository.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL", "Shell"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "Server-Sent Events", "JWT Auth"],
  },
  {
    category: "Frontend",
    items: ["React", "Tailwind CSS", "shadcn/ui", "HTML5", "CSS3", "Streamlit", "Gradio"],
  },
  {
    category: "Databases & Vector Stores",
    items: ["PostgreSQL (pgvector)", "MongoDB (Mongoose)", "MySQL", "SQLite", "ChromaDB"],
  },
  {
    category: "AI & LLM Systems",
    items: ["LangGraph", "LangChain", "Hybrid RAG (BM25 + Dense)", "AI Agents", "LLM Evaluation (RAGAS)", "Prompt Engineering"],
  },
  {
    category: "ML, DevOps & Testing",
    items: ["PyTorch", "TensorFlow / Keras", "Hugging Face", "Docker", "GitHub Actions CI", "GCP", "pytest", "Git"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { title: "Rising Star Award — Antino Labs (Aug 2026)", detail: "Recognized for engineering delivery on enterprise AI and backend systems." },
  { title: "ICPC Regionals 2023 Qualifier", detail: "Qualified for the ACM-ICPC Regional competitive programming contest." },
  { title: "Competitive Programming & DSA", detail: "Pupil on Codeforces, 3-star on CodeChef, 700+ DSA problems solved on GeeksforGeeks." },
  { title: "IEEE MAPCON 2023 Co-Author", detail: "Published research paper on 2D/3D antenna radiation visualization (IEEE Xplore)." },
  { title: "Knotic Ecosphere Hackathon Finalist & 2nd in Cybug JNU", detail: "Finalist in team hackathon and 2nd place in campus debugging contest." },
];

export const EDUCATION = {
  institution: "School of Engineering, Jawaharlal Nehru University",
  degree: "B.Tech + M.Tech (Integrated) in Computer Science",
  period: "2021 – 2026",
  cgpa: "8.4 / 10",
  highlights: [
    "M.Tech Thesis: FedRAP — Federated Recall-Adaptive Pruning for credit-card fraud detection under Non-IID clients.",
    "Relevant Coursework: Data Structures & Algorithms, Databases, Operating Systems, Computer Networks, Machine Learning, Deep Learning.",
  ],
};

export const FEATURED_REPO_NAMES = new Set(["research_agent", "FedNet", "Flux_project", "ragas_eval"]);
