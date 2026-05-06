import type { ShowcaseComponent } from '../../types';

type ComponentPageProps = {
  item: ShowcaseComponent;
  onBack: () => void;
};

export function ComponentPage({ item, onBack }: ComponentPageProps) {
  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#/component/${item.id}`;
      await navigator.clipboard.writeText(url);
    } catch {
      // no-op
    }
  };

  return (
    <main className="component-page">
      <div className="page-actions">
        <button type="button" className="back-btn" onClick={onBack}>
          Voltar para showcase
        </button>
        <button type="button" className="back-btn" onClick={handleCopyLink}>
          Copiar link
        </button>
      </div>

      <header className="component-page-header">
        <p className="eyebrow">Lucas UI Database</p>
        <h1>{item.name}</h1>
        <p>{item.description}</p>
      </header>

      <section className="component-page-stage">{item.component}</section>

      <section className="usage-box">
        <p className="usage-label">Quick use</p>
        <code>{item.usage}</code>
        <p className="source-ref">Origem: {item.source}</p>
      </section>
    </main>
  );
}
