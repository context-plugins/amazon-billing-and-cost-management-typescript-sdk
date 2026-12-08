import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action subType. */
export const ActionSubType = {
  StopEc2Instances: "STOP_EC2_INSTANCES",
  StopRdsInstances: "STOP_RDS_INSTANCES",
} as const;
export type ActionSubType = (typeof ActionSubType)[keyof typeof ActionSubType] | (string & {});

export const actionSubTypeSchema: EnumSchema<ActionSubType> = s.enumOf<ActionSubType>(ActionSubType);
