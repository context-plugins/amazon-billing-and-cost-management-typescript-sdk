import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This specifies if the action needs manual or automatic approval. */
export const ApprovalModel = {
  Automatic: "AUTOMATIC",
  Manual: "MANUAL",
} as const;
export type ApprovalModel = (typeof ApprovalModel)[keyof typeof ApprovalModel] | (string & {});

export const approvalModelSchema: EnumSchema<ApprovalModel> = s.enumOf<ApprovalModel>(ApprovalModel);
