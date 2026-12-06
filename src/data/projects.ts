export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectDetail {
  id: string;
  title: string;
  tagline: string;
  categories: ("web" | "mobile" | "desktop" | "opensource")[];
  badge: { label: string; color: string };
  image: string;
  screenshots?: ProjectScreenshot[];
  description: string;
  fullOverview: string;
  role: string;
  timeline: string;
  client: string;
  status: string;
  liveUrl?: string;
  githubUrl: string;
  metrics: { label: string; value: string }[];
  tags: { name: string; iconKey: string }[];
  features: { title: string; description: string; iconName: string }[];
  techStack: {
    category: string;
    items: { name: string; iconKey: string }[];
  }[];
  challenges: { challenge: string; solution: string }[];
}

export const projectsList: ProjectDetail[] = [
  {
    id: "codethesis-ai",
    title: "CodeThesis AI",
    tagline: "AI-powered academic engineering workspace calibrated for university thesis research, implementation, and defense.",
    categories: ["web", "opensource"],
    badge: { label: "AI SaaS Platform", color: "text-sky-400 bg-sky-500/10 border-sky-500/20" },
    image: "/images/projects/codethesis-home.png",
    screenshots: [
      {
        src: "/images/projects/codethesis-home.png",
        caption: "Landing Page — Calibrated for Nigerian Universities & NUC Academic Standards",
      },
      {
        src: "/images/projects/codethesis-studio.png",
        caption: "Academic Engineering Workspace & Authentication Portal",
      },
    ],
    description:
      "An end-to-end academic engineering platform that generates 5-chapter dissertations with verified APA 7th citations, system architecture diagrams, and oral defense preparation.",
    fullOverview:
      "CodeThesis AI is a full-stack Next.js platform engineered for final-year undergraduate and postgraduate students. It combines structured academic chapter generation, verified DOI citation grounding, automated DOCX/PPTX export pipelines, and interactive viva defense simulators calibrated to Nigerian university and NUC standards.",
    role: "Founder & Full-Stack Engineer",
    timeline: "2026",
    client: "EdTech SaaS Product",
    status: "Production Ready",
    githubUrl: "https://github.com/yaseeradam/codethesis.ai",
    metrics: [
      { label: "Institutions Supported", value: "80+" },
      { label: "Turnitin Similarity", value: "< 8%" },
      { label: "Export Formats", value: "DOCX / PPTX" },
      { label: "Citation Standard", value: "APA 7th" },
    ],
    tags: [
      { name: "Next.js", iconKey: "next" },
      { name: "React", iconKey: "react" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "PostgreSQL", iconKey: "postgres" },
    ],
    features: [
      {
        title: "5-Chapter Thesis Studio",
        description:
          "Structured academic generation from Chapter 1 Introduction through Chapter 5 Conclusion with supervisor-ready formatting.",
        iconName: "FileText",
      },
      {
        title: "Verified Citation Grounding",
        description:
          "APA 7th edition reference validation with real DOI verification to prevent fabricated academic citations.",
        iconName: "Shield",
      },
      {
        title: "Automated DOCX & Defense Slides",
        description:
          "One-click export to formatted Microsoft Word (.docx) manuscripts and PowerPoint (.pptx) defense decks.",
        iconName: "Sparkles",
      },
      {
        title: "Oral Viva Defense Simulator",
        description:
          "Interactive examiner Q&A preparation tailored to each student's specific methodology, dataset, and system architecture.",
        iconName: "Target",
      },
    ],
    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "Next.js 16", iconKey: "next" },
          { name: "React 19", iconKey: "react" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
        ],
      },
      {
        category: "Backend & Data",
        items: [
          { name: "Neon PostgreSQL", iconKey: "postgres" },
          { name: "Firebase Auth", iconKey: "firebase" },
          { name: "Node.js", iconKey: "node" },
        ],
      },
      {
        category: "Document Engines",
        items: [
          { name: "docx / pptxgenjs", iconKey: "typescript" },
          { name: "Git & GitHub", iconKey: "git" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Generating publication-grade Word documents and defense slide decks deterministically in the browser/server.",
        solution:
          "Built modular AST-to-DOCX and PPTX compilers using docx and pptxgenjs with consistent university typography and table layouts.",
      },
      {
        challenge: "Maintaining low Turnitin similarity scores while synthesizing domain-specific literature.",
        solution:
          "Implemented multi-pass paraphrasing, primary source citation injection, and structural originality checks.",
      },
    ],
  },
  {
    id: "academyhub-dashboard",
    title: "AcademyHub & Gate Biometrics",
    tagline: "Enterprise cloud school management suite with ZKTeco K40 biometric turnstiles and WhatsApp parent alerts.",
    categories: ["web", "desktop", "opensource"],
    badge: { label: "SaaS & Biometrics", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
    image: "/images/projects/academyhub-dashboard.jpg",
    screenshots: [
      {
        src: "/images/projects/academyhub-dashboard.jpg",
        caption: "AcademyHub Admin Dashboard — Live System Metrics, Students, Teachers & Classes",
      },
      {
        src: "/images/projects/academyhub-login.jpg",
        caption: "Multi-Role Authentication Portal — Staff, Parent & Student Access",
      },
      {
        src: "/images/projects/academyhub-teachers.jpg",
        caption: "Teaching Staff Registry — Subject Allocations & ZKTeco K40 Biometric IDs",
      },
      {
        src: "/images/projects/academyhub-scores.jpg",
        caption: "Score Entry Sheet — CA1, CA2, Exam Grading & Automated Grade Computation",
      },
      {
        src: "/images/projects/academyhub-rollcall.jpg",
        caption: "Real-Time Attendance Console — 2×2 Touch Controls with Instant Auto-Save",
      },
      {
        src: "/images/projects/academyhub-gate.png",
        caption: "Live Gate Monitor — Real-Time ZKTeco K40 Biometric Turnstile Punch Stream",
      },
      {
        src: "/images/projects/academyhub-attendance.png",
        caption: "Class Attendance Headcount & Turnstile Influx Analytics",
      },
      {
        src: "/images/projects/academyhub-reports.png",
        caption: "Statutory Attendance Audit Log & 1-Click PDF Export Center",
      },
      {
        src: "/images/projects/academygate-home.png",
        caption: "AcademyGate v2.0 — Live SSE Turnstile Kiosk Console",
      },
    ],
    description:
      "A full-featured school management and campus security ecosystem built with Laravel 11, Livewire v3, and React, unifying ZKTeco K40 biometric gate scans, automated WhatsApp arrival alerts, grading, and fee management.",
    fullOverview:
      "AcademyHub is an enterprise-grade, multi-tenant cloud School Management System designed for primary, secondary, and tertiary institutions. It unifies physical ZKTeco K40 biometric gate turnstiles, real-time SSE punch streaming, automated WhatsApp arrival/departure notifications for parents, terminal broadsheet computation, and tuition reconciliation.",
    role: "Lead Full-Stack & Systems Architect",
    timeline: "2024 – 2026",
    client: "AI Integrated Academy & EdTech",
    status: "Live in Production",
    githubUrl: "https://github.com/yaseeradam/AcademyHub",
    metrics: [
      { label: "Students Managed", value: "1,000+" },
      { label: "Biometric Latency", value: "~24ms" },
      { label: "Peak Throughput", value: "64 / 10m" },
      { label: "System Availability", value: "99.9%" },
    ],
    tags: [
      { name: "Laravel 11", iconKey: "laravel" },
      { name: "PHP 8.2", iconKey: "php" },
      { name: "React", iconKey: "react" },
      { name: "MySQL", iconKey: "mysql" },
    ],
    features: [
      {
        title: "ZKTeco K40 Biometric Gate Sync",
        description:
          "Real-time fingerprint and RFID turnstile monitoring with anti-passback protection and ~24ms cloud sync latency.",
        iconName: "Shield",
      },
      {
        title: "Automated WhatsApp Arrival Alerts",
        description:
          "Instant WhatsApp notifications dispatched to guardians the moment a student taps in or departs the school gate.",
        iconName: "MessageSquare",
      },
      {
        title: "Broadsheets & PDF Report Cards",
        description:
          "Auto-calculates term GPAs, subject ranks, and statutory attendance logs with 1-click PDF/Excel export.",
        iconName: "GraduationCap",
      },
      {
        title: "Tuition & Financial Governance",
        description:
          "Structured tuition billing, partial payment tracking, digital receipts, and real-time overdue balance alerts.",
        iconName: "CreditCard",
      },
    ],
    techStack: [
      {
        category: "Backend & Core",
        items: [
          { name: "Laravel 11", iconKey: "laravel" },
          { name: "PHP 8.2+", iconKey: "php" },
          { name: "Livewire v3", iconKey: "laravel" },
          { name: "MySQL 8", iconKey: "mysql" },
        ],
      },
      {
        category: "Gate Kiosk & UI",
        items: [
          { name: "React 19", iconKey: "react" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
          { name: "Python ZK Bridge", iconKey: "python" },
        ],
      },
      {
        category: "Infrastructure",
        items: [
          { name: "Docker", iconKey: "docker" },
          { name: "WhatsApp Cloud API", iconKey: "wa" },
          { name: "Git", iconKey: "git" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Synchronizing physical ZKTeco K40 hardware punches with the cloud dashboard without duplicate-tap race conditions.",
        solution:
          "Built a Python ZK bridge with Server-Sent Events (SSE) and a 15-minute anti-passback deduplication window.",
      },
      {
        challenge: "Ensuring manual teacher roll-call never overrides verified physical biometric gate scans.",
        solution:
          "Implemented biometric punch protection in the attendance engine so hardware-verified arrivals remain immutable.",
      },
    ],
  },
  {
    id: "globalpeak-consultancy",
    title: "Global Peak Education Consultancy",
    tagline: "End-to-end international study abroad platform connecting students with 139+ partner universities.",
    categories: ["web"],
    badge: { label: "Live Production", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    image: "/images/projects/globalpeak-home.png",
    screenshots: [
      {
        src: "/images/projects/globalpeak-home.png",
        caption: "Global Peak Hero — Official University Representatives & Study Abroad Portal",
      },
      {
        src: "/images/projects/globalpeak-scroll.png",
        caption: "Admissions Metrics, Scholarship Matching & Visa Assistance Modules",
      },
    ],
    description:
      "A production web platform for Global Peak Education Consultancy supporting university discovery, scholarship matching, document preparation, and student visa applications across 5+ countries.",
    fullOverview:
      "Global Peak Education Consultancy is a full-stack Next.js web application built for an international education agency operating since 2014. The platform streamlines university selection across Turkey, Malaysia, Poland, the UK, and Albania, featuring free eligibility assessments, partner agent onboarding, and student application tracking.",
    role: "Full-Stack Developer & UI Designer",
    timeline: "2025 – 2026",
    client: "Global Peak Education Consultancy",
    status: "Live & Deployed",
    liveUrl: "https://globalpeak-delta.vercel.app",
    githubUrl: "https://github.com/yaseeradam/globalpeak",
    metrics: [
      { label: "Students Placed", value: "4,650+" },
      { label: "Partner Universities", value: "139+" },
      { label: "Visa Success Rate", value: "92%" },
      { label: "Countries Covered", value: "5+" },
    ],
    tags: [
      { name: "Next.js", iconKey: "next" },
      { name: "React", iconKey: "react" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "TypeScript", iconKey: "typescript" },
    ],
    features: [
      {
        title: "University & Course Explorer",
        description:
          "Structured browsing across 139+ partner universities in Turkey, Malaysia, Poland, the UK, and Albania.",
        iconName: "Compass",
      },
      {
        title: "Free Eligibility Assessment",
        description:
          "Guided intake workflow matching prospective students with qualifying academic programs and scholarships.",
        iconName: "Target",
      },
      {
        title: "Document & Visa Support",
        description:
          "End-to-end SOP review, transcript verification, and student visa preparation workflows.",
        iconName: "FileText",
      },
      {
        title: "Agent & Student Portals",
        description:
          "Dedicated login and onboarding flows for both direct applicants and partner recruitment agents.",
        iconName: "Key",
      },
    ],
    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "Next.js", iconKey: "next" },
          { name: "React", iconKey: "react" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
        ],
      },
      {
        category: "Deployment",
        items: [
          { name: "Vercel Edge", iconKey: "next" },
          { name: "Git & GitHub", iconKey: "git" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Presenting dense international admissions data and 139+ university options without overwhelming first-time applicants.",
        solution:
          "Designed a calm editorial hierarchy with country quick-filters, clear 6-step support cards, and progressive assessment CTAs.",
      },
      {
        challenge: "Delivering fast initial page loads across mobile networks in West Africa.",
        solution:
          "Optimized hero assets with Next.js static generation and responsive image sizing.",
      },
    ],
  },
  {
    id: "ai-academy-portal",
    title: "AI Integrated Academy Portal",
    tagline: "Phone-verified student information and parent/staff data verification portal.",
    categories: ["web", "opensource"],
    badge: { label: "Live EdTech", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    image: "/images/projects/aiacademy-home.png",
    screenshots: [
      {
        src: "/images/projects/aiacademy-home.png",
        caption: "Data Verification Portal — Phone-Authenticated Parent & Staff Access",
      },
    ],
    description:
      "A live student information and data verification portal for AI Integrated Academy Argungu, enabling parents and staff to verify enrollment details, class allocations, and download official documents.",
    fullOverview:
      "Built for AI Integrated Academy Argungu (Kebbi State), this portal eliminates manual paper verification queues at the school desk. Parents and staff sign in using their registered phone number to verify student profiles, check 2025/2026 academic session class allocations, and download official enrollment slips.",
    role: "Full-Stack & Systems Engineer",
    timeline: "2025 – 2026",
    client: "AI Integrated Academy Argungu",
    status: "Live & Active",
    liveUrl: "https://aiacademy-sandy.vercel.app",
    githubUrl: "https://github.com/yaseeradam/aiacademy",
    metrics: [
      { label: "Session Active", value: "2025/2026" },
      { label: "Auth Method", value: "Phone OTP" },
      { label: "Response Latency", value: "< 1.5s" },
      { label: "App Download Req.", value: "0 MB" },
    ],
    tags: [
      { name: "Next.js", iconKey: "next" },
      { name: "React", iconKey: "react" },
      { name: "Node.js", iconKey: "node" },
      { name: "MongoDB", iconKey: "mongodb" },
    ],
    features: [
      {
        title: "Phone-Based Profile Verification",
        description:
          "Frictionless lookup using registered guardian or staff phone numbers without requiring complex passwords.",
        iconName: "Key",
      },
      {
        title: "Class Allocation & Enrollment Sync",
        description:
          "Real-time verification of student arm assignments, admission numbers, and academic session status.",
        iconName: "GraduationCap",
      },
      {
        title: "Official Document Downloads",
        description:
          "Instant generation and download of verified student data slips and institutional records.",
        iconName: "FileText",
      },
      {
        title: "Low-Bandwidth Mobile First",
        description:
          "Lightweight UI engineered to load reliably on 3G mobile connections for parents across Kebbi State.",
        iconName: "Zap",
      },
    ],
    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "Next.js", iconKey: "next" },
          { name: "React", iconKey: "react" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
        ],
      },
      {
        category: "Backend & Data",
        items: [
          { name: "Node.js", iconKey: "node" },
          { name: "MongoDB", iconKey: "mongodb" },
        ],
      },
      {
        category: "Deployment",
        items: [
          { name: "Vercel", iconKey: "next" },
          { name: "Git", iconKey: "git" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Making institutional record verification accessible to non-technical parents on mobile phones.",
        solution:
          "Replaced multi-field login forms with a single registered phone number verification flow and clear school desk support links.",
      },
      {
        challenge: "Protecting confidential student records while keeping lookup fast.",
        solution:
          "Implemented encrypted session tokens and server-side phone normalization against authorized guardian records.",
      },
    ],
  },
  {
    id: "police-record-system",
    title: "FrontalMinds Digital Record System",
    tagline: "Modern digital records management system for law enforcement precincts.",
    categories: ["web", "desktop", "opensource"],
    badge: { label: "Web & Desktop", color: "text-sky-400 bg-sky-500/10 border-sky-500/20" },
    image: "/images/projects/police.png",
    screenshots: [
      {
        src: "/images/projects/police.png",
        caption: "FrontalMinds DRS — Case Management & Precinct Analytics Interface",
      },
    ],
    description:
      "A modern digital records system for managing police cases, arrests, patrol logs and reports with an admin dashboard.",
    fullOverview:
      "A high-security, resilient case management and crime records logging system designed for law enforcement precincts. The application provides secure administrative workflows, real-time suspect profiling, incident dispatch logs, and role-based access control to modernize paper-based policing processes.",
    role: "Full-Stack Engineer & Database Designer",
    timeline: "2024",
    client: "FrontalMinds / Open Source",
    status: "Completed",
    githubUrl: "https://github.com/yaseeradam/FrontalMindsDRS",
    metrics: [
      { label: "Audit Integrity", value: "99.9%" },
      { label: "Query Execution", value: "< 120ms" },
      { label: "Access Tiers", value: "4 Levels" },
      { label: "Data Uptime", value: "99.99%" },
    ],
    tags: [
      { name: "Next.js", iconKey: "next" },
      { name: "React", iconKey: "react" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "PostgreSQL", iconKey: "postgres" },
    ],
    features: [
      {
        title: "Real-Time Case & Suspect Tracking",
        description:
          "Centralized registry for managing active criminal investigations, court warrants, incident timelines, and evidence records.",
        iconName: "Shield",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        description:
          "Granular permissions ensuring patrol officers, detectives, supervisors, and sysadmins only view authorized case files.",
        iconName: "Lock",
      },
      {
        title: "Automated Incident Reporting",
        description:
          "One-click generation of exportable case summaries, statistical precinct heatmaps, and court-ready documentation.",
        iconName: "FileText",
      },
      {
        title: "Tamper-Evident Audit Logs",
        description:
          "Every record access, modification, and status alteration is securely timestamped with operator credentials.",
        iconName: "Activity",
      },
    ],
    techStack: [
      {
        category: "Frontend",
        items: [
          { name: "Next.js", iconKey: "next" },
          { name: "React", iconKey: "react" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
          { name: "TypeScript", iconKey: "typescript" },
        ],
      },
      {
        category: "Backend & Storage",
        items: [
          { name: "Node.js", iconKey: "node" },
          { name: "PostgreSQL", iconKey: "postgres" },
          { name: "Docker", iconKey: "docker" },
        ],
      },
      {
        category: "Security & Tools",
        items: [
          { name: "Git & GitHub", iconKey: "git" },
          { name: "JWT / RBAC", iconKey: "shield" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Ensuring sensitive criminal evidence remains tamper-proof across distributed precinct units.",
        solution:
          "Implemented immutable audit trail tables in PostgreSQL with strict database triggers and row-level security.",
      },
      {
        challenge: "Providing fast search across thousands of historical suspect entries without performance lag.",
        solution:
          "Constructed optimized GIN full-text indexes and debounced server-side query endpoints with sub-120ms retrieval.",
      },
    ],
  },
  {
    id: "checkpay-flutter",
    title: "CheckPay Fee Management",
    tagline: "Cross-platform Flutter mobile application for school fee tracking, verification, and receipts.",
    categories: ["mobile", "opensource"],
    badge: { label: "Flutter Mobile", color: "text-pink-400 bg-pink-500/10 border-pink-500/20" },
    image: "/images/projects/taskmaster.png",
    screenshots: [
      {
        src: "/images/projects/taskmaster.png",
        caption: "CheckPay — Mobile Fee Verification & Payment History Interface",
      },
    ],
    description:
      "A cross-platform fee management system built with Flutter for tracking student fee payments, verifying receipts, and managing balances.",
    fullOverview:
      "CheckPay is a dedicated mobile fee management application built with Flutter. Designed for school bursars and administrators, it simplifies tuition tracking, instant payment status lookup, receipt verification, and offline-capable local caching for uninterrupted campus operations.",
    role: "Mobile App Engineer",
    timeline: "2024",
    client: "Open Source / EdTech",
    status: "Completed & Open Source",
    githubUrl: "https://github.com/yaseeradam/checkpay",
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Offline Support", value: "100%" },
      { label: "Platform", value: "Android / iOS" },
      { label: "Receipt Lookup", value: "Instant" },
    ],
    tags: [
      { name: "Flutter", iconKey: "flutter" },
      { name: "Firebase", iconKey: "firebase" },
      { name: "SQLite", iconKey: "sqlite" },
      { name: "Git", iconKey: "git" },
    ],
    features: [
      {
        title: "Instant Fee Status Lookup",
        description:
          "Quickly verify student tuition clearance, partial payments, and outstanding balances at a glance.",
        iconName: "CreditCard",
      },
      {
        title: "Offline-Capable Local Cache",
        description:
          "Embedded local storage keeps fee records accessible even during campus network interruptions.",
        iconName: "Database",
      },
      {
        title: "Digital Receipt Generation",
        description:
          "Generates verifiable payment records with timestamps and transaction references.",
        iconName: "FileText",
      },
      {
        title: "Cross-Platform Native UI",
        description:
          "Smooth 60 FPS Material & Cupertino-inspired interface built from a single Flutter codebase.",
        iconName: "Smartphone",
      },
    ],
    techStack: [
      {
        category: "Mobile Core",
        items: [
          { name: "Flutter", iconKey: "flutter" },
          { name: "Dart", iconKey: "code" },
        ],
      },
      {
        category: "Data & Sync",
        items: [
          { name: "Firebase", iconKey: "firebase" },
          { name: "SQLite", iconKey: "sqlite" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Keeping bursar fee verification responsive in low-connectivity school environments.",
        solution:
          "Implemented local SQLite caching with background synchronization to Firebase when connectivity resumes.",
      },
      {
        challenge: "Preventing duplicate payment entries during rapid student check-ins.",
        solution:
          "Added idempotent transaction reference checks and optimistic UI locking during submission.",
      },
    ],
  },
];

export function getProjectById(id: string): ProjectDetail | undefined {
  return projectsList.find((p) => p.id === id);
}

export function getAllProjectIds(): string[] {
  return projectsList.map((p) => p.id);
}

export function getAdjacentProjects(currentId: string): {
  prev: ProjectDetail;
  next: ProjectDetail;
} {
  const currentIndex = projectsList.findIndex((p) => p.id === currentId);
  const prevIndex = (currentIndex - 1 + projectsList.length) % projectsList.length;
  const nextIndex = (currentIndex + 1) % projectsList.length;

  return {
    prev: projectsList[prevIndex],
    next: projectsList[nextIndex],
  };
}
