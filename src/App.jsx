import { useState, useCallback, useRef } from 'react';
import { T, INITIAL_TRACKER } from './utils/constants.js';
import { useClaude } from './hooks/useClaude.js';
import Sidebar from './components/Sidebar.jsx';
import ChatPanel from './components/ChatPanel.jsx';
import TrackerPanel from './components/TrackerPanel.jsx';
import ProfilePanel from './components/ProfilePanel.jsx';

const WELCOME = `## ⚡ Job Application Agent — Ready

Hey Malik Rihan! Your profile is fully loaded. I'm your personal internship application copilot.

**What I can do right now:**
- 🔍 **FIND INTERNSHIPS** — Search live openings matched to your profile
- 🧠 **ANALYZE [company]** — Eligibility check + honest match score
- 📨 **APPLY [company]** — Full application package: resume bullets, answers, form fields
- 📄 **TAILOR RESUME [role]** — Optimized resume sections for a specific company
- 📊 **SHOW TRACKER** — Your full application pipeline

**Your profile loaded:**
- B.E. ISE · BIET Davangere · CGPA 7.6 · No backlogs
- Internship: Athreya Technologies (Java, Python, C, C++)
- Projects: IoT Security System · MealMart · SpendWise · AWS Lab
- 📍 Preference: **Bangalore or Remote ONLY**

**Current queue:** Mindtickle (76%), Zeta (74%), BrowserStack (70%), Juspay (68%)

What do you want to tackle first?`;

let nextId = 20;

export default function App() {
  const [tab, setTab] = useState('chat');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', ts: Date.now(), content: WELCOME }
  ]);
  const [tracker, setTracker] = useState(INITIAL_TRACKER);
  const { send, loading } = useClaude();
  const apiKeyMissing = false;

  // Derived stats for sidebar
  const stats = {
    total: tracker.length,
    active: tracker.filter(a => ['Preparing', 'Eligible', 'Approval', 'Found', 'Submitted', 'Received'].some(s => a.status.includes(s))).length,
    advanced: tracker.filter(a => a.status.includes('OA') || a.status.includes('Interview') || a.status.includes('Offer')).length,
  };

  // Auto-extract company names from APPLY commands and add to tracker
  const extractAndTrack = useCallback((text) => {
    const match = text.match(/APPLY\s*\[([^\]]+)\]/i);
    if (match) {
      const companies = match[1].split(/[,\n]/).map(c => c.replace(/\*/g, '').trim()).filter(Boolean);
      setTracker(prev => {
        const updated = [...prev];
        companies.forEach(company => {
          if (!updated.find(a => a.company.toLowerCase() === company.toLowerCase())) {
            updated.push({
              id: nextId++,
              company, role: 'SDE Intern', status: '🔎 Found',
              match: '—', location: '—',
              date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
              link: '',
            });
          }
        });
        return updated;
      });
    }
  }, []);

  const handleSend = useCallback(async (text) => {
    if (!text.trim() || loading) return;

    // Handle SHOW TRACKER locally
    if (text.trim().toUpperCase() === 'SHOW TRACKER') {
      setMessages(prev => [
        ...prev,
        { id: nextId++, role: 'user', ts: Date.now(), content: text },
        { id: nextId++, role: 'assistant', ts: Date.now(), content: '## 📊 Application Tracker\n\nSwitching you to the Tracker tab — you can update statuses, add applications, and filter your pipeline there.' },
      ]);
      setTimeout(() => setTab('tracker'), 600);
      return;
    }

    extractAndTrack(text);

    const userMsg = { id: nextId++, role: 'user', ts: Date.now(), content: text };
    setMessages(prev => [...prev, userMsg]);

    try {
      const history = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));
      const reply = await send(history);
      setMessages(prev => [...prev, { id: nextId++, role: 'assistant', ts: Date.now(), content: reply }]);
    } catch {
      setMessages(prev => [...prev, {
        id: nextId++, role: 'assistant', ts: Date.now(),
        content: '⚠️ Could not reach the API. Check your `VITE_ANTHROPIC_API_KEY` in `.env` and restart the dev server.',
      }]);
    }
  }, [messages, loading, send, extractAndTrack]);

  const handleCommand = useCallback((cmd) => {
    setTab('chat');
    setTimeout(() => handleSend(cmd), 50);
  }, [handleSend]);

  const updateTracker = (id, status) => setTracker(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  const addToTracker = (form) => setTracker(prev => [...prev, { id: nextId++, ...form, status: '🔎 Found', date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) }]);
  const deleteFromTracker = (id) => setTracker(prev => prev.filter(a => a.id !== id));

  const tabs = [
    { id: 'chat', label: '💬 Chat' },
    { id: 'tracker', label: '📊 Tracker' },
    { id: 'profile', label: '👤 Profile' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: T.bg, color: T.text, overflow: 'hidden' }}>

      {/* ── TOPBAR ── */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', height: 52, background: T.surface,
        borderBottom: `1px solid ${T.border}`, flexShrink: 0, gap: 12,
      }}>
        {/* Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <button onClick={() => setSidebarOpen(o => !o)}
            style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: 17, padding: '4px 6px', borderRadius: 6 }}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
          <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
            <span style={{ color: T.accent }}>Job</span>Agent
            <span style={{ color: T.muted, fontWeight: 400 }}> ⚡</span>
          </span>
          <span style={{
            fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20,
            background: T.green + '20', color: T.green, border: `1px solid ${T.green}40`,
          }}>LIVE</span>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 3, background: T.card, borderRadius: 10, padding: 3, border: `1px solid ${T.border}` }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{
                padding: '5px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 13,
                background: tab === t.id ? T.accent : 'none',
                color: tab === t.id ? '#fff' : T.muted,
                border: 'none', fontWeight: tab === t.id ? 700 : 400,
                transition: 'all 0.15s',
              }}>{t.label}</button>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 20 }}>
          {[['Total', tracker.length, T.accent], ['Active', stats.active, T.green], ['Advanced', stats.advanced, T.yellow]].map(([k, v, c]) => (
            <div key={k} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: c }}>{v}</div>
              <div style={{ fontSize: 9, color: T.muted, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{k}</div>
            </div>
          ))}
        </div>
      </header>

      {/* ── BODY ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {sidebarOpen && <Sidebar onCommand={handleCommand} stats={stats} />}

        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          {tab === 'chat' && (
            <ChatPanel
              messages={messages}
              loading={loading}
              onSend={handleSend}
              apiKeyMissing={apiKeyMissing}
            />
          )}
          {tab === 'tracker' && (
            <TrackerPanel
              apps={tracker}
              onUpdate={updateTracker}
              onAdd={addToTracker}
              onDelete={deleteFromTracker}
            />
          )}
          {tab === 'profile' && <ProfilePanel />}
        </main>
      </div>
    </div>
  );
}
