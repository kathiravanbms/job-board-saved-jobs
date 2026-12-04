import { test } from "node:test";
import assert from "node:assert/strict";
import { addSaved, loadSaved, removeSaved, saveSaved } from "../lib/saved.js";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("addSaved adds a new id, and does not add a duplicate", () => {
  assert.deepEqual(addSaved(["j1"], "j2"), ["j1", "j2"]);
  assert.deepEqual(addSaved(["j1"], "j1"), ["j1"]);
});

test("removeSaved drops the saved id", () => {
  assert.deepEqual(removeSaved(["j1", "j2"], "j1"), ["j2"]);
  assert.deepEqual(removeSaved([], "j1"), []);
});

test("loadSaved/saveSaved read and write a list, using a temp file", async () => {
  const dir = await mkdtemp(join(tmpdir(), "saved-"));
  const path = join(dir, "saved.json");
  await saveSaved(["j1", "j2"], path);
  assert.deepEqual(await loadSaved(path), ["j1", "j2"]);
  await saveSaved(["j3"], path);
  assert.deepEqual(await loadSaved(path), ["j3"]);
  await rm(dir, { recursive: true, force: true });
});
