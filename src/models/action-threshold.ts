import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionThresholdTypeSchema, type ActionThresholdType } from "./action-threshold-type.js";

export type ActionThreshold = {
  actionThresholdValue: number;
  actionThresholdType: ActionThresholdType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionThresholdSchema: Schema<ActionThreshold> = s.object<ActionThreshold>(
  {
    actionThresholdValue: s.float64(),
    actionThresholdType: actionThresholdTypeSchema,
    _keysMap: {
      actionThresholdValue: "ActionThresholdValue",
      actionThresholdType: "ActionThresholdType",
    },
  },
  { additionalProperties: s.json() },
);
