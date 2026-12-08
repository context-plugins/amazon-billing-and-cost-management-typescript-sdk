import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  businessSupportAccountChargeSchema,
  type BusinessSupportAccountCharge,
} from "./business-support-account-charge.js";

export type ListBusinessSupportAccountChargesResponse = {
  /** The billing month for the returned charges, in YYYY-MM format. */
  billingMonth: string;
  /**
   * Specifies whether the Support charge amount is estimated. When false, the charge amount is
   * finalized.
   */
  isEstimated: boolean;
  /** The total Business Support charge amount for all accounts in the billing month. */
  totalSupportCharge: string;
  /**
   * The total Support-eligible spend from all accounts in the billing month. This includes eligible
   * spend from usage of Amazon Web Services.
   */
  totalSupportEligibleSpend: string;
  /** The total number of linked accounts with Business Support charges in the billing month. */
  accountCount: number;
  /** The list of Business Support charges per linked account. */
  accountCharges: BusinessSupportAccountCharge[];
  /** The pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBusinessSupportAccountChargesResponseSchema: Schema<ListBusinessSupportAccountChargesResponse> =
  s.object<ListBusinessSupportAccountChargesResponse>(
    {
      billingMonth: s.string(),
      isEstimated: s.boolean(),
      totalSupportCharge: s.string(),
      totalSupportEligibleSpend: s.string(),
      accountCount: s.int(),
      accountCharges: s.array(s.lazy(() => businessSupportAccountChargeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
