import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approximationDimensionSchema, type ApproximationDimension } from "./approximation-dimension.js";
import {
  granularityAwsCostExplorerServiceOperationsApiSchema,
  type GranularityAwsCostExplorerServiceOperationsApi,
} from "./granularity-aws-cost-explorer-service-operations-api.js";

export type GetApproximateUsageRecordsRequest = {
  /** How granular you want the data to be. You can enable data at hourly or daily granularity. */
  granularity: GranularityAwsCostExplorerServiceOperationsApi;
  /**
   * The service metadata for the service or services you want to query. If not specified, all
   * elements are returned.
   */
  services?: string[];
  /**
   * The service to evaluate for the usage records. You can choose resource-level data at daily
   * granularity, or hourly granularity with or without resource-level data.
   */
  approximationDimension: ApproximationDimension;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApproximateUsageRecordsRequestSchema: Schema<GetApproximateUsageRecordsRequest> =
  s.object<GetApproximateUsageRecordsRequest>(
    {
      granularity: granularityAwsCostExplorerServiceOperationsApiSchema,
      services: s.optional(s.array(s.string())),
      approximationDimension: approximationDimensionSchema,
      _keysMap: {
        granularity: "Granularity",
        services: "Services",
        approximationDimension: "ApproximationDimension",
      },
    },
    { additionalProperties: s.json() },
  );
