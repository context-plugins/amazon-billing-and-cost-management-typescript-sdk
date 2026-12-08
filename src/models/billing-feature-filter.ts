import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAwsCostExplorerServiceOperationsApiSchema,
  type NameAwsCostExplorerServiceOperationsApi,
} from "./name-aws-cost-explorer-service-operations-api.js";

export type BillingFeatureFilter = {
  /** The filter name. Currently the only supported value is PREFERENCE_KEY. */
  name?: NameAwsCostExplorerServiceOperationsApi;
  /**
   * The filter values to match. For PREFERENCE_KEY, supply 1 to 10 preference key values to match.
   */
  value?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingFeatureFilterSchema: Schema<BillingFeatureFilter> = s.object<BillingFeatureFilter>(
  {
    name: s.optional(s.lazy(() => nameAwsCostExplorerServiceOperationsApiSchema)),
    value: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
