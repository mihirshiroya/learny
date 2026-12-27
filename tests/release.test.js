import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import data from "../src/data/roadmap.json" with { type: "json" };
const { phases } = data;

test("Every curriculum step appears once on its phase page", () => {
  assert.equal(phases.length, 10);
  const seen = new Set();
  for (const phase of phases) {
    const html = readFileSync("dist/phase/" + phase.id + "/index.html", "utf8");
    for (const { steps } of phase.modules) {
      assert.ok(steps.length);
      for (const { id } of steps) {
        assert.ok(id.startsWith("p" + phase.id + "-"));
        assert.ok(!seen.has(id));
        seen.add(id);
        assert.equal(html.split('id="' + id + '"').length, 2, id);
      }
    }
    for (const { url } of phase.resources)
      assert.equal(new URL(url).protocol, "https:");
  }
  assert.equal(seen.size, 193);
});
test("Static links resolve under the configured base and JavaScript stays under budget", () => {
  for (const file of readdirSync("dist", { recursive: true }).filter(
    (f) => f.endsWith(".html") && f !== "Learny.html",
  )) {
    const html = readFileSync("dist/" + file, "utf8");
    let size = 0;
    for (const [, body] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))
      size += Buffer.byteLength(body);
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const prefix = process.env.NETLIFY === "true" ? "" : "/learny";
      assert.ok(url.startsWith(prefix + "/"), url);
      const [path, id] = url.slice(prefix.length).split("#");
      const target = "dist" + path + (path.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync(target), target);
      if (id)
        assert.ok(
          readFileSync(target, "utf8").includes('id="' + id + '"'),
          url,
        );
      if (target.endsWith(".js")) size += readFileSync(target).length;
    }
    assert.ok(size < 100000, file);
  }
});

test("All topic guides render with their examples and exercises", () => {
  let count = 0;
  for (const p of phases) {
    const html = readFileSync("dist/phase/" + p.id + "/index.html", "utf8");
    const steps = p.modules.flatMap((m) => m.steps);
    assert.equal(html.split("WORKED EXAMPLE").length - 1, steps.length);
    assert.equal(html.split("TRY IT").length - 1, steps.length);
    assert.equal(html.split("Check your reasoning").length - 1, steps.length);
    count += html.split("<button data-copy").length - 1;
    for (const { id, text } of steps) {
      const guide = readFileSync("topics/" + id + "/README.md", "utf8");
      const snippets = [
        ...html.matchAll(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g),
      ].map((match) =>
        match[1]
          .replace(/<[^>]+>/g, "")
          .replaceAll("&lt;", "<")
          .replaceAll("&gt;", ">")
          .replaceAll("&quot;", '"')
          .replace(/&#(?:39|x27);/g, "'")
          .replaceAll("&amp;", "&"),
      );
      for (const [, code] of guide.matchAll(/~~~python\n([\s\S]*?)\n~~~/g))
        assert.ok(snippets.includes(code.trim()), id);
      assert.ok(guide.startsWith("# " + text + "\n"), id);
    }
  }
  assert.ok(count >= 95);
});

test("Library guide references existing lessons and covers every phase", () => {
  const directory = readFileSync("libraries/README.md", "utf8");
  const names = new Set();
  const phasesSeen = new Set();
  for (const row of directory
    .split("\n")
    .filter((line) => line.startsWith("["))) {
    const [, name, url, id] = row.match(
      /^\[(.+?)\]\((https:\/\/[^)]+)\).*\[(p\d+-\d+)\]/,
    );
    assert.ok(!names.has(name));
    names.add(name);
    phasesSeen.add(id.split("-")[0]);
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(existsSync("topics/" + id + "/README.md"));
  }
  assert.equal(phasesSeen.size, phases.length);
  assert.equal(names.size, 73);
});

test("All guides include a walkthrough and warning, and the index identifies every lab", () => {
  const index = readFileSync("README.md", "utf8");
  let labs = 0;
  for (const phase of phases) {
    for (const {id} of phase.modules.flatMap(m => m.steps)) {
      const file = "topics/" + id + "/README.md";
      const guide = readFileSync(file, "utf8");
      assert.match(guide, /^### .+\n[\s\S]+^1\. .+\n2\. .+[\s\S]+^> \[!WARNING\]/m, id);
      const lab = guide.includes("~~~python");
      assert.equal(index.includes(file + ") · Python lab"), lab, id);
      if (lab) labs++;
    }
  }
  assert.ok(labs >= 100);
});
