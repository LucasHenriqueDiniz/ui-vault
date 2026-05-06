export function IntroductionPage() {
  return (
    <section className="introduction-page">
      <div className="intro-hero">
        <h1>What did we do so far?</h1>
        <p className="intro-subtitle">
          Lucas UI Database is a curated collection of production-ready components built for rapid prototyping and product development.
        </p>
      </div>

      <div className="intro-content">
        <div className="intro-section">
          <div className="section-number">01</div>
          <h2>Component Collection</h2>
          <p>
            We've built 11 core components covering layouts, data visualization, interactive elements, and animations. Each component is fully customizable, well-documented, and ready to integrate into your projects.
          </p>
        </div>

        <div className="intro-section">
          <div className="section-number">02</div>
          <h2>Live Customization</h2>
          <p>
            Every component includes a comprehensive Customize panel where you can tweak properties in real-time, preview changes instantly, and copy the configuration for your codebase.
          </p>
        </div>

        <div className="intro-section">
          <div className="section-number">03</div>
          <h2>Complete Documentation</h2>
          <p>
            Each component comes with TypeScript types, CSS imports, props documentation, installation instructions, and copy-ready code snippets. Download entire components as zips.
          </p>
        </div>

        <div className="intro-section">
          <div className="section-number">04</div>
          <h2>Production Ready</h2>
          <p>
            All components are tested, optimized for performance, support both light and dark modes, and include accessibility features. Use them directly in production or as starting points for customization.
          </p>
        </div>
      </div>

      <div className="intro-cta">
        <h2>Ready to explore?</h2>
        <p>Choose a component from the sidebar or visit the Component Index to get started.</p>
      </div>
    </section>
  );
}
