export const AVATARS = [
  '/images/avatar/cat-1.webp',
  '/images/avatar/cat-2.webp',
  '/images/avatar/cat-3.webp',
  '/images/avatar/cat-4.webp',
  '/images/avatar/cat-5.webp',
  '/images/avatar/dog-1.webp',
  '/images/avatar/dog-2.webp',
  '/images/avatar/dog-3.webp',
  '/images/avatar/dog-4.webp',
  '/images/avatar/dog-5.webp',
] as const;

export type AvatarPath = (typeof AVATARS)[number];
