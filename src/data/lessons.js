// Only the trusted, plain-text teaching sections are rendered. Astro escapes all text.
const docs = import.meta.glob("../../topics/*/README.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
export function lesson(id) {
  const raw = docs["../../topics/" + id + "/README.md"];
  const [, concept, worked, task, answer] = raw.split(
    /^## (?:Concept|Worked example|Try it|Check your reasoning|Further reading)$/m,
  );
  const [example, code] = worked.split(/~~~python\n|\n~~~/);
  if (!concept?.trim() || !example?.trim() || !task?.trim() || !answer?.trim())
    throw new Error("Incomplete guide " + id);
  return {
    concept: concept.trim(),
    example: example.trim(),
    code: code?.trim(),
    task: task.trim(),
    answer: answer.trim(),
  };
}
