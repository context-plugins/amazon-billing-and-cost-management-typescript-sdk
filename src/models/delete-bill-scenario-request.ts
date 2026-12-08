import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBillScenarioRequest = {
  /** The unique identifier of the bill scenario to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBillScenarioRequestSchema: Schema<DeleteBillScenarioRequest> =
  s.object<DeleteBillScenarioRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
