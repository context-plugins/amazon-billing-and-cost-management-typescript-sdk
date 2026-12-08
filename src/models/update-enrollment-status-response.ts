import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEnrollmentStatusResponse = {
  /** The enrollment status of the account. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnrollmentStatusResponseSchema: Schema<UpdateEnrollmentStatusResponse> =
  s.object<UpdateEnrollmentStatusResponse>(
    {
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
