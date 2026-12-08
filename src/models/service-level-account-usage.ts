import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLevelAccountUsage = {
  /** The service code for which to return Support-eligible spend data. */
  serviceCode?: string;
  /** The total support-eligible spend for the service. */
  totalSupportEligibleSpend?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelAccountUsageSchema: Schema<ServiceLevelAccountUsage> =
  s.object<ServiceLevelAccountUsage>(
    {
      serviceCode: s.optional(s.string()),
      totalSupportEligibleSpend: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
