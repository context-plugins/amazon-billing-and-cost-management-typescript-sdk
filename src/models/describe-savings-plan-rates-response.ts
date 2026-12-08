import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlanRateSchema, type SavingsPlanRate } from "./savings-plan-rate.js";

export type DescribeSavingsPlanRatesResponse = {
  /** The ID of the Savings Plan. */
  savingsPlanId?: string;
  /** Information about the Savings Plan rates. */
  searchResults?: SavingsPlanRate[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSavingsPlanRatesResponseSchema: Schema<DescribeSavingsPlanRatesResponse> =
  s.object<DescribeSavingsPlanRatesResponse>(
    {
      savingsPlanId: s.optional(s.string()),
      searchResults: s.optional(s.array(s.lazy(() => savingsPlanRateSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
