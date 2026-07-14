import { useState } from 'react';
import './index.css';
import { BottomNav } from './components';
import {
  WelcomeScreen, OwnerRegisterScreen, CustomerRegisterScreen
} from './screens/AuthScreens';
import {
  SubscriptionScreen, KitchenProfileScreen, MealPlansScreen
} from './screens/OwnerOnboarding';
import {
  OwnerDashboardScreen, JoinRequestsScreen, ReportsScreen,
  OwnerBillingScreen, OwnerNotificationsScreen, OwnerSettingsScreen
} from './screens/OwnerScreens';
import {
  CustomerDashboardScreen, SearchKitchensScreen, KitchenDetailScreen,
  MealCustomizeScreen, BillScreen, CustomerNotificationsScreen,
  CustomerSettingsScreen
} from './screens/CustomerScreens';

/* ─── Screen IDs ─────────────────────────────────────────────────────────────
   Auth:         welcome | ownerRegister | customerRegister
   Owner Setup:  ownerSubscription | kitchenProfile | ownerMealPlans
   Owner App:    ownerDashboard | joinRequests | customers | ownerMealPlans | billing | reports | ownerNotifs | ownerSettings
   Customer App: customerDashboard | searchKitchens | kitchenDetail | joinPlan | mealCustomize | bill | orderHistory | customerNotifs | customerSettings
────────────────────────────────────────────────────────────────────────────── */

// ─── Screen Navigator Labels ──────────────────────────────────────────────────
const OWNER_TABS = [
  { id: 'ownerDashboard', icon: '🏠', label: 'Home' },
  { id: 'joinRequests',   icon: '👥', label: 'Requests' },
  { id: 'reports',        icon: '📊', label: 'Reports' },
  { id: 'ownerNotifs',    icon: '🔔', label: 'Alerts' },
  { id: 'ownerSettings',  icon: '⚙️', label: 'Settings' },
];

const CUSTOMER_TABS = [
  { id: 'customerDashboard', icon: '🏠', label: 'Home' },
  { id: 'searchKitchens',    icon: '🔍', label: 'Search' },
  { id: 'bill',              icon: '💳', label: 'Bills' },
  { id: 'customerNotifs',    icon: '🔔', label: 'Alerts' },
  { id: 'customerSettings',  icon: '⚙️', label: 'Settings' },
];

// ─── Prototype Quick-Jump Nav ──────────────────────────────────────────────────
const PROTO_SCREENS = [
  { label: '🏠 Welcome', id: 'welcome' },
  { label: '👤 Cust. Reg', id: 'customerRegister' },
  { label: '🍽️ C. Dashboard', id: 'customerDashboard' },
  { label: '🔍 Search', id: 'searchKitchens' },
  { label: '🏪 Kitchen', id: 'kitchenDetail' },
  { label: '✏️ Customize', id: 'mealCustomize' },
  { label: '💳 Bill', id: 'bill' },
  { label: '🏠 Onr. Reg', id: 'ownerRegister' },
  { label: '📋 Plans', id: 'ownerSubscription' },
  { label: '📊 O. Dashboard', id: 'ownerDashboard' },
  { label: '🔔 Requests', id: 'joinRequests' },
  { label: '📈 Reports', id: 'reports' },
];

// ─── Root App Component ────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]     = useState('welcome');
  const [role, setRole]         = useState(null);   // 'owner' | 'customer'
  const [lang, setLang]         = useState('en');
  const [selKitchen, setSelKitchen] = useState(null);
  const [showProtoNav, setShowProtoNav] = useState(false);

  const go = (s) => setScreen(s);

  const isOwnerTab   = OWNER_TABS.some(t => t.id === screen);
  const isCustomerTab = CUSTOMER_TABS.some(t => t.id === screen);

  const renderScreen = () => {
    switch (screen) {
      // ── Auth ────────────────────────────────────────────────────────────────
      case 'welcome':
        return (
          <WelcomeScreen
            lang={lang} setLang={setLang}
            onOwner={() => { setRole('owner'); go('ownerRegister'); }}
            onCustomer={() => { setRole('customer'); go('customerRegister'); }}
          />
        );
      case 'ownerRegister':
        return <OwnerRegisterScreen lang={lang} onBack={() => go('welcome')} onNext={() => go('ownerSubscription')} />;
      case 'customerRegister':
        return <CustomerRegisterScreen lang={lang} onBack={() => go('welcome')} onNext={() => go('searchKitchens')} />;

      // ── Owner Onboarding ────────────────────────────────────────────────────
      case 'ownerSubscription':
        return <SubscriptionScreen lang={lang} onBack={() => go('ownerRegister')} onNext={() => go('kitchenProfile')} />;
      case 'kitchenProfile':
        return <KitchenProfileScreen lang={lang} onBack={() => go('ownerSubscription')} onNext={() => go('ownerMealPlans')} />;
      case 'ownerMealPlans':
        return <MealPlansScreen lang={lang} onBack={() => go('kitchenProfile')} onNext={() => go('ownerDashboard')} />;

      // ── Owner App ────────────────────────────────────────────────────────────
      case 'ownerDashboard':
        return <OwnerDashboardScreen lang={lang} onNavigate={go} />;
      case 'joinRequests':
        return <JoinRequestsScreen lang={lang} onBack={() => go('ownerDashboard')} />;
      case 'customers':
        return <JoinRequestsScreen lang={lang} onBack={() => go('ownerDashboard')} />;
      case 'mealPlans':
        return <MealPlansScreen lang={lang} onBack={() => go('ownerDashboard')} />;
      case 'billing':
        return <OwnerBillingScreen lang={lang} onBack={() => go('ownerDashboard')} />;
      case 'reports':
        return <ReportsScreen lang={lang} onBack={() => go('ownerDashboard')} />;
      case 'ownerNotifs':
        return <OwnerNotificationsScreen lang={lang} onBack={() => go('ownerDashboard')} />;
      case 'ownerSettings':
        return <OwnerSettingsScreen lang={lang} setLang={setLang} onBack={() => go('ownerDashboard')} onLogout={() => go('welcome')} />;

      // ── Customer App ─────────────────────────────────────────────────────────
      case 'customerDashboard':
        return <CustomerDashboardScreen lang={lang} onNavigate={go} />;
      case 'searchKitchens':
        return (
          <SearchKitchensScreen
            lang={lang}
            onBack={() => go('customerDashboard')}
            onSelectKitchen={(k) => { setSelKitchen(k); go('kitchenDetail'); }}
          />
        );
      case 'kitchenDetail':
        return (
          <KitchenDetailScreen
            lang={lang}
            kitchen={selKitchen}
            onBack={() => go('searchKitchens')}
            onJoin={() => go('customerDashboard')}
          />
        );
      case 'mealCustomize':
        return <MealCustomizeScreen lang={lang} onBack={() => go('customerDashboard')} onSave={() => go('customerDashboard')} />;
      case 'bill':
        return <BillScreen lang={lang} onBack={() => go('customerDashboard')} onPay={() => {}} />;
      case 'orderHistory':
        return <CustomerNotificationsScreen lang={lang} onBack={() => go('customerDashboard')} />;
      case 'customerNotifs':
        return <CustomerNotificationsScreen lang={lang} onBack={() => go('customerDashboard')} />;
      case 'customerSettings':
        return <CustomerSettingsScreen lang={lang} setLang={setLang} onBack={() => go('customerDashboard')} onLogout={() => go('welcome')} />;

      default:
        return <WelcomeScreen lang={lang} setLang={setLang} onOwner={() => { setRole('owner'); go('ownerRegister'); }} onCustomer={() => { setRole('customer'); go('customerRegister'); }} />;
    }
  };

  return (
    <>
      {/* Phone Shell */}
      <div className="phone-shell">
        <div className="phone-notch" />
        <div className="phone-screen">
          {/* Render Screen */}
          {renderScreen()}

          {/* Bottom Navigation (only in main app tabs) */}
          {isOwnerTab && (
            <BottomNav
              tabs={OWNER_TABS}
              active={screen}
              onSelect={go}
            />
          )}
          {isCustomerTab && (
            <BottomNav
              tabs={CUSTOMER_TABS}
              active={screen}
              onSelect={go}
            />
          )}
        </div>
      </div>

      {/* ── Prototype Quick-Jump Navigator ───────────────────────────────── */}
      <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 9999 }}>
        <button
          onClick={() => setShowProtoNav(v => !v)}
          style={{
            background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
            color: 'white', border: 'none', padding: '8px 18px',
            borderRadius: 'var(--r-full)', fontSize: 12, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'var(--font-body)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          }}
        >
          {showProtoNav ? '✕ Close' : '🗺️ Jump to Screen'}
        </button>

        {showProtoNav && (
          <div style={{
            position: 'absolute', bottom: '110%', left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(20,20,20,0.95)', backdropFilter: 'blur(16px)',
            borderRadius: 20, padding: 16,
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 6, width: 340,
            boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          }}>
            <div style={{ gridColumn: 'span 3', color: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 700, textAlign: 'center', marginBottom: 6, letterSpacing: 1 }}>
              PROTOTYPE SCREEN MAP
            </div>
            {PROTO_SCREENS.map(s => (
              <button
                key={s.id}
                onClick={() => { go(s.id); setShowProtoNav(false); }}
                style={{
                  padding: '8px 6px',
                  borderRadius: 10,
                  background: screen === s.id ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                  color: 'white',
                  border: 'none',
                  fontSize: 11,
                  fontWeight: screen === s.id ? 800 : 600,
                  cursor: 'pointer',
                  textAlign: 'center',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.15s',
                }}
              >{s.label}</button>
            ))}
            <div style={{ gridColumn: 'span 3', marginTop: 8, display: 'flex', gap: 8 }}>
              <button onClick={() => { setLang('en'); }} style={{ flex: 1, padding: '6px', borderRadius: 8, background: lang === 'en' ? 'var(--primary)' : 'rgba(255,255,255,0.1)', color: 'white', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>EN 🇬🇧</button>
              <button onClick={() => { setLang('hi'); }} style={{ flex: 1, padding: '6px', borderRadius: 8, background: lang === 'hi' ? 'var(--primary)' : 'rgba(255,255,255,0.1)', color: 'white', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>HI 🇮🇳</button>
              <button onClick={() => { setLang('mr'); }} style={{ flex: 1, padding: '6px', borderRadius: 8, background: lang === 'mr' ? 'var(--primary)' : 'rgba(255,255,255,0.1)', color: 'white', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>MR 🇮🇳</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
