import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savingsPlansUtilizationAggregatesSchema,
  type SavingsPlansUtilizationAggregates,
} from "./savings-plans-utilization-aggregates.js";
import {
  savingsPlansUtilizationByTimeSchema,
  type SavingsPlansUtilizationByTime,
} from "./savings-plans-utilization-by-time.js";

export type GetSavingsPlansUtilizationResponse = {
  /**
   * The amount of cost/commitment that you used your Savings Plans. You can use it to specify date
   * ranges.
   */
  savingsPlansUtilizationsByTime?: SavingsPlansUtilizationByTime[];
  total: SavingsPlansUtilizationAggregates;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansUtilizationResponseSchema: Schema<GetSavingsPlansUtilizationResponse> =
  s.object<GetSavingsPlansUtilizationResponse>(
    {
      savingsPlansUtilizationsByTime: s.optional(s.array(s.lazy(() => savingsPlansUtilizationByTimeSchema))),
      total: savingsPlansUtilizationAggregatesSchema,
      _keysMap: {
        savingsPlansUtilizationsByTime: "SavingsPlansUtilizationsByTime",
        total: "Total",
      },
    },
    { additionalProperties: s.json() },
  );
