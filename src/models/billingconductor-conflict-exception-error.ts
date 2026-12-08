import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonResourcenameconflictSchema,
  type ReasonResourcenameconflict,
} from "./reason-resourcenameconflict.js";

export type BillingconductorConflictExceptionError = {
  message: string;
  /** Identifier of the resource in use. */
  resourceId: string;
  /** Type of the resource in use. */
  resourceType: string;
  /** Reason for the inconsistent state. */
  reason?: ReasonResourcenameconflict;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorConflictExceptionErrorSchema: Schema<BillingconductorConflictExceptionError> =
  s.object<BillingconductorConflictExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      reason: s.optional(s.lazy(() => reasonResourcenameconflictSchema)),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
