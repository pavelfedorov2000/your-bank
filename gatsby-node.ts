import path from "path";
import type { GatsbyNode } from "gatsby";

import { CONTENT_SCHEMA } from "./src/data/schema";

/** Import aliases (`@components/ui`, `@box/utils`). Keep in sync with "paths" in tsconfig.json. */
const ALIASES: Record<string, string> = {
  "@components": "src/components",
  "@data": "src/data",
  "@images": "src/images",
  "@styles": "src/styles",
  /** constants, hooks, utils, types: import from "@box/constants" etc. */
  "@box": "src/box",
  /** Self-contained features (logic + hooks + types): import from "@features/auth" */
  "@features": "src/features"
};

export const onCreateWebpackConfig: GatsbyNode["onCreateWebpackConfig"] = ({ actions, getConfig }) => {
  const config = getConfig();

  config.resolve.alias = {
    ...config.resolve.alias,
    ...Object.fromEntries(Object.entries(ALIASES).map(([alias, dir]) => [alias, path.resolve(process.cwd(), dir)]))
  };

  /**
   * Styles are plain global BEM classes (unique per block), so the order in which components import them
   * doesn't matter: silence mini-css-extract-plugin "Conflicting order" warnings.
   */
  const miniCssExtract = config.plugins?.find(
    (plugin: { constructor?: { name?: string } }) => plugin?.constructor?.name === "MiniCssExtractPlugin"
  );
  if (miniCssExtract) {
    miniCssExtract.options.ignoreOrder = true;
  }

  actions.replaceWebpackConfig(config);
};

/** GraphQL schema of content.json: src/data/schema.ts. */
export const createSchemaCustomization: GatsbyNode["createSchemaCustomization"] = ({ actions }) => {
  actions.createTypes(CONTENT_SCHEMA);
};
