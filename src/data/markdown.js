import MarkdownIt from "markdown-it";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import sql from "highlight.js/lib/languages/sql";
import bash from "highlight.js/lib/languages/bash";
import katex from "katex";

for (const [name, grammar] of Object.entries({ python, sql, bash }))
  hljs.registerLanguage(name, grammar);
const md = new MarkdownIt({ html: false, linkify: false });
md.disable("image");
md.validateLink = (url) => /^https:\/\//i.test(url);
const escape = md.utils.escapeHtml;
const rules = md.renderer.rules;
rules.table_open = () => '<div class="table-scroll" tabindex="0"><table>';
rules.table_close = () => "</table></div>";
rules.fence = (tokens, i) => {
  const token = tokens[i],
    lang = token.info.trim(),
    source = token.content.replace(/\n$/, "");
  if (lang === "math")
    return (
      '<div class="formula">' +
      katex.renderToString(source, {
        output: "mathml",
        displayMode: true,
        trust: false,
        maxExpand: 200,
        maxSize: 20,
      }) +
      "</div>"
    );
  const body = hljs.getLanguage(lang)
    ? hljs.highlight(source, { language: lang }).value
    : escape(source);
  const title = lang === "output" ? "Expected output" : lang || "Text";
  return (
    '<div class="code"><span>' +
    escape(title) +
    '</span><button data-copy>Copy code</button><pre tabindex="0"><code>' +
    body +
    "</code></pre></div>"
  );
};
md.core.ruler.after("inline", "teaching-notes", (state) => {
  const tokens = state.tokens;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== "blockquote_open") continue;
    const first = tokens[i + 2]?.children?.[0];
    const tag = first?.content.match(
      /^\[!(TIP|NOTE|WARNING|IMPORTANT|CAUTION)\]\s*/,
    );
    if (!tag) continue;
    tokens[i].attrSet("data-kind", tag[1]);
    first.content = first.content.slice(tag[0].length);
  }
});
export const renderMarkdown = (source) => md.render(source);
