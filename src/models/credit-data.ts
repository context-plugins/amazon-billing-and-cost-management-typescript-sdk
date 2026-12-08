import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";
import { applicationTypeSchema, type ApplicationType } from "./application-type.js";
import { creditSharingTypeSchema, type CreditSharingType } from "./credit-sharing-type.js";
import { creditStatusSchema, type CreditStatus } from "./credit-status.js";

export type CreditData = {
  /** The unique identifier for the credit. */
  creditId: string;
  /** The Amazon Web Services account ID that owns the credit. */
  accountId: string;
  /** The type of credit. Examples: Promotion, Refund, TrueUp. */
  creditType: string;
  initialAmount: Amount;
  remainingAmount: Amount;
  estimatedAmount?: Amount;
  /** The names of Amazon Web Services services this credit applies to. */
  applicableProductNames?: string[];
  /** A human-readable description of the credit. */
  description: string;
  /** The date the credit becomes valid, as Unix epoch seconds. */
  startDate: string;
  /** The date the credit expires, as Unix epoch seconds. */
  endDate?: string;
  /** The date the credit balance reached zero, as Unix epoch seconds. */
  exhaustDate?: string;
  /**
   * When the credit is applied during bill computation. Valid values:
   * BEFORE_CROSS_SERVICE_DISCOUNTS, AFTER_DISCOUNTS.
   */
  applicationType?: ApplicationType;
  /** The Amazon Web Services account IDs entitled to apply this credit. */
  shareableAccounts?: string[];
  /** Whether the owning account has account-level credit sharing turned on. */
  accountHasCreditSharingEnabled?: boolean;
  /** The display configuration for the credit in the Amazon Web Services Billing console. */
  creditConsoleVisibility?: string;
  /**
   * The sharing configuration for the credit. Valid values: DEFAULT, DISABLED, CUSTOM,
   * COST_CATEGORY_RULE.
   */
  creditSharingType?: CreditSharingType;
  /**
   * The Amazon Resource Name (ARN) of the Cost Category controlling the credit's sharing scope.
   * Present only when creditSharingType is COST_CATEGORY_RULE.
   */
  costCategoryArn?: string;
  /**
   * The rule name within the Cost Category. Present only when creditSharingType is
   * COST_CATEGORY_RULE.
   */
  ruleName?: string;
  /** Whether the credit participates in billing runs. Valid values: ENABLED, DISABLED. */
  creditStatus?: CreditStatus;
  /**
   * Restricts which purchase types this credit applies to. When null or omitted, the credit applies
   * to all purchase types.
   */
  purchaseTypeApplications?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditDataSchema: Schema<CreditData> = s.object<CreditData>(
  {
    creditId: s.string(),
    accountId: s.string(),
    creditType: s.string(),
    initialAmount: amountSchema,
    remainingAmount: amountSchema,
    estimatedAmount: s.optional(s.lazy(() => amountSchema)),
    applicableProductNames: s.optional(s.array(s.string())),
    description: s.string(),
    startDate: s.string(),
    endDate: s.optional(s.string()),
    exhaustDate: s.optional(s.string()),
    applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
    shareableAccounts: s.optional(s.array(s.string())),
    accountHasCreditSharingEnabled: s.optional(s.boolean()),
    creditConsoleVisibility: s.optional(s.string()),
    creditSharingType: s.optional(s.lazy(() => creditSharingTypeSchema)),
    costCategoryArn: s.optional(s.string()),
    ruleName: s.optional(s.string()),
    creditStatus: s.optional(s.lazy(() => creditStatusSchema)),
    purchaseTypeApplications: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
