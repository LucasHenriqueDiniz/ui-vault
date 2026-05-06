# Adding Components

This guide explains how to add a new component to Lucas UI Vault.

## 1) Create the component
- Place it under: `src/components/lab/`
- Export a named component.

Example:
```tsx
export function FancyCard(props: FancyCardProps) {
  return <div>...</div>;
}
```

## 2) Register route + index metadata
Update: `src/docs/registry.ts`

Add a new entry to `componentRegistry`:
- `id` (must match `ComponentId`)
- `slug` (used in `/components/<slug>`)
- `title`, `shortTitle`, `description`, `tags`, `image`

## 3) Add docs meta (usage + props)
Update: `src/docs/config.ts`

In `componentMeta`, add:
- `title`
- `usage` snippet
- `props` table rows

Also extend `ComponentId` union with the new id.

## 4) Render it in App
Update: `src/App.tsx`

- Import your component
- In preview resolver, add a branch for your `ComponentId`
- Add customize controls (if needed)
- Add extra Types section (if needed)

## 5) Optional styles
- Prefer extending `src/app.css` for shell-level styles
- Use `src/components/lab/lab-components.css` for component-level styles

## 6) Verify URL behavior
- Open `/components/<your-slug>` directly
- Refresh the page
- Use browser back/forward

## 7) Validate build
Run:
```bash
npm run build
```
