import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  procurementPortalPreferenceSchema,
  type ProcurementPortalPreference,
} from "./procurement-portal-preference.js";

export type GetProcurementPortalPreferenceResponse = {
  procurementPortalPreference: ProcurementPortalPreference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProcurementPortalPreferenceResponseSchema: Schema<GetProcurementPortalPreferenceResponse> =
  s.object<GetProcurementPortalPreferenceResponse>(
    {
      procurementPortalPreference: procurementPortalPreferenceSchema,
      _keysMap: {
        procurementPortalPreference: "ProcurementPortalPreference",
      },
    },
    { additionalProperties: s.json() },
  );
