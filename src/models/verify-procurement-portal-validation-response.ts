import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyProcurementPortalValidationResponse = {
  /**
   * The Amazon Resource Name (ARN) of the procurement portal preference for which validation was
   * completed.
   */
  procurementPortalPreferenceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyProcurementPortalValidationResponseSchema: Schema<VerifyProcurementPortalValidationResponse> =
  s.object<VerifyProcurementPortalValidationResponse>(
    {
      procurementPortalPreferenceArn: s.string(),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
      },
    },
    { additionalProperties: s.json() },
  );
