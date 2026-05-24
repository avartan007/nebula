import { zodiacSigns } from '../data/zodiac';
import type { BirthChartData } from '../data/birthChart';

interface Props {
  chart: BirthChartData;
  size?: number;
}

export default function BirthChartWheel({ chart, size = 380 }: Props) {
  const center = size / 2;
  const outerR = size / 2 - 10;
  const zodiacR = outerR - 30;
  const innerR = zodiacR - 25;
  const planetR = innerR - 30;
  const coreR = planetR - 25;

  const getPoint = (angle: number, r: number) => ({
    x: center + r * Math.cos((angle - 90) * (Math.PI / 180)),
    y: center + r * Math.sin((angle - 90) * (Math.PI / 180)),
  });

  const elementColors: Record<string, string> = {
    Fire: '#ef4444',
    Earth: '#22c55e',
    Air: '#60a5fa',
    Water: '#818cf8',
  };

  return (
    <div className="flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <radialGradient id="chartBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(30,20,60,0.9)" />
            <stop offset="100%" stopColor="rgba(10,10,26,0.95)" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowStrong">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circle */}
        <circle cx={center} cy={center} r={outerR} fill="url(#chartBg)" stroke="rgba(120,120,180,0.2)" strokeWidth="1" />

        {/* Outer zodiac ring */}
        <circle cx={center} cy={center} r={outerR} fill="none" stroke="rgba(120,120,180,0.3)" strokeWidth="1" />
        <circle cx={center} cy={center} r={zodiacR} fill="none" stroke="rgba(120,120,180,0.2)" strokeWidth="1" />

        {/* Zodiac sign segments */}
        {zodiacSigns.map((sign, i) => {
          const startAngle = i * 30;
          const midAngle = startAngle + 15;
          const endAngle = startAngle + 30;

          const lineStart = getPoint(startAngle, zodiacR);
          const lineEnd = getPoint(startAngle, outerR);
          const labelPos = getPoint(midAngle, (outerR + zodiacR) / 2);

          const isActive = chart.placements.some(p => p.sign === sign.name);
          const elColor = elementColors[sign.element];

          return (
            <g key={sign.name}>
              <line
                x1={lineStart.x} y1={lineStart.y}
                x2={lineEnd.x} y2={lineEnd.y}
                stroke="rgba(120,120,180,0.15)"
                strokeWidth="0.5"
              />
              {/* Colored arc for element */}
              <path
                d={(() => {
                  const a1 = (startAngle - 90) * (Math.PI / 180);
                  const a2 = (endAngle - 90) * (Math.PI / 180);
                  const r1 = outerR;
                  const r2 = outerR - 3;
                  return `M ${center + r1 * Math.cos(a1)} ${center + r1 * Math.sin(a1)}
                    A ${r1} ${r1} 0 0 1 ${center + r1 * Math.cos(a2)} ${center + r1 * Math.sin(a2)}
                    L ${center + r2 * Math.cos(a2)} ${center + r2 * Math.sin(a2)}
                    A ${r2} ${r2} 0 0 0 ${center + r2 * Math.cos(a1)} ${center + r2 * Math.sin(a1)} Z`;
                })()}
                fill={elColor}
                opacity={isActive ? 0.7 : 0.25}
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isActive ? '#fff' : 'rgba(180,180,220,0.6)'}
                fontSize="13"
                fontWeight={isActive ? '600' : '400'}
              >
                {sign.symbol}
              </text>
            </g>
          );
        })}

        {/* Inner circle */}
        <circle cx={center} cy={center} r={innerR} fill="none" stroke="rgba(120,120,180,0.15)" strokeWidth="0.5" />

        {/* House lines */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          const start = getPoint(angle, coreR);
          const end = getPoint(angle, innerR);
          return (
            <line key={`house-${i}`}
              x1={start.x} y1={start.y}
              x2={end.x} y2={end.y}
              stroke="rgba(120,120,180,0.1)"
              strokeWidth="0.5"
              strokeDasharray="3,3"
            />
          );
        })}

        {/* House numbers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const midAngle = i * 30 + 15;
          const pos = getPoint(midAngle, innerR - 12);
          return (
            <text key={`hnum-${i}`}
              x={pos.x} y={pos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="rgba(150,150,200,0.4)"
              fontSize="8"
            >
              {i + 1}
            </text>
          );
        })}

        {/* Planet placements */}
        {chart.placements.map((placement) => {
          const signIdx = zodiacSigns.findIndex(s => s.name === placement.sign);
          const angle = signIdx * 30 + (placement.degree / 30) * 30;
          const pos = getPoint(angle, planetR);
          const sign = zodiacSigns[signIdx];
          const color = elementColors[sign?.element || 'Air'];

          return (
            <g key={placement.planet} filter="url(#glow)">
              <circle cx={pos.x} cy={pos.y} r="12" fill="rgba(10,10,26,0.8)" stroke={color} strokeWidth="1" opacity="0.9" />
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={color}
                fontSize="11"
                fontWeight="bold"
              >
                {placement.symbol}
              </text>
              {placement.retrograde && (
                <text
                  x={pos.x + 10}
                  y={pos.y - 8}
                  fill="#f59e0b"
                  fontSize="7"
                  fontWeight="bold"
                >
                  R
                </text>
              )}
            </g>
          );
        })}

        {/* Center decoration */}
        <circle cx={center} cy={center} r={coreR} fill="rgba(20,15,40,0.9)" stroke="rgba(124,58,237,0.3)" strokeWidth="1" />
        <circle cx={center} cy={center} r={coreR - 5} fill="none" stroke="rgba(124,58,237,0.15)" strokeWidth="0.5" />
        
        {/* Center info */}
        <text x={center} y={center - 18} textAnchor="middle" fill="#c084fc" fontSize="10" fontWeight="600">
          ☉ {chart.sunSign}
        </text>
        <text x={center} y={center} textAnchor="middle" fill="#94a3b8" fontSize="9">
          ☽ {chart.moonSign}
        </text>
        <text x={center} y={center + 18} textAnchor="middle" fill="#60a5fa" fontSize="9">
          ASC {chart.risingSign}
        </text>
      </svg>
    </div>
  );
}
