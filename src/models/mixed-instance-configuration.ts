import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MixedInstanceConfiguration = {
  /** The instance type of the configuration. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mixedInstanceConfigurationSchema: Schema<MixedInstanceConfiguration> =
  s.object<MixedInstanceConfiguration>(
    {
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
