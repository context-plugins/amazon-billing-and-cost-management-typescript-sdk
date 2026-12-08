import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListEnrollmentStatusesRequest = {
  /** Indicates whether to return the enrollment status for the organization. */
  includeOrganizationInfo?: string;
  /** The account ID of a member account in the organization. */
  accountId?: string;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** The maximum number of objects that are returned for the request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnrollmentStatusesRequestSchema: Schema<ListEnrollmentStatusesRequest> =
  s.object<ListEnrollmentStatusesRequest>(
    {
      includeOrganizationInfo: s.optional(s.string()),
      accountId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
