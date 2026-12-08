import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state. */
export const State = {
  PaymentPending: "payment-pending",
  PaymentFailed: "payment-failed",
  Active: "active",
  Retired: "retired",
  Queued: "queued",
  QueuedDeleted: "queued-deleted",
  PendingReturn: "pending-return",
  Returned: "returned",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
