import { renderMarkdown } from "./markdown.js";
const docs = import.meta.glob("../../topics/*/README.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
const cache = new Map();
export function lesson(id) {
  if (cache.has(id)) return cache.get(id);
  const raw = docs["../../topics/" + id + "/README.md"];
  const sections = raw.split(
    /^## (Concept|Worked example|Try it|Check your reasoning|Further reading)\s*$/m,
  );
  const fields = [
    "Concept",
    "Worked example",
    "Try it",
    "Check your reasoning",
    "Further reading",
  ];
  if (
    sections.length !== 11 ||
    fields.some(
      (key, i) => sections[2 * i + 1] !== key || !sections[2 * i + 2].trim(),
    )
  )
    throw new Error("Malformed lesson " + id);
  const [concept, example, task, answer] = [2, 4, 6, 8].map((i) =>
    renderMarkdown(sections[i].trim()),
  );
  const result = {
    concept,
    example,
    task,
    answer,
    code: raw.includes("~~~python"),
    minutes: Math.max(
      1,
      Math.ceil(
        sections.slice(2, 9).join(" ").trim().split(/\s+/).length / 180,
      ),
    ),
  };
  cache.set(id, result);
  return result;
}
