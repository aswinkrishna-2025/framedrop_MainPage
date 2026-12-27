import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { createServer, defineConfig } from "vite";

// After the build, write the finished page into index.html, so that search engines, link previews
// and visitors on slow connections get the words and links before any script has run.
function prerender() {
  let config;
  return {
    name: "prerender",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const server = await createServer({
        root: config.root,
        base: config.base,
        configFile: false,
        cacheDir: resolve(config.root, "node_modules/.vite-prerender"),
        appType: "custom",
        logLevel: "error",
        mode: "production",
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const { render, structuredData } = await server.ssrLoadModule("/src/prerender.jsx");
        const file = resolve(config.root, config.build.outDir, "index.html");
        const page = (await readFile(file, "utf8"))
          .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
          .replace(
            "</head>",
            () => `  <script type="application/ld+json">${structuredData()}</script>\n  </head>`,
          );
        await writeFile(file, page);
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), prerender()],
});
