import { Moon, Sun, Sparkles } from 'lucide-react';

interface Transit {
  planet: string;
  symbol: string;
  sign: string;
  signSymbol: string;
  status: 'direct' | 'retrograde';
  description: string;
}

const currentTransits: Transit[] = [
  { planet: 'Sun', symbol: '☉', sign: 'Cancer', signSymbol: '♋', status: 'direct', description: 'Illuminating home and family matters' },
  { planet: 'Moon', symbol: '☽', sign: 'Libra', signSymbol: '♎', status: 'direct', description: 'Seeking balance in emotions' },
  { planet: 'Mercury', symbol: '☿', sign: 'Gemini', signSymbol: '♊', status: 'direct', description: 'Clear communication & sharp intellect' },
  { planet: 'Venus', symbol: '♀', sign: 'Leo', signSymbol: '♌', status: 'direct', description: 'Bold, dramatic love energy' },
  { planet: 'Mars', symbol: '♂', sign: 'Virgo', signSymbol: '♍', status: 'direct', description: 'Precise, methodical action' },
  { planet: 'Jupiter', symbol: '♃', sign: 'Gemini', signSymbol: '♊', status: 'direct', description: 'Expanding through communication' },
  { planet: 'Saturn', symbol: '♄', sign: 'Pisces', signSymbol: '♓', status: 'retrograde', description: 'Restructuring spiritual foundations' },
  { planet: 'Neptune', symbol: '♆', sign: 'Pisces', signSymbol: '♓', status: 'retrograde', description: 'Deep spiritual introspection' },
];

export default function TransitWidget() {
  const moonPhaseEmoji = '🌓';
  const moonPhaseName = 'First Quarter';

  return (
    <div className="space-y-4">
      {/* Moon Phase */}
      <div className="glass rounded-2xl p-4 bg-gradient-to-br from-cosmic-blue/10 to-cosmic-purple/10">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-900/50 to-indigo-900/50 flex items-center justify-center text-3xl">
            {moonPhaseEmoji}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Moon size={14} className="text-cosmic-blue" />
              <span className="text-xs font-medium text-star-white">{moonPhaseName}</span>
            </div>
            <p className="text-xs text-star-dim mt-0.5">
              Time to take action on intentions set during the New Moon. Overcome obstacles and push forward.
            </p>
          </div>
        </div>
      </div>

      {/* Solar Info */}
      <div className="glass rounded-2xl p-4 bg-gradient-to-br from-cosmic-gold/10 to-orange-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center">
            <Sun size={20} className="text-cosmic-gold" />
          </div>
          <div>
            <p className="text-xs font-medium text-star-white">Sun in Cancer Season</p>
            <p className="text-xs text-star-dim">Focus on nurturing, home, and emotional security</p>
          </div>
        </div>
      </div>

      {/* Current Transits */}
      <div>
        <h3 className="text-sm font-semibold text-star-white mb-3 flex items-center gap-2">
          <Sparkles size={14} className="text-cosmic-purple" />
          Current Planetary Transits
        </h3>
        <div className="space-y-2">
          {currentTransits.map(transit => (
            <div key={transit.planet} className="glass-light rounded-xl p-3 flex items-center gap-3">
              <span className="text-lg w-6 text-center">{transit.symbol}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-star-white">{transit.planet}</span>
                  <span className="text-xs text-star-dim">in</span>
                  <span className="text-xs font-medium text-star-white">{transit.signSymbol} {transit.sign}</span>
                  {transit.status === 'retrograde' && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-cosmic-gold/20 text-cosmic-gold font-medium">
                      ℞ Rx
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-star-dim truncate">{transit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
