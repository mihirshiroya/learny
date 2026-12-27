import { phases, path, steps } from "../data/course";
const finder = document.querySelector("#finder");
const field = finder.querySelector("input"),
  results = finder.querySelector(".results");
const items = phases.flatMap((p) =>
  steps(p).map((s) => ({
    label: s.text,
    phase: p.title,
    href: path(p) + "#" + s.id,
  })),
);
function search() {
  const terms = field.value.toLowerCase().trim().split(/\s+/);
  const matches = items.filter((item) =>
    terms.every((term) =>
      (item.label + " " + item.phase).toLowerCase().includes(term),
    ),
  );
  results.replaceChildren();
  for (const item of matches) {
    const a = document.createElement("a"),
      section = document.createElement("small");
    a.href = item.href;
    a.textContent = item.label;
    section.textContent = item.phase;
    a.append(section);
    results.append(a);
  }
  if (!matches.length)
    results.textContent = "No lessons found. Try a different keyword.";
  results.scrollTop = 0;
}
function open() {
  field.value = "";
  search();
  finder.showModal();
  field.focus();
}
document.querySelector(".find").onclick = open;
field.oninput = search;
results.onclick = () => finder.close();
field.onkeydown = (e) => {
  if (e.key === "Enter" || e.key === "ArrowDown") {
    e.preventDefault();
    const first = results.querySelector("a");
    if (e.key === "Enter") first?.click();
    else first?.focus();
  }
};
document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.target.closest("input,select,textarea,[contenteditable]")
  ) {
    event.preventDefault();
    open();
  }
});
