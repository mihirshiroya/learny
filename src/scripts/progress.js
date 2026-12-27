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
  document.querySelectorAll("[data-topic]").forEach((link) => {
    link.classList.toggle("finished", !!done[link.dataset.topic]);
  });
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
const file = document.querySelector("input[type=file]"),
  dialog = document.querySelector("dialog:not(#finder)");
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
const search = document.querySelector("#topic-query"),
  filter = document.querySelector("#filter");
function applyFilters() {
  if (!search) return;
  const q = search.value.trim().toLowerCase(),
    status = filter.value.toLowerCase();
  let any = false;
  document.querySelectorAll("[data-phase]").forEach((section) => {
    section.querySelectorAll("details").forEach((group) => {
      group
        .querySelectorAll("p")
        .forEach(
          (item) =>
            (item.hidden = !(
              item.textContent +
              " " +
              item.dataset.terms +
              " " +
              section.dataset.phase
            )
              .toLowerCase()
              .includes(q)),
        );
      group.hidden = !group.querySelector("p:not([hidden])");
      if (q) group.open = true;
    });
    section.hidden =
      (status !== "all" &&
        section.querySelector("[data-status]").dataset.status !== status) ||
      !section.querySelector("details:not([hidden])");
    any ||= !section.hidden;
  });
  document.querySelector("#empty").hidden = any;
}
filter?.addEventListener("change", applyFilters);
search?.addEventListener("input", applyFilters);
document.addEventListener("progresschange", ({ detail }) => {
  const link = document.querySelector("[data-continue]");
  if (link) {
    const id = course.find((id) => !detail[id]);
    document.querySelector("[data-count]").textContent =
      Object.keys(detail).length + " / " + course.length + " steps";
    choosePhase(selected ?? id?.slice(1, 2) ?? "9");
    selectors.forEach(
      (btn) =>
        (btn.dataset.status = document.querySelector(
          '[data-panel="' + btn.dataset.select + '"] [data-status]',
        ).dataset.status),
    );
    link.href =
      link.dataset.continue +
      (id ? "/phase/" + id.split("-")[0].slice(1) + "/#" + id : "/progress/");
    link.textContent = id ? "Continue learning →" : "Review progress →";
  }
  applyFilters();
});
document.querySelector("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme =
    getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
};
const selectors = document.querySelectorAll("[data-select]");
let selected;
function choosePhase(id) {
  selectors.forEach((btn) =>
    btn.setAttribute("aria-pressed", String(btn.dataset.select === id)),
  );
  document
    .querySelectorAll("[data-panel]")
    .forEach((panel) => (panel.hidden = panel.dataset.panel !== id));
}
selectors.forEach(
  (btn) =>
    (btn.onclick = () => {
      selected = btn.dataset.select;
      choosePhase(selected);
      if (matchMedia("(max-width: 760px)").matches)
        document.querySelector("[data-panel]:not([hidden])").scrollIntoView();
    }),
);
render();
// The standalone bundle sends the outer hash to the embedded document.
function revealLesson(id = location.hash.slice(1)) {
  const jump = document.querySelector("#jump");
  if (!jump) return;
  const requested = document.getElementById(id);
  const box = requested?.matches("[data-step]")
    ? requested
    : document.querySelector("[data-step]");
  const active = box.id;
  jump.value = active;
  document
    .querySelectorAll("[data-guide]")
    .forEach((el) => (el.hidden = el.dataset.guide !== active));
  document
    .querySelectorAll(".chapter")
    .forEach(
      (el) => (el.hidden = !el.querySelector("[data-guide]:not([hidden])")),
    );
  document
    .querySelectorAll(".outline a")
    .forEach((el) =>
      el.setAttribute(
        "aria-current",
        el.dataset.topic === active ? "page" : "false",
      ),
    );
  const item = document.querySelector(".outline [aria-current=page]");
  const outline = document.querySelector(".outline");
  if (item) outline.scrollTop = item.offsetTop - outline.clientHeight / 2;
  box.nextElementSibling.open = true;
  document.title = item.textContent + " | Learny";
  window.scrollTo(0, 0);
}
document.querySelector("#jump")?.addEventListener("change", (event) => {
  document
    .querySelector('.outline [data-topic="' + event.target.value + '"]')
    .click();
});
window.addEventListener("hashchange", () => revealLesson());
window.addEventListener("learny-topic", (e) => revealLesson(e.detail));
revealLesson();
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.onclick = async () => {
    const code = button.nextElementSibling.querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied ✓";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected · copy manually";
    }
    setTimeout(() => (button.textContent = "Copy code"), 2500);
  };
});
const expand = document.querySelector("#expand");
expand?.addEventListener("click", () => {
  const open = expand.getAttribute("aria-expanded") !== "true";
  expand.setAttribute("aria-expanded", String(open));
  expand.textContent = open ? "Collapse all" : "Expand all";
  document
    .querySelectorAll(".station details")
    .forEach((el) => (el.open = open));
});
document.querySelectorAll("[data-article=full]>summary").forEach((summary) => {
  summary.tabIndex = -1;
  summary.onclick = (e) => e.preventDefault();
});
