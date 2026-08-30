import { T, USER_PROFILE } from '../utils/constants.js';

function Section({ title, children }) {
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 13.5, color: T.text, marginBottom: 14 }}>{title}</div>
      {children}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
      <span style={{ color: T.muted, fontSize: 12, minWidth: 90, flexShrink: 0 }}>{label}</span>
      <span style={{ color: T.sub, fontSize: 12 }}>{value}</span>
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 600, margin: '3px',
      background: T.accentDim, color: T.accentHi, border: `1px solid ${T.accentBdr}`,
    }}>{children}</span>
  );
}

function ProjectCard({ project }) {
  return (
    <div style={{ background: T.raised, borderRadius: 10, padding: 14, border: `1px solid ${T.border}` }}>
      <div style={{ fontWeight: 600, fontSize: 13, color: T.text, marginBottom: 4 }}>{project.name}</div>
      <div style={{ fontSize: 11, color: T.accent, marginBottom: 6, fontFamily: 'JetBrains Mono, monospace' }}>{project.stack}</div>
      <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.5 }}>{project.desc}</div>
      <div style={{ fontSize: 11, color: T.muted, marginTop: 8, opacity: 0.6 }}>{project.year}</div>
    </div>
  );
}

export default function ProfilePanel() {
  const p = USER_PROFILE;
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24, padding: 24, background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, borderTop: `3px solid ${T.accent}` }}>
        <div style={{
          width: 60, height: 60, borderRadius: 16,
          background: `linear-gradient(135deg, ${T.accent}, #a78bfa)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, fontWeight: 800, color: '#fff', flexShrink: 0,
          boxShadow: `0 0 30px ${T.accent}44`,
        }}>MR</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: T.text }}>{p.name}</div>
          <div style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{p.degree} · {p.college}</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <a href={`https://${p.github}`} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: T.accent, textDecoration: 'none' }}>🐙 {p.github}</a>
            <span style={{ color: T.border }}>·</span>
            <a href={`https://${p.linkedin}`} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: T.accent, textDecoration: 'none' }}>💼 {p.linkedin}</a>
          </div>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: T.accent }}>{p.cgpa}</div>
          <div style={{ fontSize: 11, color: T.muted }}>CGPA · No Backlogs</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <Section title="🎓 Education">
          <Row label="Degree" value={p.degree} />
          <Row label="College" value={p.college} />
          <Row label="Graduation" value={p.graduation} />
          <Row label="CGPA" value={`${p.cgpa} · No backlogs`} />
          <Row label="Prior" value={p.prior} />
        </Section>

        <Section title="💼 Experience">
          <Row label="Company" value="Athreya Technologies Pvt Ltd" />
          <Row label="Role" value="Software Development Intern" />
          <Row label="Duration" value="Dec 2024 – Mar 2025" />
          <Row label="Location" value="Hubballi, Karnataka" />
          <Row label="Stack" value="C, C++, Python, Java" />
          <Row label="Method" value="Agile · Code Review · Git" />
        </Section>

        <Section title="⚡ Technical Skills">
          <Row label="Languages" value={p.languages} />
          <Row label="Learning" value={p.learning} />
          <Row label="Hardware" value={p.hardware} />
          <Row label="CS" value={p.cs} />
          <Row label="Cloud" value={p.cloud} />
          <Row label="Web" value={p.web} />
        </Section>

        <Section title="🏆 Certifications">
          {p.certs.map((c, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
              <span style={{ color: T.accent, fontSize: 14, flexShrink: 0 }}>✓</span>
              <span style={{ fontSize: 12, color: T.sub }}>{c}</span>
            </div>
          ))}
        </Section>
      </div>

      <Section title="🛠️ Projects">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {p.projects.map(pr => <ProjectCard key={pr.name} project={pr} />)}
        </div>
      </Section>

      <div style={{ marginTop: 14, background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 13.5, color: T.text, marginBottom: 12 }}>📍 Job Preferences</div>
        <div>
          {['Bangalore', 'Remote', 'SWE Intern', 'AI/ML Intern', 'Full-stack', 'Backend', '2028 Batch', 'No Backlogs ✅'].map(t => <Tag key={t}>{t}</Tag>)}
        </div>
      </div>
    </div>
  );
}
