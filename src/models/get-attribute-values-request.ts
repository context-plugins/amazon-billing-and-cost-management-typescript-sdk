import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAttributeValuesRequest = {
  /**
   * The service code for the service whose attributes you want to retrieve. For example, if you
   * want the retrieve an EC2 attribute, use AmazonEC2.
   */
  serviceCode: string;
  /** The name of the attribute that you want to retrieve the values for, such as volumeType. */
  attributeName: string;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextToken?: string;
  /** The maximum number of results to return in response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAttributeValuesRequestSchema: Schema<GetAttributeValuesRequest> =
  s.object<GetAttributeValuesRequest>(
    {
      serviceCode: s.string(),
      attributeName: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        serviceCode: "ServiceCode",
        attributeName: "AttributeName",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
