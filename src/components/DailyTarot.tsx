import { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';

const tarotCards = [
  { name: 'The Fool', number: '0', meaning: 'New beginnings, spontaneity, a free spirit', reversed: 'Holding back, recklessness, risk-taking', emoji: '🃏' },
  { name: 'The Magician', number: 'I', meaning: 'Manifestation, resourcefulness, power', reversed: 'Manipulation, poor planning, untapped talents', emoji: '🎩' },
  { name: 'The High Priestess', number: 'II', meaning: 'Intuition, sacred knowledge, divine feminine', reversed: 'Secrets, disconnected from intuition', emoji: '🌙' },
  { name: 'The Empress', number: 'III', meaning: 'Femininity, beauty, nature, abundance', reversed: 'Creative block, dependence on others', emoji: '👑' },
  { name: 'The Emperor', number: 'IV', meaning: 'Authority, establishment, structure', reversed: 'Domination, rigidity, lack of discipline', emoji: '🏛️' },
  { name: 'The Hierophant', number: 'V', meaning: 'Spiritual wisdom, religious beliefs, tradition', reversed: 'Personal beliefs, freedom, challenging the status quo', emoji: '📖' },
  { name: 'The Lovers', number: 'VI', meaning: 'Love, harmony, relationships, values alignment', reversed: 'Self-love, disharmony, imbalance', emoji: '💕' },
  { name: 'The Chariot', number: 'VII', meaning: 'Control, willpower, success, determination', reversed: 'Self-discipline, opposition, lack of direction', emoji: '⚡' },
  { name: 'Strength', number: 'VIII', meaning: 'Courage, persuasion, influence, compassion', reversed: 'Inner strength, self-doubt, raw emotion', emoji: '🦁' },
  { name: 'The Hermit', number: 'IX', meaning: 'Soul searching, introspection, being alone', reversed: 'Isolation, loneliness, withdrawal', emoji: '🏔️' },
  { name: 'Wheel of Fortune', number: 'X', meaning: 'Good luck, karma, life cycles, destiny', reversed: 'Bad luck, resistance to change, breaking cycles', emoji: '🎡' },
  { name: 'The Star', number: 'XVII', meaning: 'Hope, faith, purpose, renewal, spirituality', reversed: 'Lack of faith, despair, disconnection', emoji: '⭐' },
  { name: 'The Moon', number: 'XVIII', meaning: 'Illusion, fear, anxiety, subconscious', reversed: 'Release of fear, repressed emotion', emoji: '🌕' },
  { name: 'The Sun', number: 'XIX', meaning: 'Positivity, fun, warmth, success, vitality', reversed: 'Inner child, feeling down, overly optimistic', emoji: '☀️' },
  { name: 'The World', number: 'XXI', meaning: 'Completion, integration, accomplishment', reversed: 'Seeking personal closure, short-cuts', emoji: '🌍' },
];

export default function DailyTarot() {
  const [revealed, setRevealed] = useState(false);
  const [selectedCard, setSelectedCard] = useState<typeof tarotCards[0] | null>(null);
  const [isReversed, setIsReversed] = useState(false);

  const drawCard = () => {
    const card = tarotCards[Math.floor(Math.random() * tarotCards.length)];
    const reversed = Math.random() > 0.7;
    setSelectedCard(card);
    setIsReversed(reversed);
    setRevealed(true);
  };

  const reset = () => {
    setRevealed(false);
    setSelectedCard(null);
  };

  return (
    <div className="glass rounded-2xl p-5 bg-gradient-to-br from-cosmic-gold/5 to-cosmic-purple/5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-star-white flex items-center gap-2">
          <Sparkles size={14} className="text-cosmic-gold" />
          Daily Tarot Pull
        </h3>
        {revealed && (
          <button onClick={reset} className="text-xs text-star-dim flex items-center gap-1 hover:text-star-white transition-colors">
            <RotateCcw size={12} />
            Draw again
          </button>
        )}
      </div>

      {!revealed ? (
        <div className="text-center py-4">
          <div className="inline-flex gap-2 mb-4">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className={`w-16 h-24 rounded-lg bg-gradient-to-br from-cosmic-purple/30 to-cosmic-blue/30 border border-cosmic-purple/20 flex items-center justify-center animate-float cursor-pointer hover:border-cosmic-purple/50 transition-colors ${
                  i === 0 ? 'delay-0' : i === 1 ? 'delay-300' : 'delay-600'
                }`}
                onClick={drawCard}
              >
                <span className="text-2xl">✨</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-star-dim">Tap a card to reveal your daily guidance</p>
        </div>
      ) : selectedCard && (
        <div className="animate-fade-in-up">
          <div className="flex items-start gap-4">
            <div className={`w-20 h-28 rounded-lg bg-gradient-to-br from-cosmic-gold/20 to-cosmic-purple/20 border border-cosmic-gold/30 flex flex-col items-center justify-center shrink-0 ${isReversed ? 'rotate-180' : ''}`}>
              <span className="text-3xl">{selectedCard.emoji}</span>
              <span className="text-[9px] text-cosmic-gold font-medium mt-1">{selectedCard.number}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-star-white">{selectedCard.name}</h4>
                {isReversed && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-cosmic-red/20 text-cosmic-red font-medium">Reversed</span>
                )}
              </div>
              <p className="text-xs text-star-dim mt-1 leading-relaxed">
                {isReversed ? selectedCard.reversed : selectedCard.meaning}
              </p>
              <div className="mt-3 bg-nebula-800/50 rounded-lg p-2.5">
                <p className="text-[11px] text-cosmic-gold italic">
                  Embrace the wisdom of {selectedCard.name}. {isReversed ? 'Reflect on inner challenges that need attention.' : 'Let this energy guide your day forward.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
