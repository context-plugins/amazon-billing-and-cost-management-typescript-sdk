import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyAwsCostExplorerServiceOperationsApiSchema,
  type KeyAwsCostExplorerServiceOperationsApi,
} from "./key-aws-cost-explorer-service-operations-api.js";
import {
  matchOptionAwsCostExplorerServiceOperationsApiSchema,
  type MatchOptionAwsCostExplorerServiceOperationsApi,
} from "./match-option-aws-cost-explorer-service-operations-api.js";

export type ActionFilter = {
  /**
   * The category to filter on. Valid values are FEATURE for feature type, SEVERITY for severity
   * level, and TYPE for recommendation type.
   */
  key: KeyAwsCostExplorerServiceOperationsApi;
  /**
   * Specifies how to apply the filter. Use EQUALS to include matching results or NOT_EQUALS to
   * exclude matching results.
   */
  matchOption: MatchOptionAwsCostExplorerServiceOperationsApi;
  /** One or more values to match against the specified key. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionFilterSchema: Schema<ActionFilter> = s.object<ActionFilter>(
  {
    key: keyAwsCostExplorerServiceOperationsApiSchema,
    matchOption: matchOptionAwsCostExplorerServiceOperationsApiSchema,
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
