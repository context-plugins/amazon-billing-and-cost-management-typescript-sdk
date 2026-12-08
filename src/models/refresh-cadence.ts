import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RefreshCadence = {
  /**
   * The frequency that data exports are updated. The export refreshes each time the source data
   * updates, up to three times daily.
   *
   * @default "SYNCHRONOUS"
   */
  frequency?: "SYNCHRONOUS";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshCadenceSchema: Schema<RefreshCadence> = s.object<RefreshCadence>(
  {
    frequency: s.defaulted(s.literal("SYNCHRONOUS"), "SYNCHRONOUS"),
    _keysMap: {
      frequency: "Frequency",
    },
  },
  { additionalProperties: s.json() },
);
