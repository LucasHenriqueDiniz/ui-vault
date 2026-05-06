import type { ComponentId } from './config';

export type ComponentCategory = 'layout' | 'text' | 'data-display' | 'buttons' | 'visual';

export type ComponentRegistryItem = {
  id: ComponentId;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  category: ComponentCategory;
  image: string;
  mediaThumb?: string;
  mediaVideo?: string;
};

export const componentRegistry: ComponentRegistryItem[] = [
  {
    id: 'character',
    slug: 'character-hero',
    title: 'Character Hero',
    shortTitle: 'Character',
    description: 'Interactive hero avatar with layered waves, background intro text, and face reaction.',
    tags: ['motion', 'hero', 'svg'],
    category: 'visual',
    image: '/images/placeholders/character-hero.jpg',
    mediaThumb: '/components/character/character.png',
    mediaVideo: '/components/character/character.mp4',
  },
  {
    id: 'browser',
    slug: 'browser-mock',
    title: 'Browser Mock',
    shortTitle: 'Browser',
    description: 'Product-like browser shell with tabs, controls, and configurable visual behavior.',
    tags: ['layout', 'mock', 'product'],
    category: 'layout',
    image: '/images/placeholders/browser-mock.jpg',
    mediaThumb: '/components/browser/browser.png',
    mediaVideo: '/components/browser/browser.mp4',
  },
  {
    id: 'timeline',
    slug: 'timeline',
    title: 'Timeline',
    shortTitle: 'Timeline',
    description: 'Alternating timeline with center rail, floating markers, arrows, and custom card content.',
    tags: ['data-display', 'timeline', 'scroll'],
    category: 'data-display',
    image: '/images/placeholders/timeline.jpg',
    mediaThumb: '/components/timeline/timeline.png',
    mediaVideo: '/components/timeline/timeline.mp4',
  },
  {
    id: 'journey',
    slug: 'orbital-journey-map',
    title: 'Orbital Journey Map',
    shortTitle: 'Journey',
    description: 'Solar-style journey map with orbiting planets, tabs, tooltips, and modal details.',
    tags: ['visual', 'interactive', 'canvas'],
    category: 'data-display',
    image: '/images/placeholders/orbital-journey-map.jpg',
    mediaThumb: '/components/orbital-journey/orbital-journey.png',
    mediaVideo: '/components/orbital-journey/orbital-journey.mp4',
  },
  {
    id: 'language',
    slug: 'language-switcher',
    title: 'Hover Preview Toggle',
    shortTitle: 'Preview Toggle',
    description: 'Single button toggle that previews the next option on hover and confirms on click.',
    tags: ['buttons', 'toggle', 'animation'],
    category: 'buttons',
    image: '/images/placeholders/language-switcher.jpg',
    mediaThumb: '/components/preview-toggle/preview-toggle.png',
    mediaVideo: '/components/preview-toggle/preview-toggle.mp4',
  },
  {
    id: 'skills',
    slug: 'skills-graph',
    title: 'Skills Graph',
    shortTitle: 'Skills',
    description: 'Animated experience bars with synchronized icon grid, tooltips, and learning section.',
    tags: ['data-display', 'chart', 'interactive'],
    category: 'data-display',
    image: '/images/placeholders/skills-graph.jpg',
    mediaThumb: '/components/skills-graph/skills-graph.png',
    mediaVideo: '/components/skills-graph/skills-graph.mp4',
  },
  {
    id: 'testimonial',
    slug: 'testimonial-carousel',
    title: 'Testimonial Carousel',
    shortTitle: 'Testimonials',
    description: 'Background avatar grid with auto-rotating testimonial carousel and pause-on-hover.',
    tags: ['visual', 'carousel', 'interactive'],
    category: 'data-display',
    image: '/images/placeholders/guestbook.jpg',
    mediaThumb: '/components/testimonials/testimonials.png',
    mediaVideo: '/components/testimonials/testimonials.mp4',
  },
  {
    id: 'rotating',
    slug: 'rotating-text',
    title: 'Rotating Text',
    shortTitle: 'Rotating',
    description: 'Character-by-character rotating text animation with spring physics and stagger effects.',
    tags: ['text', 'animation', 'hero'],
    category: 'text',
    image: '/images/placeholders/rotating-text.jpg',
    mediaThumb: '/components/rotating-text/rotating-text.png',
    mediaVideo: '/components/rotating-text/rotating-text.mp4',
  },
  {
    id: 'browsercarousel',
    slug: 'browser-carousel',
    title: 'Browser Carousel',
    shortTitle: 'Carousel',
    description: 'Browser mock with tab navigation and synchronized side panel for showcasing any content.',
    tags: ['layout', 'browser', 'showcase'],
    category: 'layout',
    image: '/images/placeholders/browser-carousel.jpg',
    mediaThumb: '/components/browser-carousel/browser-carousel.png',
    mediaVideo: '/components/browser-carousel/browser-carousel.mp4',
  },
  {
    id: 'githubstars',
    slug: 'github-stars',
    title: 'GitHub Stars Badge',
    shortTitle: 'GitHub Stars',
    description: 'Animated star count badge with sliding digits, fill animation, and gold particle burst.',
    tags: ['buttons', 'badge', 'animation'],
    category: 'buttons',
    image: '/images/placeholders/github-stars.jpg',
    mediaThumb: '/components/github-stars/github-stars.png',
    mediaVideo: '/components/github-stars/github-stars.mp4',
  },
  {
    id: 'sectiontitle',
    slug: 'animated-heading',
    title: 'Animated Heading',
    shortTitle: 'Heading',
    description: 'Animated section heading with configurable entrance: subtitle, icon spin, title slide, accent fade.',
    tags: ['text', 'heading', 'animation'],
    category: 'text',
    image: '/images/placeholders/animated-heading.jpg',
    mediaThumb: '/components/heading/heading.png',
    mediaVideo: '/components/heading/heading.mp4',
  },
];

export const componentBySlug = new Map(componentRegistry.map(item => [item.slug, item]));
export const componentById = new Map(componentRegistry.map(item => [item.id, item]));
