import type { ReactNode } from 'react';

/**
 * Represents a web page inside the BrowserProjectMock.
 * Each page becomes a navigable tab with its own content.
 */
export type WebPage = {
  /** Unique identifier for the page */
  id: string;
  /** Page title shown in the tab */
  title: string;
  /** URL displayed in the address bar */
  url: string;
  /** Optional icon for the browser tab */
  icon?: ReactNode;
  /** Optional custom React content. If not provided, a default layout is rendered. */
  content?: ReactNode;
};
