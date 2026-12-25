import { readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import App from "../src/App";

// Preserve the complete résumé in the static HTML, including deep-link targets.
const file = new URL("../dist/index.html", import.meta.url);
const template = await readFile(file, "utf8");
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error("The Vite HTML template is missing the empty React root.");
}

const content = renderToString(<App />);
await writeFile(
  file,
  template.replace(placeholder, () => `<div id="root">${content}</div>`),
);
