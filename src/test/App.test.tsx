import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';

// Mock JSZip to avoid bundling issues in test environment
vi.mock('jszip', () => ({
  default: class MockJSZip {
    file() { return this; }
    async generateAsync() { return new Blob(); }
  },
}));

describe('App smoke test', () => {
  it('renders the top navigation brand', () => {
    render(<App />);
    expect(screen.getByText('Lucas UI Vault')).toBeInTheDocument();
  });

  it('shows the introduction heading on home', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Introduction' })).toBeInTheDocument();
  });

  it('renders component index cards', () => {
    render(<App />);
    expect(screen.getByText('Character Hero')).toBeInTheDocument();
    expect(screen.getByText('Browser Mock')).toBeInTheDocument();
  });
});
