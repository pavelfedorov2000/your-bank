/**
 * Public API: import { useBooleanState, useLayoutContent } from "@box/hooks";
 * Shared hooks (@pavelfedorov/react-shared) + the project's own ones (static queries of content.json).
 */
export * from "@pavelfedorov/react-shared/hooks";

export { useLayoutContent } from "./useLayoutContent";
export { useSiteMetadata } from "./useSiteMetadata";
export { useTemplateHero } from "./useTemplateHero";
