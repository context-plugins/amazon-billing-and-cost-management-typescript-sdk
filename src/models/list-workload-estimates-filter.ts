import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchOptionAwsCostExplorerServiceBillEstimateApiSchema,
  type MatchOptionAwsCostExplorerServiceBillEstimateApi,
} from "./match-option-aws-cost-explorer-service-bill-estimate-api.js";
import { nameSchema, type Name } from "./name.js";

export type ListWorkloadEstimatesFilter = {
  /** The name of the filter attribute. */
  name: Name;
  /** The values to filter by. */
  values: string[];
  /** The match option for the filter (e.g., equals, contains). */
  matchOption?: MatchOptionAwsCostExplorerServiceBillEstimateApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkloadEstimatesFilterSchema: Schema<ListWorkloadEstimatesFilter> =
  s.object<ListWorkloadEstimatesFilter>(
    {
      name: nameSchema,
      values: s.array(s.string()),
      matchOption: s.optional(s.lazy(() => matchOptionAwsCostExplorerServiceBillEstimateApiSchema)),
    },
    { additionalProperties: s.json() },
  );
