import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSourceViewsForBillingViewResponse = {
  /** A list of billing views used as the data source for the custom billing view. */
  sourceViews: string[];
  /** The pagination token that is used on subsequent calls to list billing views. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceViewsForBillingViewResponseSchema: Schema<ListSourceViewsForBillingViewResponse> =
  s.object<ListSourceViewsForBillingViewResponse>(
    {
      sourceViews: s.array(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
