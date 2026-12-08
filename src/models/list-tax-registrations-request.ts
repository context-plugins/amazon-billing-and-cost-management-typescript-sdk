import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTaxRegistrationsRequest = {
  /** Number of accountDetails results you want in one response. */
  maxResults?: number;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaxRegistrationsRequestSchema: Schema<ListTaxRegistrationsRequest> =
  s.object<ListTaxRegistrationsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
