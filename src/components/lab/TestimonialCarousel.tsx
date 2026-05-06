import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState, useRef } from 'react';

export type TestimonialRole = 'developer' | 'visitor' | 'designer' | 'maintainer';

export type TestimonialEntry = {
  id: string;
  name: string;
  message: string;
  avatar?: string;
  emoji?: string;
  role?: TestimonialRole;
};

export type TestimonialDotsStyle = 'dots' | 'avatar' | 'avatar-square';
export type TestimonialAnimation = 'vertical' | 'horizontal' | 'fade';

type TestimonialCarouselProps = {
  entries: TestimonialEntry[];
  autoRotateInterval?: number;
  showBackground?: boolean;
  showDots?: boolean;
  dotsStyle?: TestimonialDotsStyle;
  animation?: TestimonialAnimation;
  showEmoji?: boolean;
};

const SLIDE_SIZE = 340;

function useAutoGrid(entries: TestimonialEntry[], enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [grid, setGrid] = useState<{ cols: number; rows: number; total: number }>({ cols: 8, rows: 6, total: 48 });

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cellSize = Math.max(64, Math.min(96, Math.floor(Math.min(w, h) / 5)));
      const cols = Math.floor(w / cellSize);
      const rows = Math.floor(h / cellSize);
      setGrid({ cols, rows, total: cols * rows });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [entries, enabled]);

  const items = useMemo(() => {
    if (entries.length === 0 || grid.total === 0) return [];
    const shuffled = [...entries].sort(() => Math.random() - 0.5);
    const out: { entry: TestimonialEntry; key: string }[] = [];
    for (let i = 0; i < grid.total; i++) {
      out.push({ entry: shuffled[i % shuffled.length], key: `${shuffled[i % shuffled.length].id}-${i}` });
    }
    return out;
  }, [entries, grid.total]);

  return { ref, grid, items };
}

export function TestimonialCarousel({
  entries,
  autoRotateInterval = 4000,
  showBackground = true,
  showDots = true,
  dotsStyle = 'avatar',
  animation = 'vertical',
  showEmoji = true,
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const { ref: bgRef, grid, items: bgItems } = useAutoGrid(entries, showBackground);

  useEffect(() => {
    if (entries.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex(prev => (prev + 1) % entries.length);
    }, autoRotateInterval);
    return () => clearInterval(interval);
  }, [entries.length, autoRotateInterval, isPaused]);

  const getEntry = useCallback((offset: number) => {
    const len = entries.length;
    if (len === 0) return null;
    return entries[(currentIndex + offset + len * 10) % len];
  }, [currentIndex, entries]);

  const goTo = useCallback((index: number) => {
    if (index === currentIndex) return;
    const len = entries.length;
    const diff = ((index - currentIndex) % len + len) % len;
    const dir = diff <= len / 2 ? 1 : -1;
    setDirection(dir);
    setCurrentIndex(index);
  }, [currentIndex, entries.length]);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex(prev => (prev + 1) % entries.length);
  }, [entries.length]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex(prev => (prev - 1 + entries.length) % entries.length);
  }, [entries.length]);

  const currentEntry = getEntry(0);
  if (!currentEntry) return null;

  const isHorizontal = animation === 'horizontal';

  const variants = useMemo(() => {
    if (animation === 'fade') {
      return {
        enter: () => ({ opacity: 0, scale: 0.9 }),
        center: { opacity: 1, scale: 1 },
        exit: () => ({ opacity: 0, scale: 0.9 }),
      };
    }
    const axis = isHorizontal ? 'x' : 'y';
    const size = SLIDE_SIZE;
    return {
      enter: (dir: number) => ({
        [axis]: dir > 0 ? size : -size,
        opacity: 0,
        scale: 0.85,
      }),
      center: {
        [axis]: 0,
        opacity: 1,
        scale: 1,
      },
      exit: (dir: number) => ({
        [axis]: dir > 0 ? -size : size,
        opacity: 0,
        scale: 0.85,
      }),
    };
  }, [animation, isHorizontal]);

  const dragProps = animation === 'fade'
    ? {}
    : {
        drag: (isHorizontal ? 'x' : 'y') as 'x' | 'y',
        dragConstraints: { top: 0, bottom: 0, left: 0, right: 0 },
        dragElastic: 0.15,
        onDragEnd: (_: unknown, info: { offset: { x: number; y: number }; velocity: { x: number; y: number } }) => {
          const offset = isHorizontal ? info.offset.x : info.offset.y;
          const velocity = isHorizontal ? info.velocity.x : info.velocity.y;
          const threshold = 80;
          const velThreshold = 500;
          if (offset < -threshold || velocity < -velThreshold) goNext();
          else if (offset > threshold || velocity > velThreshold) goPrev();
        },
      };

  const dotsClass = useMemo(() => {
    const base = 'testimonial-dots';
    if (dotsStyle === 'avatar') return `${base} testimonial-dots-avatars`;
    if (dotsStyle === 'avatar-square') return `${base} testimonial-dots-avatars testimonial-dots-avatars-square`;
    return base;
  }, [dotsStyle]);

  return (
    <section
      className="testimonial-carousel testimonial"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Testimonial {currentIndex + 1} of {entries.length}: {currentEntry.name} says {currentEntry.message}
      </div>
      <div className="sr-only">
        Use {animation === 'horizontal' ? 'swipe or drag horizontally' : animation === 'vertical' ? 'swipe or drag vertically' : 'navigation dots'} to browse testimonials.
      </div>
      {showBackground && (
        <div
          ref={bgRef}
          className="testimonial-bg"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
            gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
          }}
        >
          {bgItems.map(({ entry, key }) => (
            <div key={key} className="testimonial-bg-item">
              {entry.avatar ? (
                <img src={entry.avatar} alt="" className="testimonial-bg-img" />
              ) : (
                <div className="testimonial-bg-fallback">{entry.name[0]}</div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="testimonial-content">
        <div className="testimonial-viewport">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={currentIndex}
              className="testimonial-slide"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={
                animation === 'fade'
                  ? { opacity: { duration: 0.45 }, scale: { duration: 0.45 } }
                  : isHorizontal
                    ? { x: { type: 'spring' as const, stiffness: 300, damping: 30 }, opacity: { duration: 0.35 }, scale: { duration: 0.35 } }
                    : { y: { type: 'spring' as const, stiffness: 300, damping: 30 }, opacity: { duration: 0.35 }, scale: { duration: 0.35 } }
              }
              style={{ cursor: animation === 'fade' ? 'default' : 'grab' }}
              {...dragProps}
            >
              <div className="testimonial-item-inner">
                <div className="testimonial-avatar-wrap">
                  <div className="testimonial-avatar">
                    {currentEntry.avatar ? (
                      <img src={currentEntry.avatar} alt="" />
                    ) : (
                      <div className="testimonial-avatar-fallback">{currentEntry.name[0]}</div>
                    )}
                  </div>
                  {showEmoji && currentEntry.emoji && (
                    <span className="testimonial-emoji">{currentEntry.emoji}</span>
                  )}
                </div>
                <div className="testimonial-textarea">
                  <div className="testimonial-quote-container">
                    <span className="testimonial-quote-mark testimonial-quote-mark-left">&ldquo;</span>
                    <p className="testimonial-quote">{currentEntry.message}</p>
                    <span className="testimonial-quote-mark testimonial-quote-mark-right">&rdquo;</span>
                  </div>
                  <div className="testimonial-author">
                    <span>{currentEntry.name}</span>
                    {currentEntry.role && (
                      <span className={`testimonial-role testimonial-role-${currentEntry.role}`}>{currentEntry.role}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {showDots && entries.length > 1 && (
          <div className={dotsClass}>
            {entries.map((entry, i) => (
              <button
                key={i}
                type="button"
                className={`testimonial-dot ${i === currentIndex ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1} of ${entries.length}`}
                aria-current={i === currentIndex ? 'true' : undefined}
              >
                {dotsStyle !== 'dots' && (
                  <span className="testimonial-dot-avatar">
                    {entry.avatar ? (
                      <img src={entry.avatar} alt="" />
                    ) : (
                      <span className="testimonial-dot-fallback">{entry.name[0]}</span>
                    )}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
