import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costCategoryRuleSchema, type CostCategoryRule } from "./cost-category-rule.js";
import {
  costCategorySplitChargeRuleSchema,
  type CostCategorySplitChargeRule,
} from "./cost-category-split-charge-rule.js";

export type UpdateCostCategoryDefinitionRequest = {
  /** The unique identifier for your cost category. */
  costCategoryArn: string;
  /**
   * The cost category's effective start date. It can only be a billing start date (first day of the
   * month). If the date isn't provided, it's the first day of the current month. Dates can't be
   * before the previous twelve months, or in the future.
   */
  effectiveStart?: string;
  /** @default "CostCategoryExpression.v1" */
  ruleVersion?: "CostCategoryExpression.v1";
  /**
   * The Expression object used to categorize costs. For more information, see CostCategoryRule .
   */
  rules: CostCategoryRule[];
  defaultValue?: string;
  /** The split charge rules used to allocate your charges between your cost category values. */
  splitChargeRules?: CostCategorySplitChargeRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCostCategoryDefinitionRequestSchema: Schema<UpdateCostCategoryDefinitionRequest> =
  s.object<UpdateCostCategoryDefinitionRequest>(
    {
      costCategoryArn: s.string(),
      effectiveStart: s.optional(s.string()),
      ruleVersion: s.defaulted(s.literal("CostCategoryExpression.v1"), "CostCategoryExpression.v1"),
      rules: s.array(s.lazy(() => costCategoryRuleSchema)),
      defaultValue: s.optional(s.string()),
      splitChargeRules: s.optional(s.array(s.lazy(() => costCategorySplitChargeRuleSchema))),
      _keysMap: {
        costCategoryArn: "CostCategoryArn",
        effectiveStart: "EffectiveStart",
        ruleVersion: "RuleVersion",
        rules: "Rules",
        defaultValue: "DefaultValue",
        splitChargeRules: "SplitChargeRules",
      },
    },
    { additionalProperties: s.json() },
  );
