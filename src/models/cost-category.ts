import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costCategoryProcessingStatusSchema,
  type CostCategoryProcessingStatus,
} from "./cost-category-processing-status.js";
import { costCategoryRuleSchema, type CostCategoryRule } from "./cost-category-rule.js";
import {
  costCategorySplitChargeRuleSchema,
  type CostCategorySplitChargeRule,
} from "./cost-category-split-charge-rule.js";

export type CostCategory = {
  /** The unique identifier for your cost category. */
  costCategoryArn: string;
  /** The effective start date of your cost category. */
  effectiveStart: string;
  /** The effective end date of your cost category. */
  effectiveEnd?: string;
  name: string;
  /** @default "CostCategoryExpression.v1" */
  ruleVersion?: "CostCategoryExpression.v1";
  /**
   * The rules are processed in order. If there are multiple rules that match the line item, then
   * the first rule to match is used to determine that cost category value.
   */
  rules: CostCategoryRule[];
  /**
   * The split charge rules that are used to allocate your charges between your cost category
   * values.
   */
  splitChargeRules?: CostCategorySplitChargeRule[];
  /** The list of processing statuses for Cost Management products for a specific cost category. */
  processingStatus?: CostCategoryProcessingStatus[];
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategorySchema: Schema<CostCategory> = s.object<CostCategory>(
  {
    costCategoryArn: s.string(),
    effectiveStart: s.string(),
    effectiveEnd: s.optional(s.string()),
    name: s.string(),
    ruleVersion: s.defaulted(s.literal("CostCategoryExpression.v1"), "CostCategoryExpression.v1"),
    rules: s.array(s.lazy(() => costCategoryRuleSchema)),
    splitChargeRules: s.optional(s.array(s.lazy(() => costCategorySplitChargeRuleSchema))),
    processingStatus: s.optional(s.array(s.lazy(() => costCategoryProcessingStatusSchema))),
    defaultValue: s.optional(s.string()),
    _keysMap: {
      costCategoryArn: "CostCategoryArn",
      effectiveStart: "EffectiveStart",
      effectiveEnd: "EffectiveEnd",
      name: "Name",
      ruleVersion: "RuleVersion",
      rules: "Rules",
      splitChargeRules: "SplitChargeRules",
      processingStatus: "ProcessingStatus",
      defaultValue: "DefaultValue",
    },
  },
  { additionalProperties: s.json() },
);
