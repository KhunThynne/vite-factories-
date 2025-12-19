import { defineConfig, globalIgnores } from "eslint/config";
import ts from "typescript-eslint";
import js from "@eslint/js";
// import * as prettier from 'eslint/prettier';
import reactPlugin from "eslint-plugin-react";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
const eslintConfig = defineConfig([
  // Base JS
  globalIgnores([
    "**/*.css",
    "**/*.sass:",
    "node_modules/**",
    "out/**",
    "build/**",
    "dist/**",
    "husky/**",
    "package-lock.json",
    "**/node_modules/**",
    "**/dist/**",
    "**/build/**",
  ]),
  js.configs.recommended,
  // TypeScript
  ...ts.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,tsx}"],
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooks,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      ...reactPlugin.configs.flat["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "separate-type-imports",
        },
      ],
      "react-hooks/rules-of-hooks": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "react/no-children-prop": "off",
    },
  },

  // ...prettier.configs.recommended,
]);

export default eslintConfig;
