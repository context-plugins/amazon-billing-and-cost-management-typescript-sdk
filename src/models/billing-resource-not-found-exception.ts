import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingResourceNotFoundException = {
  message: string;
  /** Value is a list of resource IDs that were not found. */
  resourceId: string;
  /** Value is the type of resource that was not found. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingResourceNotFoundExceptionSchema: Schema<BillingResourceNotFoundException> =
  s.object<BillingResourceNotFoundException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
