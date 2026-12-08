import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of filter that you want to use. Valid values are: TERM_MATCH: Returns only products that
 * match both the given filter field and the given value. EQUALS: Returns products that have a field
 * value exactly matching the provided value. CONTAINS: Returns products where the field value
 * contains the provided value as a substring. ANY_OF: Returns products where the field value is any
 * of the provided values. NONE_OF: Returns products where the field value is not any of the
 * provided values.
 */
export const TypeAwsCostExplorerServiceOperationsApi = {
  TermMatch: "TERM_MATCH",
  Equals: "EQUALS",
  Contains: "CONTAINS",
  AnyOf: "ANY_OF",
  NoneOf: "NONE_OF",
} as const;
export type TypeAwsCostExplorerServiceOperationsApi =
  | (typeof TypeAwsCostExplorerServiceOperationsApi)[keyof typeof TypeAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const typeAwsCostExplorerServiceOperationsApiSchema: EnumSchema<TypeAwsCostExplorerServiceOperationsApi> =
  s.enumOf<TypeAwsCostExplorerServiceOperationsApi>(TypeAwsCostExplorerServiceOperationsApi);
