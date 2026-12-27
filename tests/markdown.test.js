import test from "node:test";
import assert from "node:assert/strict";
import { renderMarkdown } from "../src/data/markdown.js";
test("Tables, highlighted examples, formulas and instructions render at build time", () => {
  const html = renderMarkdown(
    "> [!TIP]\n> **Read** this\n\nA | B\n---|---\n1 | 2\n\n~~~python\nprint(42)\n~~~\n\n~~~math\nx^2\n~~~",
  );
  for (const marker of [
    'data-kind="TIP"',
    "<strong>Read</strong>",
    "<table>",
    "hljs-number",
    "<math",
    "data-copy",
  ])
    assert.ok(html.includes(marker), marker);
});
test("Markdown cannot inject raw HTML, scripts or unsafe link targets", () => {
  const html = renderMarkdown(
    '<script>alert(1)</script>\n\n[x](javascript:alert)\n\n~~~bad"onclick="x\n</code><img src=x>\n~~~',
  );
  assert.doesNotMatch(html, /<script|<img|href="javascript| onclick="/);
});
