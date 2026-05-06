import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { ComparisonItem } from '../SkillsGraph';

type ComparisonBarsProps = {
  displayed: ComparisonItem[];
  ordered: ComparisonItem[];
  maxValue: number;
  hoveredLabel: string | null;
  onHover: (label: string | null) => void;
  primaryLabel: string;
  secondaryLabel: string;
  formatValue: (value: number) => string;
  showToggle: boolean;
  showAll: boolean;
  initialVisibleCount: number;
  onToggleShowAll: () => void;
  renderItemLabel?: (item: ComparisonItem) => ReactNode;
};

export function ComparisonBars({
  displayed,
  ordered,
  maxValue,
  hoveredLabel,
  onHover,
  primaryLabel,
  secondaryLabel,
  formatValue,
  showToggle,
  showAll,
  initialVisibleCount,
  onToggleShowAll,
  renderItemLabel,
}: ComparisonBarsProps) {
  const barHeight = 32;
  const barGap = 64;
  const chartHeight = displayed.length * barGap + 40;

  return (
    <div className="skills-chart">
      <svg id="skills-chart-list" width="100%" height={chartHeight} className="skills-svg" role="img" aria-label="Comparison chart with two value series">
        <title>Comparison chart</title>
        {[1, Math.ceil(maxValue / 2), maxValue].map(year => (
          <g key={year}>
            <line x1={`${(year / maxValue) * 100}%`} y1="30" x2={`${(year / maxValue) * 100}%`} y2="100%" className="skills-grid-line" />
            <text x={`${(year / maxValue) * 100}%`} y="20" className="skills-year-label">{year} yr</text>
          </g>
        ))}

        {displayed.map((item, index) => {
          const y = 40 + index * barGap;
          const secondaryWidth = Math.min((item.secondaryValue / maxValue) * 100, 100);
          const primaryWidth = Math.min((item.primaryValue / maxValue) * 100, 100);
          const isHovered = hoveredLabel === item.label;
          const isFeatured = item.featured;

          return (
            <g key={item.label}>
              <text x="0" y={y - 8} className="skills-bar-label">{renderItemLabel ? renderItemLabel(item) : item.label}</text>

              <motion.rect
                x="0"
                y={y}
                width={`${secondaryWidth}%`}
                height={barHeight}
                rx="8"
                className="skills-bar-total"
                initial={{ width: 0 }}
                animate={{ width: `${secondaryWidth}%`, filter: isHovered ? 'brightness(1.15)' : 'brightness(1)' }}
                transition={{ width: { duration: 0.8, delay: index * 0.08, ease: 'easeOut' }, filter: { duration: 0.15 } }}
                onMouseEnter={() => onHover(item.label)}
                onMouseLeave={() => onHover(null)}
              />

              {item.primaryValue > 0 && (
                <motion.rect
                  x="0"
                  y={y}
                  width={`${primaryWidth}%`}
                  height={barHeight}
                  rx="8"
                  className="skills-bar-pro"
                  style={{ fill: isFeatured ? 'var(--accent, #36c2d9)' : 'var(--primary, #5b6eff)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${primaryWidth}%`, filter: isHovered ? 'brightness(1.15)' : 'brightness(1)' }}
                  transition={{ width: { duration: 0.8, delay: index * 0.08 + 0.15, ease: 'easeOut' }, filter: { duration: 0.15 } }}
                  onMouseEnter={() => onHover(item.label)}
                  onMouseLeave={() => onHover(null)}
                />
              )}

              <AnimatePresence>
                {isHovered && (
                  <motion.foreignObject
                    x="0"
                    y={y - 50}
                    width="240"
                    height="50"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="skills-tooltip">
                      <strong>{item.label}</strong>
                      <span>{primaryLabel}: {formatValue(item.primaryValue)} · {secondaryLabel}: {formatValue(item.secondaryValue)}</span>
                    </div>
                  </motion.foreignObject>
                )}
              </AnimatePresence>
            </g>
          );
        })}
      </svg>

      <ul className="sr-only">
        {ordered.map(item => (
          <li key={item.label}>{item.label}: {formatValue(item.primaryValue)} {primaryLabel.toLowerCase()}, {formatValue(item.secondaryValue)} {secondaryLabel.toLowerCase()}</li>
        ))}
      </ul>

      {showToggle && ordered.length > initialVisibleCount && (
        <button
          type="button"
          className="skills-toggle-btn"
          onClick={onToggleShowAll}
          aria-expanded={showAll}
          aria-controls="skills-chart-list"
        >
          {showAll ? 'Show less' : `Show all (${ordered.length})`}
        </button>
      )}
    </div>
  );
}
