import type { ShowcaseComponent } from '../../types';

type ComponentCatalogProps = {
  items: ShowcaseComponent[];
  selectedId: string;
  onSelect: (id: string) => void;
  onOpenPage: (id: string) => void;
};

export function ComponentCatalog({ items, selectedId, onSelect, onOpenPage }: ComponentCatalogProps) {
  return (
    <section className="catalog-grid">
      {items.map(item => (
        <article key={item.id} className={selectedId === item.id ? 'catalog-card active' : 'catalog-card'}>
          <button type="button" onClick={() => onSelect(item.id)} className="catalog-main-btn">
          <div className="catalog-top">
            <h3>{item.name}</h3>
            <span className={`status ${item.status}`}>{item.status}</span>
          </div>
          <p>{item.description}</p>
          <div className="tag-row">
            <span className="category-tag">{item.category}</span>
            {item.tags.map(tag => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          </button>
          <button type="button" className="catalog-open-link" onClick={() => onOpenPage(item.id)}>
            Abrir pagina
          </button>
        </article>
      ))}
    </section>
  );
}
