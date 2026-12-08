import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costCategorySplitChargeRuleParameterSchema,
  type CostCategorySplitChargeRuleParameter,
} from "./cost-category-split-charge-rule-parameter.js";
import { methodSchema, type Method } from "./method.js";

export type CostCategorySplitChargeRule = {
  /**
   * The cost category value that you want to split. That value can't be used as a source or a
   * target in other split charge rules. To indicate uncategorized costs, you can use an empty
   * string as the source.
   */
  source: string;
  /**
   * The cost category values that you want to split costs across. These values can't be used as a
   * source in other split charge rules.
   */
  targets: string[];
  /**
   * The method that's used to define how to split your source costs across your targets.
   * Proportional - Allocates charges across your targets based on the proportional weighted cost of
   * each target. Fixed - Allocates charges across your targets based on your defined allocation
   * percentage. >Even - Allocates costs evenly across all targets.
   */
  method: Method;
  /** The parameters for a split charge method. This is only required for the FIXED method. */
  parameters?: CostCategorySplitChargeRuleParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategorySplitChargeRuleSchema: Schema<CostCategorySplitChargeRule> =
  s.object<CostCategorySplitChargeRule>(
    {
      source: s.string(),
      targets: s.array(s.string()),
      method: methodSchema,
      parameters: s.optional(s.array(s.lazy(() => costCategorySplitChargeRuleParameterSchema))),
      _keysMap: {
        source: "Source",
        targets: "Targets",
        method: "Method",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
