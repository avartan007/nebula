import { Heart } from 'lucide-react';

const affirmations: Record<string, string[]> = {
  Aries: [
    "I am a powerful force of nature, and I channel my energy with wisdom.",
    "My courage inspires others to find their own strength.",
    "I embrace new beginnings with an open heart and fearless spirit.",
  ],
  Taurus: [
    "I deserve abundance in all its forms — love, wealth, and peace.",
    "My patience is my superpower; good things come to those who believe.",
    "I am grounded, stable, and deeply connected to the earth.",
  ],
  Gemini: [
    "My curiosity is a gift that leads me to discover incredible things.",
    "I communicate with clarity, charm, and genuine connection.",
    "I embrace all facets of who I am — each one is beautiful.",
  ],
  Cancer: [
    "My sensitivity is my greatest strength — it connects me to the universe.",
    "I nurture myself with the same love I give to others.",
    "My home is my sanctuary, and I create peace wherever I go.",
  ],
  Leo: [
    "I was born to shine, and I give others permission to shine too.",
    "My creativity flows abundantly, and I express it boldly.",
    "I lead with love, generosity, and an open heart.",
  ],
  Virgo: [
    "I release the need for perfection and embrace my beautiful imperfections.",
    "My attention to detail is a gift — I use it to build extraordinary things.",
    "I am worthy of rest, play, and spontaneous joy.",
  ],
  Libra: [
    "I create harmony in my life through balanced choices and peaceful actions.",
    "My relationships are mirrors — I choose partners who reflect my highest self.",
    "Beauty surrounds me because I choose to see it everywhere.",
  ],
  Scorpio: [
    "I embrace transformation as the path to my most powerful self.",
    "My intensity is magnetic — I use it to create deep, meaningful connections.",
    "I release what no longer serves me and welcome rebirth.",
  ],
  Sagittarius: [
    "The entire world is my classroom, and life is the greatest adventure.",
    "My optimism is contagious — I spread hope wherever I go.",
    "I am free to explore, learn, and grow without limits.",
  ],
  Capricorn: [
    "I am building something extraordinary, one disciplined day at a time.",
    "My ambition is matched only by my integrity and perseverance.",
    "I deserve success, and I am worthy of the achievements I create.",
  ],
  Aquarius: [
    "My unique perspective is exactly what the world needs right now.",
    "I am a visionary, and my ideas have the power to change the world.",
    "I honor my individuality while staying connected to humanity.",
  ],
  Pisces: [
    "My intuition is a divine gift — I trust it completely.",
    "I create art, beauty, and magic in everything I touch.",
    "My dreams are visions of what's possible — I honor them.",
  ],
};

interface Props {
  sign: string;
}

export default function DailyAffirmation({ sign }: Props) {
  const signAffirmations = affirmations[sign] || affirmations.Aries;
  const today = new Date().getDate();
  const affirmation = signAffirmations[today % signAffirmations.length];

  return (
    <div className="glass rounded-2xl p-5 bg-gradient-to-br from-cosmic-pink/5 to-cosmic-purple/5 relative overflow-hidden">
      <div className="absolute top-2 right-2 opacity-10 text-6xl">✨</div>
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <Heart size={14} className="text-cosmic-pink" />
          <h3 className="text-sm font-semibold text-star-white">Daily Affirmation</h3>
        </div>
        <p className="text-sm text-star-dim italic leading-relaxed font-heading-combo">
          {affirmation}
        </p>
        <p className="text-[10px] text-star-dim/50 mt-3">
          Personalized for {sign} · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}
