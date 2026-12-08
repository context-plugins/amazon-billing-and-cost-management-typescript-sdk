import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Column = {
  /** The column name. */
  name?: string;
  /** The kind of data a column stores. */
  type?: string;
  /** The description for a column. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnSchema: Schema<Column> = s.object<Column>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
