import { motion } from 'framer-motion';
import { useId } from 'react';

const rand = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const rainbowColors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7'];

type RainbowBackgroundProps = {
  sparkleCount?: number;
  cloudCount?: number;
  speed?: number;
};

export function RainbowBackground({ sparkleCount = 24, cloudCount = 10, speed = 1 }: RainbowBackgroundProps) {
  const safeSpeed = Math.max(0.2, speed);
  const id = useId().replace(/:/g, '');
  const glowId = `rb-glow-${id}`;
  const highlightId = `rb-highlight-${id}`;
  const cx = 500;
  const cy = 545;
  const baseR = 465;
  const bandW = 18;
  const gap = 3;

  return (
    <div className="weather-scene rainbow-scene">
      <div className="rainbow-glow rainbow-glow-left" />
      <div className="rainbow-glow rainbow-glow-mid" />
      <div className="weather-fill">
        <svg className="rainbow-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden>
          <defs>
            <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.85 0" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id={highlightId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.55)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>

          <path
            d={`M ${cx - (baseR + 8)} ${cy} A ${baseR + 8} ${baseR + 8} 0 0 1 ${cx + (baseR + 8)} ${cy}`}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth={bandW * 2.2}
            strokeLinecap="round"
            filter={`url(#${glowId})`}
            opacity={0.65}
          />

          <g style={{ mixBlendMode: 'screen' }} filter={`url(#${glowId})`}>
            {rainbowColors.map((color, i) => {
              const r = baseR - i * (bandW + gap);
              return (
                <path
                  key={color}
                  d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={bandW}
                  strokeLinecap="round"
                  opacity={0.9}
                />
              );
            })}
            <path
              d={`M ${cx - (baseR - 1.5 * (bandW + gap))} ${cy} A ${baseR - 1.5 * (bandW + gap)} ${baseR - 1.5 * (bandW + gap)} 0 0 1 ${cx + (baseR - 1.5 * (bandW + gap))} ${cy}`}
              fill="none"
              stroke={`url(#${highlightId})`}
              strokeWidth={10}
              strokeLinecap="round"
              opacity={0.55}
            />
          </g>
        </svg>

        <div className="rainbow-clouds">
          {Array.from({ length: cloudCount }, (_, i) => {
            const left = rand(900 + i * 17) * 110 - 5;
            const size = 120 + (i % 4) * 55;
            const top = 30 + (i % 3) * 20;
            const drift = (rand(1337 + i * 9) - 0.5) * 24;
            return (
              <motion.div
                key={`cloud-${i}`}
                className="rainbow-cloud"
                style={{ width: size, height: size, left: `${left}%`, top }}
                animate={{ x: [0, drift, 0], opacity: [0.55, 0.8, 0.6] }}
                transition={{ duration: (8 + (i % 4)) / safeSpeed, repeat: Infinity, ease: 'easeInOut' }}
              />
            );
          })}
        </div>

        {Array.from({ length: sparkleCount }, (_, i) => (
          <motion.span
            key={`spark-${i}`}
            className="rainbow-spark"
            style={{ left: `${rand(910 + i * 7) * 100}%`, top: `${8 + rand(1200 + i * 11) * 62}%` }}
            animate={{ y: [0, -10, 0], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: (2.6 + (i % 4) * 0.6) / safeSpeed, repeat: Infinity, delay: rand(1500 + i * 13) * 2.4 }}
          />
        ))}
        <div className="rainbow-overlay" />
      </div>
    </div>
  );
}
