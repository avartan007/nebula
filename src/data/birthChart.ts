import { zodiacSigns, planets } from './zodiac';

export interface PlanetPlacement {
  planet: string;
  symbol: string;
  sign: string;
  signSymbol: string;
  degree: number;
  house: number;
  meaning: string;
  retrograde: boolean;
}

export interface BirthChartData {
  sunSign: string;
  moonSign: string;
  risingSign: string;
  placements: PlanetPlacement[];
  dominantElement: string;
  dominantModality: string;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function generateBirthChart(
  birthDate: string,
  birthTime: string,
  birthPlace: string
): BirthChartData {
  const seed = hashString(`${birthDate}-${birthTime}-${birthPlace}`);
  const rand = seededRandom(seed);

  const placements: PlanetPlacement[] = planets.map((planet) => {
    const signIndex = Math.floor(rand() * 12);
    const sign = zodiacSigns[signIndex];
    const degree = Math.floor(rand() * 30);
    const house = Math.floor(rand() * 12) + 1;
    const retrograde = planet.name !== 'Sun' && planet.name !== 'Moon' && rand() > 0.7;

    return {
      planet: planet.name,
      symbol: planet.symbol,
      sign: sign.name,
      signSymbol: sign.symbol,
      degree,
      house,
      meaning: planet.meaning,
      retrograde,
    };
  });

  const sunSign = placements[0].sign;
  const moonSign = placements[1].sign;

  const risingIndex = Math.floor(rand() * 12);
  const risingSign = zodiacSigns[risingIndex].name;

  // Calculate dominant element
  const elementCounts: Record<string, number> = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
  placements.forEach(p => {
    const sign = zodiacSigns.find(s => s.name === p.sign);
    if (sign) elementCounts[sign.element]++;
  });
  const dominantElement = Object.entries(elementCounts).sort((a, b) => b[1] - a[1])[0][0];

  // Calculate dominant modality
  const modalityCounts: Record<string, number> = { Cardinal: 0, Fixed: 0, Mutable: 0 };
  placements.forEach(p => {
    const sign = zodiacSigns.find(s => s.name === p.sign);
    if (sign) modalityCounts[sign.modality]++;
  });
  const dominantModality = Object.entries(modalityCounts).sort((a, b) => b[1] - a[1])[0][0];

  return {
    sunSign,
    moonSign,
    risingSign,
    placements,
    dominantElement,
    dominantModality,
  };
}

export function calculateCompatibility(
  chart1: BirthChartData,
  chart2: BirthChartData
): {
  overall: number;
  emotional: number;
  intellectual: number;
  physical: number;
  spiritual: number;
  strengths: string[];
  challenges: string[];
  advice: string;
} {
  const seed = hashString(`${chart1.sunSign}-${chart2.sunSign}-${chart1.moonSign}-${chart2.moonSign}`);
  const rand = seededRandom(seed);

  const sign1 = zodiacSigns.find(s => s.name === chart1.sunSign)!;
  const sign2 = zodiacSigns.find(s => s.name === chart2.sunSign)!;

  // Base compatibility from element matching
  let baseScore = 60;
  if (sign1.element === sign2.element) baseScore += 15;
  if (sign1.compatibility.includes(chart2.sunSign)) baseScore += 15;
  if (sign2.compatibility.includes(chart1.sunSign)) baseScore += 10;

  // Moon sign compatibility
  const moonSign1 = zodiacSigns.find(s => s.name === chart1.moonSign);
  const moonSign2 = zodiacSigns.find(s => s.name === chart2.moonSign);
  if (moonSign1 && moonSign2 && moonSign1.element === moonSign2.element) baseScore += 5;

  const overall = Math.min(98, Math.max(42, baseScore + Math.floor(rand() * 10 - 5)));
  const emotional = Math.min(99, Math.max(35, overall + Math.floor(rand() * 20 - 10)));
  const intellectual = Math.min(99, Math.max(35, overall + Math.floor(rand() * 20 - 10)));
  const physical = Math.min(99, Math.max(35, overall + Math.floor(rand() * 20 - 10)));
  const spiritual = Math.min(99, Math.max(35, overall + Math.floor(rand() * 20 - 10)));

  const allStrengths = [
    `${chart1.sunSign}'s ${sign1.traits[0].toLowerCase()} nature complements ${chart2.sunSign}'s ${sign2.traits[1].toLowerCase()} energy`,
    `Both share a deep appreciation for ${sign1.element === 'Fire' || sign2.element === 'Fire' ? 'passion and excitement' : sign1.element === 'Earth' || sign2.element === 'Earth' ? 'stability and growth' : sign1.element === 'Air' || sign2.element === 'Air' ? 'intellectual stimulation' : 'emotional depth'}`,
    `Moon signs suggest strong emotional understanding and intuitive connection`,
    `The rising sign combination creates magnetic physical attraction`,
    `Shared values around ${rand() > 0.5 ? 'family and security' : 'adventure and growth'} create lasting bonds`,
  ];

  const allChallenges = [
    `${chart1.sunSign}'s need for ${sign1.traits[0].toLowerCase()} may conflict with ${chart2.sunSign}'s desire for ${sign2.traits[2].toLowerCase()} expression`,
    `Communication styles may differ — patience and active listening are key`,
    `Different approaches to ${rand() > 0.5 ? 'financial decisions' : 'social commitments'} require compromise`,
    `Emotional processing speeds may vary — give each other space when needed`,
  ];

  const strengths = allStrengths.slice(0, 3);
  const challenges = allChallenges.slice(0, 2);

  const adviceOptions = [
    `Focus on what unites you rather than what divides you. Your ${sign1.element}-${sign2.element} combination has the potential for extraordinary growth when both partners honor each other's nature.`,
    `This cosmic pairing thrives on mutual respect and shared adventures. Schedule regular quality time and don't forget to celebrate your differences — they're what make your relationship rich.`,
    `Your souls chose each other for a reason. Trust the cosmic blueprint and focus on building a foundation of trust, communication, and genuine appreciation for each other's unique gifts.`,
  ];

  const advice = adviceOptions[Math.floor(rand() * adviceOptions.length)];

  return { overall, emotional, intellectual, physical, spiritual, strengths, challenges, advice };
}
