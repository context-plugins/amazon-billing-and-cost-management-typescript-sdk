import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSubTypeSchema, type ActionSubType } from "./action-sub-type.js";

export type SsmActionDefinition = {
  /** The action subType. */
  actionSubType: ActionSubType;
  /** The Region to run the SSM document. */
  region: string;
  /** The EC2 and RDS instance IDs. */
  instanceIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmActionDefinitionSchema: Schema<SsmActionDefinition> = s.object<SsmActionDefinition>(
  {
    actionSubType: actionSubTypeSchema,
    region: s.string(),
    instanceIds: s.array(s.string()),
    _keysMap: {
      actionSubType: "ActionSubType",
      region: "Region",
      instanceIds: "InstanceIds",
    },
  },
  { additionalProperties: s.json() },
);
