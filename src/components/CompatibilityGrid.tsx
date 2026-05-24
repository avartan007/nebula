import React from 'react';
import { zodiacSigns } from '../data/zodiac';

export default function CompatibilityGrid() {
  // Generate a simple compatibility matrix
  const getScore = (sign1: string, sign2: string): number => {
    if (sign1 === sign2) return 85;
    const s1 = zodiacSigns.find(s => s.name === sign1)!;
    const s2 = zodiacSigns.find(s => s.name === sign2)!;
    
    let score = 50;
    if (s1.element === s2.element) score += 25;
    if (s1.compatibility.includes(sign2)) score += 15;
    if (s2.compatibility.includes(sign1)) score += 10;
    
    // Element harmony
    const harmonic: Record<string, string[]> = {
      Fire: ['Air'],
      Air: ['Fire'],
      Earth: ['Water'],
      Water: ['Earth'],
    };
    if (harmonic[s1.element]?.includes(s2.element)) score += 10;
    
    return Math.min(98, score);
  };

  const getScoreColor = (score: number): string => {
    if (score >= 85) return 'bg-cosmic-green/60';
    if (score >= 75) return 'bg-cosmic-green/30';
    if (score >= 65) return 'bg-cosmic-gold/30';
    if (score >= 55) return 'bg-cosmic-gold/15';
    return 'bg-nebula-600/30';
  };

  return (
    <div className="glass rounded-2xl p-4 overflow-x-auto">
      <h3 className="text-sm font-semibold text-star-white mb-3">Compatibility Matrix</h3>
      <div className="min-w-[600px]">
        <div className="grid" style={{ gridTemplateColumns: `40px repeat(12, 1fr)` }}>
          {/* Header */}
          <div />
          {zodiacSigns.map(s => (
            <div key={s.name} className="text-center p-1">
              <span className="text-sm" title={s.name}>{s.symbol}</span>
            </div>
          ))}

          {/* Rows */}
          {zodiacSigns.map(s1 => (
            <React.Fragment key={s1.name}>
              <div className="flex items-center justify-center">
                <span className="text-sm" title={s1.name}>{s1.symbol}</span>
              </div>
              {zodiacSigns.map(s2 => {
                const score = getScore(s1.name, s2.name);
                return (
                  <div
                    key={`${s1.name}-${s2.name}`}
                    className={`m-0.5 rounded aspect-square flex items-center justify-center ${getScoreColor(score)}`}
                    title={`${s1.name} × ${s2.name}: ${score}%`}
                  >
                    <span className="text-[8px] text-star-dim font-medium">{score}</span>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4 mt-3 text-[10px] text-star-dim">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-cosmic-green/60" />
          <span>Excellent</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-cosmic-green/30" />
          <span>Good</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-cosmic-gold/30" />
          <span>Moderate</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-nebula-600/30" />
          <span>Challenging</span>
        </div>
      </div>
    </div>
  );
}
