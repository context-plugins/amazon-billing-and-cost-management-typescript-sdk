import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The customer type for tax registration in Italy. Valid values are Business or Individual. */
export const CustomerTypeItalyAdditionalInfo = {
  Business: "Business",
  Individual: "Individual",
} as const;
export type CustomerTypeItalyAdditionalInfo =
  | (typeof CustomerTypeItalyAdditionalInfo)[keyof typeof CustomerTypeItalyAdditionalInfo]
  | (string & {});

export const customerTypeItalyAdditionalInfoSchema: EnumSchema<CustomerTypeItalyAdditionalInfo> =
  s.enumOf<CustomerTypeItalyAdditionalInfo>(CustomerTypeItalyAdditionalInfo);
