import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rootCauseImpactSchema, type RootCauseImpact } from "./root-cause-impact.js";

export type RootCause = {
  /** The Amazon Web Services service name that's associated with the cost anomaly. */
  service?: string;
  /** The Amazon Web Services Region that's associated with the cost anomaly. */
  region?: string;
  /** The member account value that's associated with the cost anomaly. */
  linkedAccount?: string;
  /** The member account name value that's associated with the cost anomaly. */
  linkedAccountName?: string;
  /** The UsageType value that's associated with the cost anomaly. */
  usageType?: string;
  impact?: RootCauseImpact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootCauseSchema: Schema<RootCause> = s.object<RootCause>(
  {
    service: s.optional(s.string()),
    region: s.optional(s.string()),
    linkedAccount: s.optional(s.string()),
    linkedAccountName: s.optional(s.string()),
    usageType: s.optional(s.string()),
    impact: s.optional(s.lazy(() => rootCauseImpactSchema)),
    _keysMap: {
      service: "Service",
      region: "Region",
      linkedAccount: "LinkedAccount",
      linkedAccountName: "LinkedAccountName",
      usageType: "UsageType",
      impact: "Impact",
    },
  },
  { additionalProperties: s.json() },
);
