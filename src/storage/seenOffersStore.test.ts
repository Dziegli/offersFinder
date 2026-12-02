import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SeenOffersStore } from "./seenOffersStore.js";

describe("SeenOffersStore", () => {
  it("round-trips unique offer ids", async () => {
    const directory = await mkdtemp(join(tmpdir(), "offer-monitor-"));
    const store = new SeenOffersStore(join(directory, "seen.json"));
    await store.save(new Set(["b", "a", "a"]));
    expect(await store.load()).toEqual(new Set(["a", "b"]));
    expect(await readFile(join(directory, "seen.json"), "utf8")).toContain('"a"');
  });

  it("starts empty when the state file does not exist", async () => {
    const directory = await mkdtemp(join(tmpdir(), "offer-monitor-"));
    await expect(new SeenOffersStore(join(directory, "missing.json")).load()).resolves.toEqual(new Set());
  });

  it("rejects malformed state files", async () => {
    const directory = await mkdtemp(join(tmpdir(), "offer-monitor-"));
    const path = join(directory, "seen.json");
    await writeFile(path, '{"invalid":true}', "utf8");
    await expect(new SeenOffersStore(path).load()).rejects.toThrow("Could not load seen offers");
  });
});
