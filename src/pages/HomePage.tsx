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
            Beautiful Component Collection
          </h1>
          <p className="home-hero-subtitle">
            Production-ready React components with interactive previews, code snippets, and live customization.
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
            <h3>Copy-Paste Ready</h3>
            <p>Get complete code snippets, dependencies, and type definitions for each component.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <Zap size={24} />
            </div>
            <h3>Live Customization</h3>
            <p>Customize colors, animations, and behavior in real-time with interactive controls.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">
              <Share2 size={24} />
            </div>
            <h3>Production Ready</h3>
            <p>Fully typed, accessible, and optimized for performance. Use in production immediately.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta-section">
        <h2>Ready to get started?</h2>
        <p>Browse our collection of components and integrate them into your project.</p>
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
