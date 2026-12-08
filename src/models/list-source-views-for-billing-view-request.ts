import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSourceViewsForBillingViewRequest = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /** The number of entries a paginated response contains. */
  maxResults?: number;
  /** The pagination token that is used on subsequent calls to list billing views. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceViewsForBillingViewRequestSchema: Schema<ListSourceViewsForBillingViewRequest> =
  s.object<ListSourceViewsForBillingViewRequest>(
    {
      arn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
