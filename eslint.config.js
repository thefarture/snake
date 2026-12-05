// ESLint, flat config. Plain browser JavaScript (no build step), plus Node for the tests.
const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  { ignores: ["node_modules/"] },
  js.configs.recommended,
  {
    languageOptions: {
      sourceType: "script",
      globals: { ...globals.browser, ...globals.node },
    },
  },
];
