import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Jurisdiction = {
  /**
   * The state, region, or province associated with the country of the jurisdiction, if applicable.
   */
  stateOrRegion?: string;
  /** The country code of the jurisdiction. */
  countryCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jurisdictionSchema: Schema<Jurisdiction> = s.object<Jurisdiction>(
  {
    stateOrRegion: s.optional(s.string()),
    countryCode: s.string(),
  },
  { additionalProperties: s.json() },
);
