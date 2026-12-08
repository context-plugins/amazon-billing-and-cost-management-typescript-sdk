import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastStatusSchema, type LastStatus } from "./last-status.js";

export type ReportStatus = {
  /** A timestamp that gives the date of a report delivery. */
  lastDelivery?: string;
  /** An enum that gives the status of a report delivery. */
  lastStatus?: LastStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportStatusSchema: Schema<ReportStatus> = s.object<ReportStatus>(
  {
    lastDelivery: s.optional(s.string()),
    lastStatus: s.optional(s.lazy(() => lastStatusSchema)),
  },
  { additionalProperties: s.json() },
);
