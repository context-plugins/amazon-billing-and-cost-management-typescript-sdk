import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BelgiumAdditionalInfo = {
  /** The Peppol ID for electronic invoicing in Belgium. */
  peppolId?: string;
  /**
   * Indicates whether the Mercurius e-invoicing box is enabled for business-to-government (B2G)
   * invoicing in Belgium.
   */
  isMercuriusBoxEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const belgiumAdditionalInfoSchema: Schema<BelgiumAdditionalInfo> = s.object<BelgiumAdditionalInfo>(
  {
    peppolId: s.optional(s.string()),
    isMercuriusBoxEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
