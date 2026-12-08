import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListScheduledReportsRequest = {
  /** The token for the next page of results. Use the value returned in the previous response. */
  nextToken?: string;
  /**
   * The maximum number of results to return in a single call. Valid range is 1 to 100. The default
   * value is 50.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduledReportsRequestSchema: Schema<ListScheduledReportsRequest> =
  s.object<ListScheduledReportsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
