import type { ShowcaseComponent } from '../../types';

type ComponentPreviewProps = {
  item: ShowcaseComponent;
  onOpenPage: (id: string) => void;
};

export function ComponentPreview({ item, onOpenPage }: ComponentPreviewProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.usage);
    } catch {
      // no-op
    }
  };

  return (
    <section className="preview">
      <div className="preview-header">
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <button type="button" className="copy-btn" onClick={() => onOpenPage(item.id)}>
          Abrir pagina
        </button>
      </div>

      {item.component}

      <div className="usage-box">
        <p className="usage-label">Quick use</p>
        <div className="usage-row">
          <code>{item.usage}</code>
          <button type="button" className="copy-btn" onClick={handleCopy}>Copiar</button>
        </div>
        <p className="source-ref">Origem: {item.source}</p>
      </div>
    </section>
  );
}
