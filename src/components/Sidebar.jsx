import { T, QUICK_COMMANDS, USER_PROFILE } from '../utils/constants.js';

function StatBadge({ label, value, color }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 18, fontWeight: 800, color: color || T.accent }}>{value}</div>
      <div style={{ fontSize: 10, color: T.muted, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</div>
    </div>
  );
}

export default function Sidebar({ onCommand, stats }) {
  return (
    <aside style={{
      width: 252,
      background: T.surface,
      borderRight: `1px solid ${T.border}`,
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      {/* Profile header */}
      <div style={{ padding: '20px 18px 16px', borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: `linear-gradient(135deg, ${T.accent}, #a78bfa)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 17, fontWeight: 800, color: '#fff', flexShrink: 0,
            boxShadow: `0 0 0 2px ${T.border}, 0 0 16px ${T.accent}44`,
          }}>MR</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5, color: T.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Malik Rihan Dafedar
            </div>
            <div style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>B.E. ISE · BIET · 2028</div>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8, padding: '10px 0', borderTop: `1px solid ${T.border}`,
        }}>
          <StatBadge label="Total" value={stats.total} color={T.accent} />
          <StatBadge label="Active" value={stats.active} color={T.green} />
          <StatBadge label="OA/Interview" value={stats.advanced} color={T.yellow} />
        </div>
      </div>

      {/* Quick info */}
      <div style={{ padding: '12px 18px', borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 10, color: T.muted, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Profile</div>
        {[
          ['CGPA', '7.6 · No backlogs'],
          ['Stack', 'Python · Java · C · C++'],
          ['Location', 'Bangalore / Remote'],
          ['Internship', 'Athreya Technologies'],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginBottom: 5 }}>
            <span style={{ fontSize: 11, color: T.muted, flexShrink: 0 }}>{k}</span>
            <span style={{ fontSize: 11, color: T.sub, textAlign: 'right' }}>{v}</span>
          </div>
        ))}
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <a href={`https://github.com/MalikRihan0005`} target="_blank" rel="noreferrer"
            style={{ fontSize: 11, color: T.accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span>🐙</span> github.com/MalikRihan0005
          </a>
          <a href={`https://linkedin.com/in/malik-rihan-0005yc`} target="_blank" rel="noreferrer"
            style={{ fontSize: 11, color: T.accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span>💼</span> linkedin.com/in/malik-rihan-0005yc
          </a>
        </div>
      </div>

      {/* Quick commands */}
      <div style={{ flex: 1, overflow: 'auto', padding: '12px 18px' }}>
        <div style={{ fontSize: 10, color: T.muted, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Quick Commands</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {QUICK_COMMANDS.map(({ icon, label, cmd, color }) => (
            <button key={cmd} onClick={() => onCommand(cmd)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '7px 10px', borderRadius: 8, cursor: 'pointer',
                background: 'none', border: `1px solid ${T.border}`,
                color: T.sub, fontSize: 12, textAlign: 'left',
                transition: 'all 0.15s', width: '100%',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = color + '14';
                e.currentTarget.style.borderColor = color + '55';
                e.currentTarget.style.color = T.text;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'none';
                e.currentTarget.style.borderColor = T.border;
                e.currentTarget.style.color = T.sub;
              }}
            >
              <span style={{ fontSize: 13 }}>{icon}</span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
