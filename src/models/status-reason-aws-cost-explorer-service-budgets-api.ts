import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason for the current status. BILLING_VIEW_NO_ACCESS: The billing view resource does not
 * grant billing:GetBillingViewData permission to this account. BILLING_VIEW_UNHEALTHY: The billing
 * view associated with the budget is unhealthy. FILTER_INVALID: The filter contains reference to an
 * account you do not have access to. MULTI_YEAR_HISTORICAL_DATA_DISABLED: The budget is not being
 * updated. Enable multi-year historical data in your Cost Management preferences.
 */
export const StatusReasonAwsCostExplorerServiceBudgetsApi = {
  BillingViewNoAccess: "BILLING_VIEW_NO_ACCESS",
  BillingViewUnhealthy: "BILLING_VIEW_UNHEALTHY",
  FilterInvalid: "FILTER_INVALID",
  MultiYearHistoricalDataDisabled: "MULTI_YEAR_HISTORICAL_DATA_DISABLED",
} as const;
export type StatusReasonAwsCostExplorerServiceBudgetsApi =
  | (typeof StatusReasonAwsCostExplorerServiceBudgetsApi)[keyof typeof StatusReasonAwsCostExplorerServiceBudgetsApi]
  | (string & {});

export const statusReasonAwsCostExplorerServiceBudgetsApiSchema: EnumSchema<StatusReasonAwsCostExplorerServiceBudgetsApi> =
  s.enumOf<StatusReasonAwsCostExplorerServiceBudgetsApi>(StatusReasonAwsCostExplorerServiceBudgetsApi);
