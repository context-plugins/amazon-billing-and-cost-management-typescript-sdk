import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreeTierConfig = {
  /** Activate or deactivate Amazon Web Services Free Tier application. */
  activated: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeTierConfigSchema: Schema<FreeTierConfig> = s.object<FreeTierConfig>(
  {
    activated: s.boolean(),
    _keysMap: {
      activated: "Activated",
    },
  },
  { additionalProperties: s.json() },
);
