import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      exclude: [
        "**/*.config.*",
        "**/*.test.ts",
        "src/index.ts",
        "src/config/**",
        "src/models/**",
        "src/notifications/**",
        "src/scrapers/**",
        "src/services/monitorService.ts",
        "src/utils/**",
      ],
      thresholds: { lines: 80, functions: 80, branches: 70, statements: 80 },
    },
  },
});
