import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlanSchema, type SavingsPlan } from "./savings-plan.js";

export type DescribeSavingsPlansResponse = {
  /** Information about the Savings Plans. */
  savingsPlans?: SavingsPlan[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSavingsPlansResponseSchema: Schema<DescribeSavingsPlansResponse> =
  s.object<DescribeSavingsPlansResponse>(
    {
      savingsPlans: s.optional(s.array(s.lazy(() => savingsPlanSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
