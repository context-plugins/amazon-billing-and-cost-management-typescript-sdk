import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionReferenceSchema, type ExecutionReference } from "./execution-reference.js";

export type ListExecutionsResponse = {
  /** The list of executions. */
  executions?: ExecutionReference[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExecutionsResponseSchema: Schema<ListExecutionsResponse> = s.object<ListExecutionsResponse>(
  {
    executions: s.optional(s.array(s.lazy(() => executionReferenceSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      executions: "Executions",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
