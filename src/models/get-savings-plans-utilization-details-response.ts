import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import {
  savingsPlansUtilizationAggregatesSchema,
  type SavingsPlansUtilizationAggregates,
} from "./savings-plans-utilization-aggregates.js";
import {
  savingsPlansUtilizationDetailSchema,
  type SavingsPlansUtilizationDetail,
} from "./savings-plans-utilization-detail.js";

export type GetSavingsPlansUtilizationDetailsResponse = {
  /**
   * Retrieves a single daily or monthly Savings Plans utilization rate and details for your
   * account.
   */
  savingsPlansUtilizationDetails: SavingsPlansUtilizationDetail[];
  total?: SavingsPlansUtilizationAggregates;
  timePeriod: DateInterval;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansUtilizationDetailsResponseSchema: Schema<GetSavingsPlansUtilizationDetailsResponse> =
  s.object<GetSavingsPlansUtilizationDetailsResponse>(
    {
      savingsPlansUtilizationDetails: s.array(s.lazy(() => savingsPlansUtilizationDetailSchema)),
      total: s.optional(s.lazy(() => savingsPlansUtilizationAggregatesSchema)),
      timePeriod: dateIntervalSchema,
      nextToken: s.optional(s.string()),
      _keysMap: {
        savingsPlansUtilizationDetails: "SavingsPlansUtilizationDetails",
        total: "Total",
        timePeriod: "TimePeriod",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
