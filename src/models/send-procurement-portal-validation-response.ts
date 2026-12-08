import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendProcurementPortalValidationResponse = {
  /**
   * The Amazon Resource Name (ARN) of the procurement portal preference for which the validation
   * request was sent.
   */
  procurementPortalPreferenceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendProcurementPortalValidationResponseSchema: Schema<SendProcurementPortalValidationResponse> =
  s.object<SendProcurementPortalValidationResponse>(
    {
      procurementPortalPreferenceArn: s.string(),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
      },
    },
    { additionalProperties: s.json() },
  );
