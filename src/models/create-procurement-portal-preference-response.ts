import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProcurementPortalPreferenceResponse = {
  /** The Amazon Resource Name (ARN) of the created procurement portal preference. */
  procurementPortalPreferenceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProcurementPortalPreferenceResponseSchema: Schema<CreateProcurementPortalPreferenceResponse> =
  s.object<CreateProcurementPortalPreferenceResponse>(
    {
      procurementPortalPreferenceArn: s.string(),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
      },
    },
    { additionalProperties: s.json() },
  );
