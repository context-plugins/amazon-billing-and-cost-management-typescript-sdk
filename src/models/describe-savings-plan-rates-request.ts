import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlanRateFilterSchema, type SavingsPlanRateFilter } from "./savings-plan-rate-filter.js";

export type DescribeSavingsPlanRatesRequest = {
  /** The ID of the Savings Plan. */
  savingsPlanId: string;
  /** The filters. */
  filters?: SavingsPlanRateFilter[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve additional results,
   * make another call with the returned token value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSavingsPlanRatesRequestSchema: Schema<DescribeSavingsPlanRatesRequest> =
  s.object<DescribeSavingsPlanRatesRequest>(
    {
      savingsPlanId: s.string(),
      filters: s.optional(s.array(s.lazy(() => savingsPlanRateFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
