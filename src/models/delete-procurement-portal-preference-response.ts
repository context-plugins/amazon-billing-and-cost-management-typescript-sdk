import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProcurementPortalPreferenceResponse = {
  /** The Amazon Resource Name (ARN) of the deleted procurement portal preference. */
  procurementPortalPreferenceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProcurementPortalPreferenceResponseSchema: Schema<DeleteProcurementPortalPreferenceResponse> =
  s.object<DeleteProcurementPortalPreferenceResponse>(
    {
      procurementPortalPreferenceArn: s.string(),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
      },
    },
    { additionalProperties: s.json() },
  );
