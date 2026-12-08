import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableSchema, type Table } from "./table.js";

export type ListTablesResponse = {
  /** The list of tables. */
  tables?: Table[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTablesResponseSchema: Schema<ListTablesResponse> = s.object<ListTablesResponse>(
  {
    tables: s.optional(s.array(s.lazy(() => tableSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tables: "Tables",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
