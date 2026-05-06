import { motion } from 'framer-motion';

const rand = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

type StarrySkyBackgroundProps = {
  starCount?: number;
  speed?: number;
};

export function StarrySkyBackground({ starCount = 90, speed = 1 }: StarrySkyBackgroundProps) {
  const safeSpeed = Math.max(0.2, speed);

  return (
    <div className="weather-scene starry-scene">
      <div className="starry-nebula starry-nebula-a" />
      <div className="starry-nebula starry-nebula-b" />
      <div className="weather-fill">
        {Array.from({ length: starCount }, (_, i) => (
          <motion.span
            key={`starry-${i}`}
            className="starry-star"
            style={{ left: `${rand(i * 9.1) * 100}%`, top: `${rand(i * 4.6) * 84}%`, width: 1 + (i % 3), height: 1 + (i % 3) }}
            animate={{ opacity: [0.16, 0.95, 0.2] }}
            transition={{ duration: (2.2 + (i % 5)) / safeSpeed, repeat: Infinity, delay: rand(i * 7.7) * 2.3 }}
          />
        ))}
      </div>
    </div>
  );
}
