import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  budgetTypeAwsCostExplorerServiceOperationsApiSchema,
  type BudgetTypeAwsCostExplorerServiceOperationsApi,
} from "./budget-type-aws-cost-explorer-service-operations-api.js";
import {
  budgetedAndActualAmountsSchema,
  type BudgetedAndActualAmounts,
} from "./budgeted-and-actual-amounts.js";
import { budgetsExpressionSchema, type BudgetsExpression } from "./budgets-expression.js";
import { costTypesSchema, type CostTypes } from "./cost-types.js";
import { metricSchema, type Metric } from "./metric.js";
import {
  timeUnitAwsCostExplorerServiceOperationsApiSchema,
  type TimeUnitAwsCostExplorerServiceOperationsApi,
} from "./time-unit-aws-cost-explorer-service-operations-api.js";

export type BudgetPerformanceHistory = {
  budgetName?: string;
  budgetType?: BudgetTypeAwsCostExplorerServiceOperationsApi;
  /** The history of the cost filters for a budget during the specified time period. */
  costFilters?: Record<string, unknown>;
  costTypes?: CostTypes;
  timeUnit?: TimeUnitAwsCostExplorerServiceOperationsApi;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  /**
   * A list of amounts of cost or usage that you created budgets for, which are compared to your
   * actual costs or usage.
   */
  budgetedAndActualAmountsList?: BudgetedAndActualAmounts[];
  filterExpression?: BudgetsExpression;
  /** The definition for how the budget data is aggregated. */
  metrics?: Metric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetPerformanceHistorySchema: Schema<BudgetPerformanceHistory> =
  s.object<BudgetPerformanceHistory>(
    {
      budgetName: s.optional(s.string()),
      budgetType: s.optional(s.lazy(() => budgetTypeAwsCostExplorerServiceOperationsApiSchema)),
      costFilters: s.optional(s.record(s.string(), s.unknown())),
      costTypes: s.optional(s.lazy(() => costTypesSchema)),
      timeUnit: s.optional(s.lazy(() => timeUnitAwsCostExplorerServiceOperationsApiSchema)),
      billingViewArn: s.optional(s.string()),
      budgetedAndActualAmountsList: s.optional(s.array(s.lazy(() => budgetedAndActualAmountsSchema))),
      filterExpression: s.optional(s.lazy(() => budgetsExpressionSchema)),
      metrics: s.optional(s.array(s.lazy(() => metricSchema))),
      _keysMap: {
        budgetName: "BudgetName",
        budgetType: "BudgetType",
        costFilters: "CostFilters",
        costTypes: "CostTypes",
        timeUnit: "TimeUnit",
        billingViewArn: "BillingViewArn",
        budgetedAndActualAmountsList: "BudgetedAndActualAmountsList",
        filterExpression: "FilterExpression",
        metrics: "Metrics",
      },
    },
    { additionalProperties: s.json() },
  );
