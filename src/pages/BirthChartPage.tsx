import { useState, useMemo } from 'react';
import { MapPin, Clock, Calendar, ChevronDown, ChevronUp, Sparkles, RotateCcw } from 'lucide-react';
import BirthChartWheel from '../components/BirthChartWheel';
import { generateBirthChart } from '../data/birthChart';
import { zodiacSigns } from '../data/zodiac';
import type { BirthChartData } from '../data/birthChart';

interface Props {
  savedChart: BirthChartData | null;
  onSaveChart: (chart: BirthChartData) => void;
}

export default function BirthChartPage({ savedChart, onSaveChart }: Props) {
  const [birthDate, setBirthDate] = useState('1995-06-15');
  const [birthTime, setBirthTime] = useState('14:30');
  const [birthPlace, setBirthPlace] = useState('New York, NY');
  const [chart, setChart] = useState<BirthChartData | null>(savedChart);
  const [expandedPlanet, setExpandedPlanet] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(!savedChart);

  const handleGenerate = () => {
    const newChart = generateBirthChart(birthDate, birthTime, birthPlace);
    setChart(newChart);
    onSaveChart(newChart);
    setShowForm(false);
  };

  const elementCounts = useMemo(() => {
    if (!chart) return {};
    const counts: Record<string, number> = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
    chart.placements.forEach(p => {
      const sign = zodiacSigns.find(s => s.name === p.sign);
      if (sign) counts[sign.element]++;
    });
    return counts;
  }, [chart]);

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <h1 className="text-2xl font-heading-combo font-bold gradient-text">Birth Chart</h1>
        <p className="text-sm text-star-dim mt-1">Map of the cosmos at your birth</p>
      </div>

      {/* Form */}
      {showForm ? (
        <div className="glass rounded-2xl p-5 space-y-4 animate-fade-in-up">
          <h3 className="text-sm font-semibold text-star-white flex items-center gap-2">
            <Sparkles size={14} className="text-cosmic-purple" />
            Enter Your Birth Details
          </h3>
          <div>
            <label className="text-xs text-star-dim mb-1 flex items-center gap-1.5">
              <Calendar size={12} />
              Birth Date
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              aria-label="Birth date"
              title="Birth date"
              className="w-full bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-4 py-3 text-sm text-star-white focus:outline-none focus:border-cosmic-purple/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-star-dim mb-1 flex items-center gap-1.5">
              <Clock size={12} />
              Birth Time
            </label>
            <input
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              aria-label="Birth time"
              title="Birth time"
              className="w-full bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-4 py-3 text-sm text-star-white focus:outline-none focus:border-cosmic-purple/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-star-dim mb-1 flex items-center gap-1.5">
              <MapPin size={12} />
              Birth Place
            </label>
            <input
              type="text"
              value={birthPlace}
              onChange={(e) => setBirthPlace(e.target.value)}
              placeholder="City, Country"
              aria-label="Birth place"
              title="Birth place"
              className="w-full bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-4 py-3 text-sm text-star-white placeholder-star-dim/50 focus:outline-none focus:border-cosmic-purple/50 transition-colors"
            />
          </div>
          <button
            onClick={handleGenerate}
            className="w-full py-3 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-xl text-white font-semibold text-sm shadow-lg shadow-cosmic-purple/30 hover:shadow-cosmic-purple/50 transition-shadow"
          >
            ✨ Generate Birth Chart
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full glass rounded-xl py-3 text-sm text-cosmic-purple font-medium flex items-center justify-center gap-2 hover:bg-nebula-600/30 transition-colors"
        >
          <RotateCcw size={14} />
          Generate New Chart
        </button>
      )}

      {/* Chart Display */}
      {chart && (
        <div className="space-y-6 animate-fade-in-up">
          {/* Chart Wheel */}
          <div className="glass rounded-2xl p-4 flex flex-col items-center">
            <BirthChartWheel chart={chart} size={Math.min(380, window.innerWidth - 80)} />
          </div>

          {/* Big Three */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Sun Sign', value: chart.sunSign, symbol: '☉', desc: 'Core Identity', color: 'from-yellow-500/20 to-orange-500/20' },
              { label: 'Moon Sign', value: chart.moonSign, symbol: '☽', desc: 'Inner Self', color: 'from-blue-500/20 to-indigo-500/20' },
              { label: 'Rising Sign', value: chart.risingSign, symbol: '↑', desc: 'Outer Persona', color: 'from-purple-500/20 to-pink-500/20' },
            ].map(item => {
              const signData = zodiacSigns.find(s => s.name === item.value);
              return (
                <div key={item.label} className={`glass rounded-xl p-3 text-center bg-gradient-to-br ${item.color}`}>
                  <span className="text-xl">{signData?.symbol}</span>
                  <p className="text-xs font-semibold text-star-white mt-1">{item.value}</p>
                  <p className="text-[10px] text-star-dim">{item.label}</p>
                  <p className="text-[9px] text-cosmic-purple mt-0.5">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Element Balance */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-star-white mb-3">Element Balance</h3>
            <div className="space-y-2">
              {Object.entries(elementCounts).map(([element, count]) => {
                const max = Math.max(...Object.values(elementCounts));
                const pct = max > 0 ? (count / chart.placements.length) * 100 : 0;
                const icons: Record<string, string> = {
                  Fire: '🔥', Earth: '🌍', Air: '💨', Water: '💧'
                };
                const filledSegments = Math.round(pct / 10);
                return (
                  <div key={element} className="flex items-center gap-3">
                    <span className="text-sm w-6">{icons[element]}</span>
                    <span className="text-xs text-star-dim w-12">{element}</span>
                    <div className="flex-1 flex gap-1">
                      {Array.from({ length: 10 }).map((_, index) => (
                        <div
                          key={index}
                          className={`h-2.5 flex-1 rounded-full transition-colors ${index < filledSegments ? `element-${element.toLowerCase()}` : 'bg-nebula-700'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-star-dim w-8 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex gap-2 text-xs">
              <span className="px-2 py-1 glass-light rounded-lg text-star-dim">
                Dominant: <span className="text-star-white font-medium">{chart.dominantElement}</span>
              </span>
              <span className="px-2 py-1 glass-light rounded-lg text-star-dim">
                Modality: <span className="text-star-white font-medium">{chart.dominantModality}</span>
              </span>
            </div>
          </div>

          {/* Planet Placements */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-star-white mb-3">Planetary Positions</h3>
            <div className="space-y-2">
              {chart.placements.map(placement => {
                const isExpanded = expandedPlanet === placement.planet;
                const sign = zodiacSigns.find(s => s.name === placement.sign);
                return (
                  <div key={placement.planet} className="glass-light rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedPlanet(isExpanded ? null : placement.planet)}
                      className="w-full p-3 flex items-center gap-3 text-left"
                    >
                      <span className={`text-lg w-7 ${sign ? `sign-${sign.name.toLowerCase()}` : ''}`}>
                        {placement.symbol}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-star-white">{placement.planet}</span>
                          {placement.retrograde && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-cosmic-gold/20 text-cosmic-gold font-medium">
                              ℞ Rx
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-star-dim">
                          {placement.signSymbol} {placement.sign} · {placement.degree}° · House {placement.house}
                        </p>
                      </div>
                      {isExpanded ? <ChevronUp size={14} className="text-star-dim" /> : <ChevronDown size={14} className="text-star-dim" />}
                    </button>
                    {isExpanded && (
                      <div className="px-3 pb-3 animate-fade-in-up">
                        <div className="bg-nebula-800/50 rounded-lg p-3">
                          <p className="text-xs text-star-dim leading-relaxed">
                            <strong className="text-star-white">{placement.planet} in {placement.sign}</strong> — {placement.meaning}.
                            {' '}This placement in House {placement.house} suggests that {placement.planet.toLowerCase()} energy is expressed
                            through the lens of {placement.sign}&apos;s {sign?.element?.toLowerCase()} nature,
                            influencing your {placement.house <= 4 ? 'personal foundation' : placement.house <= 8 ? 'relationships and resources' : 'higher aspirations'}.
                            {placement.retrograde && ` The retrograde motion indicates a need for internal reflection in this area before taking action.`}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
