import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataQuery = {
  /** The query statement. */
  queryStatement: string;
  /** The table configuration. */
  tableConfigurations?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataQuerySchema: Schema<DataQuery> = s.object<DataQuery>(
  {
    queryStatement: s.string(),
    tableConfigurations: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      queryStatement: "QueryStatement",
      tableConfigurations: "TableConfigurations",
    },
  },
  { additionalProperties: s.json() },
);
