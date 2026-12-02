import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

export class SeenOffersStore {
  public constructor(private readonly filePath: string) {}

  public async load(): Promise<Set<string>> {
    try {
      const content = await readFile(this.filePath, "utf8");
      const parsed: unknown = JSON.parse(content);
      if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === "string")) {
        throw new Error("seen offers file must contain an array of strings");
      }
      return new Set(parsed);
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") {
        return new Set();
      }
      throw new Error(`Could not load seen offers: ${String(error)}`, { cause: error });
    }
  }

  public async save(offers: Set<string>): Promise<void> {
    await mkdir(dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, `${JSON.stringify([...offers].sort(), null, 2)}\n`, "utf8");
  }
}
