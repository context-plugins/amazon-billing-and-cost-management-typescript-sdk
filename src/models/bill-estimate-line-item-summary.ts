import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costAmountSchema, type CostAmount } from "./cost-amount.js";
import { usageQuantityResultSchema, type UsageQuantityResult } from "./usage-quantity-result.js";

export type BillEstimateLineItemSummary = {
  /** The Amazon Web Services service code associated with this line item. */
  serviceCode: string;
  /** The type of usage for this line item. */
  usageType: string;
  /** The specific operation associated with this line item. */
  operation: string;
  /** The location associated with this line item. */
  location?: string;
  /** The availability zone associated with this line item, if applicable. */
  availabilityZone?: string;
  /** The unique identifier of this line item. */
  id?: string;
  /** The line item identifier from the original bill. */
  lineItemId?: string;
  /** The type of this line item (e.g., Usage, Tax, Credit). */
  lineItemType?: string;
  /** The Amazon Web Services account ID of the payer for this line item. */
  payerAccountId?: string;
  /** The Amazon Web Services account ID associated with the usage for this line item. */
  usageAccountId?: string;
  estimatedUsageQuantity?: UsageQuantityResult;
  estimatedCost?: CostAmount;
  historicalUsageQuantity?: UsageQuantityResult;
  historicalCost?: CostAmount;
  /** The Amazon Resource Names (ARNs) of any Savings Plans applied to this line item. */
  savingsPlanArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billEstimateLineItemSummarySchema: Schema<BillEstimateLineItemSummary> =
  s.object<BillEstimateLineItemSummary>(
    {
      serviceCode: s.string(),
      usageType: s.string(),
      operation: s.string(),
      location: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      id: s.optional(s.string()),
      lineItemId: s.optional(s.string()),
      lineItemType: s.optional(s.string()),
      payerAccountId: s.optional(s.string()),
      usageAccountId: s.optional(s.string()),
      estimatedUsageQuantity: s.optional(s.lazy(() => usageQuantityResultSchema)),
      estimatedCost: s.optional(s.lazy(() => costAmountSchema)),
      historicalUsageQuantity: s.optional(s.lazy(() => usageQuantityResultSchema)),
      historicalCost: s.optional(s.lazy(() => costAmountSchema)),
      savingsPlanArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
