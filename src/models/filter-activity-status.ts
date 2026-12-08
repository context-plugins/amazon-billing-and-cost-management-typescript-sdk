import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterActivityStatus = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Expiring: "EXPIRING",
} as const;
export type FilterActivityStatus =
  | (typeof FilterActivityStatus)[keyof typeof FilterActivityStatus]
  | (string & {});

export const filterActivityStatusSchema: EnumSchema<FilterActivityStatus> =
  s.enumOf<FilterActivityStatus>(FilterActivityStatus);
