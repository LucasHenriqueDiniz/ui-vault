import { Boxes, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export function TopNav() {
  const { theme, toggle } = useTheme();

  return (
    <header className="topnav">
      <div className="topnav-left">
        <div className="topnav-brand">
          <Boxes size={22} strokeWidth={2.2} />
          <div>
            <strong>Lucas UI Database</strong>
            <span>Reusable Components</span>
          </div>
        </div>
      </div>
      <div className="topnav-right">
        <button type="button" className="icon-btn theme-toggle" onClick={toggle} title="Toggle theme" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
