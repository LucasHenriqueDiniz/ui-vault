import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MousePointerClick } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { BrowserProjectMock } from './BrowserProjectMock';
import type { BrowserProjectMockRef, WebPage } from './BrowserProjectMock';

export type BrowserCarouselItem = {
  id: string;
  title: string;
  description?: string;
  browserContent: React.ReactNode;
  panelContent?: React.ReactNode;
};

type BrowserCarouselProps = {
  items: BrowserCarouselItem[];
  showDots?: boolean;
  showHint?: boolean;
  hintText?: string;
  accentColor?: string;
};

export function BrowserCarousel({
  items,
  showDots = true,
  showHint = true,
  hintText = 'Click a tab to navigate',
  accentColor = '#36c2d9',
}: BrowserCarouselProps) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');
  const activeItem = items.find(i => i.id === activeId) || items[0];
  const activeIndex = items.findIndex(i => i.id === activeId);
  const browserRef = useRef<BrowserProjectMockRef>(null);
  const [hintDismissed, setHintDismissed] = useState(false);

  const pages: WebPage[] = items.map(item => ({
    id: item.id,
    title: item.title,
    url: `/${item.id}`,
    content: item.browserContent,
  }));

  const handlePageChange = useCallback((pageId: string | null) => {
    if (pageId) {
      setActiveId(pageId);
      setHintDismissed(true);
    }
  }, []);

  const handlePrev = useCallback(() => {
    const tabs = browserRef.current?.getOpenTabs() ?? [];
    const idx = tabs.findIndex(t => t.pageId === activeId);
    if (idx === -1 || tabs.length === 0) return;
    const prevIdx = idx <= 0 ? tabs.length - 1 : idx - 1;
    browserRef.current?.setActiveTab(tabs[prevIdx].tabId);
  }, [activeId]);

  const handleNext = useCallback(() => {
    const tabs = browserRef.current?.getOpenTabs() ?? [];
    const idx = tabs.findIndex(t => t.pageId === activeId);
    if (idx === -1 || tabs.length === 0) return;
    const nextIdx = idx >= tabs.length - 1 ? 0 : idx + 1;
    browserRef.current?.setActiveTab(tabs[nextIdx].tabId);
  }, [activeId]);

  const goToItem = useCallback((itemId: string) => {
    const tabs = browserRef.current?.getOpenTabs() ?? [];
    const tab = tabs.find(t => t.pageId === itemId);
    if (tab) browserRef.current?.setActiveTab(tab.tabId);
  }, []);

  const displayHint = showHint && !hintDismissed;

  return (
    <div className="bcar-layout">
      <div className="bcar-browser-wrap">
        <BrowserProjectMock
          ref={browserRef}
          pages={pages}
          initialOpenPages={items.map(i => i.id)}
          initialActivePageId={items[0]?.id}
          hideHomeTab
          showAddressBar={false}
          showNavButtons={false}
          showHomeButton={false}
          showRefreshButton={false}
          showNewTabButton={false}
          showWindowControls={false}
          showTabCloseButtons={false}
          showTabTooltips={false}
          showAddressDropdown={false}
          maxWidth="100%"
          minHeight="400px"
          accentColor={accentColor}
          onPageChange={handlePageChange}
        />

        {/* Hint floating below the tab bar */}
        <AnimatePresence>
          {displayHint && (
            <motion.div
              className="bcar-hint"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <span className="bcar-hint-arrow-up" />
              <MousePointerClick size={13} />
              <span>{hintText}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="bcar-panel">
        {showDots && (
          <div className="bcar-progress">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`bcar-progress-dot ${i === activeIndex ? 'active' : ''}`}
                onClick={() => goToItem(item.id)}
                aria-label={`Go to ${item.title}`}
              />
            ))}
          </div>
        )}

        <div className="bcar-nav">
          <button
            type="button"
            className="bcar-nav-btn"
            onClick={handlePrev}
            aria-label="Previous"
          >
            <ArrowLeft size={16} />
          </button>
          <span className="bcar-nav-label">{activeItem?.title}</span>
          <button
            type="button"
            className="bcar-nav-btn"
            onClick={handleNext}
            aria-label="Next"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeItem && (
            <motion.div
              key={activeItem.id}
              className="bcar-details"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeItem.panelContent ? (
                activeItem.panelContent
              ) : (
                <>
                  <h3>{activeItem.title}</h3>
                  {activeItem.description && <p>{activeItem.description}</p>}
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
