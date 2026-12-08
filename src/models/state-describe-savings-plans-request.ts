import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateDescribeSavingsPlansRequest = {
  PaymentPending: "payment-pending",
  PaymentFailed: "payment-failed",
  Active: "active",
  Retired: "retired",
  Queued: "queued",
  QueuedDeleted: "queued-deleted",
  PendingReturn: "pending-return",
  Returned: "returned",
} as const;
export type StateDescribeSavingsPlansRequest =
  | (typeof StateDescribeSavingsPlansRequest)[keyof typeof StateDescribeSavingsPlansRequest]
  | (string & {});

export const stateDescribeSavingsPlansRequestSchema: EnumSchema<StateDescribeSavingsPlansRequest> =
  s.enumOf<StateDescribeSavingsPlansRequest>(StateDescribeSavingsPlansRequest);
