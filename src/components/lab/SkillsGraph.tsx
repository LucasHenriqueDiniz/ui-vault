import type { ReactNode } from 'react';
import { useCallback, useState } from 'react';
import { ComparisonBars } from './skills/ComparisonBars';
import { ComparisonCardsPanel } from './skills/ComparisonCardsPanel';
import { ComparisonLegend } from './skills/ComparisonLegend';

export type SkillData = {
  name: string;
  totalExp: number; // years of total experience (0-6 scale for bar width)
  proExp: number;   // years of professional experience
  color?: string;
  featured?: boolean;
  icon?: React.ReactNode;
};

export type ComparisonItem = {
  label: string;
  secondaryValue: number;
  primaryValue: number;
  color?: string;
  featured?: boolean;
  icon?: React.ReactNode;
  video?: string;
  videoThumbnail?: string;
};

type SkillsGraphProps = {
  items: ComparisonItem[];
  maxValue?: number;
  primaryLabel?: string;
  secondaryLabel?: string;
  showToggle?: boolean;
  initialVisibleCount?: number;
  valueFormatter?: (value: number) => string;
  renderItemLabel?: (item: ComparisonItem) => ReactNode;
  renderCard?: (item: ComparisonItem, formattedPrimary: string) => ReactNode;
};

export function SkillsGraph({
  items,
  maxValue = 6,
  primaryLabel = 'Primary',
  secondaryLabel = 'Secondary',
  showToggle = true,
  initialVisibleCount = 6,
  valueFormatter,
  renderItemLabel,
  renderCard,
}: SkillsGraphProps) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const ordered = [...items].sort((a, b) => (b.primaryValue + b.secondaryValue) - (a.primaryValue + a.secondaryValue));
  const displayed = showAll ? ordered : ordered.slice(0, initialVisibleCount);

  const handleHover = useCallback((name: string | null) => {
    setHoveredSkill(name);
  }, []);

  const defaultFormat = (value: number) => {
    const years = Math.floor(value);
    const months = Math.round((value - years) * 12);
    if (years <= 0) return `${months} mo`;
    if (months <= 0) return `${years} yr${years > 1 ? 's' : ''}`;
    return `${years} yr${years > 1 ? 's' : ''} ${months} mo`;
  };
  const formatValue = valueFormatter ?? defaultFormat;

  return (
    <section className="skills-graph">
      <div className="skills-graph-body">
        <ComparisonBars
          displayed={displayed}
          ordered={ordered}
          maxValue={maxValue}
          hoveredLabel={hoveredSkill}
          onHover={handleHover}
          primaryLabel={primaryLabel}
          secondaryLabel={secondaryLabel}
          formatValue={formatValue}
          showToggle={showToggle}
          showAll={showAll}
          initialVisibleCount={initialVisibleCount}
          onToggleShowAll={() => setShowAll(v => !v)}
          renderItemLabel={renderItemLabel}
        />

        <ComparisonCardsPanel
          items={ordered}
          hoveredLabel={hoveredSkill}
          onHover={handleHover}
          formatValue={formatValue}
          renderCard={renderCard}
        />
      </div>

      <ComparisonLegend primaryLabel={primaryLabel} secondaryLabel={secondaryLabel} />
    </section>
  );
}
