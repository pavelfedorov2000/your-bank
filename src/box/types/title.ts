import type { TTitleAs, TWithClassName } from "@pavelfedorov/react-shared/types";

import type { TitleVariants } from "@box/constants";

/** Text style of a Title: hero, section, subtitle, card. */
export type TTitleVariant = (typeof TitleVariants)[keyof typeof TitleVariants];

/** Look of a Title without its content: level, text style, element class (e.g. TextBlock titleProps). */
export type TTitleProps = TWithClassName<Partial<{
  /** Semantic level — independent from the text style. Default h2. */
  as: TTitleAs;
  /** Text style from the design (TitleVariants, see styles/_typography.scss). */
  variant: TTitleVariant;
}>>;
