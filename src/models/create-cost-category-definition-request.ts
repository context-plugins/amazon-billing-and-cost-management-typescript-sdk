import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costCategoryRuleSchema, type CostCategoryRule } from "./cost-category-rule.js";
import {
  costCategorySplitChargeRuleSchema,
  type CostCategorySplitChargeRule,
} from "./cost-category-split-charge-rule.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type CreateCostCategoryDefinitionRequest = {
  name: string;
  /**
   * The cost category's effective start date. It can only be a billing start date (first day of the
   * month). If the date isn't provided, it's the first day of the current month. Dates can't be
   * before the previous twelve months, or in the future.
   */
  effectiveStart?: string;
  /** @default "CostCategoryExpression.v1" */
  ruleVersion?: "CostCategoryExpression.v1";
  /**
   * The cost category rules used to categorize costs. For more information, see CostCategoryRule.
   */
  rules: CostCategoryRule[];
  defaultValue?: string;
  /** The split charge rules used to allocate your charges between your cost category values. */
  splitChargeRules?: CostCategorySplitChargeRule[];
  /**
   * An optional list of tags to associate with the specified CostCategory . You can use resource
   * tags to control access to your cost category using IAM policies. Each tag consists of a key and
   * a value, and each key must be unique for the resource. The following restrictions apply to
   * resource tags: Although the maximum number of array members is 200, you can assign a maximum of
   * 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use The
   * maximum length of a key is 128 characters The maximum length of a value is 256 characters Keys
   * and values can only contain alphanumeric
   */
  resourceTags?: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCostCategoryDefinitionRequestSchema: Schema<CreateCostCategoryDefinitionRequest> =
  s.object<CreateCostCategoryDefinitionRequest>(
    {
      name: s.string(),
      effectiveStart: s.optional(s.string()),
      ruleVersion: s.defaulted(s.literal("CostCategoryExpression.v1"), "CostCategoryExpression.v1"),
      rules: s.array(s.lazy(() => costCategoryRuleSchema)),
      defaultValue: s.optional(s.string()),
      splitChargeRules: s.optional(s.array(s.lazy(() => costCategorySplitChargeRuleSchema))),
      resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
      _keysMap: {
        name: "Name",
        effectiveStart: "EffectiveStart",
        ruleVersion: "RuleVersion",
        rules: "Rules",
        defaultValue: "DefaultValue",
        splitChargeRules: "SplitChargeRules",
        resourceTags: "ResourceTags",
      },
    },
    { additionalProperties: s.json() },
  );
