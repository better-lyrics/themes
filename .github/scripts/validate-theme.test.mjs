import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkLayout, hostStyles } from "./validate-theme.mjs";

test("detects native blocks while skipping quoted examples and comments", () => {
  const host = '/* @lyrics {} */ a { content: "@lyrics {"; } // @lyrics {}\n@lyrics-settings {}';
  assert.equal(hostStyles(host), host);
  const before = "a { background: url(https://example.org); }";
  const native = '@lyrics /* note */\n{ line { color: red; } /* } */ } @lyrics { word { font: "}"; } }';
  const after = "b { color: red; }";
  assert.equal(hostStyles(before + native + after), before + native.replace(/[^\n]/g, " ") + after);
  assert.throws(() => hostStyles("@lyrics { line {}"), /Unclosed/);
});

for (const name of ["style.css", "style.rics"]) {
  test(name + " requires a native minimum only when using @lyrics", t => {
    const dir = mkdtempSync(join(tmpdir(), "theme-layout-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const setMinimum = minVersion =>
      writeFileSync(join(dir, "metadata.json"), JSON.stringify({ minVersion }));
    setMinimum("3.0.2");
    writeFileSync(join(dir, name), ".lyrics { color: red; }");
    checkLayout(dir);
    writeFileSync(join(dir, name), "@lyrics { line { color: red; } }");
    for (const min of [undefined, "invalid", "3.1.9.9", "3.2.0-beta"]) {
      setMinimum(min);
      assert.throws(() => checkLayout(dir), /minVersion.*3\.2\.0/);
    }
    for (const min of ["3.2.0", "3.2.0.0", "3.2.0.1", "3.2.1"]) {
      setMinimum(min);
      checkLayout(dir);
    }
  });
}
