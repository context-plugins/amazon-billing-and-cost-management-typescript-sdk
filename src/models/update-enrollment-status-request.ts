import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateEnrollmentStatusRequestSchema,
  type StatusUpdateEnrollmentStatusRequest,
} from "./status-update-enrollment-status-request.js";

export type UpdateEnrollmentStatusRequest = {
  /** Sets the account status. */
  status: StatusUpdateEnrollmentStatusRequest;
  /**
   * Indicates whether to enroll member accounts of the organization if the account is the
   * management account or delegated administrator.
   */
  includeMemberAccounts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnrollmentStatusRequestSchema: Schema<UpdateEnrollmentStatusRequest> =
  s.object<UpdateEnrollmentStatusRequest>(
    {
      status: statusUpdateEnrollmentStatusRequestSchema,
      includeMemberAccounts: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
