# UI Vault

<img src=".github/components.webp" alt="The component index: cards with a moving preview of each component, from a character hero to a map of orbits" width="100%" />

**[ui.lucashdo.com](https://ui.lucashdo.com)** · The React components I built for my own projects and experiments, in one place. Open one and you get it working, its props to play with and the code to copy.

There are 18 so far:

- **Text and buttons:** rotating text, animated heading, 3D button, GitHub stars badge
- **Layout:** browser mock, browser carousel, hamburger menu overlay, testimonial carousel
- **Data:** timeline, orbital journey map, skills graph
- **Backgrounds:** rain, snow, meteor shower, starry sky, rainbow
- **And:** an avatar whose face reacts to you, and a toggle that previews each option on hover

## Using a component

There is no package to install. Open the component on the site, copy the code and the CSS from its page, and install the dependencies it lists.

## Running it

With Node 20.19 or newer:

```bash
npm install
npm run dev
npm test
```

## Adding a component

1. Put it in `src/components/lab/`.
2. Describe it in `src/docs/registry.ts`, which makes its card in the index.
3. Write its page, with props and example, in `src/docs/config.ts`.
4. Add its picture and video to `public/components/`.

Everything that reaches `main` is built and published by GitHub Actions to Cloudflare Pages. [DEPLOY.md](DEPLOY.md) has the details.
