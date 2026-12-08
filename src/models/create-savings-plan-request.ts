import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSavingsPlanRequest = {
  /** The ID of the offering. */
  savingsPlanOfferingId: string;
  /**
   * The hourly commitment, in the same currency of the savingsPlanOfferingId. This is a value
   * between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.
   */
  commitment: string;
  /**
   * The up-front payment amount. This is a whole number between 50 and 99 percent of the total
   * value of the Savings Plan. This parameter is only supported if the payment option is Partial
   * Upfront.
   */
  upfrontPaymentAmount?: string;
  /** The purchase time of the Savings Plan in UTC format (YYYY-MM-DDTHH:MM:SSZ). */
  purchaseTime?: Date;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** One or more tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSavingsPlanRequestSchema: Schema<CreateSavingsPlanRequest> =
  s.object<CreateSavingsPlanRequest>(
    {
      savingsPlanOfferingId: s.string(),
      commitment: s.string(),
      upfrontPaymentAmount: s.optional(s.string()),
      purchaseTime: s.optional(s.dateTime()),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
