import { readFile, writeFile } from "node:fs/promises";

const SAVED_PATH = new URL("../saved.json", import.meta.url);

export async function loadSaved(path = SAVED_PATH) {
  try {
    const raw = await readFile(path, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveSaved(list, path = SAVED_PATH) {
  await writeFile(path, JSON.stringify(list, null, 2));
}

export function addSaved(list, jobId) {
  if (list.includes(jobId)) return list;
  return [...list, jobId];
}

export function removeSaved(list, jobId) {
  return list.filter((id) => id !== jobId);
}