import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

/**
 * Flat ESLint config for Next.js 16. `eslint-config-next` v16 ships flat
 * config arrays directly, so no compatibility shim is needed.
 */
const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "scripts/**",
      "next-env.d.ts",
      // Vendored design-skill tooling, not part of the site.
      ".agents/**",
      ".claude/**",
    ],
  },
];

export default eslintConfig;
