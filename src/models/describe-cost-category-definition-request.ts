import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeCostCategoryDefinitionRequest = {
  /** The unique identifier for your cost category. */
  costCategoryArn: string;
  /** The date when the cost category was effective. */
  effectiveOn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCostCategoryDefinitionRequestSchema: Schema<DescribeCostCategoryDefinitionRequest> =
  s.object<DescribeCostCategoryDefinitionRequest>(
    {
      costCategoryArn: s.string(),
      effectiveOn: s.optional(s.string()),
      _keysMap: {
        costCategoryArn: "CostCategoryArn",
        effectiveOn: "EffectiveOn",
      },
    },
    { additionalProperties: s.json() },
  );
