import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The string that represents the type of group. */
export const TypeGroupDefinition = {
  Dimension: "DIMENSION",
  Tag: "TAG",
  CostCategory: "COST_CATEGORY",
  ProductAttribute: "PRODUCT_ATTRIBUTE",
} as const;
export type TypeGroupDefinition =
  | (typeof TypeGroupDefinition)[keyof typeof TypeGroupDefinition]
  | (string & {});

export const typeGroupDefinitionSchema: EnumSchema<TypeGroupDefinition> =
  s.enumOf<TypeGroupDefinition>(TypeGroupDefinition);
