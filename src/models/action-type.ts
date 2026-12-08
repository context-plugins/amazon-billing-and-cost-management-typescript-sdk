import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of action. This defines the type of tasks that can be carried out by this action. This
 * field also determines the format for definition.
 */
export const ActionType = {
  ApplyIamPolicy: "APPLY_IAM_POLICY",
  ApplyScpPolicy: "APPLY_SCP_POLICY",
  RunSsmDocuments: "RUN_SSM_DOCUMENTS",
} as const;
export type ActionType = (typeof ActionType)[keyof typeof ActionType] | (string & {});

export const actionTypeSchema: EnumSchema<ActionType> = s.enumOf<ActionType>(ActionType);
