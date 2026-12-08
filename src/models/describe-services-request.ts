import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeServicesRequest = {
  /**
   * The code for the service whose information you want to retrieve, such as AmazonEC2. You can use
   * the ServiceCode to filter the results in a GetProducts call. To retrieve a list of all
   * services, leave this blank.
   */
  serviceCode?: string;
  /** The format version that you want the response to be in. Valid values are: aws_v1 */
  formatVersion?: string;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextToken?: string;
  /** The maximum number of results that you want returned in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServicesRequestSchema: Schema<DescribeServicesRequest> =
  s.object<DescribeServicesRequest>(
    {
      serviceCode: s.optional(s.string()),
      formatVersion: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        serviceCode: "ServiceCode",
        formatVersion: "FormatVersion",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
