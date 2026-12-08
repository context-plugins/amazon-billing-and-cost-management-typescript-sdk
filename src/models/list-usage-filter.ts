import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchOptionAwsCostExplorerServiceBillEstimateApiSchema,
  type MatchOptionAwsCostExplorerServiceBillEstimateApi,
} from "./match-option-aws-cost-explorer-service-bill-estimate-api.js";
import {
  nameAwsCostExplorerServiceBillScenarioUsageModificationApiSchema,
  type NameAwsCostExplorerServiceBillScenarioUsageModificationApi,
} from "./name-aws-cost-explorer-service-bill-scenario-usage-modification-api.js";

export type ListUsageFilter = {
  /** The name of the filter attribute. */
  name: NameAwsCostExplorerServiceBillScenarioUsageModificationApi;
  /** The values to filter by. */
  values: string[];
  /** The match option for the filter (e.g., equals, contains). */
  matchOption?: MatchOptionAwsCostExplorerServiceBillEstimateApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsageFilterSchema: Schema<ListUsageFilter> = s.object<ListUsageFilter>(
  {
    name: nameAwsCostExplorerServiceBillScenarioUsageModificationApiSchema,
    values: s.array(s.string()),
    matchOption: s.optional(s.lazy(() => matchOptionAwsCostExplorerServiceBillEstimateApiSchema)),
  },
  { additionalProperties: s.json() },
);
