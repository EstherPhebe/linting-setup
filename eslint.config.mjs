// @ts-check

import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier";
import tsParser from "@typescript-eslint/parser";
import unusedImports from "eslint-plugin-unused-imports";
import * as reactPlugin from "@eslint-react/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
  reactHooks.configs.flat.recommended,
  globalIgnores(["dist/**", "build/**", "node_modules/**"]),
  eslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],

    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2022,
      sourceType: "module",

      parserOptions: {
        project: "./tsconfig.json",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    extends: [eslintConfigPrettier],

    plugins: {
      prettier: eslintPluginPrettier,
      "@typescript-eslint": tseslint.plugin,
      "unused-imports": unusedImports,
      "@eslint-react": reactPlugin.default,
    },

    settings: {
      "react-x": {
        version: "detect",
      },
    },

    rules: {
      // TypeScript
      "no-unused-vars": "off",
      "no-undef": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-namespace": "off",

      // Unused imports
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],

      // React
      "@eslint-react/no-missing-key": "error",
      "@eslint-react/no-array-index-key": "warn",
      "@eslint-react/no-duplicate-key": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // Prettier
      "prettier/prettier": "error",
    },
  },
]);
