import { ArrowRight, Zap, Code2, Share2 } from 'lucide-react';

type HomePageProps = {
  onNavigateToIndex: () => void;
};

export function HomePage({ onNavigateToIndex }: HomePageProps) {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-content">
          <h1 className="home-hero-title">
            My Component Archive
          </h1>
          <p className="home-hero-subtitle">
            Components I built across real projects and random experiments. I decided to gather everything in one place to reuse, improve, and share more easily.
          </p>
          <button
            type="button"
            className="home-cta-button"
            onClick={onNavigateToIndex}
          >
            Explore Components
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="home-features">
        <div className="home-features-grid">
          <div className="home-feature-card">
            <div className="home-feature-icon">
              <Code2 size={24} />
            </div>
            <h3>Ready to Reuse</h3>
            <p>Each component includes code, dependencies, and types so you can copy and adapt quickly.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <Zap size={24} />
            </div>
            <h3>Interactive Preview</h3>
            <p>Test style and behavior variations in real time before bringing them into your project.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <Share2 size={24} />
            </div>
            <h3>Living Archive</h3>
            <p>This repository keeps growing with new building blocks I create day to day and want to keep close.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta-section">
        <h2>Ready to use the archive?</h2>
        <p>Browse the components, see how they were built, and use what fits your workflow.</p>
        <button
          type="button"
          className="home-cta-button home-cta-button-large"
          onClick={onNavigateToIndex}
        >
          View Component Library
          <ArrowRight size={20} />
        </button>
      </section>
    </div>
  );
}
