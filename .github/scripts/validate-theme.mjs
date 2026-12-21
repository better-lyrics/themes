import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { extensionVersionCompare, NATIVE_LAYOUT_VERSION } from "./builds.mjs";

// The CLI understands host RICS, but interprets native animation formulas as
// RICS arithmetic. Blank only @lyrics blocks, keeping diagnostic line numbers.
export function hostStyles(source) {
  if (!source.includes("@lyrics")) return source;
  const tokens = /\\.|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\*.*?\*\/|\/\/|[()[\]]|@lyrics(?![\w-])|\S/gs;
  let groups = 0;
  let braces = 0;
  let start = -1;
  let offset = 0;
  let host = "";
  let match;
  while ((match = tokens.exec(source))) {
    const [token] = match;
    if (token.startsWith("/*")) continue;
    if (token === "//" && !groups) {
      const end = source.indexOf("\n", tokens.lastIndex);
      if (end === -1) break;
      tokens.lastIndex = end + 1;
      continue;
    }
    if (token === "(" || token === "[") groups++;
    if (token === ")" || token === "]") groups--;
    if (groups) continue;
    if (start !== -1 && !braces && token !== "{") {
      throw new Error("Expected a block after @lyrics");
    }
    if (token === "@lyrics" && !braces) {
      start = match.index;
    } else if (token === "{") {
      braces++;
    } else if (token === "}") {
      braces--;
      if (braces !== 0 || start === -1) continue;
      host += source.slice(offset, start) + source.slice(start, tokens.lastIndex).replace(/[^\r\n]/g, " ");
      offset = tokens.lastIndex;
      start = -1;
    }
  }
  if (start !== -1) throw new Error("Unclosed @lyrics block");
  return host + source.slice(offset);
}

export function checkLayout(dir) {
  const { minVersion } = JSON.parse(readFileSync(join(dir, "metadata.json"), "utf8"));
  let host;
  for (const name of ["style.rics", "style.css"]) {
    const path = join(dir, name);
    if (!existsSync(path)) continue;
    const source = readFileSync(path, "utf8");
    const styles = hostStyles(source);
    if (styles === source) continue;
    if (
      typeof minVersion !== "string" ||
      !/^\d+\.\d+\.\d+(?:\.\d+)?$/.test(minVersion) ||
      extensionVersionCompare(minVersion, NATIVE_LAYOUT_VERSION) < 0
    ) {
      throw new Error(name + " uses @lyrics. Set minVersion in metadata.json to " + NATIVE_LAYOUT_VERSION + " or later.");
    }
    if (name === "style.rics") host = styles;
  }
  return host;
}

function validate(dir) {
  const host = checkLayout(dir);
  let temp;
  try {
    if (host !== undefined) {
      console.log("Validating host RICS. Check native @lyrics properties in the Better Lyrics editor.");
      temp = mkdtempSync(join(tmpdir(), "theme-validation-"));
      for (const file of ["metadata.json", "DESCRIPTION.md", "cover.png", "images", "shader.json", "settings.json"]) {
        const path = resolve(dir, file);
        if (existsSync(path)) symlinkSync(path, join(temp, file));
      }
      writeFileSync(join(temp, "style.rics"), host);
    }
    const result = spawnSync("npx", ["create-bl-theme@latest", "validate", temp ?? dir], {
      stdio: "inherit",
      env: { ...process.env, NO_COLOR: "1" },
    });
    if (result.error) throw result.error;
    process.exitCode = result.status ?? 1;
  } finally {
    if (temp) rmSync(temp, { recursive: true, force: true });
  }
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    validate(process.argv[2]);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
