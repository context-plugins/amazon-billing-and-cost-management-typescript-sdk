import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current health status code of the billing view. */
export const StatusCode = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Creating: "CREATING",
  Updating: "UPDATING",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
