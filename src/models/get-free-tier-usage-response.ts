import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freeTierUsageSchema, type FreeTierUsage } from "./free-tier-usage.js";

export type GetFreeTierUsageResponse = {
  /** The list of Free Tier usage objects that meet your filter expression. */
  freeTierUsages: FreeTierUsage[];
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFreeTierUsageResponseSchema: Schema<GetFreeTierUsageResponse> =
  s.object<GetFreeTierUsageResponse>(
    {
      freeTierUsages: s.array(s.lazy(() => freeTierUsageSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
