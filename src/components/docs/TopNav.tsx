import { Boxes, Moon, Search, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';

export function TopNav() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  return (
    <>
      <header className="topnav">
        <div className="topnav-left">
          <div className="topnav-brand">
            <Boxes size={22} strokeWidth={2.2} />
            <div>
              <strong>Lucas UI Vault</strong>
              <span>Interactive Component Library</span>
            </div>
          </div>
          <span className="sep" />
          <nav className="topnav-nav">
            <a href="/" className="nav-pill active">Home</a>
            <a href="/components/character-hero" className="nav-pill">Components</a>
          </nav>
        </div>
        <div className="topnav-right">
          <button type="button" className="icon-btn theme-toggle" onClick={toggle} title="Toggle theme" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button type="button" className="icon-btn search-trigger" onClick={() => setSearchOpen(true)} aria-label="Open search">
            <Search size={16} />
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-modal-backdrop" onClick={() => setSearchOpen(false)}>
          <div className="search-modal" onClick={e => e.stopPropagation()}>
            <div className="search-modal-input-wrap">
              <Search size={18} />
              <input autoFocus placeholder="Search components..." />
            </div>
            <div className="search-modal-hint">Press <kbd>ESC</kbd> to close</div>
          </div>
        </div>
      )}
    </>
  );
}
