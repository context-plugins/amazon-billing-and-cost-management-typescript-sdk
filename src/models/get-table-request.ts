import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTableRequest = {
  /** The name of the table. */
  tableName: string;
  /**
   * TableProperties are additional configurations you can provide to change the data and schema of
   * a table. Each table can have different TableProperties. Tables are not required to have any
   * TableProperties. Each table property has a default value that it assumes if not specified.
   */
  tableProperties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTableRequestSchema: Schema<GetTableRequest> = s.object<GetTableRequest>(
  {
    tableName: s.string(),
    tableProperties: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      tableName: "TableName",
      tableProperties: "TableProperties",
    },
  },
  { additionalProperties: s.json() },
);
