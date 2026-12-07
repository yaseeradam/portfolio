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
  {
    id: "facemark-attendance",
    title: "FaceMark Biometric Attendance",
    tagline: "Contactless AI face recognition attendance system with sub-second verification.",
    categories: ["mobile", "web", "opensource"],
    badge: { label: "AI & Biometrics", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    image: "/images/projects/facemark-waitlist.png",
    screenshots: [
      {
        src: "/images/projects/facemark-waitlist.png",
        caption: "FaceMark Landing & Early Access Waitlist — Contactless Attendance Platform",
      },
    ],
    description:
      "A contactless face recognition attendance platform built with Flutter and Next.js to eliminate manual roll-call logs and proxy attendance.",
    fullOverview:
      "FaceMark combines on-device facial recognition in Flutter with a web waitlist and management portal. Designed for schools and enterprises, it delivers sub-second contactless check-ins, anti-spoofing checks, and automated attendance reporting.",
    role: "Lead Mobile & Full-Stack Engineer",
    timeline: "2025",
    client: "FrontalMinds / EdTech",
    status: "Live Waitlist & Beta",
    liveUrl: "https://facemark-waitlist.vercel.app",
    githubUrl: "https://github.com/yaseeradam/face_mark",
    metrics: [
      { label: "Recognition Time", value: "< 1s" },
      { label: "Waitlist Signups", value: "2,000+" },
      { label: "Accuracy Rate", value: "99.9%" },
      { label: "Check-In Mode", value: "Contactless" },
    ],
    tags: [
      { name: "Flutter", iconKey: "flutter" },
      { name: "Next.js", iconKey: "next" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
    ],
    features: [
      {
        title: "Sub-Second Face Recognition",
        description:
          "Instant contactless identity matching without physical fingerprint hardware or paper registers.",
        iconName: "Sparkles",
      },
      {
        title: "Anti-Proxy Verification",
        description:
          "Prevents buddy-punching and unauthorized check-ins through biometric liveness validation.",
        iconName: "Shield",
      },
      {
        title: "Cross-Platform Mobile & Web",
        description:
          "Flutter mobile capture client paired with a responsive Next.js web portal and waitlist.",
        iconName: "Smartphone",
      },
      {
        title: "Real-Time Attendance Sync",
        description:
          "Automatically logs timestamps and class/department attendance status to the cloud.",
        iconName: "Activity",
      },
    ],
    techStack: [
      {
        category: "Mobile & Biometrics",
        items: [
          { name: "Flutter", iconKey: "flutter" },
          { name: "Dart", iconKey: "code" },
        ],
      },
      {
        category: "Web Portal",
        items: [
          { name: "Next.js", iconKey: "next" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
          { name: "JavaScript", iconKey: "javascript" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Maintaining fast facial recognition performance across mid-range Android devices.",
        solution:
          "Optimized camera frame preprocessing and lightweight embedding extraction in the Flutter pipeline.",
      },
      {
        challenge: "Preventing duplicate check-in events during continuous camera scanning.",
        solution:
          "Added cooldown debouncing and per-session attendance state locking.",
      },
    ],
  },
  {
    id: "hand-text-ai",
    title: "HandAI — Vision OCR Engine",
    tagline: "FastAPI & Gemini Vision REST API for converting handwritten notes into structured documents.",
    categories: ["web", "mobile", "opensource"],
    badge: { label: "Python & AI API", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    image: "/images/projects/handai-home.png",
    screenshots: [
      {
        src: "/images/projects/handai-home.png",
        caption: "HandAI Studio — Intelligent Handwriting OCR Canvas, Saved Vault & Developer API Hub",
      },
    ],
    description:
      "A cross-stack REST API and client ecosystem built with FastAPI, Pydantic V2, and Google Gemini Vision to transcribe handwriting into structured DOCX and PDF files.",
    fullOverview:
      "HandAI wraps a Gemini Vision OCR and document structuring engine inside a production-grade FastAPI backend with revocable X-API-Key authentication, enabling Flutter, React, and Next.js apps to digitize handwritten notes safely without exposing server API keys.",
    role: "AI & Backend Architect",
    timeline: "2025 – 2026",
    client: "Open Source / Developer API",
    status: "Active Development",
    githubUrl: "https://github.com/yaseeradam/hand-textAI",
    metrics: [
      { label: "Backend", value: "FastAPI" },
      { label: "Validation", value: "Pydantic V2" },
      { label: "Clients", value: "Web & Flutter" },
      { label: "Auth", value: "X-API-Key" },
    ],
    tags: [
      { name: "Python", iconKey: "python" },
      { name: "React", iconKey: "react" },
      { name: "Flutter", iconKey: "flutter" },
      { name: "TypeScript", iconKey: "typescript" },
    ],
    features: [
      {
        title: "Gemini Vision Handwriting OCR",
        description:
          "Extracts clean text, headings, and lists from photographed handwritten pages and whiteboards.",
        iconName: "FileText",
      },
      {
        title: "Server-Side Key Isolation",
        description:
          "Protects private Gemini credentials behind revocable client X-API-Key tokens.",
        iconName: "Lock",
      },
      {
        title: "DOCX & PDF Export Pipeline",
        description:
          "Formats transcribed notes into downloadable Word documents and print-ready PDFs.",
        iconName: "Sparkles",
      },
      {
        title: "Multi-Client SDK Ready",
        description:
          "Consumed seamlessly by both the React web studio and Flutter mobile companion app.",
        iconName: "Code",
      },
    ],
    techStack: [
      {
        category: "Backend API",
        items: [
          { name: "Python 3.13", iconKey: "python" },
          { name: "FastAPI", iconKey: "python" },
          { name: "Gemini Vision", iconKey: "ai" },
        ],
      },
      {
        category: "Clients",
        items: [
          { name: "React + Vite", iconKey: "react" },
          { name: "Flutter", iconKey: "flutter" },
          { name: "TypeScript", iconKey: "typescript" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Securing LLM API keys when distributing mobile and browser OCR clients.",
        solution:
          "Built a dedicated FastAPI gateway with Pydantic V2 request validation and per-client API key revocation.",
      },
    ],
  },
  {
    id: "mlintex-shop-manager",
    title: "Mlintex & Deputy Shop Manager",
    tagline: "Offline-first multi-client Flutter store, inventory, and bookkeeping application.",
    categories: ["mobile", "desktop", "opensource"],
    badge: { label: "Flutter & Hive", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    image: "/images/projects/ecommerce.png",
    description:
      "A white-label store and bookkeeping management app built with Flutter, Riverpod, Hive offline-first storage, and Firebase Cloud Sync.",
    fullOverview:
      "Mlintex is a multi-client white-label shop management architecture powering deployments like Deputy Enterprises and Iztex Group. Built with Flutter, Riverpod state management, Hive local NoSQL storage, and Firebase sync, it runs across Android, iOS, and Flutter Web PWA.",
    role: "Mobile & Systems Architect",
    timeline: "2025",
    client: "Deputy Enterprises / Iztex Group",
    status: "Production & Multi-Client",
    githubUrl: "https://github.com/yaseeradam/mlintex",
    metrics: [
      { label: "Offline First", value: "Hive DB" },
      { label: "Cloud Sync", value: "Firebase" },
      { label: "State Mgmt", value: "Riverpod" },
      { label: "Targets", value: "iOS / Android / Web" },
    ],
    tags: [
      { name: "Flutter", iconKey: "flutter" },
      { name: "Firebase", iconKey: "firebase" },
      { name: "Git", iconKey: "git" },
    ],
    features: [
      {
        title: "Offline-First Hive Persistence",
        description:
          "Instant inventory lookups, sales recording, and ledger updates even without internet access.",
        iconName: "Database",
      },
      {
        title: "Multi-Client White-Label Core",
        description:
          "Upstream template architecture supporting branded client deployments (Deputy, Iztex) with shared core updates.",
        iconName: "Layers",
      },
      {
        title: "Firebase Cloud Synchronization",
        description:
          "Automatically reconciles offline sales and bookkeeping entries when connectivity is restored.",
        iconName: "Zap",
      },
      {
        title: "Cross-Platform PWA & Mobile",
        description:
          "Single Flutter codebase targeting Android, iOS, and installable Web PWA.",
        iconName: "Smartphone",
      },
    ],
    techStack: [
      {
        category: "Mobile & State",
        items: [
          { name: "Flutter", iconKey: "flutter" },
          { name: "Dart / Riverpod", iconKey: "code" },
        ],
      },
      {
        category: "Storage & Sync",
        items: [
          { name: "Firebase", iconKey: "firebase" },
          { name: "Hive Local DB", iconKey: "database" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Maintaining multiple branded client deployments without duplicating bug fixes.",
        solution:
          "Structured an upstream core repository (mlintex) with clean client configuration overlays for Deputy and Iztex.",
      },
    ],
  },
  {
    id: "goni-dahir-quran",
    title: "Goni Dahir Quran Audio",
    tagline: "Flutter mobile app for streaming and downloading 60 Surahs in canonical Hafs 'an 'Asim recitation.",
    categories: ["mobile", "opensource"],
    badge: { label: "Flutter Mobile", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    image: "/images/projects/goni-dahir-showcase.webp",
    screenshots: [
      {
        src: "/images/projects/goni-dahir-showcase.webp",
        caption: "Goni Dahir Quran Audio — Surah Catalog, Offline Downloads & Audio Player",
      },
      {
        src: "/images/projects/goni-dahir-player.webp",
        caption: "Audio Player Sheet — Waveform Seeker, Playback Speed & Sleep Timer",
      },
      {
        src: "/images/projects/goni-dahir-quran.png",
        caption: "Goni Dahir Idris Maiduguri — Official Play Store Feature Graphic",
      },
    ],
    description:
      "A high-performance Flutter Quran audio application delivering 60 Surahs by Goni Dahir Idris Maiduguri with instant HTTPS streaming, offline downloads, lock-screen controls, and bilingual search.",
    fullOverview:
      "Built following clean MVVM architecture with Flutter 3.35+, just_audio, just_audio_background, Provider, and Dio, Goni Dahir Quran Audio delivers the serene recitations of Borno reciter Goni Dahir Idris Maiduguri in canonical Hafs 'an 'Asim. Features dual-mode streaming and offline caching, sleep timer with gradual fade, 0.5x–2.0x playback speed, and diacritic-insensitive Arabic, Hausa, and English search.",
    role: "Lead Mobile Engineer",
    timeline: "2026",
    client: "FrontalMinds / Open Source",
    status: "Released (v1.0.0 APK)",
    liveUrl: "https://quran.academyhub.com.ng/Goni_Dahir_Quran.apk",
    githubUrl: "https://github.com/yaseeradam/goni-dahir-quran",
    metrics: [
      { label: "Surahs Included", value: "60" },
      { label: "Playback Speed", value: "0.5x–2.0x" },
      { label: "Offline Mode", value: "100%" },
      { label: "Android Support", value: "API 21+" },
    ],
    tags: [
      { name: "Flutter", iconKey: "flutter" },
      { name: "Dart", iconKey: "code" },
      { name: "Git", iconKey: "git" },
    ],
    features: [
      {
        title: "Dual-Mode Streaming & Offline Engine",
        description:
          "Stream 60 Surahs over HTTPS CDN via just_audio or download tracks with Dio for 100% offline playback.",
        iconName: "Zap",
      },
      {
        title: "Background & Lock Screen Controls",
        description:
          "Full Android MediaSession and foregroundService integration for seamless playback from lock screen or notifications.",
        iconName: "Smartphone",
      },
      {
        title: "Smart Bilingual Search",
        description:
          "Diacritic-insensitive Arabic search (normalizing Tashkeel, Alif, Hamza) alongside Hausa and English transliteration.",
        iconName: "Compass",
      },
      {
        title: "Sleep Timer & Storage Inspector",
        description:
          "Configurable sleep timers (15m–2h) with gradual fade, variable speed (0.5x–2.0x), and per-Surah cache management.",
        iconName: "Database",
      },
    ],
    techStack: [
      {
        category: "Mobile Framework",
        items: [
          { name: "Flutter 3.35+", iconKey: "flutter" },
          { name: "Dart 3.8+", iconKey: "code" },
          { name: "Provider (MVVM)", iconKey: "code" },
        ],
      },
      {
        category: "Audio & Networking",
        items: [
          { name: "just_audio", iconKey: "flutter" },
          { name: "Dio HTTP / Cache", iconKey: "code" },
          { name: "Git & GitHub", iconKey: "git" },
        ],
      },
    ],
    challenges: [
      {
        challenge: "Ensuring uninterrupted background and lock-screen Quran audio playback across Android battery optimizations.",
        solution:
          "Configured just_audio_background with Android MediaSession, FOREGROUND_SERVICE_MEDIA_PLAYBACK, and WAKE_LOCK permissions.",
      },
      {
        challenge: "Supporting instant Surah lookup across Arabic script with varying diacritics as well as Hausa and English names.",
        solution:
          "Implemented a diacritic-stripping Arabic normalizer alongside multi-language transliteration indexing.",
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
