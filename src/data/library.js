import source from "../../libraries/README.md?raw";
export const tools = source
  .split("\n")
  .filter((line) => line.startsWith("["))
  .map((line) => {
    const parts = line.match(
      /^\[(.+?)\]\((https:\/\/[^)]+)\) \| (.+) \| \[(p(\d+)-\d+)\]/,
    );
    if (!parts) throw new Error("Invalid library entry: " + line);
    const [, name, url, practice, step, phase] = parts;
    return { name, url, practice, step, phase };
  });
