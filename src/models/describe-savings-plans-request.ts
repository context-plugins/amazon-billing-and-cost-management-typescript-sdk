import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlanFilterSchema, type SavingsPlanFilter } from "./savings-plan-filter.js";
import {
  stateDescribeSavingsPlansRequestSchema,
  type StateDescribeSavingsPlansRequest,
} from "./state-describe-savings-plans-request.js";

export type DescribeSavingsPlansRequest = {
  /** The Amazon Resource Names (ARN) of the Savings Plans. */
  savingsPlanArns?: string[];
  /** The IDs of the Savings Plans. */
  savingsPlanIds?: string[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve additional results,
   * make another call with the returned token value.
   */
  maxResults?: number;
  /** The current states of the Savings Plans. */
  states?: StateDescribeSavingsPlansRequest[];
  /** The filters. */
  filters?: SavingsPlanFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSavingsPlansRequestSchema: Schema<DescribeSavingsPlansRequest> =
  s.object<DescribeSavingsPlansRequest>(
    {
      savingsPlanArns: s.optional(s.array(s.string())),
      savingsPlanIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      states: s.optional(s.array(s.lazy(() => stateDescribeSavingsPlansRequestSchema))),
      filters: s.optional(s.array(s.lazy(() => savingsPlanFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
