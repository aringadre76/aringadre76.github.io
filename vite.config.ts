import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pages, pageTitle } from "./src/routes";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-pages",
      // GitHub Pages serves a directory index for each shared portfolio URL.
      generateBundle: {
        order: "post",
        handler(_, bundle) {
          const index = bundle["index.html"];
          if (index?.type !== "asset" || typeof index.source !== "string") {
            this.error("Missing built index.html");
          }
          const homeTitle = pageTitle("/").replaceAll("&", "&amp;");
          for (const { path } of pages) {
            if (path === "/") continue;
            this.emitFile({
              type: "asset",
              fileName: path.slice(1) + "/index.html",
              source: index.source.replaceAll(homeTitle, pageTitle(path)),
            });
          }
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        notfound: "404.html",
      },
    },
  },
});
