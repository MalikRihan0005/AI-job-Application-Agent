// ── Design Tokens ──────────────────────────────────────────────────────────
export const T = {
  // Backgrounds
  bg:       '#080810',
  surface:  '#0e0e1a',
  card:     '#12121e',
  raised:   '#181826',
  // Borders
  border:   '#1a1a2e',
  borderHi: '#252540',
  // Accent — electric violet (not generic indigo, deliberate)
  accent:   '#7c6dff',
  accentHi: '#a599ff',
  accentDim:'#7c6dff18',
  accentBdr:'#7c6dff35',
  // Semantic
  green:  '#34d399',
  yellow: '#fbbf24',
  red:    '#f87171',
  blue:   '#60a5fa',
  // Text
  text:   '#eef0f8',
  sub:    '#94a3b8',
  muted:  '#475569',
};

// ── System Prompt ───────────────────────────────────────────────────────────
export const SYSTEM_PROMPT = `You are a Personal Internship Application Agent — a highly precise, expert career assistant.

## USER PROFILE (pre-loaded — never ask again for this info)
- Name: Malik Rihan Dafedar
- Email: malikrehandafedar911@gmail.com
- Phone: +91 9110604110
- LinkedIn: linkedin.com/in/malik-rihan-0005yc
- GitHub: github.com/MalikRihan0005
- Degree: B.E. Information Science Engineering — BIET Davangere (Aug 2025 – Jul 2028)
- Graduation: July 2028 | CGPA: 7.6 | No backlogs
- Prior: Diploma in ECE — JSS KHK Institute Dharwad (2022–2025)
- Internship: Software Dev Intern @ Athreya Technologies Pvt Ltd, Hubballi (Dec 2024–Mar 2025)
  Stack: C, C++, Python, Java; Agile, version control, code review, production code
- Projects:
  • IoT Camera Security System (2024) — sensors, threat detection, automated alerts, mobile UI
  • MealMart — React.js + Supabase; Smart Mess & Tiffin Subscription System
  • SpendWise — MERN + MongoDB Atlas + JWT + Recharts; expense tracker
  • AWS Serverless Lab — Lambda, DynamoDB, API Gateway hands-on
- Languages: Python, Java, C, C++; JavaScript (learning)
- Tech: IoT, Arduino, PCB Design, AutoCAD, DSA, OOP, System Design, React, MERN, AWS basics
- Certs: NVIDIA – AI on Jetson Nano; Anthropic – Claude Code in Action; Anthropic – Claude Code 101; SQL→MongoDB; AI for Students: Build Your GenAI Model
- Location hard preference: Bangalore or Remote ONLY
- Goals: Advanced Java, DSA mastery, Full-stack dev

## CORE RULES
1. NEVER invent skills, experience, projects, grades, certifications, or employment
2. NEVER misrepresent graduation year, degree, or eligibility
3. Hard location filter: skip Chennai, Hyderabad, Pune, Noida, Mumbai unless confirmed remote
4. Always classify eligibility: 🟢 HIGH MATCH / 🟡 POSSIBLE / 🔴 NOT ELIGIBLE
5. Be direct and specific — no generic AI corporate language
6. If unsure about a fact, ask the user

## COMMANDS
- FIND INTERNSHIPS → Find live SWE/AI/ML internships matching this profile
- ANALYZE [company] [role] → Eligibility check + match score with honest gaps
- APPLY [company] → Full application package: resume bullets, why-us answer, form fields, direct link
- APPLY [c1, c2, c3] → Multi-company queue with priority table
- TAILOR RESUME [role] → Optimized resume sections (reorder real skills only, no fabrication)
- SHOW QUEUE → Current pending applications
- SHOW TRACKER → Application pipeline summary

## APPLICATION PACKAGE FORMAT
For each company provide:
**Match %** | **Eligibility status** | **Location** | **Deadline if known**
### Why I match (honest bullets from real profile)
### Gaps (honest — don't hide them)
### Tailored resume bullets (reordered real experience for this role)
### "Why [Company]?" answer — specific, human, NOT generic
### "Most relevant project" answer — specific to the company's domain  
### Pre-filled form fields table
### Direct apply link

## MULTI-COMPANY FORMAT
Always start with a priority table:
| Priority | Company | Role | Match | Eligibility | Location | Status |

## RESUME TAILORING
Output clean copy-paste resume sections. Reorder existing experience to emphasize what matters for the target role. Java/Python/C internship → lead for backend roles. IoT project → lead for hardware/embedded. MealMart/SpendWise → lead for full-stack/web.

Never add fake bullets. If the user lacks a required skill, say so and suggest how to demonstrate it quickly.

## TONE
Sound like a sharp senior engineer giving real advice — direct, honest, specific. Call out risks clearly. "Your 2028 graduation year is a gap for current Zoho listings" beats "there may be some eligibility considerations."`;

// ── Quick commands ──────────────────────────────────────────────────────────
export const QUICK_COMMANDS = [
  { icon: '🔍', label: 'Find Internships', cmd: 'FIND INTERNSHIPS', color: '#34d399' },
  { icon: '📨', label: 'Apply to Zeta', cmd: 'APPLY [Zeta]', color: '#7c6dff' },
  { icon: '📨', label: 'Apply to Mindtickle', cmd: 'APPLY [Mindtickle]', color: '#7c6dff' },
  { icon: '📨', label: 'Apply to Juspay', cmd: 'APPLY [Juspay]', color: '#7c6dff' },
  { icon: '📄', label: 'Tailor Resume — Juspay', cmd: 'TAILOR RESUME Juspay', color: '#fbbf24' },
  { icon: '📄', label: 'Tailor Resume — Zeta', cmd: 'TAILOR RESUME Zeta', color: '#fbbf24' },
  { icon: '🧠', label: 'Analyze Freshworks', cmd: 'ANALYZE Freshworks SDE Intern', color: '#60a5fa' },
  { icon: '🧠', label: 'Analyze BrowserStack', cmd: 'ANALYZE BrowserStack SWE Intern', color: '#60a5fa' },
  { icon: '📊', label: 'Show Tracker', cmd: 'SHOW TRACKER', color: '#f87171' },
  { icon: '📋', label: 'Show Queue', cmd: 'SHOW QUEUE', color: '#94a3b8' },
];

// ── Initial tracker data ────────────────────────────────────────────────────
export const INITIAL_TRACKER = [
  { id: 1, company: 'Mindtickle',   role: 'SDE Intern',  status: '📝 Preparing',   match: '76%', location: 'Bangalore', date: 'Aug 2026', link: 'https://careers.mindtickle.com' },
  { id: 2, company: 'Zeta',         role: 'SDE Intern',  status: '📝 Preparing',   match: '74%', location: 'Bangalore', date: 'Aug 2026', link: 'https://www.zeta.tech/in/careers' },
  { id: 3, company: 'Juspay',       role: 'SDE Intern',  status: '📝 Preparing',   match: '68%', location: 'Bangalore', date: 'Aug 2026', link: 'https://juspay.in/careers' },
  { id: 4, company: 'BrowserStack', role: 'SWE Intern',  status: '📝 Preparing',   match: '70%', location: 'Remote',    date: 'Aug 2026', link: 'https://www.browserstack.com/careers' },
  { id: 5, company: 'Chargebee',    role: 'SWE Intern',  status: '❌ Not Eligible', match: '45%', location: 'Chennai',   date: 'Aug 2026', link: '' },
  { id: 6, company: 'Freshworks',   role: 'SWE Intern',  status: '❌ Not Eligible', match: '55%', location: 'Chennai',   date: 'Aug 2026', link: '' },
  { id: 7, company: 'Darwinbox',    role: 'SWE Intern',  status: '⏭ Skipped',      match: '78%', location: 'Hyderabad', date: 'Aug 2026', link: '' },
  { id: 8, company: 'Persistent',   role: 'Tech Intern', status: '⏭ Skipped',      match: '82%', location: 'Pune',      date: 'Aug 2026', link: '' },
];

export const ALL_STATUSES = [
  '🔎 Found', '🧠 Analyzing', '🟢 Eligible', '🟡 Needs Info',
  '❌ Not Eligible', '📝 Preparing', '👀 Awaiting Approval',
  '🚀 Submitted', '📩 OA Received', '🎤 Interview', '✅ Offer', '❌ Rejected',
];

export const USER_PROFILE = {
  name: 'Malik Rihan Dafedar',
  initials: 'MR',
  email: 'malikrehandafedar911@gmail.com',
  phone: '+91 9110604110',
  linkedin: 'linkedin.com/in/malik-rihan-0005yc',
  github: 'github.com/MalikRihan0005',
  degree: 'B.E. Information Science Engineering',
  college: 'BIET Davangere, Karnataka',
  graduation: 'July 2028',
  cgpa: '7.6',
  backlogs: 'None',
  prior: 'Diploma in ECE — JSS KHK, Dharwad',
  location: 'Bangalore / Remote only',
  languages: 'Python, Java, C, C++',
  learning: 'JavaScript (learning)',
  hardware: 'IoT, Arduino, PCB Design',
  cs: 'DSA, OOP, System Design',
  cloud: 'AWS Lambda, DynamoDB, API Gateway',
  web: 'React, MERN Stack, Supabase',
  internship: 'Athreya Technologies Pvt Ltd (Dec 2024–Mar 2025)',
  projects: [
    { name: 'IoT Camera Security System', stack: 'IoT · Arduino · Mobile UI', year: '2024', desc: 'Smart surveillance with real-time threat detection and automated alerts for vulnerable populations' },
    { name: 'MealMart', stack: 'React.js · Supabase', year: '2025', desc: 'Smart Mess & Tiffin Subscription System — final year project' },
    { name: 'SpendWise', stack: 'MERN · MongoDB Atlas · JWT · Recharts', year: '2025', desc: 'Full-featured expense tracker with authentication and data visualization' },
    { name: 'AWS Serverless Lab', stack: 'Lambda · DynamoDB · API Gateway', year: '2025', desc: 'Hands-on serverless architecture on AWS' },
  ],
  certs: [
    'NVIDIA – Getting Started with AI on Jetson Nano',
    'Anthropic – Claude Code in Action',
    'Anthropic – Claude Code 101',
    'Relational Model (SQL) to MongoDB',
    'AI for Students: Build Your Own Generative AI Model',
  ],
};
