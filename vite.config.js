import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import sharp from "sharp";

const favicon = fileURLToPath(new URL("./public/favicon.ico", import.meta.url));
const faviconVersion = existsSync(favicon) ? createHash("md5").update(readFileSync(favicon)).digest("hex").slice(0, 8) : "0";
const clear = { r: 0, g: 0, b: 0, alpha: 0 };

const images = {
  "portrait.webp": { type: "image/webp", make: () => sharp(favicon).webp({ quality: 82, effort: 6 }).toBuffer() },
  "icon.png": { type: "image/png", make: () => sharp(favicon).resize(64, 64, { fit: "contain", background: clear }).png({ compressionLevel: 9 }).toBuffer() },
};

export default defineConfig({
  base: "./",
  define: { __FAVICON_VERSION__: JSON.stringify(faviconVersion) },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "favicon-version",
      transformIndexHtml: (html) =>
        html
          .replace(`<link rel="icon" type="image/x-icon" href="./favicon.ico" />`, `<link rel="icon" type="image/png" href="./icon.png?v=${faviconVersion}" />`)
          .replace("</title>", `</title>\n    <link rel="preload" as="image" type="image/webp" href="./portrait.webp?v=${faviconVersion}" fetchpriority="high" />`),
    },
    {
      name: "images",
      configureServer(server) {
        for (const [name, { type, make }] of Object.entries(images)) {
          server.middlewares.use(`/${name}`, async (_req, res) => {
            res.setHeader("Content-Type", type);
            res.end(await make());
          });
        }
      },
      async generateBundle() {
        if (!existsSync(favicon)) return;
        for (const [name, { make }] of Object.entries(images)) this.emitFile({ type: "asset", fileName: name, source: await make() });
      },
    },
  ],
});
