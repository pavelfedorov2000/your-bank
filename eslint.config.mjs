import { createEslintConfig } from "@pavelfedorov/react-shared/eslint";

/**
 * Code lint: the shared preset (import order, `key` first in JSX) with the import groups of this project.
 * `npm run lint:fix` sorts the imports (also runs before `develop`).
 *
 * Groups (blank line between them), each group in the order of its patterns:
 * 1. React, Gatsby, other packages
 * 2. Images (@images/…)
 * 3. Components: layout → ui → content → sections → sibling components (./X)
 * 4. Project code: @box hooks → utils → constants → types → modules, then @features, @data
 * 5. Styles: packages first (swiper/css), then own (./X.scss) — own rules must come later to override
 */
const IMPORT_GROUPS = [
  ["^react$", "^gatsby", "^@?\\w"],
  ["^@images/"],
  ["^@components/layout", "^@components/ui", "^@components/content", "^@components/sections", "^\\.\\.?/(?!.*\\.s?css$)"],
  ["^@box/hooks", "^@box/utils", "^@box/constants", "^@box/types", "^@box/", "^@features/", "^@data/"],
  ["^\\u0000(?!\\.)", "^\\u0000.*\\.s?css$"],
];

export default createEslintConfig({
  ignores: ["public/**", ".cache/**", "src/gatsby-types.d.ts"],
  importGroups: IMPORT_GROUPS,
});
