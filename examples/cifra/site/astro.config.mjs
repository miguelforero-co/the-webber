import { defineConfig } from "astro/config";

// base matches the hub subpath (python http.server at projects/ on :4173).
// For real deployment, remove base or set it to the production path.
export default defineConfig({
  server: { port: 4174 },
  devToolbar: { enabled: false },
  base: "/cifra/site/dist/",
});
