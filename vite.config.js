import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Same as the /nexbill rewrites in vercel.json, for `npm run dev` and `npm run preview`.
const serveNexbill = (server) => {
  server.middlewares.use((req, _res, next) => {
    const [path, query] = req.url.split("?");
    const match = path.match(/^\/nexbill(?:\/(privacy|terms|delete-account)?)?$/);
    if (match) req.url = `/nexbill/${match[1] || "index"}.html${query ? `?${query}` : ""}`;
    next();
  });
};

export default defineConfig({
  plugins: [
    react(),
    { name: "nexbill-pages", configureServer: serveNexbill, configurePreviewServer: serveNexbill },
  ],
});
