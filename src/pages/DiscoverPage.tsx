import { useState } from 'react';
import { zodiacSigns, planets, houses, aspects } from '../data/zodiac';
import { ChevronDown, ChevronUp, Zap, Droplets, Wind, Leaf, Circle } from 'lucide-react';

type Tab = 'signs' | 'planets' | 'houses' | 'aspects';

export default function DiscoverPage() {
  const [activeTab, setActiveTab] = useState<Tab>('signs');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [elementFilter, setElementFilter] = useState<string | null>(null);

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'signs', label: 'Signs', count: 12 },
    { key: 'planets', label: 'Planets', count: 10 },
    { key: 'houses', label: 'Houses', count: 12 },
    { key: 'aspects', label: 'Aspects', count: 5 },
  ];

  const elements = [
    { name: 'Fire', icon: Zap, color: '#ef4444' },
    { name: 'Water', icon: Droplets, color: '#6366f1' },
    { name: 'Air', icon: Wind, color: '#60a5fa' },
    { name: 'Earth', icon: Leaf, color: '#22c55e' },
  ];

  const filteredSigns = elementFilter
    ? zodiacSigns.filter(s => s.element === elementFilter)
    : zodiacSigns;

  const elementSurfaceClass = (element: string) => `element-${element.toLowerCase()}-surface`;
  const signClass = (name: string) => `sign-${name.toLowerCase()}`;

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <h1 className="text-2xl font-heading-combo font-bold gradient-text">Discover</h1>
        <p className="text-sm text-star-dim mt-1">Explore the cosmic knowledge base</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 glass rounded-xl p-1">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setExpandedItem(null); }}
            className={`flex-1 py-2.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === tab.key
                ? 'bg-cosmic-purple text-white shadow-lg shadow-cosmic-purple/30'
                : 'text-star-dim hover:text-star-white'
            }`}
          >
            {tab.label}
            <span className="ml-1 opacity-50">({tab.count})</span>
          </button>
        ))}
      </div>

      {/* Signs Tab */}
      {activeTab === 'signs' && (
        <div className="space-y-4">
          {/* Element Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setElementFilter(null)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                !elementFilter ? 'bg-cosmic-purple/20 text-cosmic-purple border border-cosmic-purple/30' : 'glass-light text-star-dim'
              }`}
            >
              <Circle size={10} />
              All
            </button>
            {elements.map(el => (
              <button
                key={el.name}
                onClick={() => setElementFilter(elementFilter === el.name ? null : el.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  elementFilter === el.name
                    ? elementSurfaceClass(el.name)
                    : 'glass-light text-star-dim'
                }`}
              >
                <el.icon size={10} />
                {el.name}
              </button>
            ))}
          </div>

          {/* Sign Cards */}
          <div className="space-y-3">
            {filteredSigns.map(sign => {
              const isExpanded = expandedItem === sign.name;
              return (
                <div key={sign.name} className="glass rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setExpandedItem(isExpanded ? null : sign.name)}
                    className="w-full p-4 flex items-center gap-4 text-left"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 sign-gradient ${signClass(sign.name)}`}
                      data-variant="soft"
                    >
                      {sign.symbol}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-star-white">{sign.name}</h3>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${elementSurfaceClass(sign.element)}`}
                        >
                          {sign.element}
                        </span>
                      </div>
                      <p className="text-xs text-star-dim">{sign.dates} · {sign.rulingPlanet}</p>
                    </div>
                    {isExpanded ? <ChevronUp size={16} className="text-star-dim" /> : <ChevronDown size={16} className="text-star-dim" />}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-3 animate-fade-in-up">
                      <div className="h-px bg-gradient-to-r from-transparent via-nebula-500/20 to-transparent" />
                      <p className="text-sm text-star-dim leading-relaxed">{sign.description}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="glass-light rounded-lg p-3">
                          <p className="text-[10px] text-star-dim uppercase tracking-wider mb-1">Traits</p>
                          <div className="flex flex-wrap gap-1">
                            {sign.traits.map(t => (
                              <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-cosmic-purple/10 text-cosmic-purple">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="glass-light rounded-lg p-3">
                          <p className="text-[10px] text-star-dim uppercase tracking-wider mb-1">Compatible</p>
                          <div className="flex flex-wrap gap-1">
                            {sign.compatibility.map(c => (
                              <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-cosmic-pink/10 text-cosmic-pink">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="glass-light rounded-lg p-2 text-center flex-1">
                          <p className="text-[9px] text-star-dim">Modality</p>
                          <p className="text-xs text-star-white font-medium">{sign.modality}</p>
                        </div>
                        <div className="glass-light rounded-lg p-2 text-center flex-1">
                          <p className="text-[9px] text-star-dim">Ruler</p>
                          <p className="text-xs text-star-white font-medium">{sign.rulingPlanet}</p>
                        </div>
                        <div className="glass-light rounded-lg p-2 text-center flex-1">
                          <p className="text-[9px] text-star-dim">Lucky Numbers</p>
                          <p className="text-xs text-star-white font-medium">{sign.luckyNumbers.join(', ')}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Planets Tab */}
      {activeTab === 'planets' && (
        <div className="space-y-3">
          {planets.map(planet => {
            const isExpanded = expandedItem === planet.name;
            return (
              <div key={planet.name} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setExpandedItem(isExpanded ? null : planet.name)}
                  className="w-full p-4 flex items-center gap-4 text-left"
                >
                  <div className="w-12 h-12 rounded-xl glass-light flex items-center justify-center text-2xl shrink-0">
                    {planet.symbol}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-star-white">{planet.name}</h3>
                    <p className="text-xs text-star-dim">{planet.meaning}</p>
                  </div>
                  {isExpanded ? <ChevronUp size={16} className="text-star-dim" /> : <ChevronDown size={16} className="text-star-dim" />}
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 animate-fade-in-up">
                    <div className="h-px bg-gradient-to-r from-transparent via-nebula-500/20 to-transparent mb-3" />
                    <div className="glass-light rounded-lg p-3">
                      <p className="text-xs text-star-dim leading-relaxed">
                        <strong className="text-star-white">{planet.name}</strong> ({planet.symbol}) represents {planet.meaning.toLowerCase()} in astrology.
                        {' '}Its position in your birth chart reveals how you express these qualities in your life.
                        {' '}When {planet.name} forms aspects with other planets, it modifies and colors the way these energies manifest.
                        {planet.name === 'Sun' && ' The Sun is the most fundamental placement in your chart — it represents your core essence and life purpose.'}
                        {planet.name === 'Moon' && ' The Moon changes signs every 2.5 days, making your exact birth time crucial for an accurate reading.'}
                        {planet.name === 'Mercury' && ' Mercury retrograde periods are famous for communication mishaps, but they\'re actually powerful times for reflection.'}
                        {planet.name === 'Venus' && ' Venus governs both romantic love and financial abundance — beauty in all its forms.'}
                        {planet.name === 'Mars' && ' Mars reveals how you take action, assert yourself, and pursue your desires.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Houses Tab */}
      {activeTab === 'houses' && (
        <div className="space-y-3">
          {houses.map(house => (
            <div key={house.number} className="glass rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-purple/20 to-cosmic-blue/20 flex items-center justify-center shrink-0">
                <span className="text-sm font-bold text-cosmic-purple">{house.number}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-star-white">{house.name}</h3>
                <p className="text-xs text-star-dim">{house.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Aspects Tab */}
      {activeTab === 'aspects' && (
        <div className="space-y-3">
          {aspects.map(aspect => (
            <div key={aspect.name} className="glass rounded-2xl p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                aspect.nature === 'positive' ? 'bg-cosmic-green/20' : aspect.nature === 'challenging' ? 'bg-cosmic-red/20' : 'bg-cosmic-gold/20'
              }`}>
                <span className="text-lg">{aspect.symbol}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-star-white">{aspect.name}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-600/50 text-star-dim">{aspect.angle}°</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    aspect.nature === 'positive' ? 'bg-cosmic-green/20 text-cosmic-green' :
                    aspect.nature === 'challenging' ? 'bg-cosmic-red/20 text-cosmic-red' :
                    'bg-cosmic-gold/20 text-cosmic-gold'
                  }`}>
                    {aspect.nature}
                  </span>
                </div>
                <p className="text-xs text-star-dim">{aspect.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
