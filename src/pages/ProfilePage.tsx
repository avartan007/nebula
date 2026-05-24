import { useState } from 'react';
import { User, Star, Moon, Sun, Settings, Bell, Palette, Share2, Crown, ChevronRight, LogOut, Sparkles, Heart } from 'lucide-react';
import { zodiacSigns } from '../data/zodiac';
import type { BirthChartData } from '../data/birthChart';
import LuckyItems from '../components/LuckyItems';
import RetrogradeCalendar from '../components/RetrogradeCalendar';
import ShareModal from '../components/ShareModal';

interface Props {
  userSign: string;
  savedChart: BirthChartData | null;
  onSignChange: (sign: string) => void;
  onReset: () => void;
}

export default function ProfilePage({ userSign, savedChart, onSignChange, onReset }: Props) {
  const [showSignPicker, setShowSignPicker] = useState(false);
  const [notifications, setNotifications] = useState({
    daily: true,
    weekly: false,
    transits: true,
    compatibility: false,
  });
  const [showPremium, setShowPremium] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const sign = zodiacSigns.find(s => s.name === userSign)!;
  const signClass = `sign-${userSign.toLowerCase()}`;
  const moonSign = savedChart?.moonSign || 'Unknown';
  const risingSign = savedChart?.risingSign || 'Unknown';

  const stats = [
    { label: 'Readings', value: '47', icon: Star },
    { label: 'Streak', value: '12 days', icon: Sparkles },
    { label: 'Matches', value: '8', icon: Heart },
  ];

  const premiumFeatures = [
    'Unlimited AI chat conversations',
    'Detailed transit notifications',
    'Advanced compatibility reports',
    'Personal birth chart PDF export',
    'Ad-free experience',
    'Priority support',
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <h1 className="text-2xl font-heading-combo font-bold gradient-text">Profile</h1>
        <p className="text-sm text-star-dim mt-1">Your cosmic identity</p>
      </div>

      <div className="glass rounded-2xl p-5 bg-gradient-to-br from-cosmic-purple/10 to-cosmic-blue/10">
        <div className="flex items-center gap-4">
          <div
            className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl ring-glow sign-ring ${signClass}`}
            data-variant="soft"
          >
            {sign.symbol}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-star-white">{sign.name}</h2>
            <p className="text-sm text-star-dim">{sign.dates}</p>
            <div className="flex gap-2 mt-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-600/50 text-star-dim">
                {sign.element}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-600/50 text-star-dim">
                {sign.rulingPlanet}
              </span>
            </div>
          </div>
          <button
            onClick={() => setShowSignPicker(!showSignPicker)}
            aria-label="Change sign"
            title="Change sign"
            className="p-2 rounded-lg hover:bg-nebula-700/50 text-star-dim transition-colors"
          >
            <Settings size={18} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="glass-light rounded-xl p-3 text-center">
            <Sun size={14} className="mx-auto text-cosmic-gold mb-1" />
            <p className="text-[10px] text-star-dim">Sun</p>
            <p className="text-xs font-medium text-star-white">{userSign}</p>
          </div>
          <div className="glass-light rounded-xl p-3 text-center">
            <Moon size={14} className="mx-auto text-cosmic-blue mb-1" />
            <p className="text-[10px] text-star-dim">Moon</p>
            <p className="text-xs font-medium text-star-white">{moonSign}</p>
          </div>
          <div className="glass-light rounded-xl p-3 text-center">
            <Star size={14} className="mx-auto text-cosmic-purple mb-1" />
            <p className="text-[10px] text-star-dim">Rising</p>
            <p className="text-xs font-medium text-star-white">{risingSign}</p>
          </div>
        </div>

        {showSignPicker && (
          <div className="mt-4 p-3 bg-nebula-800/80 rounded-xl animate-fade-in-up">
            <p className="text-xs text-star-dim mb-2">Change your Sun sign:</p>
            <div className="grid grid-cols-4 gap-2">
              {zodiacSigns.map(s => (
                <button
                  key={s.name}
                  onClick={() => {
                    onSignChange(s.name);
                    setShowSignPicker(false);
                  }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                    userSign === s.name
                      ? 'bg-cosmic-purple/20 border border-cosmic-purple/30'
                      : 'hover:bg-nebula-700/50'
                  }`}
                >
                  <span className="text-lg">{s.symbol}</span>
                  <span className="text-[9px] text-star-dim">{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass rounded-xl p-4 text-center">
            <Icon size={16} className="mx-auto text-cosmic-purple mb-2" />
            <p className="text-lg font-bold text-star-white">{value}</p>
            <p className="text-[10px] text-star-dim">{label}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => setShowPremium(!showPremium)}
        aria-expanded={showPremium}
        aria-controls="premium-features"
        title="Toggle premium features"
        className="w-full glass rounded-2xl p-4 bg-gradient-to-r from-cosmic-gold/10 via-cosmic-purple/10 to-cosmic-pink/10 border border-cosmic-gold/20 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cosmic-gold to-cosmic-purple flex items-center justify-center">
            <Crown size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-star-white">Upgrade to Premium</p>
            <p className="text-xs text-star-dim">Unlock all cosmic features</p>
          </div>
          <ChevronRight size={16} className={`text-star-dim transition-transform ${showPremium ? 'rotate-90' : ''}`} />
        </div>

        {showPremium && (
          <div className="mt-4 space-y-2 animate-fade-in-up" onClick={e => e.stopPropagation()}>
            {premiumFeatures.map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <Sparkles size={12} className="text-cosmic-gold" />
                <span className="text-xs text-star-dim">{feature}</span>
              </div>
            ))}
            <div className="flex gap-2 mt-4">
              <button aria-label="Subscribe monthly" className="flex-1 py-2.5 bg-gradient-to-r from-cosmic-gold to-cosmic-purple rounded-xl text-white text-sm font-semibold">
                $4.99/month
              </button>
              <button aria-label="Subscribe yearly" className="flex-1 py-2.5 glass rounded-xl text-star-white text-sm font-medium border border-cosmic-gold/30">
                $39.99/year
              </button>
            </div>
          </div>
        )}
      </button>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-nebula-500/10">
          <h3 className="text-sm font-semibold text-star-white flex items-center gap-2">
            <Bell size={14} className="text-cosmic-purple" />
            Notification Preferences
          </h3>
        </div>
        <div className="divide-y divide-nebula-500/10">
          {[
            { key: 'daily', label: 'Daily horoscope', desc: 'Get your reading every morning' },
            { key: 'weekly', label: 'Weekly forecast', desc: 'Summary every Sunday' },
            { key: 'transits', label: 'Transit alerts', desc: 'Major planetary movements' },
            { key: 'compatibility', label: 'Compatibility tips', desc: 'Relationship insights' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-star-white">{label}</p>
                <p className="text-xs text-star-dim">{desc}</p>
              </div>
              <button
                onClick={() => setNotifications(n => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                aria-label={`${label} notifications`}
                title={`${label} notifications`}
                className={`w-11 h-6 rounded-full transition-colors ${
                  notifications[key as keyof typeof notifications]
                    ? 'bg-cosmic-purple'
                    : 'bg-nebula-600'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications[key as keyof typeof notifications]
                      ? 'translate-x-5'
                      : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <button
          onClick={() => setShowShare(true)}
          className="w-full p-4 flex items-center gap-3 text-left hover:bg-nebula-700/30 transition-colors"
        >
          <Share2 size={16} className="text-cosmic-blue" />
          <span className="text-sm text-star-white flex-1">Share your profile</span>
          <ChevronRight size={14} className="text-star-dim" />
        </button>
        <div className="h-px bg-nebula-500/10" />
        <button className="w-full p-4 flex items-center gap-3 text-left hover:bg-nebula-700/30 transition-colors">
          <Palette size={16} className="text-cosmic-pink" />
          <span className="text-sm text-star-white flex-1">Appearance</span>
          <span className="text-xs text-star-dim">Dark</span>
          <ChevronRight size={14} className="text-star-dim" />
        </button>
        <div className="h-px bg-nebula-500/10" />
        <button className="w-full p-4 flex items-center gap-3 text-left hover:bg-nebula-700/30 transition-colors">
          <User size={16} className="text-cosmic-green" />
          <span className="text-sm text-star-white flex-1">Account settings</span>
          <ChevronRight size={14} className="text-star-dim" />
        </button>
        <div className="h-px bg-nebula-500/10" />
        <button onClick={onReset} className="w-full p-4 flex items-center gap-3 text-left hover:bg-nebula-700/30 transition-colors">
          <LogOut size={16} className="text-cosmic-red" />
          <span className="text-sm text-cosmic-red flex-1">Reset & start over</span>
        </button>
      </div>

      <LuckyItems sign={userSign} />
      <RetrogradeCalendar />

      <div className="text-center text-[10px] text-star-dim/50 pb-4">
        <p>Nebula Astrology v1.0.0</p>
        <p className="mt-1">Made with ✨ cosmic energy</p>
      </div>

      <ShareModal
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        title={`${sign.name} Profile`}
        sign={sign.symbol}
        content={`Sun: ${userSign}\nMoon: ${moonSign}\nRising: ${risingSign}\n\nYour profile combines your Sun sign, moon sign, and rising sign to create a fuller cosmic picture.`}
      />
    </div>
  );
}
