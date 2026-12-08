import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetProcurementPortalPreferenceRequest = {
  /** The Amazon Resource Name (ARN) of the procurement portal preference to retrieve. */
  procurementPortalPreferenceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProcurementPortalPreferenceRequestSchema: Schema<GetProcurementPortalPreferenceRequest> =
  s.object<GetProcurementPortalPreferenceRequest>(
    {
      procurementPortalPreferenceArn: s.string(),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
      },
    },
    { additionalProperties: s.json() },
  );
