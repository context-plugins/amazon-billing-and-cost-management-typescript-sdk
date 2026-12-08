import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScpActionDefinition = {
  /** The policy ID attached. */
  policyId: string;
  /** A list of target IDs. */
  targetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scpActionDefinitionSchema: Schema<ScpActionDefinition> = s.object<ScpActionDefinition>(
  {
    policyId: s.string(),
    targetIds: s.array(s.string()),
    _keysMap: {
      policyId: "PolicyId",
      targetIds: "TargetIds",
    },
  },
  { additionalProperties: s.json() },
);
