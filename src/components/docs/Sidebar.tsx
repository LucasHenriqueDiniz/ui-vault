import type { ComponentId } from '../../docs/config';
import { componentRegistry, type ComponentCategory } from '../../docs/registry';

const categoryLabels: Record<ComponentCategory, string> = {
  layout: 'Layout',
  text: 'Text',
  'data-display': 'Data Display',
  buttons: 'Buttons',
  visual: 'Visual',
  backgrounds: 'Backgrounds',
};

const categoryOrder: ComponentCategory[] = ['layout', 'text', 'data-display', 'buttons', 'visual', 'backgrounds'];

type SidebarProps = {
  isHome: boolean;
  activeComponent: ComponentId;
  onSelectHome: () => void;
  onSelectComponent: (id: ComponentId) => void;
  onSelectIndex?: () => void;
  isIndexActive?: boolean;
};

export function Sidebar({ isHome, activeComponent, onSelectHome, onSelectComponent, onSelectIndex, isIndexActive }: SidebarProps) {
  const byCategory = new Map<ComponentCategory, typeof componentRegistry>();
  for (const cat of categoryOrder) byCategory.set(cat, []);
  for (const item of componentRegistry) {
    const list = byCategory.get(item.category);
    if (list) list.push(item);
  }

  return (
    <aside className="sidebar">
      <section className="sidebar-section">
        <p className="side-title">Get Started</p>
        <div className="side-line" />
        <button type="button" className={isHome ? 'side-item active' : 'side-item'} onClick={onSelectHome}>
          Home
        </button>
        {onSelectIndex && (
          <button type="button" className={isIndexActive ? 'side-item active' : 'side-item'} onClick={onSelectIndex}>
            Component Index
          </button>
        )}
      </section>

      {categoryOrder.map(cat => {
        const items = byCategory.get(cat) ?? [];
        if (items.length === 0) return null;
        return (
          <section key={cat} className="sidebar-section">
            <p className="side-title">{categoryLabels[cat]}</p>
            <div className="side-line" />
            {items.map(item => (
              <button
                key={item.id}
                type="button"
                className={!isHome && !isIndexActive && item.id === activeComponent ? 'side-item active' : 'side-item'}
                onClick={() => onSelectComponent(item.id)}
              >
                <span>{item.shortTitle}</span>
                <span className="side-tag">{item.tags[0]}</span>
              </button>
            ))}
          </section>
        );
      })}
    </aside>
  );
}
