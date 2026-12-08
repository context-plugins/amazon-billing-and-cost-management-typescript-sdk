import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDashboardsRequest = {
  /** The maximum number of results to return in a single call. The default value is 20. */
  maxResults?: number;
  /** The token for the next page of results. Use the value returned in the previous response. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsRequestSchema: Schema<ListDashboardsRequest> = s.object<ListDashboardsRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
