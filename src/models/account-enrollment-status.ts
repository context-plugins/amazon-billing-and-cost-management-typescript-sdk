import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAccountEnrollmentStatusSchema,
  type StatusAccountEnrollmentStatus,
} from "./status-account-enrollment-status.js";

export type AccountEnrollmentStatus = {
  /** The Amazon Web Services account ID. */
  accountId?: string;
  /** The account enrollment status. */
  status?: StatusAccountEnrollmentStatus;
  /** The time when the account enrollment status was last updated. */
  lastUpdatedTimestamp?: string;
  /** The time when the account enrollment status was created. */
  createdTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountEnrollmentStatusSchema: Schema<AccountEnrollmentStatus> =
  s.object<AccountEnrollmentStatus>(
    {
      accountId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAccountEnrollmentStatusSchema)),
      lastUpdatedTimestamp: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
