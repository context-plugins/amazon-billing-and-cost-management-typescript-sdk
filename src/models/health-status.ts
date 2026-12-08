import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCostExplorerServiceBudgetsApiSchema,
  type StatusAwsCostExplorerServiceBudgetsApi,
} from "./status-aws-cost-explorer-service-budgets-api.js";
import {
  statusReasonAwsCostExplorerServiceBudgetsApiSchema,
  type StatusReasonAwsCostExplorerServiceBudgetsApi,
} from "./status-reason-aws-cost-explorer-service-budgets-api.js";

export type HealthStatus = {
  /** The current status of the billing view resource. */
  status?: StatusAwsCostExplorerServiceBudgetsApi;
  /**
   * The reason for the current status. BILLING_VIEW_NO_ACCESS: The billing view resource does not
   * grant billing:GetBillingViewData permission to this account. BILLING_VIEW_UNHEALTHY: The
   * billing view associated with the budget is unhealthy. FILTER_INVALID: The filter contains
   * reference to an account you do not have access to. MULTI_YEAR_HISTORICAL_DATA_DISABLED: The
   * budget is not being updated. Enable multi-year historical data in your Cost Management
   * preferences.
   */
  statusReason?: StatusReasonAwsCostExplorerServiceBudgetsApi;
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthStatusSchema: Schema<HealthStatus> = s.object<HealthStatus>(
  {
    status: s.optional(s.lazy(() => statusAwsCostExplorerServiceBudgetsApiSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonAwsCostExplorerServiceBudgetsApiSchema)),
    lastUpdatedTime: s.optional(s.dateTime()),
    _keysMap: {
      status: "Status",
      statusReason: "StatusReason",
      lastUpdatedTime: "LastUpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);
