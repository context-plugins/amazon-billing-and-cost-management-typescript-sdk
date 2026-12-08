import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costComparisonDriverSchema, type CostComparisonDriver } from "./cost-comparison-driver.js";

export type GetCostComparisonDriversResponse = {
  /**
   * An array of comparison results showing factors that drive significant cost differences between
   * BaselineTimePeriod and ComparisonTimePeriod.
   */
  costComparisonDrivers?: CostComparisonDriver[];
  /** The token to retrieve the next set of paginated results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostComparisonDriversResponseSchema: Schema<GetCostComparisonDriversResponse> =
  s.object<GetCostComparisonDriversResponse>(
    {
      costComparisonDrivers: s.optional(s.array(s.lazy(() => costComparisonDriverSchema))),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        costComparisonDrivers: "CostComparisonDrivers",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
