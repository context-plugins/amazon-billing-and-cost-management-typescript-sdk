import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated bill estimate. */
export const StatusUpdateBillEstimateResponse = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusUpdateBillEstimateResponse =
  | (typeof StatusUpdateBillEstimateResponse)[keyof typeof StatusUpdateBillEstimateResponse]
  | (string & {});

export const statusUpdateBillEstimateResponseSchema: EnumSchema<StatusUpdateBillEstimateResponse> =
  s.enumOf<StatusUpdateBillEstimateResponse>(StatusUpdateBillEstimateResponse);
