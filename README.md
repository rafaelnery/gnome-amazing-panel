# GNOME Shell Extension Starter
A template for creating GNOME Shell extensions using TypeScript.

This template uses [@girs/gnome-shell](https://github.com/gjsify/gnome-shell/tree/main/packages/gnome-shell) to provide the types,
[Rollup](https://rollupjs.org/guide/en/) to transpile/bundle the extension

All output files are human readable including node modules, no minification is done.

## Getting Started
Clone repository and install dependencies:
```bash
git clone https://github.com/rafaelnery/gnome-amazing-panel
cd gnome-amazing-panel
pnpm install
```
## Scripts
- `pnpm run build`: Bundle the `src` to `out/dist` directory.
- `pnpm run pack`: Zip `out/dist` using `gnome-extension` to `out` directory.
- `pnpm run make`: Build and pack the extension, then install it using `gnome-extension`.

