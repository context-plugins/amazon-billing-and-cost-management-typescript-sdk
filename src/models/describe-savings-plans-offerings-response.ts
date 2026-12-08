import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlanOfferingSchema, type SavingsPlanOffering } from "./savings-plan-offering.js";

export type DescribeSavingsPlansOfferingsResponse = {
  /** Information about the Savings Plans offerings. */
  searchResults?: SavingsPlanOffering[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSavingsPlansOfferingsResponseSchema: Schema<DescribeSavingsPlansOfferingsResponse> =
  s.object<DescribeSavingsPlansOfferingsResponse>(
    {
      searchResults: s.optional(s.array(s.lazy(() => savingsPlanOfferingSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
