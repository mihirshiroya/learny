const key = "aiml-progress-v1",
  course = document.body.dataset.course.split(",");
const alert = document.querySelector("aside");
const empty = () => ({ version: 1, done: {} });
function parse(raw) {
  const d = JSON.parse(raw);
  if (
    d?.version !== 1 ||
    !d.done ||
    typeof d.done !== "object" ||
    Array.isArray(d.done) ||
    Object.entries(d.done).some(
      ([id, date]) =>
        !course.includes(id) ||
        typeof date !== "string" ||
        new Date(date).toISOString() !== date,
    )
  )
    throw Error("Invalid backup");
  return { version: 1, done: d.done };
}
function load() {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? empty() : parse(raw);
  } catch {
    alert.textContent =
      "Cannot read saved progress. Export a backup before leaving.";
    return empty();
  }
}
let state = load();
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    alert.textContent = "";
  } catch {
    alert.textContent = "Storage unavailable. Export before leaving.";
  }
  render();
}
function render() {
  document.querySelectorAll("[data-date]").forEach((el) => {
    const date = state.done[el.dataset.date];
    el.textContent = date ? new Date(date).toLocaleDateString() : "Pending";
  });
  const done = state.done;
  document
    .querySelectorAll("[data-step]")
    .forEach((box) => (box.checked = !!done[box.id]));
  document.querySelectorAll("[data-ids]").forEach((row) => {
    const ids = row.dataset.ids.split(","),
      count = ids.filter((id) => done[id]).length;
    const percent = Math.round((count * 100) / ids.length);
    row.querySelector("progress").value = percent;
    row.querySelector("strong").textContent = percent + "%";
    row.querySelector("small").textContent =
      count === ids.length ? "✓ Done" : count ? "In progress" : "Not started";
    row.dataset.status = count === ids.length ? "done" : "pending";
  });
  document.dispatchEvent(new CustomEvent("progresschange", { detail: done }));
}
document.addEventListener("change", (e) => {
  if (!e.target.matches("[data-step]")) return;
  const { id, checked } = e.target;
  if (checked) state.done[id] = new Date().toISOString();
  else delete state.done[id];
  save();
});
window.addEventListener("storage", (e) => {
  if (!e.key || e.key === key) {
    state = load();
    render();
  }
});
window.addEventListener("pageshow", () => {
  state = load();
  render();
});
render();
const file = document.querySelector("input[type=file]"),
  dialog = document.querySelector("dialog");
document.querySelector("#export")?.addEventListener("click", () => {
  const a = document.createElement("a");
  a.download = "aiml-progress.json";
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state)], { type: "application/json" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
document
  .querySelector("#import")
  ?.addEventListener("click", () => file.click());
file?.addEventListener("change", async () => {
  if (!file.files.length) return;
  try {
    state = parse(await file.files[0].text());
    save();
  } catch {
    alert.textContent = "Invalid progress file. Your progress is unchanged.";
  }
  file.value = "";
});
document
  .querySelector("#reset")
  ?.addEventListener("click", () => dialog.showModal());
dialog?.addEventListener("close", () => {
  if (dialog.returnValue === "clear") {
    state = empty();
    save();
  }
  dialog.returnValue = "";
});
