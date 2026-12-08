import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutProcurementPortalPreferenceResponse = {
  /** The Amazon Resource Name (ARN) of the updated procurement portal preference. */
  procurementPortalPreferenceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putProcurementPortalPreferenceResponseSchema: Schema<PutProcurementPortalPreferenceResponse> =
  s.object<PutProcurementPortalPreferenceResponse>(
    {
      procurementPortalPreferenceArn: s.string(),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
      },
    },
    { additionalProperties: s.json() },
  );
