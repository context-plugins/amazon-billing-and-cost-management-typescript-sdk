import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type SortDefinition = {
  /** The key that's used to sort the data. */
  key: string;
  /** The order that's used to sort the data. */
  sortOrder?: SortOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortDefinitionSchema: Schema<SortDefinition> = s.object<SortDefinition>(
  {
    key: s.string(),
    sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
    _keysMap: {
      key: "Key",
      sortOrder: "SortOrder",
    },
  },
  { additionalProperties: s.json() },
);
