import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProcurementPortalPreferenceRequest = {
  /** The Amazon Resource Name (ARN) of the procurement portal preference to delete. */
  procurementPortalPreferenceArn: string;
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProcurementPortalPreferenceRequestSchema: Schema<DeleteProcurementPortalPreferenceRequest> =
  s.object<DeleteProcurementPortalPreferenceRequest>(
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
