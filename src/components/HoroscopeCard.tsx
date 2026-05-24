import { Star, Heart, Briefcase, Activity, Sparkles } from 'lucide-react';
import type { DailyHoroscope } from '../data/horoscopes';
import { zodiacSigns } from '../data/zodiac';

interface Props {
  horoscope: DailyHoroscope;
  expanded?: boolean;
  onToggle?: () => void;
}

export default function HoroscopeCard({ horoscope, expanded = false, onToggle }: Props) {
  const sign = zodiacSigns.find(s => s.name === horoscope.sign);
  const signClass = sign ? `sign-${sign.name.toLowerCase()}` : '';

  const categories = [
    { label: 'Love', icon: Heart, content: horoscope.love, color: 'text-pink-400' },
    { label: 'Career', icon: Briefcase, content: horoscope.career, color: 'text-blue-400' },
    { label: 'Health', icon: Activity, content: horoscope.health, color: 'text-green-400' },
  ];

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div
        className="p-5 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0 sign-gradient ${signClass}`}
            data-variant="soft"
          >
            {sign?.symbol}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-star-white">{horoscope.sign}</h3>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < horoscope.rating ? 'text-cosmic-gold fill-cosmic-gold' : 'text-nebula-500'}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-star-dim leading-relaxed line-clamp-3">
              {horoscope.general}
            </p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="flex gap-3 mt-4">
          <div className="flex-1 glass-light rounded-lg px-3 py-2 text-center">
            <p className="text-[10px] text-star-dim uppercase tracking-wider">Mood</p>
            <p className="text-xs font-medium text-star-white mt-0.5">{horoscope.mood}</p>
          </div>
          <div className="flex-1 glass-light rounded-lg px-3 py-2 text-center">
            <p className="text-[10px] text-star-dim uppercase tracking-wider">Lucky #</p>
            <p className="text-xs font-medium text-cosmic-gold mt-0.5">{horoscope.luckyNumber}</p>
          </div>
          <div className="flex-1 glass-light rounded-lg px-3 py-2 text-center">
            <p className="text-[10px] text-star-dim uppercase tracking-wider">Color</p>
            <p className="text-xs font-medium text-star-white mt-0.5">{horoscope.luckyColor}</p>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="px-5 pb-5 space-y-4 animate-fade-in-up">
          <div className="h-px bg-gradient-to-r from-transparent via-nebula-500/30 to-transparent" />
          
          {categories.map(({ label, icon: Icon, content, color }) => (
            <div key={label}>
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className={color} />
                <h4 className="text-sm font-semibold text-star-white">{label}</h4>
              </div>
              <p className="text-sm text-star-dim leading-relaxed pl-6">{content}</p>
            </div>
          ))}

          <div className="glass-light rounded-xl p-4 mt-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-cosmic-gold" />
              <h4 className="text-sm font-semibold text-cosmic-gold">Cosmic Advice</h4>
            </div>
            <p className="text-sm text-star-dim italic leading-relaxed">{horoscope.advice}</p>
          </div>
        </div>
      )}
    </div>
  );
}
