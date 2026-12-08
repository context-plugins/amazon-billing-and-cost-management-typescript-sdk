import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customerTypeSchema, type CustomerType } from "./customer-type.js";
import { dealerTypeSchema, type DealerType } from "./dealer-type.js";

export type IsraelAdditionalInfo = {
  /**
   * Dealer type for your TRN in Israel. If you're not a local authorized dealer with an Israeli VAT
   * ID, specify your tax identification number so that Amazon Web Services can send you a compliant
   * tax invoice.
   */
  dealerType: DealerType;
  /**
   * Customer type for your TRN in Israel. The value can be Business or Individual. Use Businessfor
   * entities such as not-for-profit and financial institutions.
   */
  customerType: CustomerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const israelAdditionalInfoSchema: Schema<IsraelAdditionalInfo> = s.object<IsraelAdditionalInfo>(
  {
    dealerType: dealerTypeSchema,
    customerType: customerTypeSchema,
  },
  { additionalProperties: s.json() },
);
