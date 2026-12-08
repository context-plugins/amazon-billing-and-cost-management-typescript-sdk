import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Dealer type for your TRN in Israel. If you're not a local authorized dealer with an Israeli VAT
 * ID, specify your tax identification number so that Amazon Web Services can send you a compliant
 * tax invoice.
 */
export const DealerType = {
  Authorized: "Authorized",
  NonAuthorized: "Non-authorized",
} as const;
export type DealerType = (typeof DealerType)[keyof typeof DealerType] | (string & {});

export const dealerTypeSchema: EnumSchema<DealerType> = s.enumOf<DealerType>(DealerType);
