import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionNameSchema, type DimensionName } from "./dimension-name.js";

export type CostCategoryInheritedValueDimension = {
  /**
   * The name of the dimension that's used to group costs. If you specify LINKED_ACCOUNT_NAME, the
   * cost category value is based on account name. If you specify TAG, the cost category value is
   * based on the value of the specified tag key.
   */
  dimensionName?: DimensionName;
  /** The key to extract cost category values. */
  dimensionKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategoryInheritedValueDimensionSchema: Schema<CostCategoryInheritedValueDimension> =
  s.object<CostCategoryInheritedValueDimension>(
    {
      dimensionName: s.optional(s.lazy(() => dimensionNameSchema)),
      dimensionKey: s.optional(s.string()),
      _keysMap: {
        dimensionName: "DimensionName",
        dimensionKey: "DimensionKey",
      },
    },
    { additionalProperties: s.json() },
  );
