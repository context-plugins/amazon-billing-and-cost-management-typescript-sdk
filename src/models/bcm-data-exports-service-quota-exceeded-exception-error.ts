import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDataExportsServiceQuotaExceededExceptionError = {
  message: string;
  /** The identifier of the resource that exceeded quota. */
  resourceId?: string;
  /** The type of the resource that exceeded quota. */
  resourceType?: string;
  /** The quota code that was exceeded. */
  quotaCode: string;
  /**
   * The service code that exceeded quota. It will always be
   * “AWSBillingAndCostManagementDataExports”.
   */
  serviceCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDataExportsServiceQuotaExceededExceptionErrorSchema: Schema<BcmDataExportsServiceQuotaExceededExceptionError> =
  s.object<BcmDataExportsServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      quotaCode: s.string(),
      serviceCode: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        quotaCode: "QuotaCode",
        serviceCode: "ServiceCode",
      },
    },
    { additionalProperties: s.json() },
  );
