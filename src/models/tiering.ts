import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customTierSchema, type CustomTier } from "./custom-tier.js";
import { freeTierConfigSchema, type FreeTierConfig } from "./free-tier-config.js";

export type Tiering = {
  freeTier?: FreeTierConfig;
  /** The set of custom tiers for the pricing rule. */
  customTiers?: CustomTier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tieringSchema: Schema<Tiering> = s.object<Tiering>(
  {
    freeTier: s.optional(s.lazy(() => freeTierConfigSchema)),
    customTiers: s.optional(s.array(s.lazy(() => customTierSchema))),
    _keysMap: {
      freeTier: "FreeTier",
      customTiers: "CustomTiers",
    },
  },
  { additionalProperties: s.json() },
);
