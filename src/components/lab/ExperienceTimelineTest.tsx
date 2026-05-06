import { BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { timelineEntries } from '../../data/timelineEntries';
import type { TimelineEntry } from '../../types';

type ExperienceTimelineTestProps = {
  entries?: TimelineEntry[];
  animated?: boolean;
  showArrows?: boolean;
  showIcons?: boolean;
  showPill?: boolean;
  showLineCaps?: boolean;
  alternateSides?: boolean;
  lineColor?: string;
  primaryColor?: string;
  cardBackgroundColor?: string;
  cardOutlineColor?: string;
  iconBackgroundColor?: string;
  dateBackgroundColor?: string;
  animationStiffness?: number;
  animationDamping?: number;
  lineStartLabel?: string;
  lineEndLabel?: string;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ExperienceTimelineTest({
  entries = timelineEntries,
  animated = true,
  showArrows = true,
  showIcons = true,
  showPill = true,
  showLineCaps = true,
  alternateSides = true,
  lineColor = '#6b79ff',
  primaryColor = '#222e74',
  cardBackgroundColor = '#13172a',
  cardOutlineColor = 'rgb(0, 98, 190)',
  iconBackgroundColor = '#2a3270',
  dateBackgroundColor = '#222e74',
  animationStiffness = 210,
  animationDamping = 28,
  lineStartLabel = 'Start',
  lineEndLabel = 'Now',
}: ExperienceTimelineTestProps) {
  const wrapRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [viewportCenterY, setViewportCenterY] = useState(0);
  const [wrapTop, setWrapTop] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [cardHeights, setCardHeights] = useState<number[]>([]);

  const rowHeight = 320;
  const bottomSpace = 48;
  const totalHeight = entries.length * rowHeight + bottomSpace;

  useLayoutEffect(() => {
    const updateGeometry = () => {
      setViewportCenterY(window.innerHeight / 2);
      const rect = wrapRef.current?.getBoundingClientRect();
      if (rect) setWrapTop(rect.top + window.scrollY);
      setCardHeights(entries.map((_, i) => cardRefs.current[i]?.offsetHeight ?? 160));
    };

    updateGeometry();
    window.addEventListener('resize', updateGeometry);
    return () => window.removeEventListener('resize', updateGeometry);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        raf = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const centerGlobalY = scrollY + viewportCenterY;

  return (
    <section
      ref={wrapRef}
      className="timeline-test-wrap"
      aria-label="Experience timeline"
      style={{
        height: totalHeight,
        ['--timeline-test-line-color' as string]: lineColor,
        ['--timeline-test-primary' as string]: primaryColor,
        ['--timeline-test-card-bg' as string]: cardBackgroundColor,
        ['--timeline-test-card-outline' as string]: cardOutlineColor,
        ['--timeline-test-icon-bg' as string]: iconBackgroundColor,
        ['--timeline-test-date-bg' as string]: dateBackgroundColor,
      }}
    >
      <div className="timeline-test-line" style={{ height: totalHeight - bottomSpace }} />
      {showLineCaps ? <div className="timeline-test-line-cap timeline-test-line-cap-start">{lineStartLabel}</div> : null}
      {showLineCaps ? <div className="timeline-test-line-cap timeline-test-line-cap-end">{lineEndLabel}</div> : null}

      {entries.map((entry, index) => {
        const side: 'left' | 'right' = alternateSides ? (index % 2 === 0 ? 'left' : 'right') : 'left';
        const kind = side === 'left' ? 'Job' : 'Education';
        const rowTop = index * rowHeight;
        const rowGlobalTop = wrapTop + rowTop;
        const localCenter = centerGlobalY - rowGlobalTop;
        const cardHeight = cardHeights[index] ?? 160;
        const cardTop = (rowHeight - cardHeight) / 2;
        const cardBottom = cardTop + cardHeight;
        const safeY = animated ? clamp(localCenter, cardTop + 26, cardBottom - 26) : rowHeight / 2;
        const Icon = entry.icon ?? (side === 'left' ? BriefcaseBusiness : GraduationCap);

        return (
          <article
            key={`${entry.title}-${entry.pillContent}`}
            className="timeline-test-row"
            style={{ top: rowTop, height: rowHeight }}
          >
            <div className="timeline-test-side timeline-test-side-left">
              {side === 'left' ? (
                <div className="timeline-test-card">
                  <div
                    ref={el => {
                      cardRefs.current[index] = el;
                    }}
                    className="timeline-test-card-inner"
                  >
                    <div className="timeline-test-top-tags timeline-test-top-tags-left">
                      <span className="timeline-test-top-tag">{kind}</span>
                      <span className="timeline-test-top-tag timeline-test-top-tag-alt">{entry.subtitle}</span>
                    </div>
                    <h4>{entry.title}</h4>
                    <p>{entry.description}</p>
                    {entry.content ?? null}
                  </div>
                </div>
              ) : null}
            </div>

            <div />

            <div className="timeline-test-side timeline-test-side-right">
              {side === 'right' ? (
                <div className="timeline-test-card">
                  <div
                    ref={el => {
                      cardRefs.current[index] = el;
                    }}
                    className="timeline-test-card-inner"
                  >
                    <div className="timeline-test-top-tags timeline-test-top-tags-right">
                      <span className="timeline-test-top-tag">{kind}</span>
                      <span className="timeline-test-top-tag timeline-test-top-tag-alt">{entry.subtitle}</span>
                    </div>
                    <h4>{entry.title}</h4>
                    <p>{entry.description}</p>
                    {entry.content ?? null}
                  </div>
                </div>
              ) : null}
            </div>

            <motion.div
              className="timeline-test-center"
              animate={{ top: safeY }}
              transition={{ type: 'spring', stiffness: animationStiffness, damping: animationDamping, mass: 0.45 }}
            >
              <div className="timeline-test-center-core">
                {showIcons ? (
                  <span className="timeline-test-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                ) : null}
              </div>

              {side === 'left' ? (
                <>
                  {showArrows ? <span className="timeline-test-arrow timeline-test-arrow-left" /> : null}
                  {showPill ? <span className="timeline-test-date timeline-test-date-right">{entry.pillContent}</span> : null}
                </>
              ) : (
                <>
                  {showPill ? <span className="timeline-test-date timeline-test-date-left">{entry.pillContent}</span> : null}
                  {showArrows ? <span className="timeline-test-arrow timeline-test-arrow-right" /> : null}
                </>
              )}
            </motion.div>
          </article>
        );
      })}
    </section>
  );
}
