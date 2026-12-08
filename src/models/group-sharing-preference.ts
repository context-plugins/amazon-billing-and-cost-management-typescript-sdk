import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The setting for the reserved instance and savings plan group sharing used in this estimate. */
export const GroupSharingPreference = {
  Open: "OPEN",
  Prioritized: "PRIORITIZED",
  Restricted: "RESTRICTED",
} as const;
export type GroupSharingPreference =
  | (typeof GroupSharingPreference)[keyof typeof GroupSharingPreference]
  | (string & {});

export const groupSharingPreferenceSchema: EnumSchema<GroupSharingPreference> =
  s.enumOf<GroupSharingPreference>(GroupSharingPreference);
