import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    passWithNoTests: true,
    projects: [
      {
        test: {
          name: "unit",
          include: ["tests/unit/**/*.test.js"],
        },
      },
      {
        test: {
          name: "integration",
          include: ["tests/*.test.js", "tests/integration/**/*.test.js"],
          globalSetup: ["./tests/global-setup.js"],
        },
      },
    ],
  },
});
