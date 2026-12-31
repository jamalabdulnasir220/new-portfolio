import { readFile, writeFile, readdir } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const server = await createServer({
  configFile: false,
  cacheDir: 'node_modules/.vite-prerender',
  plugins: [react()],
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const { RESUME } = await server.ssrLoadModule("/src/constants/index.js");
  const pdf = (await readdir("dist/assets")).find(file => /^resume-.*\.pdf$/.test(file));
  if (!pdf) throw new Error("Missing résumé asset");
  RESUME.url = "/assets/" + pdf;
  for (const file of ["dist/index.html", "dist/resume/index.html", "dist/showqueue/index.html", "dist/devconnect/index.html", "dist/ghanabite/index.html"]) {
    const html = await readFile(file, "utf8");
    const page = html.match(/data-page="(\w+)"/)[1];
    const content = renderToString(createElement(App, { page }));
    const output = html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>');
    if (!output.includes("<h1")) throw new Error("Missing heading in " + file);
    await writeFile(file, output);
  }
} finally {
  await server.close();
}
