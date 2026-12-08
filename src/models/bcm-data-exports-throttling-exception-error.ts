import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDataExportsThrottlingExceptionError = {
  message: string;
  /** The quota code that exceeded the throttling limit. */
  quotaCode?: string;
  /**
   * The service code that exceeded the throttling limit. It will always be
   * “AWSBillingAndCostManagementDataExports”.
   */
  serviceCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDataExportsThrottlingExceptionErrorSchema: Schema<BcmDataExportsThrottlingExceptionError> =
  s.object<BcmDataExportsThrottlingExceptionError>(
    {
      message: s.string(),
      quotaCode: s.optional(s.string()),
      serviceCode: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        quotaCode: "QuotaCode",
        serviceCode: "ServiceCode",
      },
    },
    { additionalProperties: s.json() },
  );
