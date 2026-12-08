import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated bill scenario. */
export const StatusUpdateBillScenarioResponse = {
  Ready: "READY",
  Locked: "LOCKED",
  Failed: "FAILED",
  Stale: "STALE",
} as const;
export type StatusUpdateBillScenarioResponse =
  | (typeof StatusUpdateBillScenarioResponse)[keyof typeof StatusUpdateBillScenarioResponse]
  | (string & {});

export const statusUpdateBillScenarioResponseSchema: EnumSchema<StatusUpdateBillScenarioResponse> =
  s.enumOf<StatusUpdateBillScenarioResponse>(StatusUpdateBillScenarioResponse);
