import { motion } from 'framer-motion';

const rand = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

type MeteorShowerBackgroundProps = {
  starCount?: number;
  meteorCount?: number;
  speed?: number;
};

export function MeteorShowerBackground({ starCount = 56, meteorCount = 12, speed = 1 }: MeteorShowerBackgroundProps) {
  const safeSpeed = Math.max(0.2, speed);

  return (
    <div className="weather-scene meteor-scene">
      <div className="weather-fill">
        {Array.from({ length: starCount }, (_, i) => (
          <motion.span
            key={`star-${i}`}
            className="meteor-star"
            style={{ left: `${rand(i * 3.7) * 100}%`, top: `${rand(i * 8.4) * 72}%` }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: (2 + (i % 5)) / safeSpeed, repeat: Infinity, delay: (i % 9) * 0.13 }}
          />
        ))}

        {Array.from({ length: meteorCount }, (_, i) => (
          <motion.div
            key={`meteor-${i}`}
            className="meteor-streak"
            style={{ left: `${-18 + (i % 4) * 30}%`, top: `${(i * 8) % 74}%` }}
            initial={{ y: -280, opacity: 0 }}
            animate={{ y: 760, opacity: [0, 1, 0.85, 0], scaleY: [0.8, 1, 1, 0.9] }}
            transition={{ duration: (2.3 + (i % 3) * 0.35) / safeSpeed, repeat: Infinity, delay: i * 0.55 }}
          >
            <div className="meteor-tail" />
            <div className="meteor-core-line" />
            <div className="meteor-head" />
            <div className="meteor-sparks">
              {[0, 1, 2].map(j => {
                const leftPct = rand(i * 100 + j * 7) * 100;
                const drift = (rand(i * 1000 + j * 13) - 0.5) * 40;
                return (
                  <motion.span
                    key={`spark-${i}-${j}`}
                    className="meteor-spark"
                    style={{ left: `${leftPct}%`, bottom: `${j * 30}%` }}
                    animate={{ opacity: [1, 0], y: [0, -20], x: [0, drift] }}
                    transition={{ duration: 0.8 / safeSpeed, repeat: Infinity, delay: i * 0.55 }}
                  />
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
