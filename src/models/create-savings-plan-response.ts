import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSavingsPlanResponse = {
  /** The ID of the Savings Plan. */
  savingsPlanId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSavingsPlanResponseSchema: Schema<CreateSavingsPlanResponse> =
  s.object<CreateSavingsPlanResponse>(
    {
      savingsPlanId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
