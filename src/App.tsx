import React from 'react';
import { MehfilProvider, useMehfil } from './context/MehfilContext';
import { MehfilHeader } from './components/mehfil/MehfilHeader';
import { MehfilFooter } from './components/mehfil/MehfilFooter';
import { MehfilMobileNav } from './components/mehfil/MehfilMobileNav';
import { MehfilHomepage } from './components/mehfil/MehfilHomepage';
import { MarketplacePage } from './components/mehfil/MarketplacePage';
import { DestinationsPage, DestinationDetailPage } from './components/mehfil/DestinationsPage';
import { PackageDetailPage } from './components/mehfil/PackageDetailPage';
import { BuildYourOwnPage } from './components/mehfil/BuildYourOwnPage';
import { StudiosPage } from './components/mehfil/StudiosPage';
import { ComparePage, QuotationsPage } from './components/mehfil/CompareAndQuotes';
import { AiPlannerPage } from './components/mehfil/AiPlannerPage';
import { CirclePage } from './components/mehfil/CirclePage';
import { ReelsPage } from './components/mehfil/ReelsPage';
import { CheckoutPage, AuthScreen } from './components/mehfil/CheckoutAndAuth';
import { MyMehfilPage } from './components/mehfil/MyMehfilPage';
import { PartnerPortal } from './components/mehfil/PartnerPortal';
import { OrganiserPortal } from './components/mehfil/OrganiserPortal';
import { CoordinatorPortal } from './components/mehfil/CoordinatorPortal';
import { BusinessPortal } from './components/mehfil/BusinessPortal';
import { AdminConsole } from './components/mehfil/AdminConsole';
import { QASuitePage } from './components/mehfil/QASuitePage';
import { Briefcase, Building2, CalendarHeart, ClipboardCheck, ShieldCheck, User, LogOut } from 'lucide-react';
import type { UserRole } from './types/mehfil';

const ProfileHub: React.FC = () => {
  const { user, demoMode, switchDemoRole, logout, navigate } = useMehfil();
  const portals: { role: UserRole; title: string; sub: string; view: any; icon: any }[] = [
    { role: 'customer', title: 'My Mehfil (Consumer)', sub: 'Bookings, memories, saved & tickets', view: 'my-mehfil', icon: User },
    { role: 'partner', title: 'Mehfil Partner (Vendor)', sub: 'Category onboarding, services & payouts', view: 'partner', icon: Briefcase },
    { role: 'organiser', title: 'Mehfil Organiser', sub: 'CRM, private supplier rates & margins', view: 'organiser', icon: CalendarHeart },
    { role: 'coordinator', title: 'Mehfil Coordinator', sub: 'Mobile checklists & vendor arrivals', view: 'coordinator', icon: ClipboardCheck },
    { role: 'business', title: 'Mehfil Business', sub: 'Corporate offsites & bulk enquiries', view: 'business', icon: Building2 },
    { role: 'admin', title: 'Mehfil Admin Console', sub: 'Approvals, ranking weights & BI', view: 'admin', icon: ShieldCheck },
  ];
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-[#491039]/10 flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase text-[#FF485B]">Profile & Portals</span>
          <h1 className="text-2xl font-extrabold text-[#222222]">{user ? user.name : 'Guest Explorer'}</h1>
          <p className="text-xs text-[#68606E]">{user ? `${user.email} • Role: ${user.role}` : 'Browse freely or sign in to switch portals.'}</p>
        </div>
        {user ? (
          <button onClick={logout} className="px-4 py-2 rounded-full border border-[#C41D31]/30 text-[#C41D31] text-xs font-bold inline-flex items-center gap-1">
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        ) : (
          <button onClick={() => navigate('auth')} className="px-5 py-2.5 rounded-full bg-[#491039] text-white text-xs font-bold">Sign in</button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {portals.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.role}
              onClick={async () => {
                if (demoMode) await switchDemoRole(p.role);
                navigate(p.view);
              }}
              className="bg-white rounded-2xl p-4 border border-[#491039]/10 hover:border-[#FF485B] text-left flex items-center gap-3.5 shadow-soft"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FBF3F8] text-[#491039] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-[#222222]">{p.title}</div>
                <div className="text-[11px] text-[#68606E]">{p.sub}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const MehfilShell: React.FC = () => {
  const { view, params, toast } = useMehfil();

  const renderView = () => {
    switch (view) {
      case 'home':
        return <MehfilHomepage />;
      case 'explore':
        return (
          <MarketplacePage
            vertical="all"
            title="Explore Experiences"
            subtitle="Canonical deduplicated marketplace — compare competing organiser offers fairly on total payable price, inclusions & reliability."
          />
        );
      case 'party':
        return (
          <MarketplacePage
            vertical="party"
            title="Mehfil Party"
            subtitle="Bachelor parties, bachelorette escapes, private pool villas, yacht parties & adventure weekends. Gujarat listings are strictly alcohol-free."
          />
        );
      case 'studios':
        return <StudiosPage initialConcept={params.concept} />;
      case 'stays':
        return (
          <MarketplacePage
            vertical="stays"
            title="Mehfil Stays"
            subtitle="Private pool villas, farmhouses, heritage properties & beachfront estates."
          />
        );
      case 'experiences':
        return (
          <MarketplacePage
            vertical="experiences"
            title="Mehfil Experiences"
            subtitle="Yachts, river rafting, private chefs, bonfires, water sports & curated add-ons."
          />
        );
      case 'signature':
        return (
          <MarketplacePage
            vertical="signature"
            title="Mehfil Signature"
            subtitle="Curated luxury estates, exclusive destination celebrations & dedicated concierge."
          />
        );
      case 'moments':
        return (
          <MarketplacePage
            vertical="moments"
            title="Mehfil Moments"
            subtitle="Birthdays, anniversaries, rooftop proposals, baby showers & engagements."
          />
        );
      case 'weddings':
        return (
          <MarketplacePage
            vertical="weddings"
            title="Mehfil Weddings (Coming Soon)"
            subtitle="Configurable via Admin console — Haldi, Mehendi, Sangeet & destination weddings launch in Phase 2."
          />
        );
      case 'moods':
        return (
          <MarketplacePage
            vertical="all"
            initialMood={params.mood || 'party-hard'}
            title="Explore by Mood"
            subtitle="Filter packages, stays & shoots matching the exact vibe you want."
          />
        );
      case 'destinations':
        return <DestinationsPage />;
      case 'destination-detail':
        return <DestinationDetailPage slug={params.slug || 'goa'} />;
      case 'package-details':
        return <PackageDetailPage id={params.id || 'pkg-coral-offer-1'} />;
      case 'builder':
        return <BuildYourOwnPage />;
      case 'ai-planner':
        return <AiPlannerPage initialQuery={params.q} />;
      case 'circle':
        return <CirclePage />;
      case 'reels':
        return <ReelsPage initialId={params.id} />;
      case 'compare':
        return <ComparePage />;
      case 'quotations':
        return <QuotationsPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'my-mehfil':
        return <MyMehfilPage initialTab="bookings" />;
      case 'saved':
        return <MyMehfilPage initialTab="saved" />;
      case 'profile':
        return <ProfileHub />;
      case 'partner':
        return <PartnerPortal />;
      case 'organiser':
        return <OrganiserPortal />;
      case 'coordinator':
        return <CoordinatorPortal />;
      case 'business':
        return <BusinessPortal />;
      case 'admin':
        return <AdminConsole />;
      case 'auth':
        return <AuthScreen />;
      case 'qa-testing':
        return <QASuitePage />;
      default:
        return <MehfilHomepage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F2] text-[#222222]">
      <MehfilHeader />
      <main className="flex-1">{renderView()}</main>
      <MehfilFooter />
      <MehfilMobileNav />

      {toast && (
        <div
          role="status"
          className={`fixed bottom-20 lg:bottom-6 right-4 z-50 px-4 py-3 rounded-2xl shadow-elevated text-xs font-bold text-white max-w-sm ${
            toast.type === 'error' ? 'bg-[#C41D31]' : toast.type === 'info' ? 'bg-[#491039]' : 'bg-[#15803D]'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <MehfilProvider>
      <MehfilShell />
    </MehfilProvider>
  );
}

export default App;
