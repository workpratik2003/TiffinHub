// Shared UI Components for TiffinHub Prototype

// ---- Bottom Navigation ----
export function BottomNav({ tabs, active, onSelect }) {
  return (
    <nav className="bottom-nav">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-item ${active === tab.id ? 'active' : ''}`}
          onClick={() => onSelect(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ---- App Header ----
export function AppHeader({ title, onBack, action, actionIcon = '🔔', transparent = false }) {
  return (
    <header className={`app-header ${transparent ? 'transparent' : ''}`}>
      {onBack && (
        <button className="header-back" onClick={onBack}>
          <span style={{ fontSize: 18 }}>‹</span>
        </button>
      )}
      <h1 className="header-title">{title}</h1>
      {action && (
        <button className="header-action" onClick={action}>
          {actionIcon}
        </button>
      )}
    </header>
  );
}

// ---- Rating Stars ----
export function Stars({ rating = 4.8, size = 14 }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="star" style={{ fontSize: size, color: i < full ? '#FBBF24' : i === full && half ? '#FBBF24' : '#D1D5DB' }}>
          {i < full ? '★' : i === full && half ? '⯨' : '☆'}
        </span>
      ))}
    </span>
  );
}

// ---- Avatar ----
export function Avatar({ name = 'U', color = '#FF6B35', size = 44 }) {
  return (
    <div className="avatar" style={{
      width: size, height: size, background: color + '20',
      color, fontSize: size * 0.36
    }}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

// ---- Badge ----
export function Badge({ type = 'primary', children }) {
  return <span className={`badge badge-${type}`}>{children}</span>;
}

// ---- Toggle ----
export function Toggle({ checked, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="toggle-slider" />
    </label>
  );
}

// ---- Stepper ----
export function Stepper({ value, min = 1, max = 20, onChange }) {
  return (
    <div className="stepper">
      <button className="stepper-btn" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <span className="stepper-value">{value}</span>
      <button className="stepper-btn" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}

// ---- Section Header ----
export function SectionHeader({ title, action, onAction }) {
  return (
    <div className="section-header">
      <span className="section-title">{title}</span>
      {action && <span className="section-action" onClick={onAction}>{action}</span>}
    </div>
  );
}

// ---- Kitchen Image Placeholder ----
export function KitchenImageBg({ emoji = '🍱', color1 = '#FF6B35', color2 = '#F4A261', height = 140 }) {
  return (
    <div style={{
      height,
      background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: height * 0.38,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: height * 1.2, height: height * 1.2,
        background: 'rgba(255,255,255,0.08)',
        borderRadius: '50%',
      }} />
      {emoji}
    </div>
  );
}

// ---- Notification Item ----
export function NotifItem({ icon, title, body, time, unread }) {
  return (
    <div className="list-item" style={{ alignItems: 'flex-start', gap: 12, padding: '14px 16px' }}>
      <div style={{
        width: 42, height: 42, borderRadius: '50%',
        background: 'var(--primary-bg)', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: 20, flexShrink: 0,
      }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span style={{ fontSize: 14, fontWeight: unread ? 700 : 500, color: 'var(--text-primary)', flex: 1, paddingRight: 8 }}>{title}</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>{time}</span>
        </div>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2, display: 'block' }}>{body}</span>
      </div>
      {unread && <div style={{ width: 8, height: 8, background: 'var(--primary)', borderRadius: '50%', flexShrink: 0, marginTop: 6 }} />}
    </div>
  );
}

// ---- Progress Bar ----
export function ProgressBar({ value, color = 'var(--primary)' }) {
  return (
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

// ---- Language Selector ----
export function LangSelector({ current, onChange }) {
  const langs = [
    { code: 'en', label: 'EN 🇬🇧' },
    { code: 'hi', label: 'HI 🇮🇳' },
    { code: 'mr', label: 'MR 🇮🇳' },
  ];
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {langs.map(l => (
        <button
          key={l.code}
          onClick={() => onChange(l.code)}
          style={{
            padding: '5px 10px',
            borderRadius: 'var(--r-full)',
            border: current === l.code ? '2px solid var(--primary)' : '2px solid var(--border)',
            background: current === l.code ? 'var(--primary-bg)' : 'var(--surface)',
            color: current === l.code ? 'var(--primary-dark)' : 'var(--text-secondary)',
            fontSize: 12, fontWeight: 700, cursor: 'pointer',
            fontFamily: 'var(--font-body)',
          }}
        >{l.label}</button>
      ))}
    </div>
  );
}
