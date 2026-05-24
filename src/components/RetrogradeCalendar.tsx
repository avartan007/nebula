import { AlertTriangle, RotateCcw, ChevronRight } from 'lucide-react';

interface RetrogradePeriod {
  planet: string;
  symbol: string;
  status: 'active' | 'upcoming' | 'ended';
  start: string;
  end: string;
  sign: string;
  advice: string;
}

const retrogrades: RetrogradePeriod[] = [
  {
    planet: 'Mercury',
    symbol: '☿',
    status: 'upcoming',
    start: 'Aug 5',
    end: 'Aug 28',
    sign: 'Virgo',
    advice: 'Double-check all communications and avoid signing contracts if possible.',
  },
  {
    planet: 'Saturn',
    symbol: '♄',
    status: 'active',
    start: 'Jun 17',
    end: 'Nov 4',
    sign: 'Pisces',
    advice: 'Review long-term structures and responsibilities. Time for karmic lessons.',
  },
  {
    planet: 'Neptune',
    symbol: '♆',
    status: 'active',
    start: 'Jul 2',
    end: 'Dec 7',
    sign: 'Pisces',
    advice: 'Spiritual introspection deepens. Dreams carry important messages.',
  },
  {
    planet: 'Pluto',
    symbol: '♇',
    status: 'active',
    start: 'May 2',
    end: 'Oct 12',
    sign: 'Aquarius',
    advice: 'Deep transformation in collective consciousness. Release old power dynamics.',
  },
  {
    planet: 'Venus',
    symbol: '♀',
    status: 'upcoming',
    start: 'Mar 2',
    end: 'Apr 13',
    sign: 'Aries/Pisces',
    advice: 'Revisit past relationships and reassess your values around love and money.',
  },
];

export default function RetrogradeCalendar() {
  const activeCount = retrogrades.filter(r => r.status === 'active').length;

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-star-white flex items-center gap-2">
          <RotateCcw size={14} className="text-cosmic-gold" />
          Retrograde Tracker
        </h3>
        <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
          activeCount > 0
            ? 'bg-cosmic-gold/20 text-cosmic-gold'
            : 'bg-cosmic-green/20 text-cosmic-green'
        }`}>
          {activeCount} Active
        </span>
      </div>

      <div className="space-y-3">
        {retrogrades.map(retro => (
          <div
            key={retro.planet}
            className={`glass-light rounded-xl p-3 ${
              retro.status === 'active' ? 'border border-cosmic-gold/20' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${
                retro.status === 'active'
                  ? 'bg-cosmic-gold/20 text-cosmic-gold'
                  : 'bg-nebula-600/50 text-star-dim'
              }`}>
                {retro.symbol}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-star-white">{retro.planet}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                    retro.status === 'active'
                      ? 'bg-cosmic-red/20 text-cosmic-red'
                      : retro.status === 'upcoming'
                      ? 'bg-cosmic-blue/20 text-cosmic-blue'
                      : 'bg-nebula-600/50 text-star-dim'
                  }`}>
                    {retro.status === 'active' ? '℞ Retrograde' : retro.status === 'upcoming' ? 'Upcoming' : 'Ended'}
                  </span>
                </div>
                <p className="text-[11px] text-star-dim">
                  {retro.start} – {retro.end} in {retro.sign}
                </p>
              </div>
              <ChevronRight size={14} className="text-star-dim" />
            </div>

            {retro.status === 'active' && (
              <div className="mt-2 flex items-start gap-2 bg-nebula-800/50 rounded-lg p-2">
                <AlertTriangle size={12} className="text-cosmic-gold shrink-0 mt-0.5" />
                <p className="text-[10px] text-star-dim leading-relaxed">{retro.advice}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="text-[10px] text-star-dim/50 text-center mt-4">
        Retrograde periods affect how planetary energies are expressed.
        Use these times for reflection and review.
      </p>
    </div>
  );
}
