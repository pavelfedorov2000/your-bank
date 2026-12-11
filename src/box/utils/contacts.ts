import { getEmailHref, getPhoneHref } from "@pavelfedorov/react-shared/utils";

import { CONTACT_TYPES } from "@box/constants";
import type { TContactType } from "@box/types";

/** Link of a contact by its type: mailto: / tel:, null for contacts without a link (location). */
export const getContactHref = (type: TContactType, label: string): string | null => {
  switch (type) {
    case CONTACT_TYPES.email:
      return getEmailHref(label);
    case CONTACT_TYPES.phone:
      return getPhoneHref(label);
    default:
      return null;
  }
};
