# AGENTS

## Project Purpose
Lucas UI Vault is a component showcase focused on polished, interactive UI blocks.
It provides:
- live preview,
- prop customization,
- usage snippets,
- type hints for integration.

## Routing Convention
- Home/index: `/`
- Component detail: `/components/<slug>`

Current slugs:
- `character-hero`
- `browser-mock`
- `timeline`
- `orbital-journey-map`

## Source of Truth
- Component navigation and URL metadata: `src/docs/registry.ts`
- Usage and props tables: `src/docs/config.ts` (`componentMeta`)
- Shell layout and visual identity: `src/app.css`

## UI Identity
- Theme direction: Deep Ocean
- Typography: Sora
- Keep color system token-driven (`:root` variables in `src/app.css`)
- Avoid adding raw hex colors in many places; extend tokens first

## Adding New Components
Follow `docs/ADDING_COMPONENTS.md`.

## Quality Checklist
Before finishing changes:
1. Route works directly via URL (`/components/<slug>`)
2. Sidebar + index card open the same slug
3. Preview/Code/Customize/Props render correctly
4. Mobile layout remains usable
5. Build passes: `npm run build`
