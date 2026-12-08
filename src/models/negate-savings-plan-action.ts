import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NegateSavingsPlanAction = {
  /** The ID of the Savings Plan to remove. */
  savingsPlanId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const negateSavingsPlanActionSchema: Schema<NegateSavingsPlanAction> =
  s.object<NegateSavingsPlanAction>(
    {
      savingsPlanId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
