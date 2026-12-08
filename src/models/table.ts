import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tablePropertyDescriptionSchema,
  type TablePropertyDescription,
} from "./table-property-description.js";

export type Table = {
  /** The name of the table. */
  tableName?: string;
  /** The description for the table. */
  description?: string;
  /** The properties for the table. */
  tableProperties?: TablePropertyDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableSchema: Schema<Table> = s.object<Table>(
  {
    tableName: s.optional(s.string()),
    description: s.optional(s.string()),
    tableProperties: s.optional(s.array(s.lazy(() => tablePropertyDescriptionSchema))),
    _keysMap: {
      tableName: "TableName",
      description: "Description",
      tableProperties: "TableProperties",
    },
  },
  { additionalProperties: s.json() },
);
