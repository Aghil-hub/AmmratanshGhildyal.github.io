import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves the site from a sub-path; the deploy workflow sets PAGES_BASE_PATH.
// Everywhere else (Lovable preview, local dev) the site lives at "/".
const base = process.env["PAGES_BASE_PATH"] ?? "/";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    // The whole site is prerendered to static HTML: it is hosted on GitHub Pages, with no server.
    pages: [{ path: "/" }],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
  vite: { base },
});
