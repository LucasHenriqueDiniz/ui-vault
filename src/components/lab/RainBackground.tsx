import { motion } from 'framer-motion';

const rand = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

type RainBackgroundProps = {
  dropCount?: number;
  speed?: number;
};

export function RainBackground({ dropCount = 48, speed = 1 }: RainBackgroundProps) {
  const safeSpeed = Math.max(0.2, speed);
  const farCount = Math.max(8, Math.round(dropCount * 0.38));

  return (
    <div className="weather-scene rain-scene">
      <div className="rain-cloud" />
      <div className="rain-vignette" />
      <div className="weather-fill">
        {Array.from({ length: dropCount }, (_, i) => {
          const h = 42 + (i % 6) * 10;
          const startY = -720 * rand(120 + i * 5.1);
          return (
            <motion.span
              key={`rain-${i}`}
              className="rain-drop"
              style={{ left: `${rand(i * 4.2) * 100}%`, height: h, opacity: 0.2 + (i % 4) * 0.14 }}
              initial={{ y: startY }}
              animate={{ y: [startY, 720] }}
              transition={{ duration: (1.05 + (i % 5) * 0.17) / safeSpeed, repeat: Infinity, ease: 'linear' }}
            />
          );
        })}

        {Array.from({ length: farCount }, (_, i) => {
          const startY = -720 * rand(880 + i * 3.4);
          return (
            <motion.span
              key={`rain-far-${i}`}
              className="rain-drop rain-drop-far"
              style={{ left: `${rand(500 + i * 9.3) * 100}%`, height: 28 + (i % 4) * 8 }}
              initial={{ y: startY }}
              animate={{ y: [startY, 720] }}
              transition={{ duration: (1.6 + (i % 4) * 0.2) / safeSpeed, repeat: Infinity, ease: 'linear' }}
            />
          );
        })}
      </div>
    </div>
  );
}
