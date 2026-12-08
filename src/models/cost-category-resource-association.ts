import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CostCategoryResourceAssociation = {
  /** The unique identifier for an associated resource. */
  resourceArn?: string;
  costCategoryName?: string;
  /** The unique identifier for your cost category. */
  costCategoryArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategoryResourceAssociationSchema: Schema<CostCategoryResourceAssociation> =
  s.object<CostCategoryResourceAssociation>(
    {
      resourceArn: s.optional(s.string()),
      costCategoryName: s.optional(s.string()),
      costCategoryArn: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        costCategoryName: "CostCategoryName",
        costCategoryArn: "CostCategoryArn",
      },
    },
    { additionalProperties: s.json() },
  );
