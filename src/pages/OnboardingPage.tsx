import { useState } from 'react';
import { zodiacSigns, getZodiacFromDate } from '../data/zodiac';
import { Calendar, ChevronRight, Sparkles, Star } from 'lucide-react';

interface Props {
  onComplete: (sign: string) => void;
}

export default function OnboardingPage({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [birthDate, setBirthDate] = useState('');
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [name, setName] = useState('');

  const handleDateChange = (date: string) => {
    setBirthDate(date);
    if (date) {
      const parts = date.split('-');
      const month = parseInt(parts[1]);
      const day = parseInt(parts[2]);
      const sign = getZodiacFromDate(month, day);
      setSelectedSign(sign.name);
    }
  };

  const handleComplete = () => {
    if (selectedSign) {
      onComplete(selectedSign);
    }
  };

  const steps = [
    // Welcome
    <div key="welcome" className="flex flex-col items-center text-center px-6 animate-fade-in-up">
      <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center mb-6 animate-pulse-glow">
        <Sparkles size={40} className="text-white" />
      </div>
      <h1 className="text-3xl font-heading-combo font-bold text-star-white mb-3">
        Welcome to <span className="gradient-text">Nebula</span>
      </h1>
      <p className="text-sm text-star-dim leading-relaxed max-w-xs">
        Your personal gateway to the cosmos. Discover what the stars have in store for you through daily horoscopes, birth charts, and AI-powered readings.
      </p>
      <div className="flex gap-2 mt-6">
        {['✨', '🌙', '⭐', '🔮', '💫'].map((emoji, i) => (
          <span
            key={i}
            className={`text-2xl animate-float ${i === 0 ? 'delay-0' : i === 1 ? 'delay-150' : i === 2 ? 'delay-300' : i === 3 ? 'delay-450' : 'delay-600'}`}
          >
            {emoji}
          </span>
        ))}
      </div>
    </div>,

    // Name
    <div key="name" className="flex flex-col items-center text-center px-6 animate-fade-in-up">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cosmic-pink/30 to-cosmic-purple/30 flex items-center justify-center mb-4">
        <Star size={28} className="text-cosmic-pink" />
      </div>
      <h2 className="text-2xl font-heading-combo font-bold text-star-white mb-2">What&apos;s your name?</h2>
      <p className="text-sm text-star-dim mb-6">So the cosmos can address you personally</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="w-full max-w-xs bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-4 py-3 text-sm text-center text-star-white placeholder-star-dim/50 focus:outline-none focus:border-cosmic-purple/50 transition-colors"
        autoFocus
      />
    </div>,

    // Birthday
    <div key="birthday" className="flex flex-col items-center text-center px-6 animate-fade-in-up">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cosmic-gold/30 to-cosmic-purple/30 flex items-center justify-center mb-4">
        <Calendar size={28} className="text-cosmic-gold" />
      </div>
      <h2 className="text-2xl font-heading-combo font-bold text-star-white mb-2">When were you born?</h2>
      <p className="text-sm text-star-dim mb-6">Your birth date reveals your cosmic identity</p>
      <input
        type="date"
        value={birthDate}
        onChange={(e) => handleDateChange(e.target.value)}
        aria-label="Birth date"
        title="Birth date"
        className="w-full max-w-xs bg-nebula-700/50 border border-nebula-500/30 rounded-xl px-4 py-3 text-sm text-center text-star-white focus:outline-none focus:border-cosmic-purple/50 transition-colors"
      />
      {selectedSign && (
        <div className="mt-4 glass rounded-xl p-4 max-w-xs w-full animate-fade-in-up">
          <div className="flex items-center gap-3">
            <span className="text-3xl">
              {zodiacSigns.find(s => s.name === selectedSign)?.symbol}
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-star-white">{selectedSign}</p>
              <p className="text-xs text-star-dim">{zodiacSigns.find(s => s.name === selectedSign)?.dates}</p>
            </div>
          </div>
        </div>
      )}
    </div>,

    // Sign Selection (manual override)
    <div key="sign" className="flex flex-col items-center text-center px-4 animate-fade-in-up">
      <h2 className="text-xl font-heading-combo font-bold text-star-white mb-2">Confirm your sign</h2>
      <p className="text-sm text-star-dim mb-4">
        {selectedSign ? `We detected ${selectedSign} — tap to change` : 'Select your zodiac sign'}
      </p>
      <div className="grid grid-cols-4 gap-2 w-full max-w-sm">
        {zodiacSigns.map(sign => (
          <button
            key={sign.name}
            onClick={() => setSelectedSign(sign.name)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
              selectedSign === sign.name
                ? 'glass border border-cosmic-purple/50 shadow-lg shadow-cosmic-purple/20'
                : 'glass-light hover:bg-nebula-600/30'
            }`}
          >
            <span className={`text-2xl ${selectedSign === sign.name ? 'scale-110' : ''} transition-transform`}>
              {sign.symbol}
            </span>
            <span className={`text-[10px] font-medium ${
              selectedSign === sign.name ? 'text-cosmic-purple' : 'text-star-dim'
            }`}>
              {sign.name}
            </span>
          </button>
        ))}
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-nebula-900 via-nebula-800 to-nebula-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.15),transparent_70%)]" />
      {/* Decorative orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-cosmic-purple/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-cosmic-blue/10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cosmic-purple/5 blur-3xl" />

      <div className="relative z-10 w-full max-w-md mx-auto py-12">
        {/* Progress */}
        <div className="flex gap-2 mb-8 px-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                i <= step ? 'bg-cosmic-purple' : 'bg-nebula-600'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="min-h-[400px] flex items-center justify-center">
          {steps[step]}
        </div>

        {/* Navigation */}
        <div className="px-8 mt-8 space-y-3">
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !name.trim()}
              className="w-full py-3.5 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-xl text-white font-semibold text-sm shadow-lg shadow-cosmic-purple/30 hover:shadow-cosmic-purple/50 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleComplete}
              disabled={!selectedSign}
              className="w-full py-3.5 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-xl text-white font-semibold text-sm shadow-lg shadow-cosmic-purple/30 hover:shadow-cosmic-purple/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ✨ Start Your Cosmic Journey
            </button>
          )}
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="w-full py-2 text-sm text-star-dim hover:text-star-white transition-colors"
            >
              Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
