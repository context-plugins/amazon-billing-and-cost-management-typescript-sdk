import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionValuesWithAttributesSchema,
  type DimensionValuesWithAttributes,
} from "./dimension-values-with-attributes.js";

export type GetDimensionValuesResponse = {
  /**
   * The filters that you used to filter your request. Some dimensions are available only for a
   * specific context. If you set the context to COST_AND_USAGE, you can use the following
   * dimensions for searching: AZ - The Availability Zone. An example is us-east-1a. DATABASE_ENGINE
   * - The Amazon Relational Database Service database. Examples are Aurora or MySQL. INSTANCE_TYPE
   * - The type of Amazon EC2 instance. An example is m4.xlarge. LEGAL_ENTITY_NAME - The name of the
   * organization that sells you Amazon Web Services services, such as Amazon Web Services.
   * LINKED_ACCOUNT - The description in the attribute
   */
  dimensionValues: DimensionValuesWithAttributes[];
  /** The number of results that Amazon Web Services returned at one time. */
  returnSize: number;
  /** The total number of search results. */
  totalSize: number;
  /**
   * The token for the next set of retrievable results. Amazon Web Services provides the token when
   * the response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDimensionValuesResponseSchema: Schema<GetDimensionValuesResponse> =
  s.object<GetDimensionValuesResponse>(
    {
      dimensionValues: s.array(s.lazy(() => dimensionValuesWithAttributesSchema)),
      returnSize: s.int(),
      totalSize: s.int(),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        dimensionValues: "DimensionValues",
        returnSize: "ReturnSize",
        totalSize: "TotalSize",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
