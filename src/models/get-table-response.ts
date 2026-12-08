import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSchema, type Column } from "./column.js";

export type GetTableResponse = {
  /** The name of the table. */
  tableName?: string;
  /** The table description. */
  description?: string;
  /**
   * TableProperties are additional configurations you can provide to change the data and schema of
   * a table. Each table can have different TableProperties. Tables are not required to have any
   * TableProperties. Each table property has a default value that it assumes if not specified.
   */
  tableProperties?: Record<string, string>;
  /** The schema of the table. */
  schema?: Column[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableResponseSchema: Schema<GetTableResponse> = s.object<GetTableResponse>(
  {
    tableName: s.optional(s.string()),
    description: s.optional(s.string()),
    tableProperties: s.optional(s.record(s.string(), s.string())),
    schema: s.optional(s.array(s.lazy(() => columnSchema))),
    _keysMap: {
      tableName: "TableName",
      description: "Description",
      tableProperties: "TableProperties",
      schema: "Schema",
    },
  },
  { additionalProperties: s.json() },
);
