import { useState } from 'react';
import { useT } from '../i18n';
import { LangSelector } from '../components';

// ─── Welcome Screen ───────────────────────────────────────────────────────────
export function WelcomeScreen({ onOwner, onCustomer, lang, setLang }) {
  const [role, setRole] = useState(null);
  const t = useT(lang);

  return (
    <div className="screen screen-enter" style={{ background: 'linear-gradient(160deg, #FFF8F4 0%, #FFFFFF 60%, #EBF7F1 100%)' }}>
      {/* Top Lang Selector */}
      <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 10 }}>
        <LangSelector current={lang} onChange={setLang} />
      </div>

      {/* Hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 28px 20px' }}>
        {/* Logo */}
        <div style={{
          width: 100, height: 100, borderRadius: 28,
          background: 'linear-gradient(135deg, #FF6B35 0%, #E85520 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 50, marginBottom: 24,
          boxShadow: '0 12px 36px rgba(255,107,53,0.35)',
        }}>🍱</div>

        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 28, fontWeight: 900, color: 'var(--text-primary)', textAlign: 'center', lineHeight: 1.2, marginBottom: 10 }}>
          {t('welcome_title')}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.6, maxWidth: 280 }}>
          {t('welcome_subtitle')}
        </p>

        {/* Role Selector */}
        <div style={{ width: '100%', marginTop: 40 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, textAlign: 'center', marginBottom: 14 }}>
            {t('continue_as')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              className={`radio-card ${role === 'owner' ? 'selected' : ''}`}
              onClick={() => setRole('owner')}
            >
              <div className={`radio-dot ${role === 'owner' ? '' : ''}`} style={role === 'owner' ? { borderColor: 'var(--primary)', background: 'var(--primary)' } : {}}>
                <div style={{ width: 8, height: 8, background: 'white', borderRadius: '50%' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>🏪 {t('kitchen_owner')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Publish your kitchen & manage orders</div>
              </div>
            </div>
            <div
              className={`radio-card ${role === 'customer' ? 'selected' : ''}`}
              onClick={() => setRole('customer')}
              style={role === 'customer' ? { borderColor: 'var(--secondary)', background: 'var(--secondary-bg)' } : {}}
            >
              <div className={`radio-dot`} style={role === 'customer' ? { borderColor: 'var(--secondary)', background: 'var(--secondary)' } : {}}>
                <div style={{ width: 8, height: 8, background: 'white', borderRadius: '50%' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>🧑 {t('customer')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Discover & subscribe to kitchens</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '0 24px 36px' }}>
        <button
          className="btn btn-primary btn-lg"
          disabled={!role}
          style={{ opacity: role ? 1 : 0.5 }}
          onClick={() => role === 'owner' ? onOwner() : onCustomer()}
        >
          {t('continue')} →
        </button>
        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>
          {t('already_account')} <span style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>{t('sign_in')}</span>
        </p>
      </div>
    </div>
  );
}

// ─── Owner Register Screen ─────────────────────────────────────────────────────
export function OwnerRegisterScreen({ onBack, onNext, lang }) {
  const t = useT(lang);
  const [step, setStep] = useState(1); // 1=details, 2=otp
  const [form, setForm] = useState({ name: 'Suresh Patil', mobile: '9876543210', email: 'suresh@tiffinhub.in', password: '••••••••', business: 'Patil Home Kitchen' });

  const inp = (k) => ({ value: form[k], onChange: e => setForm({ ...form, [k]: e.target.value }) });

  if (step === 2) return (
    <div className="screen screen-enter">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 24px' }}>
        <button className="header-back" onClick={() => setStep(1)} style={{ marginBottom: 24, alignSelf: 'flex-start' }}>‹</button>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>{t('otp_verify')}</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 32 }}>{t('otp_sent')} <strong>+91 {form.mobile}</strong></p>
        <div className="otp-group">
          {[...Array(6)].map((_, i) => <input key={i} className="otp-input" type="text" maxLength={1} defaultValue={i < 4 ? '●' : ''} />)}
        </div>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          Didn't receive? <span style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>{t('resend_otp')}</span>
        </p>
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary btn-lg" onClick={onNext}>{t('verify')} ✓</button>
      </div>
    </div>
  );

  return (
    <div className="screen screen-enter">
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
        <button className="header-back" onClick={onBack} style={{ marginBottom: 20 }}>‹</button>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{t('register')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 28 }}>Join as a Cloud Kitchen Owner</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: t('name'), key: 'name', icon: '👤', type: 'text' },
            { label: t('mobile'), key: 'mobile', icon: '📱', type: 'tel' },
            { label: t('email'), key: 'email', icon: '✉️', type: 'email' },
            { label: t('password'), key: 'password', icon: '🔒', type: 'password' },
            { label: t('business_name'), key: 'business', icon: '🏪', type: 'text' },
          ].map(f => (
            <div key={f.key} className="form-group">
              <label className="form-label">{f.label}</label>
              <div className="form-input-icon">
                <span className="input-icon">{f.icon}</span>
                <input className="form-input" type={f.type} {...inp(f.key)} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '16px 24px 32px' }}>
        <button className="btn btn-primary btn-lg" onClick={() => setStep(2)}>{t('get_otp')} →</button>
      </div>
    </div>
  );
}

// ─── Customer Register Screen ──────────────────────────────────────────────────
export function CustomerRegisterScreen({ onBack, onNext, lang }) {
  const t = useT(lang);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', mobile: '', email: '', address: '', company_college: '' });
  const [gpsDetected, setGpsDetected] = useState(false);

  const inp = (k) => ({ value: form[k], onChange: e => setForm({ ...form, [k]: e.target.value }) });

  const isFormValid = Object.values(form).every(v => v.trim() !== '') && gpsDetected;

  if (step === 2) return (
    <div className="screen screen-enter">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 24px' }}>
        <button className="header-back" onClick={() => setStep(1)} style={{ marginBottom: 24, alignSelf: 'flex-start' }}>‹</button>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, marginBottom: 6 }}>{t('otp_verify')}</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 32 }}>{t('otp_sent')} <strong>+91 {form.mobile}</strong></p>
        <div className="otp-group">
          {[...Array(6)].map((_, i) => <input key={i} className="otp-input" type="text" maxLength={1} defaultValue={i < 4 ? '●' : ''} />)}
        </div>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          Didn't receive? <span style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>{t('resend_otp')}</span>
        </p>
        <div style={{ flex: 1 }} />
        <button className="btn btn-secondary btn-lg" onClick={onNext}>{t('verify')} ✓</button>
      </div>
    </div>
  );

  return (
    <div className="screen screen-enter">
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
        <button className="header-back" onClick={onBack} style={{ marginBottom: 20 }}>‹</button>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{t('register')}</h2>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 28 }}>Join as a Tiffin Customer</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: t('name'), key: 'name', icon: '👤', type: 'text', placeholder: 'Enter full name' },
            { label: t('mobile'), key: 'mobile', icon: '📱', type: 'tel', placeholder: 'Enter mobile number' },
            { label: t('email'), key: 'email', icon: '✉️', type: 'email', placeholder: 'Enter email address' },
            { label: 'Tiffin Delivery Address', key: 'address', icon: '🏠', type: 'text', placeholder: 'Where do you want your tiffin?' },
            { label: t('company_college'), key: 'company_college', icon: '🏢', type: 'text', placeholder: 'Company or College name' },
          ].map(f => (
            <div key={f.key} className="form-group">
              <label className="form-label">{f.label}</label>
              <div className="form-input-icon">
                <span className="input-icon">{f.icon}</span>
                <input className="form-input" type={f.type} placeholder={f.placeholder} {...inp(f.key)} />
              </div>
            </div>
          ))}
          <button 
            className="btn btn-ghost btn-lg" 
            style={{ 
              border: gpsDetected ? '2px solid var(--success)' : '2px dashed var(--border)', 
              borderRadius: 'var(--r-md)', 
              marginTop: 4,
              color: gpsDetected ? 'var(--success)' : 'var(--text-primary)',
              background: gpsDetected ? 'var(--success-bg)' : 'transparent',
              transition: 'all 0.2s'
            }}
            onClick={() => setGpsDetected(true)}
          >
            📍 {gpsDetected ? 'GPS Location Detected ✓' : `${t('gps_location')} — Tap to Detect`}
          </button>
        </div>
      </div>
      <div style={{ padding: '16px 24px 32px' }}>
        <button 
          className="btn btn-secondary btn-lg" 
          onClick={() => setStep(2)}
          disabled={!isFormValid}
          style={{ opacity: isFormValid ? 1 : 0.5, transition: 'all 0.2s' }}
        >
          {t('get_otp')} →
        </button>
      </div>
    </div>
  );
}
