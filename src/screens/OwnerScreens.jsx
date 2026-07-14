import { useState } from 'react';
import { useT } from '../i18n';
import { AppHeader, SectionHeader, Avatar, Badge, ProgressBar, NotifItem, Stars } from '../components';
import { MealPlansScreen } from './OwnerOnboarding';

// ─── Owner Dashboard ───────────────────────────────────────────────────────────
export function OwnerDashboardScreen({ onNavigate, lang }) {
  const t = useT(lang);
  const [cookingStarted, setCookingStarted] = useState(false);

  return (
    <div className="screen screen-enter">
      <div className="screen-scroll" style={{ padding: '0 0 100px' }}>
        {/* Header Banner */}
        <div className="gradient-banner" style={{ margin: 16, background: 'linear-gradient(135deg, #FF6B35 0%, #E85520 100%)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
            <div>
              <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600, marginBottom: 4 }}>Mon, 14 July 2026</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 800, marginBottom: 2 }}>Patil Home Kitchen</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <span style={{ background: 'rgba(255,255,255,0.25)', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>🟢 Live</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', padding: '3px 10px', borderRadius: 20, fontSize: 11 }}>5 km radius</span>
              </div>
            </div>
            <div style={{ fontSize: 50, opacity: 0.9 }}>🍱</div>
          </div>
        </div>

        {/* Revenue Strip */}
        <div style={{ display: 'flex', gap: 10, padding: '0 16px 16px', overflowX: 'auto' }}>
          {[
            { label: 'Today Revenue', val: '₹6,800', icon: '💰', color: '#2D6A4F' },
            { label: 'Active Members', val: '68', icon: '👥', color: '#457B9D' },
            { label: 'New Requests', val: '3', icon: '🔔', color: '#FF6B35' },
            { label: 'This Month', val: '₹1.9L', icon: '📈', color: '#F4A261' },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: '14px 16px', boxShadow: 'var(--shadow-sm)', flex: '0 0 130px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Today's Lunch Summary */}
        <div style={{ margin: '0 16px 16px' }}>
          <SectionHeader title={`☀️ ${t('todays_lunch')}`} action="Packing List" />
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            {[
              { label: t('full_meals'), count: 68, color: '#FF6B35', icon: '🍱' },
              { label: t('chapati_meals'), count: 21, color: '#F4A261', icon: '🫓' },
              { label: t('rice_meals'), count: 15, color: '#2D6A4F', icon: '🍚' },
              { label: t('extra_chapati'), count: 54, color: '#457B9D', icon: '➕' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px', borderBottom: '1px solid var(--border-light)' }}>
                <div style={{ width: 42, height: 42, borderRadius: 'var(--r-sm)', background: item.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{item.label}</div>
                  <ProgressBar value={item.count / 1.2} color={item.color} />
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800, color: item.color }}>{item.count}</div>
              </div>
            ))}
            <div style={{ padding: '12px 16px' }}>
              <button
                className="btn btn-primary"
                style={{ width: '100%', background: cookingStarted ? 'var(--success)' : undefined }}
                onClick={() => setCookingStarted(true)}
              >
                {cookingStarted ? '✓ Cooking in Progress' : t('start_cooking')}
              </button>
            </div>
          </div>
        </div>

        {/* Tonight's Dinner */}
        <div style={{ margin: '0 16px 16px' }}>
          <SectionHeader title={`🌙 ${t('todays_dinner')}`} />
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            {[
              { label: t('full_meals'), count: 60, color: '#457B9D', icon: '🍱' },
              { label: t('chapati_meals'), count: 18, color: '#F4A261', icon: '🫓' },
              { label: t('rice_meals'), count: 12, color: '#2D6A4F', icon: '🍚' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px', borderBottom: '1px solid var(--border-light)' }}>
                <div style={{ width: 42, height: 42, borderRadius: 'var(--r-sm)', background: item.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{item.label}</div>
                  <ProgressBar value={item.count / 0.9} color={item.color} />
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800, color: item.color }}>{item.count}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Join Requests */}
        <div style={{ margin: '0 16px 16px' }}>
          <SectionHeader title="🔔 Join Requests" action="View All" onAction={() => onNavigate('joinRequests')} />
          <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            {[
              { name: 'Anjali Sharma', plan: 'Lunch + Dinner', time: '2h ago' },
              { name: 'Rahul Desai', plan: 'Lunch Only', time: '5h ago' },
              { name: 'Pooja Kulkarni', plan: 'Dinner Only', time: '1d ago' },
            ].map(r => (
              <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>
                <Avatar name={r.name} color="#FF6B35" size={40} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.plan} · {r.time}</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-secondary btn-sm" style={{ padding: '6px 12px' }}>✓</button>
                  <button className="btn btn-ghost btn-sm" style={{ padding: '6px 12px', color: 'var(--danger)' }}>✗</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ margin: '0 16px 16px' }}>
          <SectionHeader title="Quick Actions" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { icon: '👥', label: 'Customers', screen: 'customers' },
              { icon: '📊', label: 'Reports', screen: 'reports' },
              { icon: '🍽️', label: 'Meal Plans', screen: 'mealPlans' },
              { icon: '💳', label: 'Billing', screen: 'billing' },
            ].map(q => (
              <button key={q.label} onClick={() => onNavigate(q.screen)} style={{
                background: 'var(--surface)', border: '1px solid var(--border-light)',
                borderRadius: 'var(--r-md)', padding: '18px 14px',
                display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                gap: 8, cursor: 'pointer', boxShadow: 'var(--shadow-sm)',
                fontFamily: 'var(--font-body)',
              }}>
                <span style={{ fontSize: 28 }}>{q.icon}</span>
                <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{q.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Join Requests Screen ──────────────────────────────────────────────────────
export function JoinRequestsScreen({ onBack, lang }) {
  const t = useT(lang);
  const [requests, setRequests] = useState([
    { id: 1, name: 'Anjali Sharma', phone: '9876543210', address: 'Flat 3A, Kothrud, Pune', office: 'TCS Hinjewadi', plan: 'Lunch + Dinner', status: 'pending', time: '2h ago', avatar: '👩' },
    { id: 2, name: 'Rahul Desai', phone: '9845001234', address: 'Bungalow 5, Baner, Pune', office: 'Infosys Pune', plan: 'Lunch Only', status: 'pending', time: '5h ago', avatar: '👨' },
    { id: 3, name: 'Pooja Kulkarni', phone: '9900112233', address: 'Wing B, Wakad', office: 'Wipro Hinjewadi', plan: 'Dinner Only', status: 'approved', time: '1d ago', avatar: '👩' },
    { id: 4, name: 'Vikram More', phone: '9823445566', address: 'Row House 8, Aundh', office: 'Cognizant', plan: 'Lunch + Dinner', status: 'rejected', time: '2d ago', avatar: '👨' },
  ]);

  const handle = (id, action) => setRequests(r => r.map(x => x.id === id ? { ...x, status: action } : x));

  const getStatusBadge = (status) => {
    if (status === 'approved') return <Badge type="success">✓ Approved</Badge>;
    if (status === 'rejected') return <Badge type="danger">✗ Rejected</Badge>;
    return <Badge type="warning">⏳ Pending</Badge>;
  };

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('join_requests')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: '12px 0 80px' }}>
        <div style={{ padding: '0 16px 12px', display: 'flex', justifyContent: 'space-between' }}>
          <span className="badge badge-warning">3 Pending</span>
          <span className="badge badge-success">1 Approved</span>
        </div>
        {requests.map(r => (
          <div key={r.id} style={{ margin: '0 16px 12px', background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, boxShadow: 'var(--shadow-sm)', border: r.status === 'pending' ? '2px solid var(--primary-bg)' : '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{r.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16 }}>{r.name}</div>
                  {getStatusBadge(r.status)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{r.time}</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
              {[
                { icon: '📱', val: r.phone },
                { icon: '🏠', val: r.address },
                { icon: '🏢', val: r.office },
                { icon: '🍽️', val: r.plan },
              ].map(d => (
                <div key={d.icon} style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                  <span style={{ width: 20 }}>{d.icon}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{d.val}</span>
                </div>
              ))}
            </div>
            {r.status === 'pending' && (
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary" style={{ flex: 1, padding: '10px' }} onClick={() => handle(r.id, 'approved')}>✓ {t('accept')}</button>
                <button className="btn btn-ghost" style={{ flex: 1, padding: '10px', color: 'var(--danger)', border: '2px solid var(--danger-bg)' }} onClick={() => handle(r.id, 'rejected')}>✗ {t('reject')}</button>
                <button className="btn btn-ghost btn-icon" style={{ flexShrink: 0 }}>📞</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Owner Reports Screen ──────────────────────────────────────────────────────
export function ReportsScreen({ onBack, lang }) {
  const t = useT(lang);

  const months = ['Jun 2026', 'Jul 2026'];
  const [selMonth, setSelMonth] = useState('Jul 2026');

  return (
    <div className="screen screen-enter">
      <AppHeader title={t('reports')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: 16 }}>
        {/* Month Selector */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {months.map(m => (
            <button key={m} onClick={() => setSelMonth(m)} style={{
              padding: '8px 16px', borderRadius: 'var(--r-full)',
              border: selMonth === m ? '2px solid var(--primary)' : '2px solid var(--border)',
              background: selMonth === m ? 'var(--primary-bg)' : 'var(--surface)',
              color: selMonth === m ? 'var(--primary-dark)' : 'var(--text-secondary)',
              fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
            }}>{m}</button>
          ))}
          <button style={{ padding: '8px 14px', borderRadius: 'var(--r-full)', border: '2px solid var(--border)', background: 'var(--surface)', color: 'var(--text-muted)', fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>📅 Pick</button>
        </div>

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Total Revenue', val: '₹1,89,600', icon: '💰', color: '#FF6B35' },
            { label: 'Total Orders', val: '2,140', icon: '📦', color: '#2D6A4F' },
            { label: 'Lunch Orders', val: '1,120', icon: '☀️', color: '#F4A261' },
            { label: 'Dinner Orders', val: '1,020', icon: '🌙', color: '#457B9D' },
            { label: 'Cancelled', val: '42', icon: '❌', color: '#E63946' },
            { label: 'Extra Chapati', val: '680', icon: '🫓', color: '#2D6A4F' },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--surface)', borderRadius: 'var(--r-md)', padding: '14px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Revenue Bar Chart (visual) */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 16, marginBottom: 16, boxShadow: 'var(--shadow-sm)' }}>
          <SectionHeader title="Weekly Revenue" />
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 90, marginTop: 12 }}>
            {[65, 80, 75, 90, 70, 85, 60].map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: '100%', height: `${h}%`, background: i === 3 ? 'var(--primary)' : 'var(--primary-bg)', borderRadius: '4px 4px 0 0', transition: 'height 0.3s' }} />
                <span style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 600 }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Export Buttons */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <button className="btn btn-outline" style={{ flex: 1 }}>📄 {t('export_pdf')}</button>
          <button className="btn btn-ghost" style={{ flex: 1, border: '2px solid var(--success)', color: 'var(--success)' }}>📊 {t('export_excel')}</button>
        </div>

        {/* Top Customers */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-light)' }}>
            <SectionHeader title="Top Customers" />
          </div>
          {[
            { name: 'Anjali Sharma', orders: 60, amount: '₹10,200' },
            { name: 'Rahul Desai', orders: 58, amount: '₹9,860' },
            { name: 'Pooja Kulkarni', orders: 55, amount: '₹5,500' },
          ].map((c, i) => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: 'white', flexShrink: 0 }}>{i + 1}</div>
              <Avatar name={c.name} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{c.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.orders} orders</div>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--primary)', fontSize: 14 }}>{c.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Owner Billing Screen ──────────────────────────────────────────────────────
export function OwnerBillingScreen({ onBack, lang }) {
  const t = useT(lang);
  const customers = [
    { name: 'Anjali Sharma', plan: 'Lunch + Dinner', amount: 4580, paid: true },
    { name: 'Rahul Desai', plan: 'Lunch Only', amount: 2500, paid: false },
    { name: 'Pooja Kulkarni', plan: 'Dinner Only', amount: 2400, paid: true },
    { name: 'Vikram More', plan: 'Lunch + Dinner', amount: 4200, paid: false },
    { name: 'Neha Joshi', plan: 'Lunch Only', amount: 2350, paid: false },
  ];
  const totalDue = customers.filter(c => !c.paid).reduce((s, c) => s + c.amount, 0);

  return (
    <div className="screen screen-enter">
      <AppHeader title="Billing & Payments" onBack={onBack} />
      <div className="screen-scroll" style={{ padding: 16 }}>
        <div className="gradient-banner" style={{ marginBottom: 16, background: 'linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)' }}>
          <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 4 }}>July 2026 · Total Pending</div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 32, fontWeight: 900 }}>₹{totalDue.toLocaleString('en-IN')}</div>
          <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>from {customers.filter(c => !c.paid).length} customers</div>
        </div>
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto 80px', gap: 8, padding: '10px 14px', background: 'var(--surface-2)', fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)' }}>
            <span>CUSTOMER</span><span>PLAN</span><span>STATUS</span><span>AMOUNT</span>
          </div>
          {customers.map(c => (
            <div key={c.name} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto 80px', gap: 8, padding: '12px 14px', borderBottom: '1px solid var(--border-light)', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name.split(' ')[0]}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.plan.replace('Lunch + ', 'L+')}</span>
              <Badge type={c.paid ? 'success' : 'warning'}>{c.paid ? '✓ Paid' : '⏳ Due'}</Badge>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 14, color: c.paid ? 'var(--success)' : 'var(--danger)' }}>₹{c.amount.toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Owner Notifications ───────────────────────────────────────────────────────
export function OwnerNotificationsScreen({ onBack, lang }) {
  const t = useT(lang);
  const notifs = [
    { icon: '👤', title: 'New Customer Joined', body: 'Anjali Sharma joined Lunch + Dinner plan', time: '2m ago', unread: true },
    { icon: '💳', title: 'Payment Received', body: 'Pooja Kulkarni paid ₹2,400 for July', time: '1h ago', unread: true },
    { icon: '❌', title: 'Meal Cancelled', body: 'Rahul Desai cancelled today\'s lunch', time: '3h ago', unread: false },
    { icon: '🔔', title: 'Subscription Expiry', body: 'Your Growth plan expires in 7 days', time: '1d ago', unread: false },
    { icon: '🍽️', title: 'Meal Change', body: 'Vikram More changed combo to Rice + Dal', time: '2d ago', unread: false },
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

// ─── Owner Settings Screen ──────────────────────────────────────────────────────
export function OwnerSettingsScreen({ onBack, onLogout, lang, setLang }) {
  const t = useT(lang);
  return (
    <div className="screen screen-enter">
      <AppHeader title={t('settings')} onBack={onBack} />
      <div className="screen-scroll" style={{ padding: 16 }}>
        {/* Profile Card */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', padding: 20, marginBottom: 16, boxShadow: 'var(--shadow-sm)', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B35, #F4A261)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>🍱</div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18 }}>Suresh Patil</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Patil Home Kitchen</div>
            <Badge type="success">🟢 Growth Plan Active</Badge>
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
                border: lang === l.code ? '2px solid var(--primary)' : '2px solid var(--border)',
                background: lang === l.code ? 'var(--primary-bg)' : 'var(--surface)',
                color: lang === l.code ? 'var(--primary-dark)' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)',
              }}>{l.label}</button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', marginBottom: 12 }}>
          {[
            { icon: '🏪', label: 'Kitchen Profile' },
            { icon: '🔔', label: 'Notification Preferences' },
            { icon: '📋', label: 'Subscription Status' },
            { icon: '🛡️', label: t('privacy') },
            { icon: '📜', label: t('terms') },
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
