import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For customer managed monitors, do not specify this field. For Amazon Web Services managed
 * monitors, this field controls which cost dimension is automatically analyzed by the monitor. For
 * TAG and COST_CATEGORY dimensions, you must also specify MonitorSpecification to configure the
 * specific tag or cost category key to analyze.
 */
export const MonitorDimension = {
  Service: "SERVICE",
  LinkedAccount: "LINKED_ACCOUNT",
  Tag: "TAG",
  CostCategory: "COST_CATEGORY",
} as const;
export type MonitorDimension = (typeof MonitorDimension)[keyof typeof MonitorDimension] | (string & {});

export const monitorDimensionSchema: EnumSchema<MonitorDimension> =
  s.enumOf<MonitorDimension>(MonitorDimension);
