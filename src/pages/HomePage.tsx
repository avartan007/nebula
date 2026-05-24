import { useState } from 'react';
import { Calendar, ChevronDown, Sparkles, Moon, Sun, TrendingUp } from 'lucide-react';
import ZodiacPicker from '../components/ZodiacPicker';
import HoroscopeCard from '../components/HoroscopeCard';
import TransitWidget from '../components/TransitWidget';
import DailyTarot from '../components/DailyTarot';
import DailyAffirmation from '../components/DailyAffirmation';
import { getDailyHoroscope, getWeeklyHoroscope, getMonthlyHoroscope } from '../data/horoscopes';
import { zodiacSigns } from '../data/zodiac';

interface Props {
  userSign: string;
  onSignChange: (sign: string) => void;
}

export default function HomePage({ userSign, onSignChange }: Props) {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [expandedCard, setExpandedCard] = useState<string | null>(userSign);

  const sign = zodiacSigns.find(s => s.name === userSign)!;
  const horoscope = getDailyHoroscope(userSign);
  const weeklyText = getWeeklyHoroscope(userSign);
  const monthlyText = getMonthlyHoroscope(userSign);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const periods = [
    { key: 'daily' as const, label: 'Today', icon: Sun },
    { key: 'weekly' as const, label: 'This Week', icon: Calendar },
    { key: 'monthly' as const, label: 'This Month', icon: Moon },
  ];
  const signClass = `sign-${userSign.toLowerCase()}`;
  const ratingSegments = Math.round(horoscope.rating * 2);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl glass p-6">
        <div className="absolute inset-0 bg-gradient-to-br from-cosmic-purple/20 via-transparent to-cosmic-blue/10" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-star-dim text-sm mb-3">
            <Calendar size={14} />
            <span>{dateStr}</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl animate-pulse-glow sign-gradient ${signClass}`}
              data-variant="soft"
            >
              {sign.symbol}
            </div>
            <div>
              <h1 className="text-2xl font-heading-combo font-bold text-star-white">{sign.name}</h1>
              <p className="text-sm text-star-dim">{sign.dates}</p>
              <div className="flex gap-2 mt-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-600/50 text-star-dim">
                  {sign.element}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-600/50 text-star-dim">
                  {sign.modality}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-600/50 text-star-dim">
                  {sign.rulingPlanet}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {sign.traits.map(trait => (
              <span key={trait} className="text-xs px-3 py-1 rounded-full glass-light text-cosmic-purple font-medium">
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Zodiac Picker */}
      <ZodiacPicker selected={userSign} onSelect={onSignChange} />

      {/* Period Selector */}
      <div className="flex gap-2">
        {periods.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setPeriod(key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              period === key
                ? 'bg-cosmic-purple text-white shadow-lg shadow-cosmic-purple/30'
                : 'glass text-star-dim hover:text-star-white'
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* Horoscope Content */}
      {period === 'daily' && (
        <div className="space-y-4">
          <HoroscopeCard
            horoscope={horoscope}
            expanded={expandedCard === userSign}
            onToggle={() => setExpandedCard(expandedCard === userSign ? null : userSign)}
          />

          {/* Quick insights */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={14} className="text-cosmic-green" />
                <span className="text-xs font-semibold text-star-white">Energy Level</span>
              </div>
              <div className="w-full flex gap-1">
                {Array.from({ length: 10 }).map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 flex-1 rounded-full ${index < ratingSegments ? 'bg-cosmic-teal' : 'bg-nebula-700'}`}
                  />
                ))}
              </div>
              <p className="text-xs text-star-dim mt-1">{horoscope.rating * 20}% charged</p>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={14} className="text-cosmic-gold" />
                <span className="text-xs font-semibold text-star-white">Cosmic Rating</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold gradient-text-gold">{horoscope.rating}</span>
                <span className="text-xs text-star-dim">/5</span>
              </div>
            </div>
          </div>

          {/* Other signs quick peek */}
          <div>
            <h3 className="text-sm font-semibold text-star-dim mb-3 flex items-center gap-2">
              <ChevronDown size={14} />
              Other Signs Today
            </h3>
            <div className="space-y-2">
              {zodiacSigns.filter(s => s.name !== userSign).slice(0, 4).map(s => {
                const h = getDailyHoroscope(s.name);
                return (
                  <button
                    key={s.name}
                    onClick={() => onSignChange(s.name)}
                    className="w-full glass-light rounded-xl p-3 flex items-center gap-3 text-left hover:bg-nebula-600/30 transition-colors"
                  >
                    <span className="text-xl">{s.symbol}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-star-white">{s.name}</p>
                      <p className="text-xs text-star-dim truncate">{h.general.slice(0, 80)}...</p>
                    </div>
                    <div className="flex gap-0.5 shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < h.rating ? 'bg-cosmic-gold' : 'bg-nebula-600'
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {period === 'weekly' && (
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl sign-gradient ${signClass}`}
              data-variant="soft"
            >
              {sign.symbol}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-star-white">{sign.name} — Weekly Forecast</h3>
              <p className="text-xs text-star-dim">
                {today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – {new Date(today.getTime() + 6 * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>
          <p className="text-sm text-star-dim leading-relaxed">{weeklyText}</p>
        </div>
      )}

      {period === 'monthly' && (
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl sign-gradient ${signClass}`}
              data-variant="soft"
            >
              {sign.symbol}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-star-white">{sign.name} — Monthly Forecast</h3>
              <p className="text-xs text-star-dim">
                {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
          <p className="text-sm text-star-dim leading-relaxed">{monthlyText}</p>
        </div>
      )}

      {/* Daily Affirmation */}
      <DailyAffirmation sign={userSign} />

      {/* Daily Tarot */}
      <DailyTarot />

      {/* Transit Widget */}
      <TransitWidget />
    </div>
  );
}
