import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costAmountSchema, type CostAmount } from "./cost-amount.js";
import { purchaseAgreementTypeSchema, type PurchaseAgreementType } from "./purchase-agreement-type.js";

export type BillEstimateCommitmentSummary = {
  /** The unique identifier of the commitment. */
  id?: string;
  /** The type of purchase agreement (e.g., Reserved Instance, Savings Plan). */
  purchaseAgreementType?: PurchaseAgreementType;
  /** The identifier of the specific offering associated with this commitment. */
  offeringId?: string;
  /** The Amazon Web Services account ID associated with this commitment. */
  usageAccountId?: string;
  /** The Amazon Web Services region associated with this commitment. */
  region?: string;
  /** The length of the commitment term. */
  termLength?: string;
  /**
   * The payment option chosen for this commitment (e.g., All Upfront, Partial Upfront, No Upfront).
   */
  paymentOption?: string;
  upfrontPayment?: CostAmount;
  monthlyPayment?: CostAmount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billEstimateCommitmentSummarySchema: Schema<BillEstimateCommitmentSummary> =
  s.object<BillEstimateCommitmentSummary>(
    {
      id: s.optional(s.string()),
      purchaseAgreementType: s.optional(s.lazy(() => purchaseAgreementTypeSchema)),
      offeringId: s.optional(s.string()),
      usageAccountId: s.optional(s.string()),
      region: s.optional(s.string()),
      termLength: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      upfrontPayment: s.optional(s.lazy(() => costAmountSchema)),
      monthlyPayment: s.optional(s.lazy(() => costAmountSchema)),
    },
    { additionalProperties: s.json() },
  );
