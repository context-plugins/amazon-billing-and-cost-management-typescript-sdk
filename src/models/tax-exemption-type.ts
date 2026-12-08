import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authoritySchema, type Authority } from "./authority.js";

export type TaxExemptionType = {
  /** The tax exemption's type display name. */
  displayName?: string;
  /** The tax exemption's type description. */
  description?: string;
  /** The tax exemption's applicable jurisdictions. */
  applicableJurisdictions?: Authority[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxExemptionTypeSchema: Schema<TaxExemptionType> = s.object<TaxExemptionType>(
  {
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    applicableJurisdictions: s.optional(s.array(s.lazy(() => authoritySchema))),
  },
  { additionalProperties: s.json() },
);
