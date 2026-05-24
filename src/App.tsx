import { useState, useEffect } from 'react';
import { Home, Compass, Heart, MessageCircle, BookOpen, User, Sparkles, Menu, X } from 'lucide-react';
import StarField from './components/StarField';
import HomePage from './pages/HomePage';
import BirthChartPage from './pages/BirthChartPage';
import CompatibilityPage from './pages/CompatibilityPage';
import AIChatPage from './pages/AIChatPage';
import DiscoverPage from './pages/DiscoverPage';
import ProfilePage from './pages/ProfilePage';
import OnboardingPage from './pages/OnboardingPage';
import type { BirthChartData } from './data/birthChart';

type Page = 'home' | 'chart' | 'compatibility' | 'chat' | 'discover' | 'profile';

export default function App() {
  const [onboarded, setOnboarded] = useState(() => {
    return localStorage.getItem('nebula_onboarded') === 'true';
  });
  const [userSign, setUserSign] = useState(() => {
    return localStorage.getItem('nebula_sign') || 'Aries';
  });
  const [activePage, setActivePage] = useState<Page>('home');
  const [savedChart, setSavedChart] = useState<BirthChartData | null>(() => {
    const saved = localStorage.getItem('nebula_chart');
    if (!saved) return null;
    try {
      return JSON.parse(saved) as BirthChartData;
    } catch (err) {
      console.warn('Failed to parse saved chart from localStorage:', err);
      localStorage.removeItem('nebula_chart');
      return null;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('nebula_sign', userSign);
  }, [userSign]);

  useEffect(() => {
    localStorage.setItem('nebula_onboarded', String(onboarded));
  }, [onboarded]);

  const handleOnboardingComplete = (sign: string) => {
    setUserSign(sign);
    setOnboarded(true);
  };

  const handleSaveChart = (chart: BirthChartData) => {
    setSavedChart(chart);
    localStorage.setItem('nebula_chart', JSON.stringify(chart));
  };

  const handleReset = () => {
    localStorage.clear();
    setOnboarded(false);
    setSavedChart(null);
    setUserSign('Aries');
    setActivePage('home');
  };

  if (!onboarded) {
    return (
      <>
        <StarField />
        <OnboardingPage onComplete={handleOnboardingComplete} />
      </>
    );
  }

  const navItems = [
    { key: 'home' as Page, label: 'Today', icon: Home },
    { key: 'chart' as Page, label: 'Chart', icon: Compass },
    { key: 'compatibility' as Page, label: 'Match', icon: Heart },
    { key: 'chat' as Page, label: 'AI Chat', icon: MessageCircle },
    { key: 'discover' as Page, label: 'Discover', icon: BookOpen },
    { key: 'profile' as Page, label: 'Profile', icon: User },
  ];
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage userSign={userSign} onSignChange={setUserSign} />;
      case 'chart':
        return <BirthChartPage savedChart={savedChart} onSaveChart={handleSaveChart} />;
      case 'compatibility':
        return <CompatibilityPage userChart={savedChart} />;
      case 'chat':
        return <AIChatPage userSign={userSign} />;
      case 'discover':
        return <DiscoverPage />;
      case 'profile':
        return <ProfilePage userSign={userSign} savedChart={savedChart} onSignChange={setUserSign} onReset={handleReset} />;
      default:
        return <HomePage userSign={userSign} onSignChange={setUserSign} />;
    }
  };
  return (
    <div className="min-h-screen bg-nebula-900 text-star-white relative">
      {/* Ambient background effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-cosmic-purple/5 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cosmic-blue/5 blur-[100px]" />
        <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full bg-cosmic-pink/3 blur-[80px]" />
      </div>
      <StarField />

      {/* Desktop Layout */}
      <div className="relative z-10 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 glass border-r border-nebula-500/10">
          {/* Logo */}
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-heading-combo font-bold gradient-text">Nebula</h1>
              <p className="text-[10px] text-star-dim">Horoscope & Astrology</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map(item => {
              const isActive = activePage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActivePage(item.key)}
                  aria-label={item.label}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-cosmic-purple/20 text-cosmic-purple border border-cosmic-purple/20'
                      : 'text-star-dim hover:text-star-white hover:bg-nebula-700/30'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                  {item.key === 'chat' && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-cosmic-green" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-nebula-500/10">
            <div className="glass-light rounded-xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cosmic-purple/40 to-cosmic-pink/40 flex items-center justify-center text-sm">
                {(() => {
                  const signs = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
                  const names = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
                  return signs[names.indexOf(userSign)] || '✨';
                })()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-star-white">{userSign}</p>
                <p className="text-[10px] text-star-dim">Sun Sign</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          {/* Mobile Header */}
          <header className="lg:hidden sticky top-0 z-50 glass border-b border-nebula-500/10">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <h1 className="text-base font-heading-combo font-bold gradient-text">Nebula</h1>
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden p-2 rounded-lg hover:bg-nebula-700/50 text-star-dim"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            {/* Mobile Menu Dropdown */}
                {mobileMenuOpen && (
              <div className="px-4 pb-3 space-y-1 animate-fade-in-up">
                {navItems.map(item => (
                  <button
                    key={item.key}
                    onClick={() => { setActivePage(item.key); setMobileMenuOpen(false); }}
                    aria-label={item.label}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      activePage === item.key
                        ? 'bg-cosmic-purple/20 text-cosmic-purple'
                        : 'text-star-dim hover:text-star-white'
                    }`}
                  >
                    <item.icon size={16} />
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </header>

          {/* Page Content */}
          <div className="app-container px-4 py-6 pb-24 lg:pb-6">
            {renderPage()}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 glass border-t border-nebula-500/10">
        <div className="flex items-center justify-around py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {navItems.map(item => {
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'text-cosmic-purple' : 'text-star-dim'
                }`}
              >
                <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform`}>
                  <item.icon size={20} />
                  {isActive && (
                    <div className="absolute -inset-2 rounded-full bg-cosmic-purple/10 -z-10" />
                  )}
                </div>
                <span className={`text-[10px] font-medium ${isActive ? 'text-cosmic-purple' : 'text-star-dim'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
