# ⚡ JobAgent — Personal Internship Application Agent

An AI-powered internship application copilot built with React + Vite + Claude API.
Pre-configured for **Malik Rihan Dafedar** (B.E. ISE, BIET Davangere, 2028).

---

## Features

- 💬 **AI Chat Agent** — Full Claude-powered agent with your profile pre-loaded
- 📊 **Application Tracker** — Track every application with status updates
- 👤 **Profile Panel** — Your complete resume info at a glance
- 🔍 **Live Job Discovery** — Ask "FIND INTERNSHIPS" to search current openings
- 📄 **Resume Tailoring** — "TAILOR RESUME [company]" generates optimized bullets
- 📨 **Application Packages** — Full why-us answers, form fields, direct links

---

## Commands

```
FIND INTERNSHIPS              → Find live SWE/AI/ML internships for your profile
ANALYZE [company] [role]      → Eligibility + match score with honest gaps
APPLY [company]               → Full application package
APPLY [c1, c2, c3]            → Multi-company queue with priority table
TAILOR RESUME [role]          → Optimized resume sections for that role
SHOW TRACKER                  → Switch to tracker tab
SHOW QUEUE                    → Current pending applications
```

---

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
```bash
cp .env.example .env
```
Edit `.env` and add your key:
```
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
```
Get your API key at: https://console.anthropic.com

### 3. Start the dev server
```bash
npm run dev
```
Open http://localhost:5173

---

## Build for Production
```bash
npm run build
```
Output goes to `dist/` — deploy anywhere (Vercel, Netlify, GitHub Pages).

---

## Deploy to Vercel (Recommended — Free)

1. Push this project to GitHub
2. Go to https://vercel.com → New Project → Import your repo
3. Add environment variable: `VITE_ANTHROPIC_API_KEY` = your key
4. Deploy → Done. You get a live URL instantly.

## Deploy to Netlify (Alternative — Free)

1. Push to GitHub
2. Go to https://netlify.com → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add env var: `VITE_ANTHROPIC_API_KEY`

---

## Project Structure

```
job-agent/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx        # Profile summary + quick commands
│   │   ├── ChatPanel.jsx      # AI chat interface
│   │   ├── TrackerPanel.jsx   # Application tracker with CRUD
│   │   └── ProfilePanel.jsx   # Full profile display
│   ├── hooks/
│   │   └── useClaude.js       # Claude API integration
│   ├── utils/
│   │   └── constants.js       # System prompt, tokens, profile data
│   ├── App.jsx                # Main app, routing, state
│   └── main.jsx               # React entry point
├── index.html
├── vite.config.js
├── package.json
├── .env.example
└── README.md
```

---

## Customizing for Another User

Edit `src/utils/constants.js`:
- Update `USER_PROFILE` with the new user's details
- Update `SYSTEM_PROMPT` with the new profile section
- Update `INITIAL_TRACKER` with their application history
- Update `QUICK_COMMANDS` with relevant companies

---

Built by Malik Rihan Dafedar · github.com/MalikRihan0005
