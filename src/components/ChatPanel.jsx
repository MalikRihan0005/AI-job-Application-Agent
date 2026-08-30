import { useRef, useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { T } from '../utils/constants.js';

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 10, padding: '0 24px 20px', alignItems: 'flex-start' }}>
      <AgentAvatar />
      <div style={{
        background: T.card, border: `1px solid ${T.border}`,
        borderRadius: '4px 16px 16px 16px', padding: '14px 18px',
        display: 'flex', gap: 5, alignItems: 'center',
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 7, height: 7, borderRadius: '50%', background: T.accent,
            animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}

function AgentAvatar() {
  return (
    <div style={{
      width: 32, height: 32, borderRadius: 10, flexShrink: 0,
      background: `linear-gradient(135deg, ${T.accent}33, #a78bfa33)`,
      border: `1.5px solid ${T.accent}55`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 14,
    }}>⚡</div>
  );
}

function UserAvatar() {
  return (
    <div style={{
      width: 32, height: 32, borderRadius: 10, flexShrink: 0,
      background: T.raised, border: `1.5px solid ${T.borderHi}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 12, fontWeight: 700, color: T.sub,
    }}>MR</div>
  );
}

// Markdown component overrides
const mdComponents = {
  h1: ({ children }) => <h1 style={{ fontSize: '1.25em', fontWeight: 800, color: T.text, margin: '18px 0 10px', lineHeight: 1.3 }}>{children}</h1>,
  h2: ({ children }) => <h2 style={{ fontSize: '1.1em', fontWeight: 700, color: T.text, margin: '16px 0 8px', lineHeight: 1.3 }}>{children}</h2>,
  h3: ({ children }) => <h3 style={{ fontSize: '1em', fontWeight: 600, color: T.accent, margin: '14px 0 6px' }}>{children}</h3>,
  p: ({ children }) => <p style={{ margin: '6px 0', lineHeight: 1.65, color: T.text }}>{children}</p>,
  ul: ({ children }) => <ul style={{ margin: '8px 0', paddingLeft: 20 }}>{children}</ul>,
  ol: ({ children }) => <ol style={{ margin: '8px 0', paddingLeft: 20 }}>{children}</ol>,
  li: ({ children }) => <li style={{ margin: '4px 0', lineHeight: 1.6, color: T.sub }}>{children}</li>,
  strong: ({ children }) => <strong style={{ color: T.text, fontWeight: 600 }}>{children}</strong>,
  em: ({ children }) => <em style={{ color: T.sub }}>{children}</em>,
  code: ({ inline, children }) => inline
    ? <code style={{ background: T.raised, color: T.accentHi, padding: '2px 7px', borderRadius: 5, fontSize: '0.85em', fontFamily: 'JetBrains Mono, monospace' }}>{children}</code>
    : <code style={{ fontFamily: 'JetBrains Mono, monospace' }}>{children}</code>,
  pre: ({ children }) => (
    <pre style={{
      background: '#06060f', border: `1px solid ${T.border}`,
      borderRadius: 10, padding: 16, overflowX: 'auto',
      margin: '12px 0', fontSize: 13,
      fontFamily: 'JetBrains Mono, monospace',
    }}>{children}</pre>
  ),
  blockquote: ({ children }) => (
    <blockquote style={{
      borderLeft: `3px solid ${T.accent}`,
      background: T.accentDim, borderRadius: '0 10px 10px 0',
      margin: '10px 0', padding: '10px 16px', color: T.sub, fontStyle: 'italic',
    }}>{children}</blockquote>
  ),
  table: ({ children }) => (
    <div style={{ overflowX: 'auto', margin: '12px 0' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead style={{ background: T.raised }}>{children}</thead>,
  th: ({ children }) => (
    <th style={{ padding: '8px 12px', textAlign: 'left', color: T.muted, fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: `1px solid ${T.borderHi}` }}>{children}</th>
  ),
  td: ({ children }) => (
    <td style={{ padding: '8px 12px', borderBottom: `1px solid ${T.border}`, color: T.sub }}>{children}</td>
  ),
  hr: () => <hr style={{ border: 'none', borderTop: `1px solid ${T.border}`, margin: '16px 0' }} />,
  a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer" style={{ color: T.accent, textDecoration: 'none' }}>{children}</a>,
};

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{
      display: 'flex', gap: 10,
      flexDirection: isUser ? 'row-reverse' : 'row',
      padding: '0 24px 20px', alignItems: 'flex-start',
    }}>
      {isUser ? <UserAvatar /> : <AgentAvatar />}
      <div style={{
        maxWidth: '78%',
        display: 'flex', flexDirection: 'column',
        alignItems: isUser ? 'flex-end' : 'flex-start', gap: 4,
      }}>
        <div style={{
          background: isUser ? T.accent : T.card,
          border: `1px solid ${isUser ? T.accent + '66' : T.border}`,
          borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
          padding: '12px 16px', fontSize: 14,
          boxShadow: isUser ? `0 0 20px ${T.accent}22` : 'none',
        }}>
          {isUser
            ? <span style={{ color: '#fff', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{msg.content}</span>
            : <div style={{ color: T.text }}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
                  {msg.content}
                </ReactMarkdown>
              </div>
          }
        </div>
        <span style={{ fontSize: 10, color: T.muted }}>
          {new Date(msg.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}

export default function ChatPanel({ messages, loading, onSend, apiKeyMissing }) {
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput('');
    if (textareaRef.current) { textareaRef.current.style.height = 'auto'; }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', paddingTop: 24 }}>
        {apiKeyMissing && (
          <div style={{
            margin: '0 24px 20px', padding: '14px 18px', borderRadius: 12,
            background: T.yellow + '18', border: `1px solid ${T.yellow}44`, color: T.yellow, fontSize: 13,
          }}>
            ⚠️ <strong>API key not configured.</strong> Create a <code style={{ background: T.raised, padding: '1px 6px', borderRadius: 4 }}>.env</code> file with <code style={{ background: T.raised, padding: '1px 6px', borderRadius: 4 }}>VITE_ANTHROPIC_API_KEY=your_key_here</code> and restart the dev server.
          </div>
        )}
        {messages.map(msg => <Message key={msg.id} msg={msg} />)}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: '14px 24px 20px', background: T.surface,
        borderTop: `1px solid ${T.border}`, flexShrink: 0,
      }}>
        <div style={{
          display: 'flex', gap: 10, alignItems: 'flex-end',
          background: T.card, border: `1.5px solid ${T.borderHi}`,
          borderRadius: 14, padding: '10px 14px',
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            disabled={loading || apiKeyMissing}
            rows={1}
            placeholder={apiKeyMissing ? 'Add your API key to start chatting…' : 'Try "APPLY [Zeta]" or "FIND INTERNSHIPS"…'}
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              color: T.text, fontSize: 14, resize: 'none', lineHeight: 1.5,
              fontFamily: 'Inter, system-ui, sans-serif', maxHeight: 140,
              opacity: apiKeyMissing ? 0.4 : 1,
            }}
            onInput={e => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 140) + 'px';
            }}
          />
          <button onClick={handleSend}
            disabled={loading || !input.trim() || apiKeyMissing}
            style={{
              background: (loading || !input.trim() || apiKeyMissing) ? T.raised : T.accent,
              color: (loading || !input.trim() || apiKeyMissing) ? T.muted : '#fff',
              border: 'none', borderRadius: 10, padding: '8px 18px',
              cursor: (loading || !input.trim() || apiKeyMissing) ? 'not-allowed' : 'pointer',
              fontWeight: 700, fontSize: 13, transition: 'all 0.15s',
              flexShrink: 0, boxShadow: (!loading && input.trim()) ? `0 0 16px ${T.accent}55` : 'none',
            }}>
            {loading ? '···' : 'Send ↑'}
          </button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 7, fontSize: 11, color: T.muted }}>
          Enter to send · Shift+Enter for new line
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
