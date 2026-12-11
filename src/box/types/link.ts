import type { TWithChildren, TWithClassName } from "@pavelfedorov/react-shared/types";
import type { AnchorHTMLAttributes } from "react";

/** AppLink: `to` — internal path ("/...") or any href ("#", mailto:, tel:, http); aria-label for icon-only links. */
export type TAppLinkProps = TWithClassName<TWithChildren<{
  to: string;
}>> & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "aria-label">;
