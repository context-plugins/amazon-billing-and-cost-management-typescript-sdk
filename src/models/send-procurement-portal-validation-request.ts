import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendProcurementPortalValidationRequest = {
  /** The Amazon Resource Name (ARN) of the procurement portal preference to validate. */
  procurementPortalPreferenceArn: string;
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendProcurementPortalValidationRequestSchema: Schema<SendProcurementPortalValidationRequest> =
  s.object<SendProcurementPortalValidationRequest>(
    {
      procurementPortalPreferenceArn: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
