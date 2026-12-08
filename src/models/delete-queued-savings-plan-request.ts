import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteQueuedSavingsPlanRequest = {
  /** The ID of the Savings Plan. */
  savingsPlanId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQueuedSavingsPlanRequestSchema: Schema<DeleteQueuedSavingsPlanRequest> =
  s.object<DeleteQueuedSavingsPlanRequest>(
    {
      savingsPlanId: s.string(),
    },
    { additionalProperties: s.json() },
  );
