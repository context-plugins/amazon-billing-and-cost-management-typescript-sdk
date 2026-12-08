import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the procurement portal. */
export const PortalName = {
  SapBusinessNetwork: "SAP_BUSINESS_NETWORK",
  Coupa: "COUPA",
} as const;
export type PortalName = (typeof PortalName)[keyof typeof PortalName] | (string & {});

export const portalNameSchema: EnumSchema<PortalName> = s.enumOf<PortalName>(PortalName);
