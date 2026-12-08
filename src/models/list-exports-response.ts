import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportReferenceSchema, type ExportReference } from "./export-reference.js";

export type ListExportsResponse = {
  /** The details of the exports, including name and export status. */
  exports?: ExportReference[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportsResponseSchema: Schema<ListExportsResponse> = s.object<ListExportsResponse>(
  {
    exports: s.optional(s.array(s.lazy(() => exportReferenceSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      exports: "Exports",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
