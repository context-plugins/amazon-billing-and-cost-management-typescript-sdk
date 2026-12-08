import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VietnamAdditionalInfo = {
  /**
   * The enterprise identification number for tax registration. This field must be provided for
   * successful API operation.
   */
  enterpriseIdentificationNumber?: string;
  /**
   * The electronic transaction code number on the tax return document. This field must be provided
   * for successful API operation.
   */
  electronicTransactionCodeNumber?: string;
  /**
   * The payment voucher number on the tax return payment document. This field must be provided for
   * successful API operation.
   */
  paymentVoucherNumber?: string;
  /**
   * The date on the tax return payment document. This field must be provided for successful API
   * operation.
   */
  paymentVoucherNumberDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vietnamAdditionalInfoSchema: Schema<VietnamAdditionalInfo> = s.object<VietnamAdditionalInfo>(
  {
    enterpriseIdentificationNumber: s.optional(s.string()),
    electronicTransactionCodeNumber: s.optional(s.string()),
    paymentVoucherNumber: s.optional(s.string()),
    paymentVoucherNumberDate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
