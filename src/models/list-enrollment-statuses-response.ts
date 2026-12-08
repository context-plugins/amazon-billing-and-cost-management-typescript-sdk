import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountEnrollmentStatusSchema, type AccountEnrollmentStatus } from "./account-enrollment-status.js";

export type ListEnrollmentStatusesResponse = {
  /**
   * The enrollment status of a specific account ID, including creation and last updated timestamps.
   */
  items?: AccountEnrollmentStatus[];
  /**
   * The enrollment status of all member accounts in the organization if the account is the
   * management account or delegated administrator.
   */
  includeMemberAccounts?: boolean;
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnrollmentStatusesResponseSchema: Schema<ListEnrollmentStatusesResponse> =
  s.object<ListEnrollmentStatusesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => accountEnrollmentStatusSchema))),
      includeMemberAccounts: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
