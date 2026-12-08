import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoAdjustDataSchema, type AutoAdjustData } from "./auto-adjust-data.js";
import { budgetTypeSchema, type BudgetType } from "./budget-type.js";
import { budgetsExpressionSchema, type BudgetsExpression } from "./budgets-expression.js";
import { calculatedSpendSchema, type CalculatedSpend } from "./calculated-spend.js";
import { costTypesSchema, type CostTypes } from "./cost-types.js";
import { healthStatusSchema, type HealthStatus } from "./health-status.js";
import { metricSchema, type Metric } from "./metric.js";
import { spendSchema, type Spend } from "./spend.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";
import { timeUnitSchema, type TimeUnit } from "./time-unit.js";

export type Budget = {
  /**
   * The name of a budget. The name must be unique within an account. The : and \ characters, and
   * the "/action/" substring, aren't allowed in BudgetName. Budget names are validated for content.
   * Names that contain phone numbers, URLs, or email addresses combined with certain terms may be
   * rejected.
   */
  budgetName: string;
  budgetLimit?: Spend;
  /**
   * A map containing multiple BudgetLimit, including current or future limits. PlannedBudgetLimits
   * is available for cost or usage budget and supports both monthly and quarterly TimeUnit. For
   * monthly budgets, provide 12 months of PlannedBudgetLimits values. This must start from the
   * current month and include the next 11 months. The key is the start of the month, UTC in epoch
   * seconds. For quarterly budgets, provide four quarters of PlannedBudgetLimits value entries in
   * standard calendar quarter increments. This must start from the current quarter and include the
   * next three quarters. The key is the sta
   */
  plannedBudgetLimits?: Record<string, Spend>;
  /**
   * The cost filters, such as Region, Service, LinkedAccount, Tag, or CostCategory, that are
   * applied to a budget. Amazon Web Services Budgets supports the following services as a Service
   * filter for RI budgets: Amazon EC2 Amazon Redshift Amazon Relational Database Service Amazon
   * ElastiCache Amazon OpenSearch Service
   */
  costFilters?: Record<string, unknown>;
  costTypes?: CostTypes;
  /** The length of time until a budget resets the actual and forecasted spend. */
  timeUnit: TimeUnit;
  timePeriod?: TimePeriod;
  calculatedSpend?: CalculatedSpend;
  /**
   * Specifies whether this budget tracks costs, usage, RI utilization, RI coverage, Savings Plans
   * utilization, or Savings Plans coverage.
   */
  budgetType: BudgetType;
  /** The last time that you updated this budget. */
  lastUpdatedTime?: Date;
  autoAdjustData?: AutoAdjustData;
  filterExpression?: BudgetsExpression;
  /** The definition for how the budget data is aggregated. */
  metrics?: Metric[];
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  healthStatus?: HealthStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetSchema: Schema<Budget> = s.object<Budget>(
  {
    budgetName: s.string(),
    budgetLimit: s.optional(s.lazy(() => spendSchema)),
    plannedBudgetLimits: s.optional(
      s.record(
        s.string(),
        s.lazy(() => spendSchema),
      ),
    ),
    costFilters: s.optional(s.record(s.string(), s.unknown())),
    costTypes: s.optional(s.lazy(() => costTypesSchema)),
    timeUnit: timeUnitSchema,
    timePeriod: s.optional(s.lazy(() => timePeriodSchema)),
    calculatedSpend: s.optional(s.lazy(() => calculatedSpendSchema)),
    budgetType: budgetTypeSchema,
    lastUpdatedTime: s.optional(s.dateTime()),
    autoAdjustData: s.optional(s.lazy(() => autoAdjustDataSchema)),
    filterExpression: s.optional(s.lazy(() => budgetsExpressionSchema)),
    metrics: s.optional(s.array(s.lazy(() => metricSchema))),
    billingViewArn: s.optional(s.string()),
    healthStatus: s.optional(s.lazy(() => healthStatusSchema)),
    _keysMap: {
      budgetName: "BudgetName",
      budgetLimit: "BudgetLimit",
      plannedBudgetLimits: "PlannedBudgetLimits",
      costFilters: "CostFilters",
      costTypes: "CostTypes",
      timeUnit: "TimeUnit",
      timePeriod: "TimePeriod",
      calculatedSpend: "CalculatedSpend",
      budgetType: "BudgetType",
      lastUpdatedTime: "LastUpdatedTime",
      autoAdjustData: "AutoAdjustData",
      filterExpression: "FilterExpression",
      metrics: "Metrics",
      billingViewArn: "BillingViewArn",
      healthStatus: "HealthStatus",
    },
  },
  { additionalProperties: s.json() },
);
