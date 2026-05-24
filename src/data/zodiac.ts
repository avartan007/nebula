export interface ZodiacSign {
  name: string;
  symbol: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  rulingPlanet: string;
  traits: string[];
  color: string;
  luckyNumbers: number[];
  compatibility: string[];
  description: string;
}

export const zodiacSigns: ZodiacSign[] = [
  {
    name: 'Aries',
    symbol: '♈',
    dates: 'Mar 21 – Apr 19',
    element: 'Fire',
    modality: 'Cardinal',
    rulingPlanet: 'Mars',
    traits: ['Bold', 'Ambitious', 'Energetic', 'Pioneering'],
    color: '#ef4444',
    luckyNumbers: [1, 9, 17],
    compatibility: ['Leo', 'Sagittarius', 'Gemini', 'Aquarius'],
    description: 'Aries is the first sign of the zodiac, and that\'s pretty much how those born under this sign see themselves: first. Aries are the leaders of the pack, first in line to get things going.'
  },
  {
    name: 'Taurus',
    symbol: '♉',
    dates: 'Apr 20 – May 20',
    element: 'Earth',
    modality: 'Fixed',
    rulingPlanet: 'Venus',
    traits: ['Reliable', 'Patient', 'Devoted', 'Sensual'],
    color: '#22c55e',
    luckyNumbers: [2, 6, 14],
    compatibility: ['Virgo', 'Capricorn', 'Cancer', 'Pisces'],
    description: 'Taurus is an earth sign represented by the bull. Like their celestial spirit animal, Taureans enjoy relaxing in serene, bucolic environments, surrounded by soft sounds, soothing aromas, and succulent flavors.'
  },
  {
    name: 'Gemini',
    symbol: '♊',
    dates: 'May 21 – Jun 20',
    element: 'Air',
    modality: 'Mutable',
    rulingPlanet: 'Mercury',
    traits: ['Versatile', 'Curious', 'Expressive', 'Quick-witted'],
    color: '#eab308',
    luckyNumbers: [3, 5, 11],
    compatibility: ['Libra', 'Aquarius', 'Aries', 'Leo'],
    description: 'Gemini is represented by the twins. Appropriately, this air sign is all about duality. Gemini is spontaneous, playful, and endlessly curious, with a passion for socializing.'
  },
  {
    name: 'Cancer',
    symbol: '♋',
    dates: 'Jun 21 – Jul 22',
    element: 'Water',
    modality: 'Cardinal',
    rulingPlanet: 'Moon',
    traits: ['Intuitive', 'Nurturing', 'Protective', 'Emotional'],
    color: '#94a3b8',
    luckyNumbers: [4, 7, 13],
    compatibility: ['Scorpio', 'Pisces', 'Taurus', 'Virgo'],
    description: 'Cancer is a cardinal water sign. Represented by the crab, Cancer seamlessly weaves between the sea and shore, representing Cancer\'s ability to exist in both emotional and material realms.'
  },
  {
    name: 'Leo',
    symbol: '♌',
    dates: 'Jul 23 – Aug 22',
    element: 'Fire',
    modality: 'Fixed',
    rulingPlanet: 'Sun',
    traits: ['Dramatic', 'Creative', 'Confident', 'Generous'],
    color: '#f97316',
    luckyNumbers: [1, 5, 19],
    compatibility: ['Aries', 'Sagittarius', 'Gemini', 'Libra'],
    description: 'Leo is represented by the lion, and these spirited fire signs are the kings and queens of the celestial jungle. They\'re delighted to embrace their royal status: vivacious, theatrical, and passionate.'
  },
  {
    name: 'Virgo',
    symbol: '♍',
    dates: 'Aug 23 – Sep 22',
    element: 'Earth',
    modality: 'Mutable',
    rulingPlanet: 'Mercury',
    traits: ['Analytical', 'Practical', 'Diligent', 'Modest'],
    color: '#84cc16',
    luckyNumbers: [5, 14, 23],
    compatibility: ['Taurus', 'Capricorn', 'Cancer', 'Scorpio'],
    description: 'Virgo is an earth sign historically represented by the goddess of wheat and agriculture. Virgos are logical, practical, and systematic in their approach to life.'
  },
  {
    name: 'Libra',
    symbol: '♎',
    dates: 'Sep 23 – Oct 22',
    element: 'Air',
    modality: 'Cardinal',
    rulingPlanet: 'Venus',
    traits: ['Diplomatic', 'Harmonious', 'Social', 'Fair-minded'],
    color: '#ec4899',
    luckyNumbers: [6, 15, 24],
    compatibility: ['Gemini', 'Aquarius', 'Leo', 'Sagittarius'],
    description: 'Libra is an air sign represented by the scales, an association that reflects Libra\'s fixation on balance and harmony. Libra is obsessed with symmetry and strives to create equilibrium in all areas of life.'
  },
  {
    name: 'Scorpio',
    symbol: '♏',
    dates: 'Oct 23 – Nov 21',
    element: 'Water',
    modality: 'Fixed',
    rulingPlanet: 'Pluto',
    traits: ['Passionate', 'Resourceful', 'Magnetic', 'Determined'],
    color: '#dc2626',
    luckyNumbers: [8, 11, 22],
    compatibility: ['Cancer', 'Pisces', 'Virgo', 'Capricorn'],
    description: 'Scorpio is one of the most misunderstood signs of the zodiac. Because of its incredible passion and power, Scorpio is often mistaken for a fire sign. In fact, Scorpio is a water sign that derives its strength from the psychic, emotional realm.'
  },
  {
    name: 'Sagittarius',
    symbol: '♐',
    dates: 'Nov 22 – Dec 21',
    element: 'Fire',
    modality: 'Mutable',
    rulingPlanet: 'Jupiter',
    traits: ['Adventurous', 'Optimistic', 'Philosophical', 'Free-spirited'],
    color: '#8b5cf6',
    luckyNumbers: [3, 9, 21],
    compatibility: ['Aries', 'Leo', 'Libra', 'Aquarius'],
    description: 'Sagittarius is the last fire sign of the zodiac. Represented by the archer, Sagittarians are always on a quest for knowledge. They launch their many pursuits like blazing arrows, chasing after geographical, intellectual, and spiritual adventures.'
  },
  {
    name: 'Capricorn',
    symbol: '♑',
    dates: 'Dec 22 – Jan 19',
    element: 'Earth',
    modality: 'Cardinal',
    rulingPlanet: 'Saturn',
    traits: ['Disciplined', 'Ambitious', 'Responsible', 'Pragmatic'],
    color: '#6b7280',
    luckyNumbers: [4, 8, 22],
    compatibility: ['Taurus', 'Virgo', 'Scorpio', 'Pisces'],
    description: 'Capricorn is the last earth sign of the zodiac. Represented by the sea goat, Capricorn navigates both the material and emotional realms with steadfast determination and unwavering focus.'
  },
  {
    name: 'Aquarius',
    symbol: '♒',
    dates: 'Jan 20 – Feb 18',
    element: 'Air',
    modality: 'Fixed',
    rulingPlanet: 'Uranus',
    traits: ['Progressive', 'Independent', 'Humanitarian', 'Innovative'],
    color: '#06b6d4',
    luckyNumbers: [4, 7, 11],
    compatibility: ['Gemini', 'Libra', 'Aries', 'Sagittarius'],
    description: 'Aquarius is the most humanitarian astrological sign. Despite the "aqua" in its name, Aquarius is actually the last air sign of the zodiac. Innovative, progressive, and shamelessly revolutionary.'
  },
  {
    name: 'Pisces',
    symbol: '♓',
    dates: 'Feb 19 – Mar 20',
    element: 'Water',
    modality: 'Mutable',
    rulingPlanet: 'Neptune',
    traits: ['Intuitive', 'Compassionate', 'Artistic', 'Dreamy'],
    color: '#6366f1',
    luckyNumbers: [3, 7, 12],
    compatibility: ['Cancer', 'Scorpio', 'Taurus', 'Capricorn'],
    description: 'Pisces is the last constellation of the zodiac. Pisces, a water sign, is the most intuitive, sensitive, and empathetic sign of the entire zodiac — and that\'s because it\'s the last of the last.'
  }
];

export const planets = [
  { name: 'Sun', symbol: '☉', meaning: 'Core identity, ego, vitality' },
  { name: 'Moon', symbol: '☽', meaning: 'Emotions, instincts, inner self' },
  { name: 'Mercury', symbol: '☿', meaning: 'Communication, intellect, reasoning' },
  { name: 'Venus', symbol: '♀', meaning: 'Love, beauty, values, pleasure' },
  { name: 'Mars', symbol: '♂', meaning: 'Action, desire, energy, aggression' },
  { name: 'Jupiter', symbol: '♃', meaning: 'Growth, expansion, luck, wisdom' },
  { name: 'Saturn', symbol: '♄', meaning: 'Discipline, responsibility, structure' },
  { name: 'Uranus', symbol: '♅', meaning: 'Innovation, rebellion, sudden change' },
  { name: 'Neptune', symbol: '♆', meaning: 'Imagination, spirituality, illusion' },
  { name: 'Pluto', symbol: '♇', meaning: 'Transformation, power, regeneration' },
];

export const houses = [
  { number: 1, name: 'House of Self', meaning: 'Identity, appearance, first impressions' },
  { number: 2, name: 'House of Value', meaning: 'Money, possessions, self-worth' },
  { number: 3, name: 'House of Communication', meaning: 'Learning, siblings, short trips' },
  { number: 4, name: 'House of Home', meaning: 'Family, roots, emotional foundation' },
  { number: 5, name: 'House of Pleasure', meaning: 'Creativity, romance, children' },
  { number: 6, name: 'House of Health', meaning: 'Daily routine, wellness, service' },
  { number: 7, name: 'House of Partnership', meaning: 'Relationships, marriage, contracts' },
  { number: 8, name: 'House of Transformation', meaning: 'Death, rebirth, shared resources' },
  { number: 9, name: 'House of Philosophy', meaning: 'Travel, higher learning, beliefs' },
  { number: 10, name: 'House of Career', meaning: 'Ambition, public image, achievements' },
  { number: 11, name: 'House of Friendship', meaning: 'Community, hopes, social networks' },
  { number: 12, name: 'House of Unconscious', meaning: 'Hidden self, karma, spirituality' },
];

export const aspects = [
  { name: 'Conjunction', symbol: '☌', angle: 0, meaning: 'Fusion of energies', nature: 'neutral' },
  { name: 'Sextile', symbol: '⚹', angle: 60, meaning: 'Harmonious opportunity', nature: 'positive' },
  { name: 'Square', symbol: '□', angle: 90, meaning: 'Tension and challenge', nature: 'challenging' },
  { name: 'Trine', symbol: '△', angle: 120, meaning: 'Natural harmony and flow', nature: 'positive' },
  { name: 'Opposition', symbol: '☍', angle: 180, meaning: 'Polarity and awareness', nature: 'challenging' },
];

export function getZodiacFromDate(month: number, day: number): ZodiacSign {
  const signs = zodiacSigns;
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return signs[0];
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return signs[1];
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return signs[2];
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return signs[3];
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return signs[4];
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return signs[5];
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return signs[6];
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return signs[7];
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return signs[8];
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return signs[9];
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return signs[10];
  return signs[11];
}

export function getElementColor(element: string): string {
  switch (element) {
    case 'Fire': return '#ef4444';
    case 'Earth': return '#22c55e';
    case 'Air': return '#60a5fa';
    case 'Water': return '#6366f1';
    default: return '#8b5cf6';
  }
}
