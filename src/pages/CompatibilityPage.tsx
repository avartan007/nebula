import { useState } from 'react';
import { Heart, Sparkles, Brain, Flame, Wind, ShieldCheck, AlertTriangle, MessageCircle } from 'lucide-react';
import { zodiacSigns } from '../data/zodiac';
import { generateBirthChart, calculateCompatibility } from '../data/birthChart';
import CompatibilityRing from '../components/CompatibilityRing';
import CompatibilityGrid from '../components/CompatibilityGrid';
import type { BirthChartData } from '../data/birthChart';

interface Props {
  userChart: BirthChartData | null;
}

export default function CompatibilityPage({ userChart }: Props) {
  const [sign1, setSign1] = useState(userChart?.sunSign || 'Aries');
  const [sign2, setSign2] = useState('Leo');
  const [result, setResult] = useState<ReturnType<typeof calculateCompatibility> | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleCheck = () => {
    const chart1 = userChart || generateBirthChart('1995-06-15', '12:00', sign1);
    const chart2 = generateBirthChart('1996-08-20', '15:30', sign2);

    chart1.sunSign = sign1;
    chart2.sunSign = sign2;

    const signData1 = zodiacSigns.find(s => s.name === sign1);
    const signData2 = zodiacSigns.find(s => s.name === sign2);

    if (signData1) {
      chart1.moonSign = zodiacSigns[(zodiacSigns.indexOf(signData1) + 3) % 12].name;
    }
    if (signData2) {
      chart2.moonSign = zodiacSigns[(zodiacSigns.indexOf(signData2) + 5) % 12].name;
    }

    const compat = calculateCompatibility(chart1, chart2);
    setResult(compat);
    setShowResult(true);
  };

  const signData1 = zodiacSigns.find(s => s.name === sign1)!;
  const signData2 = zodiacSigns.find(s => s.name === sign2)!;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-cosmic-green';
    if (score >= 60) return 'text-cosmic-gold';
    if (score >= 40) return 'text-orange-400';
    return 'text-cosmic-red';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'from-cosmic-green/20 to-cosmic-teal/20';
    if (score >= 60) return 'from-cosmic-gold/20 to-yellow-500/20';
    if (score >= 40) return 'from-orange-400/20 to-red-400/20';
    return 'from-cosmic-red/20 to-red-600/20';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 85) return 'Soulmate Connection';
    if (score >= 70) return 'Strong Bond';
    if (score >= 55) return 'Good Potential';
    if (score >= 40) return 'Growth Opportunity';
    return 'Challenging Match';
  };

  const categoryScores = [
    { label: 'Emotional', score: result?.emotional ?? 0, icon: Heart, color: 'text-cosmic-pink' },
    { label: 'Intellectual', score: result?.intellectual ?? 0, icon: Brain, color: 'text-cosmic-blue' },
    { label: 'Physical', score: result?.physical ?? 0, icon: Flame, color: 'text-cosmic-red' },
    { label: 'Spiritual', score: result?.spiritual ?? 0, icon: Wind, color: 'text-cosmic-purple' },
  ];
  const signClass1 = `sign-${sign1.toLowerCase()}`;
  const signClass2 = `sign-${sign2.toLowerCase()}`;

  return (
    <div className="space-y-6">
      <div className="text-center mb-2">
        <h1 className="text-2xl font-heading-combo font-bold gradient-text">Compatibility</h1>
        <p className="text-sm text-star-dim mt-1">Discover your cosmic connection</p>
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <label className="text-xs text-star-dim mb-2 block text-center">Your Sign</label>
            <select
              value={sign1}
              onChange={(e) => { setSign1(e.target.value); setShowResult(false); }}
              aria-label="Your sign"
              title="Your sign"
              className="w-full bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-3 py-3 text-sm text-star-white focus:outline-none focus:border-cosmic-purple/50 text-center appearance-none cursor-pointer"
            >
              {zodiacSigns.map(s => (
                <option key={s.name} value={s.name}>{s.symbol} {s.name}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col items-center gap-1 pt-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cosmic-pink/30 to-cosmic-purple/30 flex items-center justify-center animate-pulse-glow">
              <Heart size={20} className="text-cosmic-pink" fill="currentColor" />
            </div>
          </div>

          <div className="flex-1">
            <label className="text-xs text-star-dim mb-2 block text-center">Their Sign</label>
            <select
              value={sign2}
              onChange={(e) => { setSign2(e.target.value); setShowResult(false); }}
              aria-label="Their sign"
              title="Their sign"
              className="w-full bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-3 py-3 text-sm text-star-white focus:outline-none focus:border-cosmic-purple/50 text-center appearance-none cursor-pointer"
            >
              {zodiacSigns.map(s => (
                <option key={s.name} value={s.name}>{s.symbol} {s.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-5">
          <div className="text-center">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto sign-gradient ${signClass1}`}
              data-variant="soft"
            >
              {signData1.symbol}
            </div>
            <p className="text-xs text-star-dim mt-1">{signData1.element}</p>
          </div>
          <span className="text-2xl text-cosmic-pink">×</span>
          <div className="text-center">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto sign-gradient ${signClass2}`}
              data-variant="soft"
            >
              {signData2.symbol}
            </div>
            <p className="text-xs text-star-dim mt-1">{signData2.element}</p>
          </div>
        </div>

        <button
          onClick={handleCheck}
          className="w-full py-3 mt-5 bg-gradient-to-r from-cosmic-pink to-cosmic-purple rounded-xl text-white font-semibold text-sm shadow-lg shadow-cosmic-pink/20 hover:shadow-cosmic-pink/40 transition-shadow"
        >
          💫 Check Compatibility
        </button>
      </div>

      {showResult && result && (
        <div className="space-y-4 animate-fade-in-up">
          <div className={`glass rounded-2xl p-6 bg-gradient-to-br ${getScoreBg(result.overall)}`}>
            <div className="flex flex-col items-center">
              <p className="text-sm text-star-dim mb-4">Overall Compatibility</p>
              <CompatibilityRing score={result.overall} size={140} strokeWidth={10} label="" />
              <p className="text-sm font-medium text-star-white mt-3">{getScoreLabel(result.overall)}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Heart
                    key={i}
                    size={16}
                    className={i < Math.round(result.overall / 20) ? 'text-cosmic-pink fill-cosmic-pink' : 'text-nebula-500'}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="grid grid-cols-4 gap-2">
              <CompatibilityRing score={result.emotional} size={80} strokeWidth={6} label="Emotional" color="#ec4899" />
              <CompatibilityRing score={result.intellectual} size={80} strokeWidth={6} label="Mental" color="#3b82f6" />
              <CompatibilityRing score={result.physical} size={80} strokeWidth={6} label="Physical" color="#ef4444" />
              <CompatibilityRing score={result.spiritual} size={80} strokeWidth={6} label="Spiritual" color="#7c3aed" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {categoryScores.map(({ label, score, icon: Icon, color }) => (
              <div key={label} className="glass rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={14} className={color} />
                  <span className="text-xs font-medium text-star-dim">{label}</span>
                </div>
                <div className={`text-2xl font-bold ${getScoreColor(score)}`}>{score}%</div>
                  <div className="w-full flex gap-1 mt-2">
                    {Array.from({ length: 20 }).map((_, index) => {
                      const filled = index < Math.round(score / 5);
                      return (
                        <div
                          key={index}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${filled ? (score >= 70 ? 'bg-cosmic-teal' : score >= 50 ? 'bg-cosmic-gold' : 'bg-cosmic-red') : 'bg-nebula-700'}`}
                        />
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck size={16} className="text-cosmic-green" />
              <h3 className="text-sm font-semibold text-star-white">Strengths</h3>
            </div>
            <div className="space-y-2">
              {result.strengths.map((strength, index) => (
                <div key={index} className="flex gap-2 items-start">
                  <Sparkles size={12} className="text-cosmic-green shrink-0 mt-0.5" />
                  <p className="text-xs text-star-dim leading-relaxed">{strength}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className="text-cosmic-gold" />
              <h3 className="text-sm font-semibold text-star-white">Challenges</h3>
            </div>
            <div className="space-y-2">
              {result.challenges.map((challenge, index) => (
                <div key={index} className="flex gap-2 items-start">
                  <AlertTriangle size={12} className="text-cosmic-gold shrink-0 mt-0.5" />
                  <p className="text-xs text-star-dim leading-relaxed">{challenge}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5 bg-gradient-to-br from-cosmic-purple/10 to-cosmic-blue/10">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle size={16} className="text-cosmic-purple" />
              <h3 className="text-sm font-semibold text-star-white">Advice</h3>
            </div>
            <p className="text-sm text-star-dim italic leading-relaxed">{result.advice}</p>
          </div>
        </div>
      )}

      <CompatibilityGrid />
    </div>
  );
}
