export const MOCK_IMAGES = [
  '/images/cat.webp',
  '/images/dog.webp',
  '/images/frog.webp',
  '/images/hedgehog.webp',
  '/images/squirrel.webp',
] as const;

export type MockImagePath = (typeof MOCK_IMAGES)[number];
