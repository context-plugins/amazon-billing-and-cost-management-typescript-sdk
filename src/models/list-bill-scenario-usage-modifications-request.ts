import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listUsageFilterSchema, type ListUsageFilter } from "./list-usage-filter.js";

export type ListBillScenarioUsageModificationsRequest = {
  /** The unique identifier of the bill scenario to list usage modifications for. */
  billScenarioId: string;
  /** Filters to apply to the list of usage modifications. */
  filters?: ListUsageFilter[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenarioUsageModificationsRequestSchema: Schema<ListBillScenarioUsageModificationsRequest> =
  s.object<ListBillScenarioUsageModificationsRequest>(
    {
      billScenarioId: s.string(),
      filters: s.optional(s.array(s.lazy(() => listUsageFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
