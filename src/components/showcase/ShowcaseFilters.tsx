import type { ShowcaseCategory } from '../../types';

type ShowcaseFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  category: ShowcaseCategory | 'all';
  onCategoryChange: (value: ShowcaseCategory | 'all') => void;
  status: 'all' | 'ready' | 'draft';
  onStatusChange: (value: 'all' | 'ready' | 'draft') => void;
};

const categories: Array<ShowcaseCategory | 'all'> = ['all', 'motion', 'layout', 'data-display', 'draft'];

export function ShowcaseFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
}: ShowcaseFiltersProps) {
  return (
    <section className="filters-bar" aria-label="Filtros do showcase">
      <input
        value={query}
        onChange={event => onQueryChange(event.target.value)}
        className="search-input"
        placeholder="Buscar componente, tag ou origem"
      />

      <select value={category} onChange={event => onCategoryChange(event.target.value as ShowcaseCategory | 'all')}>
        {categories.map(option => (
          <option key={option} value={option}>
            Categoria: {option}
          </option>
        ))}
      </select>

      <select value={status} onChange={event => onStatusChange(event.target.value as 'all' | 'ready' | 'draft')}>
        <option value="all">Status: all</option>
        <option value="ready">Status: ready</option>
        <option value="draft">Status: draft</option>
      </select>
    </section>
  );
}
