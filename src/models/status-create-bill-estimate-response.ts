import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of your newly created Bill estimate. Bill estimate creation can take anywhere between
 * 8 to 12 hours. The status will allow you to identify when the Bill estimate is complete or has
 * failed.
 */
export const StatusCreateBillEstimateResponse = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusCreateBillEstimateResponse =
  | (typeof StatusCreateBillEstimateResponse)[keyof typeof StatusCreateBillEstimateResponse]
  | (string & {});

export const statusCreateBillEstimateResponseSchema: EnumSchema<StatusCreateBillEstimateResponse> =
  s.enumOf<StatusCreateBillEstimateResponse>(StatusCreateBillEstimateResponse);
