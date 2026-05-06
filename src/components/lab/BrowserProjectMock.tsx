import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Home,
  Lock,
  Minus,
  Plus,
  RefreshCw,
  Search,
  Square,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { WebPage } from '../../types/WebPage';

export type { WebPage };

export interface BrowserProjectMockRef {
  openPage: (id: string) => void;
  closePage: (tabId: string) => void;
  goHome: () => void;
  newTab: () => void;
  goBack: () => void;
  goForward: () => void;
  refresh: () => void;
  reopen: () => void;
  minimize: () => void;
  maximize: () => void;
  setActiveTab: (tabId: string) => void;
  getOpenTabs: () => { tabId: string; pageId: string | null }[];
}

export type BrowserProjectMockProps = {
  pages?: WebPage[];
  initialOpenPages?: string[];
  initialActivePageId?: string;
  homeTitle?: string;
  homeSubtitle?: string;
  homeUrl?: string;
  homeContent?: (pages: WebPage[], onOpenPage: (id: string) => void) => ReactNode;
  showWindowControls?: boolean;
  windowActionStyle?: 'default' | 'mac';
  showAddressBar?: boolean;
  showNavButtons?: boolean;
  showHomeButton?: boolean;
  showRefreshButton?: boolean;
  showNewTabButton?: boolean;
  showTabCloseButtons?: boolean;
  showTabTooltips?: boolean;
  showAddressDropdown?: boolean;
  maxWidth?: string | number;
  minHeight?: string | number;
  accentColor?: string;
  headerBgColor?: string;
  borderColor?: string;
  tabBgColor?: string;
  tabActiveBgColor?: string;
  onClosedContent?: ReactNode | ((reopen: () => void) => ReactNode);
  onPageChange?: (pageId: string | null) => void;
  onMinimize?: () => void;
  onClose?: () => void;
  onMaximize?: () => void;
  /** External navigation controls (shown above the browser when true) */
  showExternalNav?: boolean;
  /** Hide the home tab entirely (useful for featured/project browsers) */
  hideHomeTab?: boolean;
};

const fallbackPages: WebPage[] = [
  { id: 'cat-project', title: 'Cat', url: 'lucas.dev/cat' },
  { id: 'dog-project', title: 'Dog', url: 'lucas.dev/dog' },
  { id: 'frog-project', title: 'Frog', url: 'lucas.dev/frog' },
];

/* ============================================================
   Tooltip anchored to tab
   ============================================================ */
function TabTooltip({
  children,
  content,
  enabled = true,
}: {
  children: ReactNode;
  content: ReactNode;
  enabled?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (!enabled) return <>{children}</>;

  const show = () => {
    clearTimeout(timerRef.current ?? undefined);
    timerRef.current = setTimeout(() => setVisible(true), 350);
  };
  const hide = () => {
    clearTimeout(timerRef.current ?? undefined);
    timerRef.current = null;
    setVisible(false);
  };

  return (
    <span
      className="browser-tab-tooltip-wrapper"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <span className="browser-tab-tooltip-anchor">
          <span className="browser-tab-tooltip-box" role="tooltip">
            {content}
          </span>
        </span>
      )}
    </span>
  );
}

/* ============================================================
   Default Home Screen
   ============================================================ */
function DefaultHomeScreen({
  pages,
  onOpenPage,
  title,
  subtitle,
  accentColor,
}: {
  pages: WebPage[];
  onOpenPage: (id: string) => void;
  title: string;
  subtitle: string;
  accentColor: string;
}) {
  return (
    <div className="browser-home-screen-new">
      <div className="browser-home-hero">
        <div
          className="browser-home-hero-glow"
          style={{ background: `radial-gradient(circle, ${accentColor}18 0%, transparent 70%)` }}
        />
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="browser-home-grid">
        {pages.map(page => (
          <button
            key={page.id}
            className="browser-home-item"
            onClick={() => onOpenPage(page.id)}
            type="button"
          >
            <div className="browser-home-item-icon" style={{ background: accentColor }}>
              {page.icon || <Star size={20} />}
            </div>
            <div className="browser-home-item-info">
              <h4>{page.title}</h4>
              <p>{page.url}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Address Bar Dropdown
   ============================================================ */
function AddressDropdown({
  pages,
  activePageId,
  onSelect,
  visible,
  onClose,
}: {
  pages: WebPage[];
  activePageId: string;
  onSelect: (id: string) => void;
  visible: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div ref={ref} className="browser-address-dropdown">
      <div className="browser-address-dropdown-header">
        <Search size={13} />
        <span>All pages</span>
      </div>
      {pages.map(page => (
        <button
          key={page.id}
          type="button"
          className={`browser-address-dropdown-item ${page.id === activePageId ? 'active' : ''}`}
          onClick={() => {
            onSelect(page.id);
            onClose();
          }}
        >
          <span className="browser-address-dropdown-icon">
            {page.icon || <Star size={14} />}
          </span>
          <span className="browser-address-dropdown-title">{page.title}</span>
          <span className="browser-address-dropdown-url">{page.url}</span>
        </button>
      ))}
    </div>
  );
}

/* ============================================================
   Default Page Layout
   ============================================================ */
function DefaultPageLayout({ page, accentColor }: { page: WebPage; accentColor: string }) {
  return (
    <div className="browser-page-default">
      <div className="browser-page-body">
        <div className="browser-page-header">
          <h1>{page.title}</h1>
          <p className="browser-page-desc">Project preview page.</p>
        </div>
        <div className="browser-page-lorem">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
            deserunt mollit anim id est laborum.
          </p>
          <div className="browser-page-tags">
            <span className="browser-page-tag" style={{ borderColor: `${accentColor}40`, color: accentColor }}>
              <ExternalLink size={11} />
              Live Demo
            </span>
            <span className="browser-page-tag" style={{ borderColor: `${accentColor}40`, color: accentColor }}>
              <Star size={11} />
              Featured
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Inner Component (no forwardRef — used by modal)
   ============================================================ */
type BrowserInnerProps = BrowserProjectMockProps & {
  forwardedRef?: React.Ref<BrowserProjectMockRef>;
};

function _BrowserProjectMockInner({
  pages = fallbackPages,
  initialOpenPages = [],
  initialActivePageId,
  homeTitle = 'Creative Workspace',
  homeSubtitle = 'Open a page to explore the experience',
  homeUrl = 'browser://new-tab',
  homeContent,
  showWindowControls = true,
  windowActionStyle = 'default',
  showAddressBar = true,
  showNavButtons = true,
  showHomeButton = true,
  showRefreshButton = true,
  showNewTabButton = true,
  showTabCloseButtons = true,
  showTabTooltips = true,
  showAddressDropdown = true,
  maxWidth = '960px',
  minHeight = '540px',
  accentColor = '#5b6eff',
  headerBgColor,
  borderColor,
  tabBgColor,
  tabActiveBgColor,
  onClosedContent,
  onPageChange,
  onMinimize,
  onClose,
  onMaximize,
  showExternalNav = false,
  hideHomeTab = false,
  forwardedRef,
}: BrowserInnerProps) {
  if (!pages.length) return null;

  type OpenTab = {
    tabId: string;
    pageId: string | null;
  };

  type HistoryEntry = {
    tabId: string | null;
    pageId: string | null;
  };

  const makeTabId = () => `tab-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const makeHomeTab = (): OpenTab => ({ tabId: makeTabId(), pageId: null });
  const makePageTab = (pageId: string): OpenTab => ({ tabId: makeTabId(), pageId });

  const bootTabs = useMemo(() => {
    const seed: OpenTab[] = hideHomeTab ? [] : [makeHomeTab()];
    initialOpenPages.forEach(id => {
      if (pages.some(p => p.id === id)) seed.push(makePageTab(id));
    });
    return seed;
  }, [initialOpenPages, pages, hideHomeTab]);

  const initialActiveTabId = useMemo(() => {
    if (initialActivePageId && pages.some(p => p.id === initialActivePageId)) {
      const pageTab = bootTabs.find(t => t.pageId === initialActivePageId);
      if (pageTab) return pageTab.tabId;
      return bootTabs[0]?.tabId;
    }
    return bootTabs[0]?.tabId;
  }, [bootTabs, initialActivePageId, pages]);

  // State
  const [openTabs, setOpenTabs] = useState<OpenTab[]>(bootTabs);
  const [activeTabId, setActiveTabId] = useState<string | null>(initialActiveTabId || null);
  const [history, setHistory] = useState<HistoryEntry[]>([
    { tabId: initialActiveTabId || null, pageId: initialActivePageId || null },
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [addressOpen, setAddressOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRefreshFlashing, setIsRefreshFlashing] = useState(false);
  const [closingTabIds, setClosingTabIds] = useState<string[]>([]);
  const [openingTabIds, setOpeningTabIds] = useState<string[]>([]);
  const [isClosed, setIsClosed] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);
  const [isReopening, setIsReopening] = useState(false);

  const markOpening = useCallback((tabId: string) => {
    setOpeningTabIds(prev => (prev.includes(tabId) ? prev : [...prev, tabId]));
    window.setTimeout(() => {
      setOpeningTabIds(prev => prev.filter(id => id !== tabId));
    }, 180);
  }, []);

  // Derived
  const activeTab = useMemo(() => openTabs.find(t => t.tabId === activeTabId) || null, [openTabs, activeTabId]);
  const activePage = useMemo(() => pages.find(p => p.id === activeTab?.pageId), [pages, activeTab?.pageId]);
  const isHomeScreen = !activeTab || activeTab.pageId === null;

  // Callbacks
  const addToHistory = useCallback(
    (entry: HistoryEntry) => {
      setHistory(prev => [...prev.slice(0, historyIndex + 1), entry]);
      setHistoryIndex(prev => prev + 1);
    },
    [historyIndex]
  );

  const openPage = useCallback(
    (id: string) => {
      if (!pages.find(p => p.id === id)) return;
      if (activeTabId) {
        const current = openTabs.find(t => t.tabId === activeTabId);
        if (current && current.pageId === null) {
          setOpenTabs(prev => prev.map(t => (t.tabId === activeTabId ? { ...t, pageId: id } : t)));
          addToHistory({ tabId: activeTabId, pageId: id });
          onPageChange?.(id);
          return;
        }
      }
      const newTab = makePageTab(id);
      setOpenTabs(prev => [...prev, newTab]);
      setActiveTabId(newTab.tabId);
      markOpening(newTab.tabId);
      addToHistory({ tabId: newTab.tabId, pageId: id });
      onPageChange?.(id);
    },
    [pages, activeTabId, openTabs, markOpening, addToHistory, onPageChange]
  );

  const closePage = useCallback(
    (tabId: string) => {
      setClosingTabIds(prev => (prev.includes(tabId) ? prev : [...prev, tabId]));
      window.setTimeout(() => {
        setOpenTabs(prev => {
          if (prev.length <= 1) {
            if (hideHomeTab && pages.length > 0) {
              const firstPage = pages[0];
              const tab = makePageTab(firstPage.id);
              setActiveTabId(tab.tabId);
              addToHistory({ tabId: tab.tabId, pageId: firstPage.id });
              onPageChange?.(firstPage.id);
              return [tab];
            }
            const home = makeHomeTab();
            setActiveTabId(home.tabId);
            addToHistory({ tabId: home.tabId, pageId: null });
            onPageChange?.(null);
            return [home];
          }
          const idx = prev.findIndex(t => t.tabId === tabId);
          const next = prev.filter(t => t.tabId !== tabId);
          if (activeTabId === tabId) {
            const fallback = next[idx] || next[idx - 1] || next[0] || null;
            setActiveTabId(fallback?.tabId || null);
            addToHistory({ tabId: fallback?.tabId || null, pageId: fallback?.pageId || null });
            onPageChange?.(fallback?.pageId || null);
          }
          return next;
        });
        setClosingTabIds(prev => prev.filter(id => id !== tabId));
      }, 170);
    },
    [activeTabId, addToHistory, onPageChange, hideHomeTab, pages]
  );

  const newTab = useCallback(() => {
    if (hideHomeTab && pages.length > 0) {
      const firstPage = pages[0];
      const tab = makePageTab(firstPage.id);
      setOpenTabs(prev => [...prev, tab]);
      setActiveTabId(tab.tabId);
      markOpening(tab.tabId);
      addToHistory({ tabId: tab.tabId, pageId: firstPage.id });
      onPageChange?.(firstPage.id);
      return;
    }
    const home = makeHomeTab();
    setOpenTabs(prev => [...prev, home]);
    setActiveTabId(home.tabId);
    markOpening(home.tabId);
    addToHistory({ tabId: home.tabId, pageId: null });
    onPageChange?.(null);
  }, [markOpening, addToHistory, onPageChange, hideHomeTab, pages]);

  // FIXED: goHome — se já estiver em home, não faz nada. Se estiver em página, converte a aba atual para home.
  const goHome = useCallback(() => {
    if (hideHomeTab) return;
    if (!activeTabId) return;
    const current = openTabs.find(t => t.tabId === activeTabId);
    if (!current) return;
    if (current.pageId === null) return; // já está em home
    setOpenTabs(prev => prev.map(t => (t.tabId === activeTabId ? { ...t, pageId: null } : t)));
    addToHistory({ tabId: activeTabId, pageId: null });
    onPageChange?.(null);
  }, [activeTabId, openTabs, addToHistory, onPageChange, hideHomeTab]);

  const goBack = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      const target = history[newIndex];
      if (!target) return;
      const exists = target.tabId ? openTabs.find(t => t.tabId === target.tabId) : null;
      if (!exists) return;
      if (exists.pageId !== target.pageId) {
        setOpenTabs(prev => prev.map(t => (t.tabId === exists.tabId ? { ...t, pageId: target.pageId } : t)));
      }
      setActiveTabId(exists.tabId);
      onPageChange?.(target.pageId || null);
    }
  }, [historyIndex, history, openTabs, onPageChange]);

  const goForward = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      const target = history[newIndex];
      if (!target) return;
      const exists = target.tabId ? openTabs.find(t => t.tabId === target.tabId) : null;
      if (!exists) return;
      if (exists.pageId !== target.pageId) {
        setOpenTabs(prev => prev.map(t => (t.tabId === exists.tabId ? { ...t, pageId: target.pageId } : t)));
      }
      setActiveTabId(exists.tabId);
      onPageChange?.(target.pageId || null);
    }
  }, [historyIndex, history, openTabs, onPageChange]);

  const setActiveTab = useCallback(
    (tabId: string) => {
      const exists = openTabs.find(t => t.tabId === tabId);
      if (!exists) return;
      setActiveTabId(tabId);
      onPageChange?.(exists.pageId || null);
    },
    [openTabs, onPageChange]
  );

  const getOpenTabs = useCallback(() => openTabs, [openTabs]);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setIsRefreshFlashing(true);
    window.setTimeout(() => {
      setRefreshKey(k => k + 1);
      setIsRefreshFlashing(false);
    }, 120);
    window.setTimeout(() => setIsRefreshing(false), 620);
  }, []);

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const closeWithCollapse = useCallback((onDone?: () => void) => {
    if (isClosed || isCollapsing) return;
    setIsCollapsing(true);
    window.setTimeout(() => {
      setIsClosed(true);
      setIsCollapsing(false);
      onDone?.();
    }, 220);
  }, [isClosed, isCollapsing]);

  const minimize = useCallback(() => {
    closeWithCollapse(onMinimize);
  }, [closeWithCollapse, onMinimize]);

  const closeBrowser = useCallback(() => {
    closeWithCollapse(onClose);
  }, [closeWithCollapse, onClose]);

  const maximize = useCallback(() => {
    setIsMaximized(true);
    onMaximize?.();
  }, [onMaximize]);

  const reopenBrowser = useCallback(() => {
    setOpenTabs(bootTabs);
    setActiveTabId(initialActiveTabId || null);
    setHistory([{ tabId: initialActiveTabId || null, pageId: initialActivePageId || null }]);
    setHistoryIndex(0);
    setAddressOpen(false);
    setRefreshKey(0);
    setClosingTabIds([]);
    setOpeningTabIds([]);
    setIsClosed(false);
    setIsCollapsing(false);
    setIsReopening(true);
    setIsMinimized(false);
    setIsMaximized(false);
    window.setTimeout(() => setIsReopening(false), 320);
  }, [bootTabs, initialActiveTabId, initialActivePageId]);

  useImperativeHandle(
    forwardedRef,
    () => ({
      openPage,
      closePage,
      goHome,
      newTab,
      goBack,
      goForward,
      refresh,
      reopen: reopenBrowser,
      minimize,
      maximize,
      setActiveTab,
      getOpenTabs,
    }),
    [openPage, closePage, goHome, newTab, goBack, goForward, refresh, reopenBrowser, minimize, maximize, setActiveTab, getOpenTabs]
  );

  if (isClosed) {
    return (
      <div className="browser-reopen-wrap">
        {typeof onClosedContent === 'function' ? (
          onClosedContent(reopenBrowser)
        ) : onClosedContent ? (
          onClosedContent
        ) : (
          <button type="button" className="browser-reopen-btn" onClick={reopenBrowser}>
            Reopen Browser
          </button>
        )}
      </div>
    );
  }

  const browserShell = (
    <motion.div
      className={`browser-shell-v2 browser-window-style-${windowActionStyle} ${isMinimized ? 'minimized' : ''} ${isCollapsing ? 'collapsing' : ''} ${isReopening ? 'reopening' : ''}`}
      initial={{ opacity: 0, y: 16, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      style={{
        '--browser-max-width': typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
        '--browser-min-height': typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
        '--browser-accent': accentColor,
        '--browser-header-bg': headerBgColor,
        '--browser-border': borderColor,
        '--browser-tab-bg': tabBgColor,
        '--browser-tab-active-bg': tabActiveBgColor,
      } as React.CSSProperties}
    >
      {/* ===== TOP BAR: Tabs (left) + Window Controls (right) ===== */}
      <div className="browser-topbar">
        <div
          className={`browser-tabs-strip ${openTabs.length >= 5 ? 'dense' : ''} ${openTabs.length >= 8 ? 'icons-only' : ''}`}
          role="tablist"
          aria-label="Browser tabs"
        >
          {openTabs.map(tab => {
            const page = tab.pageId ? pages.find(p => p.id === tab.pageId) : null;
            const isActive = activeTabId === tab.tabId;
            const title = page?.title || 'Home';
            const isClosing = closingTabIds.includes(tab.tabId);
            const isOpening = openingTabIds.includes(tab.tabId);
            return (
              <div key={tab.tabId}>
                <TabTooltip
                  enabled={showTabTooltips}
                  content={
                    <div className="browser-tab-tooltip-inner">
                      <div className="browser-tab-tooltip-icon">{page?.icon || <Home size={20} />}</div>
                      <div className="browser-tab-tooltip-info">
                        <div className="browser-tab-tooltip-title">{page?.title || 'Home'}</div>
                        <div className="browser-tab-tooltip-url">{page?.url || homeUrl}</div>
                      </div>
                    </div>
                  }
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={title}
                    className={`browser-tab-v2 ${isActive ? 'active' : ''} ${isOpening ? 'opening' : ''} ${isClosing ? 'closing' : ''}`}
                    onClick={() => {
                      setActiveTabId(tab.tabId);
                      addToHistory({ tabId: tab.tabId, pageId: tab.pageId || null });
                      onPageChange?.(tab.pageId || null);
                    }}
                  >
                    <span className="browser-tab-v2-icon">{page?.icon || <Home size={12} />}</span>
                    <span className="browser-tab-v2-title">{title}</span>
                    {showTabCloseButtons && (
                      <span
                        className="browser-tab-v2-close"
                        onClick={e => {
                          e.stopPropagation();
                          closePage(tab.tabId);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={e => e.key === 'Enter' && closePage(tab.tabId)}
                      >
                        <X size={10} strokeWidth={2.5} />
                      </span>
                    )}
                  </button>
                </TabTooltip>
              </div>
            );
          })}
          {showNewTabButton && (
            <TabTooltip enabled={showTabTooltips} content="New tab">
              <button type="button" className="browser-newtab-btn" aria-label="New tab" onClick={newTab}>
                <Plus size={14} />
              </button>
            </TabTooltip>
          )}
        </div>

        {showWindowControls && (
          <div className="browser-window-controls">
            {windowActionStyle === 'mac' ? (
              <>
                <button type="button" className="browser-win-dot close" aria-label="Close window" onClick={closeBrowser}>
                  <X size={9} />
                </button>
                <button type="button" className="browser-win-dot minimize" aria-label="Minimize window" onClick={minimize}>
                  <Minus size={9} />
                </button>
                <button type="button" className="browser-win-dot maximize" aria-label="Maximize window" onClick={maximize}>
                  <Square size={8} />
                </button>
              </>
            ) : (
              <>
                <button type="button" className="browser-win-btn minimize" aria-label="Minimize window" onClick={minimize}>
                  <Minus size={13} strokeWidth={2.25} />
                </button>
                <button type="button" className="browser-win-btn maximize" aria-label="Maximize window" onClick={maximize}>
                  <Square size={10} strokeWidth={2} />
                </button>
                <button type="button" className="browser-win-btn close" aria-label="Close window" onClick={closeBrowser}>
                  <X size={12} />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* ===== ADDRESS BAR ===== */}
      {showAddressBar && !isMinimized && (
        <div className="browser-toolbar">
          {showNavButtons && (
            <div className="browser-nav-group">
              <button type="button" className="browser-tool-btn" aria-label="Back" onClick={goBack} disabled={!canGoBack}>
                <ArrowLeft size={14} />
              </button>
              <button type="button" className="browser-tool-btn" aria-label="Forward" onClick={goForward} disabled={!canGoForward}>
                <ArrowRight size={14} />
              </button>
              {showRefreshButton && (
                <button
                  type="button"
                  className={`browser-tool-btn ${isRefreshing ? 'refreshing' : ''}`}
                  aria-label="Refresh"
                  onClick={refresh}
                >
                  <RefreshCw size={12} />
                </button>
              )}
              {showHomeButton && (
                <button type="button" className="browser-tool-btn" aria-label="Home" onClick={goHome}>
                  <Home size={13} />
                </button>
              )}
            </div>
          )}

          <div
            className="browser-omnibox-v2"
            onClick={() => showAddressDropdown && setAddressOpen(true)}
            role="button"
            tabIndex={0}
            aria-label="Address bar, click to open dropdown"
            aria-expanded={addressOpen}
            onKeyDown={e => e.key === 'Enter' && showAddressDropdown && setAddressOpen(true)}
          >
            <span className="browser-omnibox-favicon">
              <Lock size={11} />
            </span>
            <span className="browser-omnibox-url-v2">
              {isHomeScreen ? homeUrl : activePage?.url || ''}
            </span>
            {showAddressDropdown && <ChevronDown size={12} className="browser-omnibox-chevron" />}
            {showAddressDropdown && (
              <AddressDropdown
                pages={pages}
                activePageId={activePage?.id || ''}
                onSelect={openPage}
                visible={addressOpen}
                onClose={() => setAddressOpen(false)}
              />
            )}
          </div>
        </div>
      )}

      {/* ===== VIEWPORT ===== */}
      {!isMinimized && (
        <div className={`browser-viewport-v2 ${isRefreshFlashing ? 'refresh-flash' : ''}`} key={refreshKey}>
          {isHomeScreen ? (
            homeContent ? (
              homeContent(pages, openPage)
            ) : (
              <DefaultHomeScreen
                pages={pages}
                onOpenPage={openPage}
                title={homeTitle}
                subtitle={homeSubtitle}
                accentColor={accentColor}
              />
            )
          ) : (
            <div className="browser-tab-content-v2 active">
              {activePage?.content ? (
                activePage.content
              ) : activePage ? (
                <DefaultPageLayout page={activePage} accentColor={accentColor} />
              ) : null}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );

  return (
    <>
      {showExternalNav && (
        <div className="browser-external-nav">
          <button type="button" className="browser-external-btn" onClick={goBack} disabled={!canGoBack} aria-label="Back">
            <ArrowLeft size={16} />
          </button>
          <button type="button" className="browser-external-btn" onClick={goForward} disabled={!canGoForward} aria-label="Forward">
            <ArrowRight size={16} />
          </button>
          <button type="button" className="browser-external-btn" onClick={refresh} aria-label="Refresh">
            <RefreshCw size={14} />
          </button>
          <button type="button" className="browser-external-btn" onClick={goHome} aria-label="Home">
            <Home size={14} />
          </button>
        </div>
      )}

      {browserShell}

      {/* Maximized modal */}
      <AnimatePresence>
        {isMaximized && (
          <motion.div
            className="browser-maximized-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsMaximized(false)}
          >
            <motion.div
              className="browser-maximized-wrap"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={e => e.stopPropagation()}
            >
              <_BrowserProjectMockInner
                pages={pages}
                initialOpenPages={openTabs.map(t => t.pageId).filter(Boolean) as string[]}
                initialActivePageId={activePage?.id}
                homeTitle={homeTitle}
                homeSubtitle={homeSubtitle}
                homeUrl={homeUrl}
                homeContent={homeContent}
                showWindowControls
                windowActionStyle={windowActionStyle}
                showAddressBar
                showNavButtons
                showHomeButton
                showRefreshButton
                showNewTabButton
                showTabCloseButtons
                showTabTooltips
                showAddressDropdown
                hideHomeTab={hideHomeTab}
                maxWidth="1200px"
                minHeight="80vh"
                accentColor={accentColor}
                headerBgColor={headerBgColor}
                borderColor={borderColor}
                tabBgColor={tabBgColor}
                tabActiveBgColor={tabActiveBgColor}
                onPageChange={onPageChange}
              />
              <button
                type="button"
                className="browser-maximized-close"
                onClick={() => setIsMaximized(false)}
                aria-label="Close maximized view"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ============================================================
   Public Component (forwardRef wrapper)
   ============================================================ */
export const BrowserProjectMock = forwardRef<BrowserProjectMockRef, BrowserProjectMockProps>(
  function BrowserProjectMock(props, ref) {
    return <_BrowserProjectMockInner {...props} forwardedRef={ref} />;
  }
);

BrowserProjectMock.displayName = 'BrowserProjectMock';
