import data from "./roadmap.json";
export const phases = data.phases;
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const path = (p) => base + "/phase/" + p.id + "/";
export const steps = (p) => p.modules.flatMap((m) => m.steps);
export const ids = (list) =>
  list
    .flatMap(steps)
    .map((s) => s.id)
    .join(",");
