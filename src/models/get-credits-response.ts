import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditDataSchema, type CreditData } from "./credit-data.js";

export type GetCreditsResponse = {
  /** The list of credits matching the request. Returns an empty list when no credits exist. */
  credits?: CreditData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCreditsResponseSchema: Schema<GetCreditsResponse> = s.object<GetCreditsResponse>(
  {
    credits: s.optional(s.array(s.lazy(() => creditDataSchema))),
  },
  { additionalProperties: s.json() },
);
