import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageByTimeSchema, type CoverageByTime } from "./coverage-by-time.js";
import { coverageSchema, type Coverage } from "./coverage.js";

export type GetReservationCoverageResponse = {
  /** The amount of time that your reservations covered. */
  coveragesByTime: CoverageByTime[];
  total?: Coverage;
  /**
   * The token for the next set of retrievable results. Amazon Web Services provides the token when
   * the response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservationCoverageResponseSchema: Schema<GetReservationCoverageResponse> =
  s.object<GetReservationCoverageResponse>(
    {
      coveragesByTime: s.array(s.lazy(() => coverageByTimeSchema)),
      total: s.optional(s.lazy(() => coverageSchema)),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        coveragesByTime: "CoveragesByTime",
        total: "Total",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
