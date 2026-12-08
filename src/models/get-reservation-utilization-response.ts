import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationAggregatesSchema, type ReservationAggregates } from "./reservation-aggregates.js";
import { utilizationByTimeSchema, type UtilizationByTime } from "./utilization-by-time.js";

export type GetReservationUtilizationResponse = {
  /** The amount of time that you used your Reserved Instances (RIs). */
  utilizationsByTime: UtilizationByTime[];
  total?: ReservationAggregates;
  /**
   * The token for the next set of retrievable results. Amazon Web Services provides the token when
   * the response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservationUtilizationResponseSchema: Schema<GetReservationUtilizationResponse> =
  s.object<GetReservationUtilizationResponse>(
    {
      utilizationsByTime: s.array(s.lazy(() => utilizationByTimeSchema)),
      total: s.optional(s.lazy(() => reservationAggregatesSchema)),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        utilizationsByTime: "UtilizationsByTime",
        total: "Total",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
