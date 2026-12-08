import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the procurement portal. */
export const ProcurementPortalName = {
  SapBusinessNetwork: "SAP_BUSINESS_NETWORK",
  Coupa: "COUPA",
} as const;
export type ProcurementPortalName =
  | (typeof ProcurementPortalName)[keyof typeof ProcurementPortalName]
  | (string & {});

export const procurementPortalNameSchema: EnumSchema<ProcurementPortalName> =
  s.enumOf<ProcurementPortalName>(ProcurementPortalName);
