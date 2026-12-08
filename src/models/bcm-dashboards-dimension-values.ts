import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyAwsCostExplorerServiceDashboardApiSchema,
  type KeyAwsCostExplorerServiceDashboardApi,
} from "./key-aws-cost-explorer-service-dashboard-api.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type BcmDashboardsDimensionValues = {
  /** The key of the dimension to filter on (for example, SERVICE, USAGE_TYPE, or OPERATION). */
  key: KeyAwsCostExplorerServiceDashboardApi;
  /** The values to match for the specified dimension key. */
  values: string[];
  /**
   * The match options for dimension values, such as EQUALS, CONTAINS, STARTS_WITH, or ENDS_WITH.
   */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsDimensionValuesSchema: Schema<BcmDashboardsDimensionValues> =
  s.object<BcmDashboardsDimensionValues>(
    {
      key: keyAwsCostExplorerServiceDashboardApiSchema,
      values: s.array(s.string()),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionSchema))),
    },
    { additionalProperties: s.json() },
  );
