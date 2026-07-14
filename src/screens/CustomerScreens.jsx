import { useState } from 'react';
import { useT } from '../i18n';
import { AppHeader, SectionHeader, Stars, Avatar, Badge, Stepper, NotifItem } from '../components';

// ─── Customer Dashboard ────────────────────────────────────────────────────────
export function CustomerDashboardScreen({ onNavigate, lang }) {
  const t = useT(lang);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t('good_morning') : t('good_evening');
  const [lunchCutoff] = useState(false); // false = before cutoff

  return (
    <div className="screen screen-enter">
      <div className="screen-scroll" style={{ padding: '0 0 100px' }}>
        {/* Greeting Header */}
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{greeting} 👋</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>Pratik Patil</div>
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B35, #F4A261)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>😊</div>
            </div>
          </div>
        </div>

        {/* Active Kitchen Pill */}
        <div style={{ margin: '12px 16px' }}>
          <div onClick={() => onNavigate('kitchenDetail')} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow-sm)', cursor: 'pointer', border: '1px solid var(--border-light)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 'var(--r-sm)', background: 'linear-gradient(135deg, #FF6B35, #F4A261)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🏪</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>MY KITCHEN</div>
              <div style={{ fontWeight: 800, fontSize: 14 }}>Patil Home Kitchen</div>
            </div>
            <Badge type="success">✓ Active</Badge>
            <span style={{ color: 'var(--text-muted)' }}>›</span>
          </div>
        </div>

        {/* Today's Lunch Card */}
        <div style={{ margin: '0 16px 12px' }}>
          <div style={{ background: 'linear-gradient(135deg, #FF6B35 0%, #F4A261 100%)', borderRadius: 'var(--r-xl)', padding: 20, color: 'white', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: -30, left: -10, width: 90, height: 90, background: 'rgba(255,255,255,0.07)', borderRadius: '50%' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>☀️ TODAY'S LUNCH</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 800, marginTop: 4 }}>Chapati + Bhaji + Rice + Dal</div>
                  <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>4 Chapati · Full Meal</div>
                </div>
                <div style={{ fontSize: 42, opacity: 0.9 }}>🍱</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>CUTOFF · 10:30 AM</div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>
                    {lunchCutoff ? '🔒 Locked' : '⏰ 45 min left'}
                  </div>
                </div>
                {!lunchCutoff && (
                  <button onClick={() => onNavigate('mealCustomize')} style={{ background: 'rgba(255,255,255,0.25)', border: 'none', borderRadius: 'var(--r-full)', padding: '8px 18px', color: 'white', fontWeight: 800, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                    ✏️ {t('customize')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tonight's Dinner Card */}
        <div style={{ margin: '0 16px 16px' }}>
          <div style={{ background: 'linear-gradient(135deg, #2D4A8C 0%, #457B9D 100%)', borderRadius: 'var(--r-xl)', padding: 20, color: 'white', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>🌙 TONIGHT'S DINNER</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 800, marginTop: 4 }}>Chapati + Bhaji</div>
                  <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>5 Chapati</div>
                </div>
                <div style={{ fontSize: 42, opacity: 0.9 }}>🫓</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>CUTOFF · 7:00 PM</div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>⏰ Opens 5:30 PM</div>
                </div>
                <button style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 'var(--r-full)', padding: '8px 18px', color: 'rgba(255,255,255,0.6)', fontWeight: 700, fontSize: 13, cursor: 'not-allowed', fontFamily: 'var(--font-body)' }}>
                  🔒 Locked
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Bill Preview */}
        <div style={{ margin: '0 16px 16px' }}>
          <SectionHeader title="📋 Monthly Bill · July" action="View Full" onAction={() => onNavigate('bill')} />
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, boxShadow: 'var(--shadow-sm)' }}>
            {[
              { label: 'Total Lunch', val: '₹2,100', icon: '☀️' },
              { label: 'Total Dinner', val: '₹2,300', icon: '🌙' },
              { label: 'Extra Chapati', val: '₹180', icon: '🫓' },
            ].map(b => (
              <div key={b.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{b.icon} {b.label}</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{b.val}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 4px', borderTop: '2px solid var(--border)' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16 }}>Total</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 20, color: 'var(--primary)' }}>₹4,580</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 12 }} onClick={() => onNavigate('bill')}>
              💳 {t('pay_now')}
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div style={{ padding: '0 16px' }}>
          <SectionHeader title="Quick Access" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              { icon: '🔔', label: 'Notifications', screen: 'customerNotifs' },
              { icon: '📜', label: 'Order History', screen: 'orderHistory' },
              { icon: '⭐', label: 'Rate Kitchen', screen: 'kitchenDetail' },
            ].map(q => (
              <button key={q.label} onClick={() => onNavigate(q.screen)} style={{
                background: 'var(--surface)', border: '1px solid var(--border-light)',
                borderRadius: 'var(--r-md)', padding: '14px 10px',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 6, cursor: 'pointer', boxShadow: 'var(--shadow-sm)',
                fontFamily: 'var(--font-body)',
              }}>
                <span style={{ fontSize: 26 }}>{q.icon}</span>
                <span style={{ fontWeight: 700, fontSize: 11, color: 'var(--text-secondary)', textAlign: 'center' }}>{q.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Search Kitchens Screen ────────────────────────────────────────────────────
export function SearchKitchensScreen({ onBack, onSelectKitchen, lang }) {
  const t = useT(lang);
  const [filter, setFilter] = useState('all');

  const kitchens = [
    { id: 1, name: 'Patil Home Kitchen', distance: '1.2 km', rating: 4.8, reviews: 142, lunch: 80, dinner: 90, emoji: '🍱', color: '#FF6B35', badge: '⚡ Fast', open: true },
    { id: 2, name: 'Laxmi Tiffin Centre', distance: '900 m', rating: 4.7, reviews: 89, lunch: 75, dinner: 85, emoji: '🍛', color: '#2D6A4F', badge: '⭐ Popular', open: true },
    { id: 3, name: 'Annapurna Kitchen', distance: '2 km', rating: 4.9, reviews: 203, lunch: 90, dinner: 95, emoji: '🫓', color: '#457B9D', badge: '🏆 Top Rated', open: true },
    { id: 4, name: 'Shree Krupa Kitchen', distance: '3.5 km', rating: 4.5, reviews: 56, lunch: 70, dinner: 80, emoji: '🍚', color: '#F4A261', open: false },
  ];

  return (
    <div className="screen screen-enter">
      {/* Search Header */}
      <div style={{ background: 'var(--surface)', padding: '12px 16px 16px', borderBottom: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 800, marginBottom: 12 }}>
          📍 {t('nearby_kitchens')}
        </div>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 18 }}>🔍</span>
          <input className="form-input" style={{ paddingLeft: 44, width: '100%' }} placeholder={t('search_kitchens')} />
        </div>
        <div className="chips-row" style={{ marginTop: 12 }}>
          {['all', 'lunch', 'dinner', 'veg', 'top-rated'].map(f => (
            <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f === 'all' ? '🍽️ All' : f === 'lunch' ? '☀️ Lunch' : f === 'dinner' ? '🌙 Dinner' : f === 'veg' ? '🌿 Veg' : '⭐ Top Rated'}
            </button>
          ))}
        </div>
      </div>

      <div className="screen-scroll" style={{ padding: '12px 16px 80px' }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>📍 Showing kitchens near Kothrud, Pune</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {kitchens.map(k => (
            <div key={k.id} className="kitchen-card" onClick={() => onSelectKitchen(k)}>
              <div className="kitchen-card-img" style={{ background: `linear-gradient(135deg, ${k.color} 0%, ${k.color}99 100%)` }}>
                <span style={{ position: 'relative', zIndex: 1 }}>{k.emoji}</span>
                {k.badge && <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(0,0,0,0.5)', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--r-full)' }}>{k.badge}</span>}
                {!k.open && <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: 'white', fontWeight: 800, fontSize: 16 }}>Closed</span></div>}
              </div>
              <div className="kitchen-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div className="kitchen-card-name">{k.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ color: '#FBBF24', fontSize: 13 }}>★</span>
                    <span style={{ fontWeight: 700, fontSize: 13 }}>{k.rating}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>({k.reviews})</span>
                  </div>
                </div>
                <div className="kitchen-card-meta">
                  <span>📍 {k.distance}</span>
                  <span>·</span>
                  <span>🕐 12–1 PM, 8–9 PM</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="tag">☀️ Lunch ₹{k.lunch}</span>
                  <span className="tag">🌙 Dinner ₹{k.dinner}</span>
                  <div style={{ flex: 1 }} />
                  <Badge type={k.open ? 'success' : 'gray'}>{k.open ? 'Open' : 'Closed'}</Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Kitchen Detail Screen ─────────────────────────────────────────────────────
export function KitchenDetailScreen({ onBack, onJoin, kitchen, lang }) {
  const t = useT(lang);
  const [tab, setTab] = useState('menu');
  const [joined, setJoined] = useState(false);

  const k = kitchen || { name: 'Patil Home Kitchen', emoji: '🍱', color: '#FF6B35', rating: 4.8, reviews: 142, distance: '1.2 km' };

  const menu = [
    { name: 'Chapati + Bhaji', price: '₹70', icon: '🫓' },
    { name: 'Rice + Dal', price: '₹60', icon: '🍚' },
    { name: 'Full Meal (C+B+R+D)', price: '₹100', icon: '🍱' },
    { name: 'Extra Chapati', price: '₹10', icon: '🫓' },
    { name: 'Buttermilk', price: '₹15', icon: '🥛' },
  ];

  const reviews = [
    { name: 'Anjali S.', rating: 5, comment: 'Fresh food every day, love it!', time: '2d ago' },
    { name: 'Rahul D.', rating: 4, comment: 'Good taste, timely delivery.', time: '1w ago' },
    { name: 'Neha J.', rating: 5, comment: 'Best tiffin in the area!', time: '2w ago' },
  ];

  return (
    <div className="screen screen-enter">
      {/* Kitchen Hero */}
      <div style={{ height: 200, background: `linear-gradient(135deg, ${k.color || '#FF6B35'} 0%, ${k.color || '#F4A261'}99 100%)`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80 }}>
        {k.emoji || '🍱'}
        <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 10 }}>
          <button className="header-back" onClick={onBack} style={{ background: 'rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)', color: 'white', fontSize: 20 }}>‹</button>
        </div>
        <div style={{ position: 'absolute', bottom: -16, left: 16, right: 16, background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: '14px 16px', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 800 }}>{k.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>📍 {k.distance} · Kothrud, Pune</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                <span style={{ color: '#FBBF24', fontSize: 14 }}>★</span>
                <span style={{ fontWeight: 800, fontSize: 15 }}>{k.rating}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>({k.reviews} reviews)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: '28px 16px 0', background: 'var(--surface)' }}>
        <div className="pill-tabs">
          {['menu', 'plans', 'reviews', 'info'].map(tab2 => (
            <button key={tab2} className={`pill-tab ${tab === tab2 ? 'active' : ''}`} onClick={() => setTab(tab2)}>
              {tab2 === 'menu' ? '🍽️ Menu' : tab2 === 'plans' ? '📅 Plans' : tab2 === 'reviews' ? '⭐ Reviews' : 'ℹ️ Info'}
            </button>
          ))}
        </div>
      </div>

      <div className="screen-scroll" style={{ padding: '16px 16px 100px' }}>
        {tab === 'menu' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {menu.map(m => (
              <div key={m.name} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow-sm)' }}>
                <span style={{ fontSize: 28 }}>{m.icon}</span>
                <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{m.name}</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--primary)', fontSize: 16 }}>{m.price}</span>
              </div>
            ))}
          </div>
        )}
        {tab === 'plans' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { name: 'Lunch Only', price: '₹2,500/mo', icon: '☀️', color: '#FF6B35', desc: '~₹83/day · Delivery 12–1 PM' },
              { name: 'Dinner Only', price: '₹2,400/mo', icon: '🌙', color: '#457B9D', desc: '~₹80/day · Delivery 8–9 PM' },
              { name: 'Lunch + Dinner', price: '₹4,700/mo', icon: '🌟', color: '#2D6A4F', desc: '~₹157/day · Best value' },
            ].map(p => (
              <div key={p.name} style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, boxShadow: 'var(--shadow-sm)', borderLeft: `4px solid ${p.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15 }}>{p.icon} {p.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>{p.desc}</div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, color: p.color, fontSize: 17 }}>{p.price}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'reviews' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 40, fontWeight: 900, color: 'var(--primary)' }}>4.8</div>
                <div style={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                  {[...Array(5)].map((_, i) => <span key={i} style={{ color: '#FBBF24', fontSize: 14 }}>★</span>)}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>142 reviews</div>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[5, 4, 3, 2, 1].map(star => (
                  <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, width: 12 }}>{star}</span>
                    <span style={{ fontSize: 11 }}>★</span>
                    <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: [78, 14, 5, 2, 1][5 - star] + '%', height: '100%', background: '#FBBF24', borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {reviews.map(r => (
              <div key={r.name} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: 14, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{r.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.time}</span>
                </div>
                <div style={{ display: 'flex', gap: 2, marginBottom: 6 }}>
                  {[...Array(r.rating)].map((_, i) => <span key={i} style={{ color: '#FBBF24', fontSize: 13 }}>★</span>)}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}
        {tab === 'info' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: '🏠', label: 'Address', val: 'Shop 12, Kothrud, Pune 411038' },
              { icon: '🕐', label: 'Lunch Delivery', val: '12:00 PM – 1:00 PM' },
              { icon: '🌙', label: 'Dinner Delivery', val: '8:00 PM – 9:00 PM' },
              { icon: '📍', label: 'Delivery Radius', val: '5 km' },
              { icon: '📱', label: 'Contact', val: '+91 98765 43210' },
              { icon: '🛡️', label: 'FSSAI', val: 'FSSAI123456' },
            ].map(d => (
              <div key={d.label} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: '13px 16px', display: 'flex', gap: 14, alignItems: 'flex-start', boxShadow: 'var(--shadow-sm)' }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{d.icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>{d.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{d.val}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Join CTA */}
      <div style={{ padding: '12px 16px 28px', background: 'var(--surface)', borderTop: '1px solid var(--border-light)', boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => { setJoined(true); onJoin && onJoin(); }}
          style={{ background: joined ? 'var(--success)' : undefined }}
        >
          {joined ? '✓ Request Sent!' : `🤝 ${t('join_kitchen')}`}
        </button>
      </div>
    </div>
  );
}

// ─── Meal Customize Screen ─────────────────────────────────────────────────────
export function MealCustomizeScreen({ onBack, onSave, lang }) {
  const t = useT(lang);
  const [combo, setCombo] = useState('full');
  const [chapati, setChapati] = useState(4);
  const [extras, setExtras] = useState({});
  const [cancelled, setCancelled] = useState(false);

  const combos = [
    { id: 'full', label: 'Chapati + Bhaji + Rice + Dal', price: 100 },
    { id: 'chapati', label: 'Chapati + Bhaji', price: 70 },
    { id: 'rice', label: 'Rice + Dal', price: 60 },
  ];

  const extraItems = [
    { id: 'rice', label: 'Extra Rice', price: 15, icon: '🍚' },
    { id: 'sweet', label: 'Sweet', price: 20, icon: '🍮' },
    { id: 'salad', label: 'Salad', price: 10, icon: '🥗' },
    { id: 'buttermilk', label: 'Buttermilk', price: 15, icon: '🥛' },
  ];

  const selectedCombo = combos.find(c => c.id === combo);
  const extrasTotal = Object.entries(extras).reduce((s, [k, v]) => s + (v ? extraItems.find(e => e.id === k)?.price || 0 : 0), 0);
  const total = cancelled ? 0 : selectedCombo.price + chapati * 10 + extrasTotal;

  return (
    <div className="screen screen-enter">
      <AppHeader title={`✏️ Customize · Lunch`} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: '16px 16px 100px' }}>
        {/* Cutoff warning */}
        <div style={{ background: 'var(--warning-bg)', borderRadius: 'var(--r-md)', padding: '12px 14px', marginBottom: 16, display: 'flex', gap: 10 }}>
          <span style={{ fontSize: 20 }}>⏰</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: '#C47A2A' }}>Cutoff: 10:30 AM</div>
            <div style={{ fontSize: 12, color: '#C47A2A', marginTop: 2 }}>{t('tomorrow_cutoff')}</div>
          </div>
        </div>

        {/* Cancel toggle */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: '14px 16px', marginBottom: 12, boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>❌ Cancel Today's Lunch</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>This meal won't be counted in your bill</div>
          </div>
          <label style={{ position: 'relative', width: 48, height: 26, cursor: 'pointer' }}>
            <input type="checkbox" checked={cancelled} onChange={e => setCancelled(e.target.checked)} style={{ opacity: 0, width: 0, height: 0 }} />
            <span style={{ position: 'absolute', inset: 0, background: cancelled ? 'var(--danger)' : 'var(--border)', borderRadius: 'var(--r-full)', transition: '0.3s' }}>
              <span style={{ position: 'absolute', width: 20, height: 20, left: cancelled ? 25 : 3, top: 3, background: 'white', borderRadius: '50%', transition: '0.3s', boxShadow: 'var(--shadow-sm)' }} />
            </span>
          </label>
        </div>

        {!cancelled && (
          <>
            {/* Combo selector */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>🍽️ Choose Combo</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {combos.map(c => (
                  <div key={c.id} className={`radio-card ${combo === c.id ? 'selected' : ''}`} onClick={() => setCombo(c.id)} style={{ justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="radio-dot" style={combo === c.id ? { borderColor: 'var(--primary)', background: 'var(--primary)' } : {}}>
                        <div style={{ width: 8, height: 8, background: 'white', borderRadius: '50%' }} />
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{c.label}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--primary)', fontSize: 15 }}>₹{c.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chapati count */}
            <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: '14px 16px', marginBottom: 12, boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>🫓 Chapati Count</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>₹10 per extra chapati</div>
              </div>
              <Stepper value={chapati} min={1} max={12} onChange={setChapati} />
            </div>

            {/* Extras */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>➕ Add Extras</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {extraItems.map(e => (
                  <div key={e.id} className={`checkbox-card ${extras[e.id] ? 'selected' : ''}`} onClick={() => setExtras(x => ({ ...x, [e.id]: !x[e.id] }))}>
                    <div className="check-box" style={extras[e.id] ? { borderColor: 'var(--secondary)', background: 'var(--secondary)', color: 'white' } : {}}>
                      {extras[e.id] ? '✓' : ''}
                    </div>
                    <span style={{ fontSize: 16 }}>{e.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 12 }}>{e.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700 }}>+₹{e.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Order Summary */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>📋 Order Summary</div>
          {!cancelled ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }}>
                <span>{selectedCombo.label}</span><span>₹{selectedCombo.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                <span>{chapati} Chapati × ₹10</span><span>₹{chapati * 10}</span>
              </div>
              {extrasTotal > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                <span>Extras</span><span>₹{extrasTotal}</span>
              </div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0 4px', borderTop: '2px solid var(--border)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
                <span>Total</span><span style={{ color: 'var(--primary)' }}>₹{total}</span>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--danger)', fontWeight: 700 }}>Meal Cancelled — Not billed</div>
          )}
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px' }}>
        <button className="btn btn-primary btn-lg" onClick={() => onSave && onSave()}>💾 {t('save_order')}</button>
      </div>
    </div>
  );
}

// ─── Monthly Bill Screen ───────────────────────────────────────────────────────
export function BillScreen({ onBack, onPay, lang }) {
  const t = useT(lang);
  const [paid, setPaid] = useState(false);

  const rows = [
    { date: '1', lunch: '✓', dinner: '✓', amount: 170 },
    { date: '2', lunch: '—', dinner: '✓', amount: 90 },
    { date: '3', lunch: '✓', dinner: '—', amount: 80 },
    { date: '4', lunch: '✓', dinner: '✓', amount: 170 },
    { date: '5', lunch: '✓', dinner: '✓', amount: 195 },
    { date: '6', lunch: '✓', dinner: '✓', amount: 170 },
    { date: '7', lunch: '—', dinner: '✓', amount: 90 },
  ];

  if (paid) return (
    <div className="screen screen-enter" style={{ background: 'linear-gradient(160deg, #EBF7F1 0%, #FFFFFF 100%)', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ fontSize: 80 }}>🎉</div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 26, fontWeight: 900, color: 'var(--success)', margin: '16px 0 10px' }}>Payment Successful!</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>₹4,580 paid to Patil Home Kitchen</p>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 32 }}>Transaction ID: TH20260714001</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <span className="badge badge-success">✓ Confirmed</span>
          <span className="badge badge-info">July 2026</span>
        </div>
        <button className="btn btn-primary btn-lg" style={{ marginTop: 32 }} onClick={onBack}>Back to Dashboard</button>
      </div>
    </div>
  );

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('monthly_bill')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: '16px 16px 100px' }}>
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>July 2026 · Patil Home Kitchen</div>
        </div>

        {/* Summary tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          {[
            { label: t('total_lunch'), val: '₹2,100', icon: '☀️', color: '#FF6B35' },
            { label: t('total_dinner'), val: '₹2,300', icon: '🌙', color: '#457B9D' },
            { label: t('total_extras'), val: '₹180', icon: '➕', color: '#F4A261' },
            { label: 'Discount', val: '— ₹0', icon: '🏷️', color: '#2D6A4F' },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: 14, boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div style={{ background: 'linear-gradient(135deg, #FF6B35, #F4A261)', borderRadius: 'var(--r-lg)', padding: '18px 20px', marginBottom: 16, color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>TOTAL AMOUNT DUE</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 36, fontWeight: 900, marginTop: 4 }}>₹4,580</div>
          </div>
          <div style={{ fontSize: 42 }}>💳</div>
        </div>

        {/* Order history table */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', marginBottom: 16 }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-light)', fontWeight: 700, fontSize: 13 }}>Order History</div>
          <div className="order-row header"><span>Date</span><span>Lunch</span><span>Dinner</span><span>Amount</span></div>
          {rows.map(r => (
            <div key={r.date} className="order-row">
              <span style={{ fontWeight: 700 }}>Jul {r.date}</span>
              <span style={{ color: r.lunch === '✓' ? 'var(--success)' : 'var(--text-muted)', fontWeight: 700 }}>{r.lunch}</span>
              <span style={{ color: r.dinner === '✓' ? 'var(--success)' : 'var(--text-muted)', fontWeight: 700 }}>{r.dinner}</span>
              <span style={{ fontWeight: 700 }}>₹{r.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: 'var(--surface)', borderTop: '1px solid var(--border-light)', boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <span className="badge badge-warning">🔒 Demo Mode — No real payment</span>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => { setPaid(true); onPay && onPay(); }}>
          💳 {t('pay_now')} — ₹4,580
        </button>
      </div>
    </div>
  );
}

// ─── Customer Notifications ────────────────────────────────────────────────────
export function CustomerNotificationsScreen({ onBack, lang }) {
  const t = useT(lang);
  const notifs = [
    { icon: '☀️', title: "Today's Lunch — Tap to Customize", body: 'Cutoff at 10:30 AM. Customize before it locks!', time: '9:00 AM', unread: true },
    { icon: '✅', title: 'Membership Approved!', body: 'Patil Home Kitchen approved your membership.', time: '2h ago', unread: true },
    { icon: '🚴', title: 'Out for Delivery', body: "Your lunch is on the way! ETA 12:15 PM", time: '12:00 PM', unread: false },
    { icon: '✓', title: 'Lunch Delivered', body: 'Your meal was delivered. Enjoy!', time: '12:22 PM', unread: false },
    { icon: '💳', title: 'Bill Generated', body: 'Your July bill of ₹4,580 is ready.', time: '1d ago', unread: false },
  ];

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('notifications')} onBack={onBack} />
      <div className="screen-scroll">
        {notifs.map((n, i) => <NotifItem key={i} {...n} />)}
      </div>
    </div>
  );
}

// ─── Customer Settings Screen ──────────────────────────────────────────────────
export function CustomerSettingsScreen({ onBack, onLogout, lang, setLang }) {
  const t = useT(lang);
  return (
    <div className="screen screen-enter">
      <AppHeader title={t('settings')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: 16 }}>
        {/* Profile */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 20, marginBottom: 16, boxShadow: 'var(--shadow-sm)', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #2D6A4F, #52B788)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>😊</div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18 }}>Pratik Patil</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Infosys Pune</div>
            <Badge type="success">✓ Active Member</Badge>
          </div>
        </div>

        {/* Language */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, marginBottom: 12, boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>🌐 {t('language')}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[{ code: 'en', label: 'English' }, { code: 'hi', label: 'हिंदी' }, { code: 'mr', label: 'मराठी' }].map(l => (
              <button key={l.code} onClick={() => setLang(l.code)} style={{
                flex: 1, padding: '10px 8px',
                borderRadius: 'var(--r-md)',
                border: lang === l.code ? '2px solid var(--secondary)' : '2px solid var(--border)',
                background: lang === l.code ? 'var(--secondary-bg)' : 'var(--surface)',
                color: lang === l.code ? 'var(--secondary)' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
              }}>{l.label}</button>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', marginBottom: 12 }}>
          {[
            { icon: '👤', label: t('profile') },
            { icon: '📍', label: 'Delivery Address' },
            { icon: '🔔', label: 'Notification Preferences' },
            { icon: '📜', label: 'Order History' },
            { icon: '💬', label: t('help') },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderBottom: '1px solid var(--border-light)', cursor: 'pointer' }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{item.label}</span>
              <span style={{ color: 'var(--text-muted)' }}>›</span>
            </div>
          ))}
        </div>
        <button className="btn btn-danger btn-lg" onClick={onLogout}>🚪 {t('logout')}</button>
      </div>
    </div>
  );
}
