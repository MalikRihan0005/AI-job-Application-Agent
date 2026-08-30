import { useState } from 'react';
import { T, ALL_STATUSES } from '../utils/constants.js';

function statusColor(s = '') {
  if (s.includes('✅') || s.includes('Offer')) return T.green;
  if (s.includes('🟢') || s.includes('Submitted') || s.includes('🚀')) return T.green;
  if (s.includes('🎤') || s.includes('Interview') || s.includes('📩') || s.includes('OA')) return T.yellow;
  if (s.includes('📝') || s.includes('Preparing') || s.includes('🔎') || s.includes('🧠')) return T.accent;
  if (s.includes('🟡') || s.includes('Needs')) return T.yellow;
  if (s.includes('❌') || s.includes('Rejected') || s.includes('Not Eligible')) return T.red;
  if (s.includes('⏭')) return T.muted;
  return T.muted;
}

function Pill({ children, color }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 600,
      background: color + '20', color, border: `1px solid ${color}40`,
      whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

function StatCard({ label, value, color, icon }) {
  return (
    <div style={{
      background: T.card, border: `1px solid ${T.border}`,
      borderRadius: 12, padding: '16px 20px', flex: 1,
      borderTop: `2px solid ${color}`,
    }}>
      <div style={{ fontSize: 24, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{icon} {label}</div>
    </div>
  );
}

function TrackerRow({ app, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(app.status);
  const color = statusColor(app.status);

  return (
    <tr style={{ borderBottom: `1px solid ${T.border}`, transition: 'background 0.1s' }}
      onMouseEnter={e => e.currentTarget.style.background = T.raised}
      onMouseLeave={e => e.currentTarget.style.background = 'none'}
    >
      <td style={{ padding: '11px 14px' }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: T.text }}>{app.company}</div>
        {app.link && (
          <a href={app.link} target="_blank" rel="noreferrer"
            style={{ fontSize: 10, color: T.accent, textDecoration: 'none' }}>Apply ↗</a>
        )}
      </td>
      <td style={{ padding: '11px 14px', color: T.sub, fontSize: 13 }}>{app.role}</td>
      <td style={{ padding: '11px 14px' }}>
        {editing ? (
          <select value={draft} onChange={e => setDraft(e.target.value)}
            style={{ background: T.raised, border: `1px solid ${T.border}`, color: T.text, borderRadius: 6, padding: '3px 8px', fontSize: 12, maxWidth: 180 }}>
            {ALL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        ) : (
          <Pill color={color}>{app.status}</Pill>
        )}
      </td>
      <td style={{ padding: '11px 14px' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: app.match !== '—' ? T.accent : T.muted }}>{app.match}</span>
      </td>
      <td style={{ padding: '11px 14px', color: T.muted, fontSize: 12 }}>{app.location}</td>
      <td style={{ padding: '11px 14px', color: T.muted, fontSize: 12 }}>{app.date}</td>
      <td style={{ padding: '11px 14px' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {editing ? (
            <>
              <button onClick={() => { onUpdate(app.id, draft); setEditing(false); }}
                style={{ background: T.accent, color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 11, fontWeight: 600 }}>Save</button>
              <button onClick={() => { setDraft(app.status); setEditing(false); }}
                style={{ background: T.raised, color: T.sub, border: `1px solid ${T.border}`, borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 11 }}>Cancel</button>
            </>
          ) : (
            <>
              <button onClick={() => setEditing(true)}
                style={{ background: 'none', border: `1px solid ${T.border}`, color: T.sub, borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 11 }}>Edit</button>
              <button onClick={() => onDelete(app.id)}
                style={{ background: 'none', border: `1px solid ${T.red}44`, color: T.red, borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontSize: 11 }}>✕</button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

function AddModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ company: '', role: 'SDE Intern', location: 'Bangalore', match: '—', link: '' });
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const inputStyle = {
    width: '100%', background: T.raised, border: `1px solid ${T.border}`,
    color: T.text, borderRadius: 8, padding: '8px 12px', fontSize: 13,
    fontFamily: 'Inter, system-ui, sans-serif', outline: 'none',
  };
  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#00000088', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 1000,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 28, width: 420, maxWidth: '90vw' }}>
        <h3 style={{ margin: '0 0 20px', color: T.text, fontSize: 15 }}>Add Application Manually</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[['Company', 'company'], ['Role', 'role'], ['Location', 'location'], ['Match %', 'match'], ['Apply Link', 'link']].map(([label, key]) => (
            <div key={key}>
              <label style={{ fontSize: 11, color: T.muted, display: 'block', marginBottom: 4, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</label>
              <input value={form[key]} onChange={f(key)} style={inputStyle} placeholder={label} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button onClick={() => { if (form.company) { onAdd(form); onClose(); } }}
            style={{ flex: 1, background: T.accent, color: '#fff', border: 'none', borderRadius: 10, padding: '10px', cursor: 'pointer', fontWeight: 700, fontSize: 14 }}>Add</button>
          <button onClick={onClose}
            style={{ flex: 1, background: T.raised, color: T.sub, border: `1px solid ${T.border}`, borderRadius: 10, padding: '10px', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function TrackerPanel({ apps, onUpdate, onAdd, onDelete }) {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');

  const stats = {
    total: apps.length,
    active: apps.filter(a => ['📝 Preparing', '🟢 Eligible', '👀 Awaiting Approval', '🚀 Submitted'].some(s => a.status.includes(s.split(' ')[1] || s))).length,
    submitted: apps.filter(a => a.status.includes('Submitted') || a.status.includes('🚀')).length,
    advanced: apps.filter(a => a.status.includes('OA') || a.status.includes('Interview') || a.status.includes('Offer')).length,
  };

  const filters = ['All', '📝 Active', '🚀 Submitted', '🎤 Interview', '❌ Skipped'];
  const filtered = apps.filter(a => {
    if (filter === 'All') return true;
    if (filter === '📝 Active') return ['Preparing', 'Eligible', 'Approval', 'Found', 'Analyzing'].some(s => a.status.includes(s));
    if (filter === '🚀 Submitted') return a.status.includes('Submitted') || a.status.includes('🚀') || a.status.includes('OA') || a.status.includes('Received');
    if (filter === '🎤 Interview') return a.status.includes('Interview') || a.status.includes('Offer');
    if (filter === '❌ Skipped') return a.status.includes('Not Eligible') || a.status.includes('Skipped') || a.status.includes('Rejected');
    return true;
  });

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px', borderBottom: `1px solid ${T.border}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: T.text }}>📊 Application Tracker</h2>
            <p style={{ margin: '3px 0 0', color: T.muted, fontSize: 12 }}>Track every application and update your pipeline.</p>
          </div>
          <button onClick={() => setShowModal(true)}
            style={{ background: T.accent, color: '#fff', border: 'none', borderRadius: 10, padding: '9px 18px', cursor: 'pointer', fontWeight: 700, fontSize: 13, boxShadow: `0 0 20px ${T.accent}44` }}>
            + Add
          </button>
        </div>

        {/* Stat cards */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <StatCard label="Total" value={stats.total} color={T.accent} icon="📁" />
          <StatCard label="Active" value={stats.active} color={T.green} icon="🟢" />
          <StatCard label="Submitted" value={stats.submitted} color={T.blue} icon="🚀" />
          <StatCard label="OA / Interview" value={stats.advanced} color={T.yellow} icon="🎤" />
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 6 }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '4px 12px', borderRadius: 20, cursor: 'pointer', fontSize: 12, fontWeight: 500,
                background: filter === f ? T.accent : 'none',
                color: filter === f ? '#fff' : T.muted,
                border: `1px solid ${filter === f ? T.accent : T.border}`,
                transition: 'all 0.15s',
              }}>{f}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px', color: T.muted }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
            <p style={{ margin: 0, fontSize: 14 }}>No applications here yet.</p>
            <p style={{ margin: '6px 0 0', fontSize: 12 }}>Use "APPLY [company]" in chat or click Add above.</p>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead style={{ background: T.raised, position: 'sticky', top: 0, zIndex: 1 }}>
              <tr>
                {['Company', 'Role', 'Status', 'Match', 'Location', 'Date', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: T.muted, fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', borderBottom: `1px solid ${T.border}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(app => (
                <TrackerRow key={app.id} app={app} onUpdate={onUpdate} onDelete={onDelete} />
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && <AddModal onAdd={onAdd} onClose={() => setShowModal(false)} />}
    </div>
  );
}
