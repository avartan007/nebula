import { Sparkles, Clock, Compass, Gem, Palette, Hash } from 'lucide-react';

interface Props {
  sign: string;
}

function getLuckyItems(sign: string) {
  const today = new Date();
  const seed = today.getDate() + today.getMonth() * 31 + sign.charCodeAt(0);

  const times = ['6:00 AM', '7:30 AM', '9:00 AM', '11:11 AM', '2:22 PM', '4:44 PM', '6:00 PM', '8:30 PM', '10:00 PM'];
  const directions = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];
  const crystals = ['Amethyst', 'Rose Quartz', 'Citrine', 'Clear Quartz', 'Tiger Eye', 'Moonstone', 'Obsidian', 'Labradorite', 'Lapis Lazuli', 'Carnelian'];
  const colors = ['Royal Purple', 'Emerald Green', 'Ocean Blue', 'Sunset Orange', 'Rose Pink', 'Midnight Black', 'Gold', 'Silver', 'Coral Red', 'Turquoise'];
  const activities = ['Meditation', 'Journaling', 'Nature walk', 'Creative project', 'Deep conversation', 'Solo time', 'Social gathering', 'Learning something new'];

  return {
    luckyTime: times[seed % times.length],
    luckyDirection: directions[seed % directions.length],
    luckyCrystal: crystals[seed % crystals.length],
    luckyColor: colors[seed % colors.length],
    luckyNumber: ((seed * 7) % 33) + 1,
    luckyNumber2: ((seed * 13) % 99) + 1,
    recommendedActivity: activities[seed % activities.length],
  };
}

export default function LuckyItems({ sign }: Props) {
  const items = getLuckyItems(sign);

  const luckyData = [
    { label: 'Lucky Time', value: items.luckyTime, icon: Clock, color: 'text-cosmic-blue' },
    { label: 'Direction', value: items.luckyDirection, icon: Compass, color: 'text-cosmic-green' },
    { label: 'Crystal', value: items.luckyCrystal, icon: Gem, color: 'text-cosmic-purple' },
    { label: 'Color', value: items.luckyColor, icon: Palette, color: 'text-cosmic-pink' },
    { label: 'Numbers', value: `${items.luckyNumber}, ${items.luckyNumber2}`, icon: Hash, color: 'text-cosmic-gold' },
  ];

  return (
    <div className="glass rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-star-white mb-4 flex items-center gap-2">
        <Sparkles size={14} className="text-cosmic-gold" />
        Today&apos;s Lucky Elements
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {luckyData.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass-light rounded-xl p-3 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg bg-nebula-700/50 flex items-center justify-center ${color}`}>
              <Icon size={14} />
            </div>
            <div>
              <p className="text-[10px] text-star-dim uppercase tracking-wider">{label}</p>
              <p className="text-xs font-medium text-star-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 glass-light rounded-xl p-3">
        <p className="text-[10px] text-star-dim uppercase tracking-wider mb-1">✨ Today&apos;s Focus</p>
        <p className="text-sm text-star-white">{items.recommendedActivity}</p>
        <p className="text-xs text-star-dim mt-1">The stars suggest this activity will bring positive energy today.</p>
      </div>
    </div>
  );
}
