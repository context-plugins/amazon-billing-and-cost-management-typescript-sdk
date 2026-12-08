import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFreeTierConfig = {
  /** Activate or deactivate Amazon Web Services Free Tier. */
  activated: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFreeTierConfigSchema: Schema<CreateFreeTierConfig> = s.object<CreateFreeTierConfig>(
  {
    activated: s.boolean(),
    _keysMap: {
      activated: "Activated",
    },
  },
  { additionalProperties: s.json() },
);
