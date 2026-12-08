import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Authority = {
  /** The country code for the country that the address is in. */
  country: string;
  /** The state that the address is located. */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authoritySchema: Schema<Authority> = s.object<Authority>(
  {
    country: s.string(),
    state: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
