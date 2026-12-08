import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createFreeTierConfigSchema, type CreateFreeTierConfig } from "./create-free-tier-config.js";
import { customTierSchema, type CustomTier } from "./custom-tier.js";

export type CreateTieringInput = {
  freeTier?: CreateFreeTierConfig;
  /** The set of custom tiers for the pricing rule. */
  customTiers?: CustomTier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTieringInputSchema: Schema<CreateTieringInput> = s.object<CreateTieringInput>(
  {
    freeTier: s.optional(s.lazy(() => createFreeTierConfigSchema)),
    customTiers: s.optional(s.array(s.lazy(() => customTierSchema))),
    _keysMap: {
      freeTier: "FreeTier",
      customTiers: "CustomTiers",
    },
  },
  { additionalProperties: s.json() },
);
