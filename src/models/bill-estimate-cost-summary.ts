import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costDifferenceSchema, type CostDifference } from "./cost-difference.js";

export type BillEstimateCostSummary = {
  totalCostDifference?: CostDifference;
  /** A breakdown of cost differences by Amazon Web Services service. */
  serviceCostDifferences?: Record<string, CostDifference>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billEstimateCostSummarySchema: Schema<BillEstimateCostSummary> =
  s.object<BillEstimateCostSummary>(
    {
      totalCostDifference: s.optional(s.lazy(() => costDifferenceSchema)),
      serviceCostDifferences: s.optional(
        s.record(
          s.string(),
          s.lazy(() => costDifferenceSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
