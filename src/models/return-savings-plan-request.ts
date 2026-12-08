import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReturnSavingsPlanRequest = {
  /** The ID of the Savings Plan. */
  savingsPlanId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const returnSavingsPlanRequestSchema: Schema<ReturnSavingsPlanRequest> =
  s.object<ReturnSavingsPlanRequest>(
    {
      savingsPlanId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
