import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The service to evaluate for the usage records. You can choose resource-level data at daily
 * granularity, or hourly granularity with or without resource-level data.
 */
export const ApproximationDimension = {
  Service: "SERVICE",
  Resource: "RESOURCE",
} as const;
export type ApproximationDimension =
  | (typeof ApproximationDimension)[keyof typeof ApproximationDimension]
  | (string & {});

export const approximationDimensionSchema: EnumSchema<ApproximationDimension> =
  s.enumOf<ApproximationDimension>(ApproximationDimension);
