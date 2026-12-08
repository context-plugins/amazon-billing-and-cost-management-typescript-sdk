import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchOptionAwsCostExplorerServiceBillEstimateApiSchema,
  type MatchOptionAwsCostExplorerServiceBillEstimateApi,
} from "./match-option-aws-cost-explorer-service-bill-estimate-api.js";
import {
  nameAwsCostExplorerServiceBillScenarioApiSchema,
  type NameAwsCostExplorerServiceBillScenarioApi,
} from "./name-aws-cost-explorer-service-bill-scenario-api.js";

export type ListBillScenariosFilter = {
  /** The name of the filter attribute. */
  name: NameAwsCostExplorerServiceBillScenarioApi;
  /** The values to filter by. */
  values: string[];
  /** The match option for the filter (e.g., equals, contains). */
  matchOption?: MatchOptionAwsCostExplorerServiceBillEstimateApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenariosFilterSchema: Schema<ListBillScenariosFilter> =
  s.object<ListBillScenariosFilter>(
    {
      name: nameAwsCostExplorerServiceBillScenarioApiSchema,
      values: s.array(s.string()),
      matchOption: s.optional(s.lazy(() => matchOptionAwsCostExplorerServiceBillEstimateApiSchema)),
    },
    { additionalProperties: s.json() },
  );
