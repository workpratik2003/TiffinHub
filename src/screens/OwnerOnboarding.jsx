import { useState } from 'react';
import { useT } from '../i18n';
import { AppHeader, SectionHeader, Stars, KitchenImageBg } from '../components';

// ─── Subscription Screen ───────────────────────────────────────────────────────
export function SubscriptionScreen({ onBack, onNext, lang }) {
  const t = useT(lang);
  const [selected, setSelected] = useState('growth');

  const plans = [
    {
      id: 'starter', name: t('plan_starter'), price: '₹999', period: t('per_month'),
      limit: 'Up to 30 customers', color: '#457B9D',
      features: ['Core order management', 'Basic daily summary', 'Customer list', 'Push notifications'],
    },
    {
      id: 'growth', name: t('plan_growth'), price: '₹1,999', period: t('per_month'),
      limit: 'Up to 100 customers', color: '#FF6B35', popular: true,
      features: ['All Starter features', 'Advanced reports', 'Priority support', 'Monthly billing auto'],
    },
    {
      id: 'professional', name: t('plan_professional'), price: '₹3,499', period: t('per_month'),
      limit: 'Unlimited customers', color: '#2D6A4F',
      features: ['All Growth features', 'Export PDF & Excel', 'Multi-branch ready', 'API access (future)'],
    },
  ];

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('choose_plan')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: '16px 16px 120px' }}>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20, textAlign: 'center' }}>
          Choose the right plan to grow your cloud kitchen business
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {plans.map(plan => (
            <div
              key={plan.id}
              className={`plan-card ${selected === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
              onClick={() => setSelected(plan.id)}
              style={{ borderColor: selected === plan.id ? plan.color : undefined }}
            >
              {plan.popular && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: plan.color, color: 'white', fontSize: 11, fontWeight: 800, padding: '3px 12px', borderRadius: 'var(--r-full)' }}>⭐ Most Popular</div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 800, color: plan.color }}>{plan.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{plan.limit}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 26, fontWeight: 900, color: 'var(--text-primary)' }}>{plan.price}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{plan.period}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: plan.color, fontSize: 14, fontWeight: 700 }}>✓</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '12px 16px 28px', background: 'var(--surface)', borderTop: '1px solid var(--border-light)', boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <span className="badge badge-warning">🔒 Demo Mode — No real payment</span>
        </div>
        <button className="btn btn-primary btn-lg" onClick={onNext}>{t('subscribe_now')} →</button>
      </div>
    </div>
  );
}

// ─── Kitchen Profile Screen ────────────────────────────────────────────────────
export function KitchenProfileScreen({ onBack, onNext, lang }) {
  const t = useT(lang);
  const [step, setStep] = useState(1);
  const [radius, setRadius] = useState('5');

  if (step === 2) return (
    <div className="screen screen-enter" style={{ background: 'linear-gradient(160deg, #FFF8F4 0%, #EBF7F1 100%)', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ fontSize: 80, marginBottom: 20 }}>🎉</div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 26, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 10 }}>{t('kitchen_live')}</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 32 }}>
          Your kitchen <strong>Patil Home Kitchen</strong> is now visible to customers within 5 km. Start setting up your meal plans!
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 32 }}>
          <span className="badge badge-success">✓ Live</span>
          <span className="badge badge-info">5 km radius</span>
          <span className="badge badge-primary">0 customers</span>
        </div>
        <button className="btn btn-primary btn-lg" onClick={onNext}>Set Up Meal Plans →</button>
      </div>
    </div>
  );

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('publish_kitchen')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: '16px' }}>
        {/* Photos */}
        <div className="card-padded" style={{ marginBottom: 12 }}>
          <SectionHeader title="Kitchen Photos" />
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 90, height: 90, borderRadius: 'var(--r-md)', background: 'linear-gradient(135deg, #FF6B35, #F4A261)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🍛</div>
            <div style={{ width: 90, height: 90, borderRadius: 'var(--r-md)', background: 'var(--surface-2)', border: '2px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, cursor: 'pointer', color: 'var(--text-muted)' }}>+</div>
          </div>
        </div>

        {/* Form */}
        <div className="card-padded" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: t('kitchen_name'), val: 'Patil Home Kitchen', icon: '🏪' },
              { label: t('owner_name'), val: 'Suresh Patil', icon: '👤' },
              { label: t('kitchen_address'), val: 'Shop 12, Kothrud, Pune', icon: '📍' },
              { label: t('city'), val: 'Pune', icon: '🏙️' },
              { label: t('pincode'), val: '411038', icon: '📮' },
              { label: t('gst_number'), val: '', icon: '📄' },
              { label: t('fssai_number'), val: 'FSSAI123456', icon: '🛡️' },
            ].map(f => (
              <div key={f.label} className="form-group">
                <label className="form-label">{f.label}</label>
                <div className="form-input-icon">
                  <span className="input-icon">{f.icon}</span>
                  <input className="form-input" defaultValue={f.val} placeholder={f.label} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Radius */}
        <div className="card-padded" style={{ marginBottom: 12 }}>
          <SectionHeader title={t('delivery_radius')} />
          <div style={{ display: 'flex', gap: 10 }}>
            {['2', '5', '10'].map(r => (
              <button key={r} onClick={() => setRadius(r)} style={{
                flex: 1, padding: '12px 8px',
                borderRadius: 'var(--r-md)',
                border: radius === r ? '2px solid var(--primary)' : '2px solid var(--border)',
                background: radius === r ? 'var(--primary-bg)' : 'var(--surface)',
                color: radius === r ? 'var(--primary-dark)' : 'var(--text-secondary)',
                fontWeight: 800, fontSize: 15, cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
              }}>
                {r} <span style={{ fontWeight: 400, fontSize: 11 }}>km</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ padding: '12px 16px 28px' }}>
        <button className="btn btn-primary btn-lg" onClick={() => setStep(2)}>{t('go_live')} →</button>
      </div>
    </div>
  );
}

// ─── Meal Plans Screen ──────────────────────────────────────────────────────────
export function MealPlansScreen({ onBack, onNext, lang }) {
  const t = useT(lang);
  const [activeTab, setActiveTab] = useState('monthly');

  const monthlyPlans = [
    { name: t('lunch_only'), price: '₹2,500', icon: '☀️', color: '#FF6B35' },
    { name: t('dinner_only'), price: '₹2,400', icon: '🌙', color: '#457B9D' },
    { name: t('lunch_dinner'), price: '₹4,700', icon: '🌟', color: '#2D6A4F' },
  ];

  const dailyPlans = [
    { combo: 'Chapati + Bhaji', price: '₹70', icon: '🫓' },
    { combo: 'Rice + Dal', price: '₹60', icon: '🍚' },
    { combo: 'Chapati + Bhaji + Rice + Dal', price: '₹100', icon: '🍱' },
  ];

  const extras = [
    { name: 'Extra Chapati', price: '₹10', icon: '🫓' },
    { name: 'Extra Rice', price: '₹15', icon: '🍚' },
    { name: 'Sweet', price: '₹20', icon: '🍮' },
    { name: 'Salad', price: '₹10', icon: '🥗' },
    { name: 'Buttermilk', price: '₹15', icon: '🥛' },
  ];

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('meal_plans')} onBack={onBack} />
      <div style={{ padding: '12px 16px', background: 'var(--surface)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="pill-tabs">
          {['monthly', 'daily', 'extras'].map(tab => (
            <button key={tab} className={`pill-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
              {tab === 'monthly' ? '📅 Monthly' : tab === 'daily' ? '🍽️ Daily' : '➕ Extras'}
            </button>
          ))}
        </div>
      </div>

      <div className="screen-scroll" style={{ padding: 16 }}>
        {activeTab === 'monthly' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Monthly subscription plans for customers</p>
            {monthlyPlans.map(p => (
              <div key={p.name} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: 16, boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 'var(--r-sm)', background: p.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{p.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Per customer / month</div>
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 800, color: p.color }}>{p.price}</div>
                <button style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>✏️</button>
              </div>
            ))}
            <button className="btn btn-outline" style={{ marginTop: 8 }}>+ {t('add_plan')}</button>
          </div>
        )}

        {activeTab === 'daily' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Daily meal combo options</p>
            <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              <div className="order-row header"><span>Meal Combo</span><span></span><span></span><span>Price</span></div>
              {dailyPlans.map(p => (
                <div key={p.combo} className="order-row">
                  <span style={{ fontSize: 20 }}>{p.icon}</span>
                  <span style={{ fontWeight: 600, gridColumn: 'span 2', fontSize: 13 }}>{p.combo}</span>
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--primary)' }}>{p.price}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-outline" style={{ marginTop: 4 }}>+ Add Combo</button>
          </div>
        )}

        {activeTab === 'extras' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Extra add-on items customers can order</p>
            <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              {extras.map(e => (
                <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: 22 }}>{e.icon}</span>
                  <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{e.name}</span>
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--primary)' }}>{e.price}</span>
                  <button style={{ background: 'none', border: 'none', fontSize: 16, cursor: 'pointer' }}>✏️</button>
                </div>
              ))}
            </div>
            <button className="btn btn-outline" style={{ marginTop: 4 }}>+ Add Extra Item</button>
          </div>
        )}
      </div>

      {onNext && (
        <div style={{ padding: '12px 16px 28px' }}>
          <button className="btn btn-primary btn-lg" onClick={onNext}>Go to Dashboard →</button>
        </div>
      )}
    </div>
  );
}
