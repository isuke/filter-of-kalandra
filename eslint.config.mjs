import js from "@eslint/js"
import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript"
import prettierConfig from "eslint-config-prettier/flat"
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript"
import { flatConfigs as importConfigs } from "eslint-plugin-import-x"
import pluginVue from "eslint-plugin-vue"
import globals from "globals"

const level = process.env.NODE_ENV === "production" ? "error" : "warn"

const unusedVarsOptions = {
  argsIgnorePattern: "^_",
  varsIgnorePattern: "^_",
  caughtErrorsIgnorePattern: "^_",
  destructuredArrayIgnorePattern: "^_",
}

export default defineConfigWithVueTs(
  {
    ignores: ["dist/**", "public/**"],
  },
  js.configs.recommended,
  pluginVue.configs["flat/essential"],
  vueTsConfigs.recommended,
  importConfigs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
      "import-x/extensions": [".ts"],
    },
    rules: {
      "no-console": [level, { allow: ["info", "warn", "error"] }],
      "no-debugger": level,
      "no-unused-vars": [level, unusedVarsOptions],
      "@typescript-eslint/no-unused-vars": [level, unusedVarsOptions],
      "import-x/no-unresolved": "error",
      "import-x/extensions": [
        "error",
        {
          ignorePackages: true,
          pattern: {
            js: "never",
            ts: "never",
            json: "always",
          },
        },
      ],
      "import-x/order": [
        "error",
        {
          "groups": ["builtin", "external", "internal", "parent", "sibling", "index", "object", "type"],
          "pathGroupsExcludedImportTypes": ["builtin"],
          "alphabetize": { order: "asc" },
          "newlines-between": "always",
        },
      ],
      "vue/multi-word-component-names": "off",
    },
  },
  {
    files: ["*.js"],
    languageOptions: {
      sourceType: "commonjs",
    },
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  prettierConfig,
)
