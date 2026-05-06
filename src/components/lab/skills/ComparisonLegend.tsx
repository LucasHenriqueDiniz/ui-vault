type ComparisonLegendProps = {
  primaryLabel: string;
  secondaryLabel: string;
};

export function ComparisonLegend({ primaryLabel, secondaryLabel }: ComparisonLegendProps) {
  return (
    <div className="skills-legend">
      <div className="skills-legend-item">
        <div className="skills-legend-dot" style={{ background: 'var(--primary, #5b6eff)' }} />
        <span>{primaryLabel}</span>
      </div>
      <div className="skills-legend-item">
        <div className="skills-legend-dot" style={{ background: 'var(--bar-total, #2a3a55)' }} />
        <span>{secondaryLabel}</span>
      </div>
      <div className="skills-legend-item">
        <div className="skills-legend-dot" style={{ background: 'var(--accent, #36c2d9)' }} />
        <span>Favorite</span>
      </div>
    </div>
  );
}
