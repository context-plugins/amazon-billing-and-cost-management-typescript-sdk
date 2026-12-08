import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSupplementalTaxRegistrationsRequest = {
  /** The number of taxRegistrations results you want in one response. */
  maxResults?: number;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSupplementalTaxRegistrationsRequestSchema: Schema<ListSupplementalTaxRegistrationsRequest> =
  s.object<ListSupplementalTaxRegistrationsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
