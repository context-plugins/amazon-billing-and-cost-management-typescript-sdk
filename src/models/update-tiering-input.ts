import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customTierSchema, type CustomTier } from "./custom-tier.js";
import { updateFreeTierConfigSchema, type UpdateFreeTierConfig } from "./update-free-tier-config.js";

export type UpdateTieringInput = {
  freeTier?: UpdateFreeTierConfig;
  /** The set of custom tiers for the pricing rule. */
  customTiers?: CustomTier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTieringInputSchema: Schema<UpdateTieringInput> = s.object<UpdateTieringInput>(
  {
    freeTier: s.optional(s.lazy(() => updateFreeTierConfigSchema)),
    customTiers: s.optional(s.array(s.lazy(() => customTierSchema))),
    _keysMap: {
      freeTier: "FreeTier",
      customTiers: "CustomTiers",
    },
  },
  { additionalProperties: s.json() },
);
