import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enum that gives the status of a report delivery. */
export const LastStatus = {
  Success: "SUCCESS",
  ErrorPermissions: "ERROR_PERMISSIONS",
  ErrorNoBucket: "ERROR_NO_BUCKET",
} as const;
export type LastStatus = (typeof LastStatus)[keyof typeof LastStatus] | (string & {});

export const lastStatusSchema: EnumSchema<LastStatus> = s.enumOf<LastStatus>(LastStatus);
