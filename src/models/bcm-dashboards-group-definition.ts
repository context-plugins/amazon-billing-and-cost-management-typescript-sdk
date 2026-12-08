import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCostExplorerServiceDashboardApiSchema,
  type TypeAwsCostExplorerServiceDashboardApi,
} from "./type-aws-cost-explorer-service-dashboard-api.js";

export type BcmDashboardsGroupDefinition = {
  /** The key to use for grouping cost and usage data. */
  key: string;
  /** The type of grouping to apply. */
  type?: TypeAwsCostExplorerServiceDashboardApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsGroupDefinitionSchema: Schema<BcmDashboardsGroupDefinition> =
  s.object<BcmDashboardsGroupDefinition>(
    {
      key: s.string(),
      type: s.optional(s.lazy(() => typeAwsCostExplorerServiceDashboardApiSchema)),
    },
    { additionalProperties: s.json() },
  );
