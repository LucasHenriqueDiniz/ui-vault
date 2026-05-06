import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Star } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

function formatNumber(num: number, formatted: boolean): { number: string[]; unit: string } {
  if (formatted) {
    if (num < 1000) return { number: [num.toString()], unit: '' };
    const units = ['k', 'M', 'B', 'T'];
    let unitIndex = 0;
    let n = num;
    while (n >= 1000 && unitIndex < units.length) {
      n /= 1000;
      unitIndex++;
    }
    const rounded = n < 10 ? Math.round(n * 10) / 10 : Math.round(n);
    const value = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
    return { number: [value], unit: units[unitIndex - 1] ?? '' };
  }
  return { number: num.toLocaleString('en-US').split(','), unit: '' };
}

type GitHubStarsProps = {
  username: string;
  repo: string;
  stars: number;
  formatted?: boolean;
  inView?: boolean;
  showStar?: boolean;
  showIcon?: boolean;
  animation?: 'spring' | 'slide' | 'fade' | 'none';
};

function SlidingDigit({ digit, animation }: { digit: number; animation: 'spring' | 'slide' | 'fade' | 'none' }) {
  const targetY = `-${digit * 1.05}em`;
  const transition = animation === 'spring'
    ? { type: 'spring' as const, stiffness: 150, damping: 20 }
    : { duration: 0.2 };

  const initial =
    animation === 'none'
      ? { y: targetY }
      : animation === 'fade'
        ? { y: targetY, opacity: 0 }
        : { y: '-100%' };

  const animate =
    animation === 'fade'
      ? { y: targetY, opacity: 1 }
      : { y: targetY, opacity: 1 };

  return (
    <div className="sliding-digit">
      <motion.div
        className="sliding-digit-inner"
        initial={initial}
        animate={animate}
        transition={transition}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => (
          <span key={d} className="sliding-digit-item">{d}</span>
        ))}
      </motion.div>
    </div>
  );
}

export function GitHubStars({
  username,
  repo,
  stars,
  formatted = false,
  inView = true,
  showStar = true,
  showIcon = true,
  animation = 'spring',
}: GitHubStarsProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });
  const shouldAnimate = !inView || isInView;

  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, { stiffness: 90, damping: 50 });

  const [displayValue, setDisplayValue] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [particles, setParticles] = useState(false);

  useEffect(() => {
    const unsubscribe = springVal.on('change', (latest: number) => {
      const newValue = Math.round(latest);
      setDisplayValue(newValue);
      if (stars > 0 && newValue >= stars && !isCompleted) {
        setIsCompleted(true);
        setParticles(true);
        setTimeout(() => setParticles(false), 1500);
      }
    });
    return () => unsubscribe();
  }, [springVal, stars, isCompleted]);

  useEffect(() => {
    if (shouldAnimate && stars > 0) {
      motionVal.set(stars);
    }
  }, [shouldAnimate, stars, motionVal]);

  const formattedResult = formatNumber(displayValue, formatted);
  const fillPercentage = stars > 0 ? Math.min(100, (displayValue / stars) * 100) : 0;

  const triggerParticles = useCallback(() => {
    setParticles(true);
    setTimeout(() => setParticles(false), 1500);
  }, []);

  const repoUrl = `https://github.com/${username}/${repo}`;

  return (
    <motion.a
      ref={ref}
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="github-stars"
      aria-label={`${username}/${repo}: ${displayValue} stars on GitHub. Opens in a new tab.`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={(e) => {
        e.preventDefault();
        triggerParticles();
      }}
    >
      {showIcon && (
        <svg className="github-stars-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      )}
      <span>GitHub Stars</span>
      {showStar && <div className="github-stars-star-wrap">
        <Star className="github-stars-star-bg" size={16} />
        <Star
          className="github-stars-star-fill"
          size={16}
          style={{ clipPath: `inset(${100 - fillPercentage}% 0 0 0)` }}
        />
        {particles && (
          <>
            <motion.div
              className="github-stars-glow"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 0.6, 0], scale: [0.5, 1.5, 2] }}
              transition={{ duration: 1 }}
            />
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="github-stars-particle"
                aria-hidden="true"
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{
                  opacity: 0,
                  x: Math.cos((i * Math.PI * 2) / 6) * 20,
                  y: Math.sin((i * Math.PI * 2) / 6) * 20,
                  scale: 0,
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            ))}
          </>
        )}
      </div>}
      <span className="github-stars-count">
        {formattedResult.number.map((segment, index) => (
          <span key={index} className="github-stars-segment">
            {Array.from(segment).map((char, charIndex) => {
              const asNumber = Number(char);
              if (Number.isNaN(asNumber)) {
                return (
                  <span key={charIndex} className="github-stars-symbol">
                    {char}
                  </span>
                );
              }
              return <SlidingDigit key={charIndex} digit={asNumber} animation={animation} />;
            })}
            {index < formattedResult.number.length - 1 && <span className="github-stars-comma">,</span>}
          </span>
        ))}
        {formatted && formattedResult.unit && (
          <span className="github-stars-unit">{formattedResult.unit}</span>
        )}
      </span>
    </motion.a>
  );
}
