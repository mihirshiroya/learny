// Run after astro build. Bundle the static routes into one downloadable document.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const read = (name) => readFileSync("dist/" + name, "utf8");
const icon =
  "data:image/svg+xml;base64," +
  readFileSync("dist/favicon.svg").toString("base64");
const pages = {};
const fonts = {};
function styles(file) {
  return read(file).replace(
    /url\(["']?\/learny\/(_astro\/[^"')]+\.woff2)["']?\)/g,
    (_, font) => {
      const token = "__FONT_" + font.split("/").pop() + "__";
      fonts[token] =
        "data:font/woff2;base64," +
        readFileSync("dist/" + font).toString("base64");
      return "url(" + token + ")";
    },
  );
}
for (const name of readdirSync("dist", { recursive: true }).filter((name) =>
  name.endsWith("index.html"),
)) {
  const route = "/learny/" + name.replaceAll("\\", "/").slice(0, -10);
  const html = read(name)
    .replace(
      /<link rel="stylesheet" href="\/learny\/([^"]+)">/g,
      (_, file) => "<style>" + styles(file) + "</style>",
    )
    .replace(
      /<script type="module" src="\/learny\/([^"]+)"><\/script>/g,
      (_, file) => '<script type="module">' + read(file) + "</script>",
    )
    .replaceAll("/learny/favicon.svg", icon)
    .replace(/<meta property="og:image"[^>]+>/g, "");
  if (html.includes("/learny/_astro/"))
    throw new Error("Unbundled asset on " + route);
  pages[route] = html;
}
if (!pages["/learny/"]) throw new Error("Missing built homepage");
function navigate(pages, fonts) {
  const frame = document.querySelector("iframe");
  function show() {
    const [path, id] = location.hash.slice(1).split("#");
    frame.onload = () => {
      const doc = frame.contentDocument;
      document.title = doc.title;
      if (id)
        frame.contentWindow.dispatchEvent(
          new CustomEvent("learny-topic", { detail: id }),
        );
      document.title = doc.title;
      doc.addEventListener("click", (event) => {
        const anchor = event.target.closest("a");
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (href?.startsWith("/learny/")) {
          event.preventDefault();
          if (location.hash === "#" + href) show();
          else location.hash = href;
        } else if (href?.startsWith("https:")) {
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
        }
      });
    };
    let html = Object.hasOwn(pages, path) ? pages[path] : pages["/learny/"];
    for (const [key, value] of Object.entries(fonts))
      html = html.replaceAll(key, value);
    frame.srcdoc = html;
  }
  window.onhashchange = show;
  show();
}
const data = JSON.stringify(pages).replaceAll("<", "\\u003c");
writeFileSync(
  "dist/Learny.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Learny</title><style>body{margin:0}iframe{display:block;border:0;width:100%;height:100vh;height:100dvh}</style><iframe title="Learny"></iframe><script>(' +
    navigate.toString() +
    ")(" +
    data +
    "," +
    JSON.stringify(fonts) +
    ")</script></html>",
);
