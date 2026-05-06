import { motion } from 'framer-motion';

const rand = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

type SnowBackgroundProps = {
  flakeCount?: number;
  speed?: number;
};

export function SnowBackground({ flakeCount = 60, speed = 1 }: SnowBackgroundProps) {
  const safeSpeed = Math.max(0.2, speed);

  return (
    <div className="weather-scene snow-scene">
      <div className="snow-glow" />
      <div className="weather-fill">
        {Array.from({ length: flakeCount }, (_, i) => {
          const size = 2 + (i % 4);
          const sway = (rand(i * 3.1) - 0.5) * 44;
          const startY = -740 * rand(i * 6.9);
          return (
            <motion.span
              key={`snow-${i}`}
              className="snow-flake"
              style={{ left: `${rand(i * 7.4) * 100}%`, width: size, height: size, opacity: 0.4 + (i % 5) * 0.1 }}
              initial={{ y: startY }}
              animate={{ y: [startY, 760], x: [0, sway, 0] }}
              transition={{ duration: (3.2 + (i % 6) * 0.38) / safeSpeed, repeat: Infinity, ease: 'linear' }}
            />
          );
        })}
      </div>
    </div>
  );
}
