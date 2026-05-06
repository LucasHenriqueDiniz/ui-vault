import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { ComparisonItem } from '../SkillsGraph';
import { VideoCard } from './VideoCard';

type ComparisonCardsPanelProps = {
  items: ComparisonItem[];
  hoveredLabel: string | null;
  onHover: (label: string | null) => void;
  formatValue: (value: number) => string;
  renderCard?: (item: ComparisonItem, formattedPrimary: string) => ReactNode;
};

export function ComparisonCardsPanel({
  items,
  hoveredLabel,
  onHover,
  formatValue,
  renderCard,
}: ComparisonCardsPanelProps) {
  return (
    <div className="skills-icons-panel">
      <div className="skills-icons-grid">
        {items.map((item, index) => {
          const isHovered = hoveredLabel === item.label;
          return (
            <motion.div
              key={item.label}
              className={`skills-icon-card ${isHovered ? 'active' : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
              onMouseEnter={() => onHover(item.label)}
              onMouseLeave={() => onHover(null)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
            >
              {renderCard ? (
                renderCard(item, formatValue(item.primaryValue))
              ) : item.video ? (
                <VideoCard item={item} isHovered={isHovered} formattedValue={formatValue(item.primaryValue)} />
              ) : (
                <>
                  {item.icon ? (
                    <div className="skills-icon-wrapper">{item.icon}</div>
                  ) : (
                    <span className="skills-icon-fallback">{item.label.slice(0, 2)}</span>
                  )}
                  <div className="skills-icon-meta">
                    <span className="skills-icon-name">{item.label}</span>
                    <span className="skills-icon-exp">{formatValue(item.primaryValue)}</span>
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
