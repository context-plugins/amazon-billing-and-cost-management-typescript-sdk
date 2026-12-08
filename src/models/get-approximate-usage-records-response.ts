import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";

export type GetApproximateUsageRecordsResponse = {
  /** The service metadata for the service or services in the response. */
  services?: Record<string, number>;
  /** The total number of usage records for all services in the services list. */
  totalRecords?: number;
  lookbackPeriod?: DateInterval;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApproximateUsageRecordsResponseSchema: Schema<GetApproximateUsageRecordsResponse> =
  s.object<GetApproximateUsageRecordsResponse>(
    {
      services: s.optional(s.record(s.string(), s.int())),
      totalRecords: s.optional(s.int()),
      lookbackPeriod: s.optional(s.lazy(() => dateIntervalSchema)),
      _keysMap: {
        services: "Services",
        totalRecords: "TotalRecords",
        lookbackPeriod: "LookbackPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
