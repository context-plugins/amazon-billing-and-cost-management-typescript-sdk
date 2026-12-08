import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExecutionsRequest = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn: string;
  /** The maximum number of objects that are returned for the request. */
  maxResults?: number;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExecutionsRequestSchema: Schema<ListExecutionsRequest> = s.object<ListExecutionsRequest>(
  {
    exportArn: s.string(),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      exportArn: "ExportArn",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
