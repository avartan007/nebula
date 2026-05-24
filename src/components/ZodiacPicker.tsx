import { zodiacSigns } from '../data/zodiac';

interface Props {
  selected: string;
  onSelect: (sign: string) => void;
}

export default function ZodiacPicker({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-2 px-1">
      {zodiacSigns.map(sign => {
        const isActive = selected === sign.name;
        return (
          <button
            key={sign.name}
            onClick={() => onSelect(sign.name)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 shrink-0 ${
              isActive
                ? 'glass border-cosmic-purple/50 shadow-lg shadow-cosmic-purple/20'
                : 'hover:bg-nebula-700/50'
            }`}
          >
            <span className={`text-xl transition-transform duration-300 ${isActive ? 'scale-125' : ''}`}>
              {sign.symbol}
            </span>
            <span className={`text-[10px] font-medium ${isActive ? 'text-cosmic-purple' : 'text-star-dim'}`}>
              {sign.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
