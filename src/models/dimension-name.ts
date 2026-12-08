import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the dimension that's used to group costs. If you specify LINKED_ACCOUNT_NAME, the
 * cost category value is based on account name. If you specify TAG, the cost category value is
 * based on the value of the specified tag key.
 */
export const DimensionName = {
  LinkedAccountName: "LINKED_ACCOUNT_NAME",
  Tag: "TAG",
} as const;
export type DimensionName = (typeof DimensionName)[keyof typeof DimensionName] | (string & {});

export const dimensionNameSchema: EnumSchema<DimensionName> = s.enumOf<DimensionName>(DimensionName);
