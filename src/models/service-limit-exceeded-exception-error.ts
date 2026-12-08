import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLimitExceededExceptionError = {
  message: string;
  /** Identifier of the resource affected. */
  resourceId?: string;
  /** Type of the resource affected. */
  resourceType?: string;
  /** The unique code identifier of the service limit that is being exceeded. */
  limitCode: string;
  /** The unique code for the service of the limit that is being exceeded. */
  serviceCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLimitExceededExceptionErrorSchema: Schema<ServiceLimitExceededExceptionError> =
  s.object<ServiceLimitExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      limitCode: s.string(),
      serviceCode: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        limitCode: "LimitCode",
        serviceCode: "ServiceCode",
      },
    },
    { additionalProperties: s.json() },
  );
