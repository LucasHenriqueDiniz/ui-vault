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
    expect(screen.getByText('Lucas UI Database')).toBeInTheDocument();
  });

  it('shows the homepage heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Beautiful Component Collection' })).toBeInTheDocument();
  });

  it('shows entry points in sidebar', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Component Index' })).toBeInTheDocument();
  });
});
