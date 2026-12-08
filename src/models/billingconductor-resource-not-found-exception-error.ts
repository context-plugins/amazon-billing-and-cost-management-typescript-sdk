import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingconductorResourceNotFoundExceptionError = {
  message: string;
  /** Resource identifier that was not found. */
  resourceId: string;
  /** Resource type that was not found. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorResourceNotFoundExceptionErrorSchema: Schema<BillingconductorResourceNotFoundExceptionError> =
  s.object<BillingconductorResourceNotFoundExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
