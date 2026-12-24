import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  {
    files: ["tests/**/*.test.ts"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
          mock: "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
          doMock:
            "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
          importMock:
            "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
          spyOn:
            "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
          hoisted:
            "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
          mockObject:
            "Mocks são proibidos nos testes; use o servidor e o banco de dados de verdade.",
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
