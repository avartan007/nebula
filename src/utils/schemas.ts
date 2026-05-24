export type PlanetPlacement = {
  planet: string;
  symbol: string;
  sign: string;
  signSymbol: string;
  degree: number;
  house: number;
  meaning: string;
  retrograde: boolean;
};

export type BirthChartData = {
  sunSign: string;
  moonSign: string;
  risingSign: string;
  placements: PlanetPlacement[];
  dominantElement: string;
  dominantModality: string;
};

function isPlanetPlacement(obj: unknown): obj is PlanetPlacement {
  if (!obj || typeof obj !== 'object') return false;
  const o = obj as Record<string, unknown>;
  return (
    typeof o.planet === 'string' &&
    typeof o.symbol === 'string' &&
    typeof o.sign === 'string' &&
    typeof o.signSymbol === 'string' &&
    typeof o.degree === 'number' &&
    typeof o.house === 'number' &&
    typeof o.meaning === 'string' &&
    typeof o.retrograde === 'boolean'
  );
}

export function parseBirthChart(data: unknown): BirthChartData | null {
  if (!data || typeof data !== 'object') return null;
  const d = data as Record<string, unknown>;
  if (
    typeof d.sunSign !== 'string' ||
    typeof d.moonSign !== 'string' ||
    typeof d.risingSign !== 'string' ||
    !Array.isArray(d.placements) ||
    typeof d.dominantElement !== 'string' ||
    typeof d.dominantModality !== 'string'
  ) {
    return null;
  }

  const placements: PlanetPlacement[] = [];
  for (const p of d.placements) {
    if (!isPlanetPlacement(p)) return null;
    placements.push(p);
  }

  return {
    sunSign: d.sunSign,
    moonSign: d.moonSign,
    risingSign: d.risingSign,
    placements,
    dominantElement: d.dominantElement,
    dominantModality: d.dominantModality,
  };
}
