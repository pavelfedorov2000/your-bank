/**
 * Style lint: the shared preset — order rules only (no stylistic presets).
 * Inside a rule: CSS variables → SCSS variables → declarations (by property groups) →
 * other mixins (anywhere) → `@include responsive(…)` always at the bottom (same order) → nested rules.
 * Percentages and angles are whole numbers (shared/integer-units).
 */
export { default } from "@pavelfedorov/react-shared/stylelint";
