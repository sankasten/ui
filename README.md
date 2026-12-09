# Sankasten

The Sankasten design system: design tokens, the shared control styles, the icon set and the Vue 3 components built on them.

## Use

```sh
npm install --save-exact @sankasten/ui
```

The package ships its TypeScript and Vue single-file sources, compiled by the app's own build, so the app needs Vite with `@vitejs/plugin-vue` (or another bundler that compiles `.vue` files) and Vue 3.5 or later. Import the styles once at startup, then the components from the package entry:

```ts
import '@sankasten/ui/styles/index.css'
import { AppButton, AppInput } from '@sankasten/ui'
```

The fonts the type tokens name (Comfortaa Variable, DM Sans Variable, JetBrains Mono Variable) are bundled by the app, for example from the `@fontsource-variable` packages.

## Develop

```sh
npm ci
npm run dev        # the documentation site
npm run typecheck
npm run lint
npm test
npm run build      # the static documentation site into dist/
```

## Release

Versions are staged only by the release workflow, from a `v<version>` tag that matches `package.json`, after the maintainer approves the run, and go public only when the maintainer approves the staged version on npm with 2FA. Each one carries npm provenance, which `npm audit signatures` verifies.

## License

Apache-2.0, see `LICENSE`. Copyright is held by The Sankasten Authors, listed in `AUTHORS`.
