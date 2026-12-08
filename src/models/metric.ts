import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Metric = {
  BlendedCost: "BlendedCost",
  UnblendedCost: "UnblendedCost",
  AmortizedCost: "AmortizedCost",
  NetUnblendedCost: "NetUnblendedCost",
  NetAmortizedCost: "NetAmortizedCost",
  UsageQuantity: "UsageQuantity",
  NormalizedUsageAmount: "NormalizedUsageAmount",
  Hours: "Hours",
} as const;
export type Metric = (typeof Metric)[keyof typeof Metric] | (string & {});

export const metricSchema: EnumSchema<Metric> = s.enumOf<Metric>(Metric);
