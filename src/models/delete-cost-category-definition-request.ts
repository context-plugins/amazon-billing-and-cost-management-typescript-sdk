import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCostCategoryDefinitionRequest = {
  /** The unique identifier for your cost category. */
  costCategoryArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCostCategoryDefinitionRequestSchema: Schema<DeleteCostCategoryDefinitionRequest> =
  s.object<DeleteCostCategoryDefinitionRequest>(
    {
      costCategoryArn: s.string(),
      _keysMap: {
        costCategoryArn: "CostCategoryArn",
      },
    },
    { additionalProperties: s.json() },
  );
