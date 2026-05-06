import { createElement as h } from 'react';
import { BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { MOCK_IMAGES } from '../constants/mockImages';
import type { TimelineEntry } from '../types';

export const timelineEntries: TimelineEntry[] = [
  {
    pillContent: '2021',
    title: 'UI Foundations',
    subtitle: 'Design System Start',
    description: 'I standardized typography, spacing, and tokens to speed up reusable UI delivery.',
    icon: GraduationCap,
    content: h('div', { className: 'timeline-test-mock timeline-test-mock-stats' }, [
      h('div', { className: 'timeline-test-chip', key: 'a' }, '+32%'),
      h('div', { className: 'timeline-test-chip', key: 'b' }, '12 Components'),
      h('div', { className: 'timeline-test-chip', key: 'c' }, '4 Releases'),
    ]),
  },
  {
    pillContent: '2022',
    title: 'First Freelance Projects',
    subtitle: 'Frontend Developer',
    description: 'I delivered production interfaces for small clients and validated reusable component patterns.',
    icon: BriefcaseBusiness,
  },
  {
    pillContent: '2023',
    title: 'Component Workflow',
    subtitle: 'UI Systems',
    description: 'I converted full sections into independent blocks to improve delivery speed and reduce rework.',
    icon: BriefcaseBusiness,
    content: h('div', { className: 'timeline-test-mock timeline-test-mock-image' }, [
      h('img', { src: MOCK_IMAGES[2], alt: 'Frog showcase visual', loading: 'lazy', key: 'img' }),
    ]),
  },
  {
    pillContent: '2024',
    title: 'Portfolio Evolution',
    subtitle: 'Visual Engineering',
    description: 'I introduced animated SVG, browser mock interactions, and an interactive timeline as a visual standard.',
    icon: GraduationCap,
    content: h('div', { className: 'timeline-test-mock timeline-test-mock-browser' }, [
      h('div', { className: 'timeline-test-mock-browser-top', key: 'top' }),
      h('div', { className: 'timeline-test-mock-browser-body', key: 'body' }),
    ]),
  },
  {
    pillContent: '2025',
    title: 'Scale and Refinement',
    subtitle: 'Product Interface',
    description: 'I validated behavior across different card sizes to guarantee consistency on desktop and mobile.',
    icon: BriefcaseBusiness,
    content: h('div', { className: 'timeline-test-mock timeline-test-mock-tall' }, [
      h('div', { className: 'timeline-test-mock-line', key: 'l1' }),
      h('div', { className: 'timeline-test-mock-line', key: 'l2' }),
      h('div', { className: 'timeline-test-mock-line short', key: 'l3' }),
    ]),
  },
];
