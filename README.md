# Vision Pro landing

Astro + React base app for the Vision Pro gym landing site. No page features are implemented yet; the design and content plan lives in [`../TODO.md`](../TODO.md).

## Commands

| Command                | Action                                   |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the dev server at `localhost:4321` |
| `npm run build`        | Build the production site to `./dist/`   |
| `npm run preview`      | Preview the production build locally     |
| `npm run check`        | Run `astro check` (types + diagnostics)  |
| `npm run format`       | Format with Prettier                     |
| `npm run format:check` | Check formatting without writing         |

## Stack

- Astro 7 (static output by default)
- React 19 through `@astrojs/react` (use islands only)
- TypeScript strict
- Prettier with `prettier-plugin-astro`

## Layout

```text
landing/
├─ public/          static assets
├─ src/
│  └─ pages/        routes
├─ astro.config.mjs
├─ tsconfig.json
└─ package.json
```

Reference images for the design live in [`../resources/`](../resources/).
