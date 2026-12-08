# Ammratansh Ghildyal — Portfolio

Static portfolio hosted at https://aghil-hub.github.io/AmmratanshGhildyal.github.io/.

## GitHub Pages deployment

The production repository is `Aghil-hub/AmmratanshGhildyal.github.io`, with `main` as its default branch.

1. In the repository, open **Settings → Pages** and select **GitHub Actions** as the source.
2. Push source changes to `main`, or open **Actions → Deploy to GitHub Pages → Run workflow** on `main`.
3. Wait for both the `build` and `deploy` jobs to finish successfully.

`.github/workflows/deploy.yml` installs the locked dependencies with Bun, prerenders the site, and publishes `.output/public`. The workflow sets `PAGES_BASE_PATH=/AmmratanshGhildyal.github.io/`; local development and Lovable previews use `/`. No server, backend, or deployment secrets are required.

Existing legacy files at the repository root are not part of the deployed artifact; the workflow only publishes `.output/public` and removes the old root `assets/` and `index.html` from its temporary checkout before building.

## Editing with Lovable

Lovable Git sync cannot connect to an existing repository. Copying source into this production repository through GitHub does **not** establish two-way sync. Subsequent Lovable changes must be transferred into this repository separately, preserving its history. Do not assume the production site updates when only the Lovable preview changes.

## Development

Install [Bun](https://bun.sh), then:

```sh
git clone https://github.com/Aghil-hub/AmmratanshGhildyal.github.io.git
cd AmmratanshGhildyal.github.io
bun install --frozen-lockfile
bun run dev
```

Run `bun run lint` and `bun run test` before deploying changes.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
